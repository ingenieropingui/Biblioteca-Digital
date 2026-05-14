"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const BibliotecaFactory_1 = require("./biblioteca/infrastructure/factory/BibliotecaFactory");
const JsonLoader_1 = require("./biblioteca/infrastructure/adapter/JsonLoader");
const ExpressServer_1 = require("./api/infrastructure/adapter/express/ExpressServer");
const ExpressRouter_1 = require("./api/infrastructure/adapter/express/ExpressRouter");
const ServerConfig_1 = require("./api/domain/config/ServerConfig");
async function main() {
    // 1. Crear casos de uso (Arquitectura Hexagonal)
    const useCase = BibliotecaFactory_1.BibliotecaFactory.create();
    // 2. Cargar datos semilla (libros, miembros, bibliotecarios, prestamos y multas históricas)
    const loader = new JsonLoader_1.JsonLoader("db.json");
    await loader.seed(useCase, BibliotecaFactory_1.bibRepo, BibliotecaFactory_1.multaRepo, BibliotecaFactory_1.prestamoRepo, BibliotecaFactory_1.ejemplarRepo);
    // 3. Crear router de API REST
    const router = new ExpressRouter_1.ExpressRouter(useCase);
    // 4. Iniciar servidor (sirve API + Frontend estático)
    const server = new ExpressServer_1.ExpressServer(ServerConfig_1.defaultConfig, router.handler());
    server.listen();
}
main().catch(e => {
    console.error("❌  Error al iniciar:", e);
    process.exit(1);
});
//# sourceMappingURL=index.js.map