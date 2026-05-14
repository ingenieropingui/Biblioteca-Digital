"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BibliotecaFactory = exports.ejemplarRepo = exports.prestamoRepo = exports.multaRepo = exports.bibRepo = void 0;
const LibroRepository_1 = require("../adapter/LibroRepository");
const MiembroRepository_1 = require("../adapter/MiembroRepository");
const PrestamoRepository_1 = require("../adapter/PrestamoRepository");
const MultaRepository_1 = require("../adapter/MultaRepository");
const ReservaRepository_1 = require("../adapter/ReservaRepository");
const EjemplarRepository_1 = require("../adapter/EjemplarRepository");
const BibliotecarioRepository_1 = require("../adapter/BibliotecarioRepository");
const LibroService_1 = require("../../application/service/LibroService");
const MiembroService_1 = require("../../application/service/MiembroService");
const PrestamoService_1 = require("../../application/service/PrestamoService");
const MultaService_1 = require("../../application/service/MultaService");
const ReservaService_1 = require("../../application/service/ReservaService");
const EjemplarService_1 = require("../../application/service/EjemplarService");
const AuthService_1 = require("../../application/service/AuthService");
const BibliotecaUseCase_1 = require("../../application/usecase/BibliotecaUseCase");
class BibliotecaFactory {
    static create() {
        const libroRepo = new LibroRepository_1.LibroRepository();
        const miembroRepo = new MiembroRepository_1.MiembroRepository();
        exports.prestamoRepo = new PrestamoRepository_1.PrestamoRepository();
        exports.multaRepo = new MultaRepository_1.MultaRepository();
        const reservaRepo = new ReservaRepository_1.ReservaRepository();
        exports.ejemplarRepo = new EjemplarRepository_1.EjemplarRepository();
        exports.bibRepo = new BibliotecarioRepository_1.BibliotecarioRepository();
        const libroSvc = new LibroService_1.LibroService(libroRepo);
        const miembroSvc = new MiembroService_1.MiembroService(miembroRepo);
        const prestamoSvc = new PrestamoService_1.PrestamoService(exports.prestamoRepo);
        const multaSvc = new MultaService_1.MultaService(exports.multaRepo);
        const reservaSvc = new ReservaService_1.ReservaService(reservaRepo);
        const ejemplarSvc = new EjemplarService_1.EjemplarService(exports.ejemplarRepo);
        const authSvc = new AuthService_1.AuthService(miembroRepo, exports.bibRepo);
        return new BibliotecaUseCase_1.BibliotecaUseCase(libroSvc, miembroSvc, prestamoSvc, multaSvc, reservaSvc, ejemplarSvc, authSvc);
    }
}
exports.BibliotecaFactory = BibliotecaFactory;
//# sourceMappingURL=BibliotecaFactory.js.map