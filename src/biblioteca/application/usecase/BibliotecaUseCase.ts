import { randomUUID }             from "crypto";
import { BibliotecaUseCasePort }  from "../../domain/port/BibliotecaUseCasePort";
import { LibroFilter }            from "../../domain/port/LibroFilter";
import { Libro }                  from "../../domain/model/Libro";
import { Ejemplar }               from "../../domain/model/Ejemplar";
import { Miembro }                from "../../domain/model/Miembro";
import { Prestamo }               from "../../domain/model/Prestamo";
import { Reserva }                from "../../domain/model/Reserva";
import { Multa }                  from "../../domain/model/Multa";
import { PoliticaPrestamo }       from "../../domain/model/PoliticaPrestamo";
import { LibroService }           from "../service/LibroService";
import { MiembroService }         from "../service/MiembroService";
import { PrestamoService }        from "../service/PrestamoService";
import { MultaService }           from "../service/MultaService";
import { ReservaService }         from "../service/ReservaService";
import { EjemplarService }        from "../service/EjemplarService";
import { AuthService }            from "../service/AuthService";

export class BibliotecaUseCase implements BibliotecaUseCasePort {

  private readonly politica: PoliticaPrestamo = new PoliticaPrestamo(
    "politica-default", 14, 500, 3, true
  );

  constructor(
    private readonly libroSvc:    LibroService,
    private readonly miembroSvc:  MiembroService,
    private readonly prestamoSvc: PrestamoService,
    private readonly multaSvc:    MultaService,
    private readonly reservaSvc:  ReservaService,
    private readonly ejemplarSvc: EjemplarService,
    private readonly authSvc:     AuthService
  ) {}

  // ── Auth ────────────────────────────────────────────────────
  async login(email: string, password: string) {
    return this.authSvc.login(email, password);
  }

  // ── Libros ──────────────────────────────────────────────────
  async registrarLibro(libro: Libro): Promise<Libro> { return this.libroSvc.registrar(libro); }

  async buscarLibros(filter: LibroFilter): Promise<Libro[]> { return this.libroSvc.buscar(filter); }

  async obtenerLibroPorId(id: string): Promise<Libro | null> { return this.libroSvc.obtenerPorId(id); }

  async actualizarLibro(id: string, datos: Partial<{ titulo: string; autor: string; isbn: string; genero: string; sinopsis: string }>): Promise<Libro> {
    return this.libroSvc.actualizar(id, datos);
  }

  async eliminarLibro(id: string): Promise<void> { return this.libroSvc.eliminar(id); }

  async registrarEjemplar(ejemplar: Ejemplar): Promise<Ejemplar> { return this.ejemplarSvc.registrar(ejemplar); }

  // ── Miembros ─────────────────────────────────────────────────
  async registrarMiembro(miembro: Miembro): Promise<Miembro> { return this.miembroSvc.registrar(miembro); }

  async obtenerMiembro(id: string): Promise<Miembro> { return this.miembroSvc.obtenerPorId(id); }

  async listarMiembros(): Promise<Miembro[]> { return this.miembroSvc.listarTodos(); }

  // ── Préstamos ────────────────────────────────────────────────
  async solicitarPrestamo(miembroId: string, ejemplarId: string, bibliotecarioId: string): Promise<Prestamo> {
    const miembro = await this.miembroSvc.obtenerPorId(miembroId);
    if (miembro.isNull())       throw new Error("Miembro no encontrado");
    if (!miembro.puedePedir())  throw new Error("Miembro bloqueado o con multa pendiente");

    const ejemplar = await this.ejemplarSvc.obtenerPorId(ejemplarId);
    if (!ejemplar)              throw new Error("Ejemplar no encontrado");
    if (!ejemplar.isDisponible()) throw new Error("Ejemplar no disponible");

    const fechaDev = new Date();
    fechaDev.setDate(fechaDev.getDate() + this.politica.getDuracion());

    // Estado inicial: PENDIENTE_RETIRO (bibliotecario debe confirmar)
    const prestamo = new Prestamo(
      randomUUID(), ejemplarId, miembroId, bibliotecarioId, new Date(), undefined, fechaDev
    );

    // Marcar ejemplar reservado (no disponible) hasta que el bib confirme
    ejemplar.reservar();
    await this.ejemplarSvc.actualizar(ejemplar);

    return this.prestamoSvc.crear(prestamo);
  }

