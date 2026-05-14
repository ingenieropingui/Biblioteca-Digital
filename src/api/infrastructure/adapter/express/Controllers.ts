import http          from "http";
import { randomUUID } from "crypto";
import { createHash } from "crypto";
import { HttpStatus } from "../../../domain/status/HttpStatus";
import { BibliotecaUseCasePort } from "../../../../biblioteca/domain/port/BibliotecaUseCasePort";
import { Libro }      from "../../../../biblioteca/domain/model/Libro";
import { Ejemplar }   from "../../../../biblioteca/domain/model/Ejemplar";
import { Miembro }    from "../../../../biblioteca/domain/model/Miembro";
import { TipoMiembro } from "../../../../biblioteca/domain/model/enums/TipoMiembro";

// ── AbstractController ────────────────────────────────────────────────────
export abstract class AbstractController {
  protected readBody(req: http.IncomingMessage): Promise<string> {
    return new Promise((resolve, reject) => {
      let data = "";
      req.on("data", (c: Buffer) => (data += c.toString()));
      req.on("end",  () => resolve(data));
      req.on("error", reject);
    });
  }
  protected json(res: http.ServerResponse, status: number, body: unknown): void {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body, null, 2));
  }
  protected ok(res: http.ServerResponse, body: unknown)           { this.json(res, HttpStatus.OK,         body); }
  protected created(res: http.ServerResponse, body: unknown)      { this.json(res, HttpStatus.CREATED,    body); }
  protected notFound(res: http.ServerResponse, msg = "No encontrado")  { this.json(res, HttpStatus.NOT_FOUND,   { error: msg }); }
  protected badRequest(res: http.ServerResponse, msg: string)     { this.json(res, HttpStatus.BAD_REQUEST, { error: msg }); }
  protected unauthorized(res: http.ServerResponse, msg = "No autorizado") { this.json(res, 401, { error: msg }); }
  protected forbidden(res: http.ServerResponse, msg = "Acceso denegado")  { this.json(res, 403, { error: msg }); }
  protected serverError(res: http.ServerResponse, err: unknown): void {
    const msg = err instanceof Error ? err.message : "Error interno";
    console.error("❌", msg);
    this.json(res, HttpStatus.SERVER_ERROR, { error: msg });
  }
}

// ── AuthController ────────────────────────────────────────────────────────
export class AuthController extends AbstractController {
  constructor(private readonly useCase: BibliotecaUseCasePort) { super(); }

  async login(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    try {
      const body = await this.readBody(req);
      if (!body.trim()) return this.badRequest(res, "Body vacío");
      const { email, password } = JSON.parse(body);
      if (!email || !password) return this.badRequest(res, "email y password son requeridos");
      const result = await this.useCase.login(email, password);

      // Enrich nombre — check miembro first, then the rol tells us it's BIBLIOTECARIO
      let nombre = email.split("@")[0];
      if (result.rol === "MIEMBRO") {
        try {
          const m = await this.useCase.obtenerMiembro(result.id);
          if (!m.isNull()) nombre = (m.toInterface() as any).nombre ?? nombre;
        } catch { /* ignore */ }
      } else {
        // Bibliotecario — nombre comes from jwt payload via AuthService
        try {
          const miembros = await this.useCase.listarMiembros();
          // Not found in miembros, so nombre stays as email prefix
          // But we stored it in the token — decode it
          const payload64 = result.token.split(".")[1];
          const decoded   = JSON.parse(Buffer.from(payload64, "base64url").toString());
          if (decoded.nombre) nombre = decoded.nombre;
        } catch { /* ignore */ }
      }

      this.ok(res, {
        token: result.token,
        usuario: { id: result.id, email, nombre, rol: result.rol }
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg.includes("Credenciales")) this.unauthorized(res, msg);
      else this.serverError(res, e);
    }
  }
}

// ── LibroController ───────────────────────────────────────────────────────
export class LibroController extends AbstractController {
  constructor(private readonly useCase: BibliotecaUseCasePort) { super(); }

  async getAll(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    try {
      const qs = new URL(req.url!, "http://localhost").searchParams;
      const filter = {
        titulo:     qs.get("titulo")     ?? undefined,
        autor:      qs.get("autor")      ?? undefined,
        isbn:       qs.get("isbn")       ?? undefined,
        genero:     qs.get("genero")     ?? undefined,
        disponible: qs.get("disponible") === "true" ? true : qs.get("disponible") === "false" ? false : undefined
      };
      const page  = parseInt(qs.get("page")  ?? "1",  10);
      const limit = parseInt(qs.get("limit") ?? "20", 10);

      const libros = await this.useCase.buscarLibros(filter);
      const total  = libros.length;
      const data   = libros.slice((page - 1) * limit, page * limit).map(l => l.toInterface());
      this.ok(res, { data, total, page, pages: Math.ceil(total / limit) });
    } catch (e) { this.serverError(res, e); }
  }

