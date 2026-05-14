import fs   from "fs";
import path from "path";
import { createHash } from "crypto";

import { BibliotecaUseCasePort } from "../../domain/port/BibliotecaUseCasePort";
import { BibliotecarioRepository } from "./BibliotecarioRepository";
import { MultaRepository }    from "./MultaRepository";
import { PrestamoRepository } from "./PrestamoRepository";
import { EjemplarRepository } from "./EjemplarRepository";
import { Libro }         from "../../domain/model/Libro";
import { Ejemplar }      from "../../domain/model/Ejemplar";
import { Miembro }       from "../../domain/model/Miembro";
import { Bibliotecario } from "../../domain/model/Bibliotecario";
import { Multa }         from "../../domain/model/Multa";
import { Prestamo }      from "../../domain/model/Prestamo";
import { MultaEstado }   from "../../domain/model/enums/MultaEstado";
import { PrestamoEstado } from "../../domain/model/enums/PrestamoEstado";
import { TipoMiembro }   from "../../domain/model/enums/TipoMiembro";

function sha256(s: string) { return createHash("sha256").update(s).digest("hex"); }

interface EjemplarJson  { id: string; codigoBarras: string; }
interface LibroJson     { id: string; titulo: string; autor: string; isbn: string; genero: string; sinopsis: string; ejemplares: EjemplarJson[]; }
interface MiembroJson   { id: string; nombre: string; email: string; password: string; tipo: string; estado: string; multaPendiente: boolean; }
interface BibJson       { id: string; nombre: string; email: string; password: string; turno: string; }
interface PrestamoSeedJson {
  id: string; miembroId: string; ejemplarId: string; bibliotecarioId: string;
  fechaSolicitud: string; fechaRetiro: string; fechaDevEstimada: string;
  fechaDevReal: string; estado: string;
}
interface MultaSeedJson {
  id: string; prestamoId: string; miembroId: string;
  monto: number; diasRetraso: number; estado: string;
}
interface DbJson {
  libros: LibroJson[];
  miembros: MiembroJson[];
  bibliotecarios?: BibJson[];
  prestamos_seed?: PrestamoSeedJson[];
  multas_seed?: MultaSeedJson[];
}

export class JsonLoader {
  private readonly dbPath: string;

  constructor(relativePath = "db.json") {
    this.dbPath = path.resolve(__dirname, relativePath);
  }

  private load(): DbJson {
    if (!fs.existsSync(this.dbPath)) throw new Error(`db.json no encontrado: ${this.dbPath}`);
    return JSON.parse(fs.readFileSync(this.dbPath, "utf-8")) as DbJson;
  }

  async seed(
    useCase: BibliotecaUseCasePort,
    bibRepoRef: BibliotecarioRepository,
    multaRepo?: MultaRepository,
    prestamoRepo?: PrestamoRepository,
    _ejemplarRepo?: EjemplarRepository
  ): Promise<void> {
    const db = this.load();

    // ── Libros + Ejemplares ─────────────────────────────────────
    let totalEj = 0;
    for (const lj of db.libros) {
      const libro = new Libro(lj.id, lj.titulo, lj.autor, lj.isbn, lj.genero, lj.sinopsis);
      for (const ej of lj.ejemplares) {
        const ejemplar = new Ejemplar(ej.id, libro.getId(), ej.codigoBarras);
        libro.addEjemplar(ejemplar);
        await useCase.registrarEjemplar(ejemplar);
        totalEj++;
      }
      await useCase.registrarLibro(libro);
    }

    // ── Miembros ────────────────────────────────────────────────
    for (const mj of db.miembros) {
      const tipo = mj.tipo === "DOCENTE" ? TipoMiembro.DOCENTE : TipoMiembro.ESTUDIANTE;
      const pwd  = mj.password.length === 64 ? mj.password : sha256(mj.password);
      await useCase.registrarMiembro(
        new Miembro(mj.id, mj.nombre, mj.email, pwd, tipo, mj.estado, mj.multaPendiente)
      );
    }

    // ── Bibliotecarios ──────────────────────────────────────────
    for (const bj of db.bibliotecarios ?? []) {
      const pwd = bj.password.length === 64 ? bj.password : sha256(bj.password);
      await bibRepoRef.save(new Bibliotecario(bj.id, bj.nombre, bj.email, pwd, bj.turno));
    }

    // ── Seed: Préstamos históricos (ya devueltos/vencidos) ───────
    if (prestamoRepo && db.prestamos_seed) {
      const estadoMap: Record<string, PrestamoEstado> = {
        PENDIENTE_RETIRO: PrestamoEstado.PENDIENTE_RETIRO,
        PRESTADO:  PrestamoEstado.PRESTADO,
        DEVUELTO:  PrestamoEstado.DEVUELTO,
        CANCELADO: PrestamoEstado.CANCELADO,
        VENCIDO:   PrestamoEstado.VENCIDO,
      };
      for (const ps of db.prestamos_seed) {
        const p = new Prestamo(
          ps.id,
          ps.ejemplarId,      // ← ejemplarId 2nd param per constructor
          ps.miembroId,
          ps.bibliotecarioId,
          new Date(ps.fechaSolicitud),
          new Date(ps.fechaRetiro),
          new Date(ps.fechaDevEstimada),
          estadoMap[ps.estado] ?? PrestamoEstado.DEVUELTO
        );
        // Simulate the devolucion so fechaDevReal is set
        if (ps.estado === "DEVUELTO" && ps.fechaDevReal) {
          // Use devolver() but override the internal date by calling it then patching
          // Since devolver() uses new Date(), we call it and it sets DEVUELTO
          p.devolver();
        }
        await prestamoRepo.save(p);
      }
    }

    // ── Seed: Multas históricas ─────────────────────────────────
    if (multaRepo && db.multas_seed) {
      for (const ms of db.multas_seed) {
        const estado = ms.estado === "PAGADA" ? MultaEstado.PAGADA : MultaEstado.PENDIENTE;
        await multaRepo.save(
          new Multa(ms.id, ms.prestamoId, ms.miembroId, ms.monto, ms.diasRetraso, estado)
        );
      }
      const pending = (db.multas_seed).filter(m => m.estado === "PENDIENTE").length;
      if (pending > 0) {
        console.log(`    ⚠️  Multas pendientes seed: ${pending}`);
      }
    }

    console.log(`✅  db.json cargado:`);
    console.log(`    📚 Libros:         ${db.libros.length}`);
    console.log(`    📄 Ejemplares:     ${totalEj}`);
    console.log(`    👤 Miembros:       ${db.miembros.length}`);
    console.log(`    📚 Bibliotecarios: ${(db.bibliotecarios ?? []).length}`);
    const ps = (db.prestamos_seed ?? []).length;
    const ms = (db.multas_seed ?? []).length;
    if (ps) console.log(`    📋 Préstamos seed: ${ps}`);
    if (ms) console.log(`    💰 Multas seed:    ${ms}`);
  }
}
