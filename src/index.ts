import {
  BibliotecaFactory,
  bibRepo, multaRepo, prestamoRepo, ejemplarRepo
} from "./biblioteca/infrastructure/factory/BibliotecaFactory";
import { JsonLoader }    from "./biblioteca/infrastructure/adapter/JsonLoader";
import { ExpressServer } from "./api/infrastructure/adapter/express/ExpressServer";
import { ExpressRouter } from "./api/infrastructure/adapter/express/ExpressRouter";
import { defaultConfig } from "./api/domain/config/ServerConfig";

async function main(): Promise<void> {
  // 1. Crear casos de uso (Arquitectura Hexagonal)
  const useCase = BibliotecaFactory.create();

  // 2. Cargar datos semilla (libros, miembros, bibliotecarios, prestamos y multas históricas)
  const loader = new JsonLoader("db.json");
  await loader.seed(useCase, bibRepo, multaRepo, prestamoRepo, ejemplarRepo);

  // 3. Crear router de API REST
  const router = new ExpressRouter(useCase);

  // 4. Iniciar servidor (sirve API + Frontend estático)
  const server = new ExpressServer(defaultConfig, router.handler());
  server.listen();
}

main().catch(e => {
  console.error("❌  Error al iniciar:", e);
  process.exit(1);
});