  async getById(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void> {
    try {
      const libro = await this.useCase.obtenerLibroPorId(id);
      libro ? this.ok(res, libro.toInterface()) : this.notFound(res, `Libro '${id}' no encontrado`);
    } catch (e) { this.serverError(res, e); }
  }

  async create(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    try {
      const body = await this.readBody(req);
      const { titulo, autor, isbn, genero, sinopsis, ejemplares = [] } = JSON.parse(body);
      if (!titulo || !autor || !isbn) return this.badRequest(res, "titulo, autor e isbn son requeridos");
      const libro = new Libro(randomUUID(), titulo, autor, isbn, genero ?? "GENERAL", sinopsis ?? "");
      for (const ej of ejemplares as { codigoBarras: string }[]) {
        const ejemplar = new Ejemplar(randomUUID(), libro.getId(), ej.codigoBarras);
        libro.addEjemplar(ejemplar);
        await this.useCase.registrarEjemplar(ejemplar);
      }
      const saved = await this.useCase.registrarLibro(libro);
      this.created(res, saved.toInterface());
    } catch (e) { this.serverError(res, e); }
  }

  async update(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void> {
    try {
      const body  = await this.readBody(req);
      const datos = JSON.parse(body);
      const libro = await this.useCase.actualizarLibro(id, datos);
      this.ok(res, libro.toInterface());
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg.includes("no encontrado")) this.notFound(res, msg);
      else this.serverError(res, e);
    }
  }

  async remove(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void> {
    try {
      await this.useCase.eliminarLibro(id);
      this.ok(res, { message: "Libro eliminado", id });
    } catch (e) { this.serverError(res, e); }
  }
}

// ── PrestamoController ────────────────────────────────────────────────────
export class PrestamoController extends AbstractController {
  constructor(private readonly useCase: BibliotecaUseCasePort) { super(); }

  /** Enriches a raw prestamo interface with libro title */
  private async enriquecer(p: any): Promise<any> {
    try {
      const libros = await this.useCase.buscarLibros({});
      for (const l of libros) {
        const iface = l.toInterface() as any;
        for (const ej of iface.ejemplares ?? []) {
          if (ej.id === p.ejemplarId) {
            // Also get miembro nombre
            let miembroNombre = p.miembroId;
            try {
              const m = await this.useCase.obtenerMiembro(p.miembroId);
              if (!m.isNull()) miembroNombre = (m.toInterface() as any).nombre ?? miembroNombre;
            } catch { /* ignore */ }
            return { ...p, libroTitulo: iface.titulo, libroAutor: iface.autor, libroId: iface.id, miembroNombre };
          }
        }
      }
    } catch { /* ignore */ }
    return p;
  }

  async getAll(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    try {
      const qs    = new URL(req.url!, "http://localhost").searchParams;
      const page  = parseInt(qs.get("page")  ?? "1",  10);
      const limit = parseInt(qs.get("limit") ?? "50", 10);
      const todos  = await this.useCase.listarPrestamos();
      const sliced = todos.slice((page - 1) * limit, page * limit);
      const data   = await Promise.all(sliced.map(p => this.enriquecer(p.toInterface())));
      this.ok(res, { data, total: todos.length, page, pages: Math.ceil(todos.length / limit) });
    } catch (e) { this.serverError(res, e); }
  }

  async create(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    try {
      const body = await this.readBody(req);
      if (!body.trim()) return this.badRequest(res, "Body vacío");
      const { miembroId, ejemplarId } = JSON.parse(body);
      if (!miembroId || !ejemplarId)
        return this.badRequest(res, "miembroId y ejemplarId son requeridos");
      // bibliotecarioId is "SISTEMA" when member requests directly
      const prestamo = await this.useCase.solicitarPrestamo(miembroId, ejemplarId, "SISTEMA");
      const enriched = await this.enriquecer(prestamo.toInterface());
      this.created(res, enriched);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg.includes("bloqueado") || msg.includes("multa"))
        this.json(res, 403, { error: msg });
      else if (msg.includes("no encontrado") || msg.includes("no disponible"))
        this.badRequest(res, msg);
      else this.serverError(res, e);
    }
  }

  async confirmar(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void> {
    try {
      const prestamo = await this.useCase.confirmarPrestamo(id);
      const enriched = await this.enriquecer(prestamo.toInterface());
      this.ok(res, enriched);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg.includes("no encontrado") || msg.includes("PENDIENTE_RETIRO"))
        this.badRequest(res, msg);
      else this.serverError(res, e);
    }
  }

  async devolver(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void> {
    try {
      await this.useCase.devolverLibro(id);
      this.ok(res, { message: "Devolución registrada exitosamente", prestamoId: id });
    } catch (e) { this.serverError(res, e); }
  }

  async getByMiembro(req: http.IncomingMessage, res: http.ServerResponse, miembroId: string): Promise<void> {
    try {
      const prestamos = await this.useCase.obtenerPrestamosPorMiembro(miembroId);
      const enriched  = await Promise.all(prestamos.map(p => this.enriquecer(p.toInterface())));
      this.ok(res, enriched);
    } catch (e) { this.serverError(res, e); }
  }
}

// ── ReservaController ─────────────────────────────────────────────────────
export class ReservaController extends AbstractController {
  constructor(private readonly useCase: BibliotecaUseCasePort) { super(); }

  // POST /reservas  { miembroId, libroId }
  async crear(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    try {
      const body = await this.readBody(req);
      if (!body.trim()) return this.badRequest(res, "Body vacío");
      const { miembroId, libroId } = JSON.parse(body);
      if (!miembroId || !libroId)
        return this.badRequest(res, "miembroId y libroId son requeridos");
      const reserva = await this.useCase.reservarLibro(miembroId, libroId);
      this.created(res, reserva.toInterface());
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg.includes("bloqueado") || msg.includes("multa"))
        this.json(res, 403, { error: msg });
      else if (msg.includes("no encontrado"))
        this.badRequest(res, msg);
      else this.serverError(res, e);
    }
  }

  // GET /miembros/:id/reservas
  async getByMiembro(req: http.IncomingMessage, res: http.ServerResponse, miembroId: string): Promise<void> {
    try {
      const reservas = await this.useCase.obtenerReservasPorMiembro(miembroId);
      // Enrich with libro titulo
      const enriched = await Promise.all(reservas.map(async r => {
        const raw = r.toInterface() as any;
        try {
          const libro = await this.useCase.obtenerLibroPorId(raw.libroId);
          if (libro) raw.libroTitulo = (libro.toInterface() as any).titulo;
        } catch { /* ignore */ }
        return raw;
      }));
      this.ok(res, enriched);
    } catch (e) { this.serverError(res, e); }
  }

  // DELETE /reservas/:id
  async cancelar(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void> {
    try {
      await this.useCase.cancelarReserva(id);
      this.ok(res, { message: "Reserva cancelada", reservaId: id });
    } catch (e) { this.serverError(res, e); }
  }
}

// ── MiembroController ─────────────────────────────────────────────────────
export class MiembroController extends AbstractController {
  constructor(private readonly useCase: BibliotecaUseCasePort) { super(); }

  async getAll(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    try {
      const miembros = await this.useCase.listarMiembros();
      this.ok(res, miembros.map(m => m.toInterface()));
    } catch (e) { this.serverError(res, e); }
  }

  async getById(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void> {
    try {
      const m = await this.useCase.obtenerMiembro(id);
      m.isNull() ? this.notFound(res, `Miembro '${id}' no encontrado`) : this.ok(res, m.toInterface());
    } catch (e) { this.serverError(res, e); }
  }

  async getMultas(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void> {
    try {
      const multas = await this.useCase.obtenerMultasPorMiembro(id);
      this.ok(res, multas.map(m => m.toInterface()));
    } catch (e) { this.serverError(res, e); }
  }

  async create(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    try {
      const body = await this.readBody(req);
      if (!body.trim()) return this.badRequest(res, "Body vacío");
      const { nombre, email, password, tipo } = JSON.parse(body);
      if (!nombre || !email || !password)
        return this.badRequest(res, "nombre, email y password son requeridos");
      const hashed   = createHash("sha256").update(password).digest("hex");
      const tipoEnum = tipo === "DOCENTE" ? TipoMiembro.DOCENTE : TipoMiembro.ESTUDIANTE;
      const miembro  = new Miembro(randomUUID(), nombre, email, hashed, tipoEnum);
      const saved    = await this.useCase.registrarMiembro(miembro);
      this.created(res, saved.toInterface());
    } catch (e) { this.serverError(res, e); }
  }
}

// ── MultaController ───────────────────────────────────────────────────────
export class MultaController extends AbstractController {
  constructor(private readonly useCase: BibliotecaUseCasePort) { super(); }

  // GET /multas  (staff: all fines)
  async getAll(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    try {
      const multas = await this.useCase.listarTodasMultas();
      // Build member name lookup
      const miembros = await this.useCase.listarMiembros();
      const nombreMap: Record<string, string> = {};
      miembros.forEach(m => {
        const mi = m.toInterface() as any;
        nombreMap[mi.id] = mi.nombre;
      });
      const allMultas = multas.map(mu => ({
        ...(mu.toInterface() as any),
        miembroNombre: nombreMap[mu.getMiembroId()] ?? mu.getMiembroId()
      }));
      this.ok(res, allMultas);
    } catch (e) { this.serverError(res, e); }
  }

  // PATCH /multas/:id/pagar
  async pagar(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void> {
    try {
      await this.useCase.pagarMulta(id);
      this.ok(res, { message: "Multa pagada correctamente", multaId: id });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      if (msg.includes("no encontrada")) this.notFound(res, msg);
      else this.serverError(res, e);
    }
  }
}

// ── ReporteController ─────────────────────────────────────────────────────
export class ReporteController extends AbstractController {
  constructor(private readonly useCase: BibliotecaUseCasePort) { super(); }

  async popularidad(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    try {
      const reporte = await this.useCase.reportePopularidad();
      this.ok(res, reporte);
    } catch (e) { this.serverError(res, e); }
  }
}