  async confirmarPrestamo(prestamoId: string): Promise<Prestamo> {
    const prestamo = await this.prestamoSvc.confirmar(prestamoId);
    // Cambiar ejemplar de RESERVADO a PRESTADO
    const ejemplar = await this.ejemplarSvc.obtenerPorId(prestamo.getEjemplarId());
    if (ejemplar) {
      ejemplar.prestar();
      await this.ejemplarSvc.actualizar(ejemplar);
    }
    // Reducir copias disponibles en el libro
    const libro = await this.libroSvc.obtenerLibroPorEjemplar(prestamo.getEjemplarId());
    if (libro) {
      libro.reducirDisponibles();
      await this.libroSvc.registrar(libro);
    }
    return prestamo;
  }

  async devolverLibro(prestamoId: string): Promise<void> {
    const prestamo = await this.prestamoSvc.devolver(prestamoId);

    const ejemplar = await this.ejemplarSvc.obtenerPorId(prestamo.getEjemplarId());
    if (ejemplar) {
      ejemplar.devolver();
      await this.ejemplarSvc.actualizar(ejemplar);
    }

    // Aumentar copias disponibles
    const libro = await this.libroSvc.obtenerLibroPorEjemplar(prestamo.getEjemplarId());
    if (libro) {
      libro.aumentarDisponibles();
      await this.libroSvc.registrar(libro);
    }

    const dias = prestamo.diasRetraso();
    if (dias > 0) {
      const monto = this.politica.calcularMulta(dias);
      const multa = new Multa(randomUUID(), prestamoId, prestamo.getMiembroId(), monto, dias);
      await this.multaSvc.crear(multa);

      const miembro = await this.miembroSvc.obtenerPorId(prestamo.getMiembroId());
      if (!miembro.isNull()) {
        miembro.setMulta(true);
        await this.miembroSvc.registrar(miembro);
      }
    }
  }

  async obtenerPrestamosPorMiembro(miembroId: string): Promise<Prestamo[]> {
    return this.prestamoSvc.obtenerPorMiembro(miembroId);
  }

  async listarPrestamos(): Promise<Prestamo[]> { return this.prestamoSvc.listarTodos(); }

  // ── Reservas ─────────────────────────────────────────────────
  async reservarLibro(miembroId: string, libroId: string): Promise<Reserva> {
    const miembro = await this.miembroSvc.obtenerPorId(miembroId);
    if (miembro.isNull())       throw new Error("Miembro no encontrado");
    if (!miembro.puedePedir())  throw new Error("Miembro no puede realizar reservas");

    const libro = await this.libroSvc.obtenerPorId(libroId);
    if (!libro) throw new Error("Libro no encontrado");

    const reserva = new Reserva(randomUUID(), libroId, miembroId);
    return this.reservaSvc.crear(reserva);
  }

  async cancelarReserva(reservaId: string): Promise<void> { await this.reservaSvc.cancelar(reservaId); }

  async obtenerReservasPorMiembro(miembroId: string): Promise<Reserva[]> {
    return this.reservaSvc.obtenerPorMiembro(miembroId);
  }

  // ── Multas ───────────────────────────────────────────────────
  async pagarMulta(multaId: string): Promise<void> {
    const multa = await this.multaSvc.pagar(multaId);
    const pendientes = await this.multaSvc.obtenerPorMiembro(multa.getMiembroId());
    if (!pendientes.some(m => !m.estaPagada())) {
      const miembro = await this.miembroSvc.obtenerPorId(multa.getMiembroId());
      if (!miembro.isNull()) {
        miembro.setMulta(false);
        miembro.activar(); // desbloquear: sin multas pendientes puede volver a pedir
        await this.miembroSvc.registrar(miembro);
      }
    }
  }

  async obtenerMultasPorMiembro(miembroId: string): Promise<Multa[]> {
    return this.multaSvc.obtenerPorMiembro(miembroId);
  }

  async listarTodasMultas(): Promise<Multa[]> {
    return this.multaSvc.listarTodas();
  }

  // ── Reportes ─────────────────────────────────────────────────
  async reportePopularidad(): Promise<{ libroId: string; titulo: string; totalPrestamos: number }[]> {
    const prestamos = await this.prestamoSvc.listarTodos();
    const conteo = new Map<string, number>();

    for (const p of prestamos) {
      const ejemplar = await this.ejemplarSvc.obtenerPorId(p.getEjemplarId());
      if (!ejemplar) continue;
      const libroId = ejemplar.getLibroId();
      conteo.set(libroId, (conteo.get(libroId) ?? 0) + 1);
    }

    const resultado: { libroId: string; titulo: string; totalPrestamos: number }[] = [];
    for (const [libroId, total] of conteo.entries()) {
      const libro = await this.libroSvc.obtenerPorId(libroId);
      resultado.push({ libroId, titulo: libro?.getTitulo() ?? libroId, totalPrestamos: total });
    }

    return resultado.sort((a, b) => b.totalPrestamos - a.totalPrestamos);
  }
}
