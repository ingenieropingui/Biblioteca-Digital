import http from "http";
import { BibliotecaUseCasePort } from "../../../../biblioteca/domain/port/BibliotecaUseCasePort";
export declare abstract class AbstractController {
    protected readBody(req: http.IncomingMessage): Promise<string>;
    protected json(res: http.ServerResponse, status: number, body: unknown): void;
    protected ok(res: http.ServerResponse, body: unknown): void;
    protected created(res: http.ServerResponse, body: unknown): void;
    protected notFound(res: http.ServerResponse, msg?: string): void;
    protected badRequest(res: http.ServerResponse, msg: string): void;
    protected unauthorized(res: http.ServerResponse, msg?: string): void;
    protected forbidden(res: http.ServerResponse, msg?: string): void;
    protected serverError(res: http.ServerResponse, err: unknown): void;
}
export declare class AuthController extends AbstractController {
    private readonly useCase;
    constructor(useCase: BibliotecaUseCasePort);
    login(req: http.IncomingMessage, res: http.ServerResponse): Promise<void>;
}
export declare class LibroController extends AbstractController {
    private readonly useCase;
    constructor(useCase: BibliotecaUseCasePort);
    getAll(req: http.IncomingMessage, res: http.ServerResponse): Promise<void>;
    getById(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void>;
    create(req: http.IncomingMessage, res: http.ServerResponse): Promise<void>;
    update(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void>;
    remove(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void>;
}
export declare class PrestamoController extends AbstractController {
    private readonly useCase;
    constructor(useCase: BibliotecaUseCasePort);
    /** Enriches a raw prestamo interface with libro title */
    private enriquecer;
    getAll(req: http.IncomingMessage, res: http.ServerResponse): Promise<void>;
    create(req: http.IncomingMessage, res: http.ServerResponse): Promise<void>;
    confirmar(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void>;
    devolver(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void>;
    getByMiembro(req: http.IncomingMessage, res: http.ServerResponse, miembroId: string): Promise<void>;
}
export declare class ReservaController extends AbstractController {
    private readonly useCase;
    constructor(useCase: BibliotecaUseCasePort);
    crear(req: http.IncomingMessage, res: http.ServerResponse): Promise<void>;
    getByMiembro(req: http.IncomingMessage, res: http.ServerResponse, miembroId: string): Promise<void>;
    cancelar(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void>;
}
export declare class MiembroController extends AbstractController {
    private readonly useCase;
    constructor(useCase: BibliotecaUseCasePort);
    getAll(req: http.IncomingMessage, res: http.ServerResponse): Promise<void>;
    getById(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void>;
    getMultas(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void>;
    create(req: http.IncomingMessage, res: http.ServerResponse): Promise<void>;
}
export declare class MultaController extends AbstractController {
    private readonly useCase;
    constructor(useCase: BibliotecaUseCasePort);
    getAll(req: http.IncomingMessage, res: http.ServerResponse): Promise<void>;
    pagar(req: http.IncomingMessage, res: http.ServerResponse, id: string): Promise<void>;
}
export declare class ReporteController extends AbstractController {
    private readonly useCase;
    constructor(useCase: BibliotecaUseCasePort);
    popularidad(req: http.IncomingMessage, res: http.ServerResponse): Promise<void>;
}
