import { LibroRepository }        from "../adapter/LibroRepository";
import { MiembroRepository }      from "../adapter/MiembroRepository";
import { PrestamoRepository }     from "../adapter/PrestamoRepository";
import { MultaRepository }        from "../adapter/MultaRepository";
import { ReservaRepository }      from "../adapter/ReservaRepository";
import { EjemplarRepository }     from "../adapter/EjemplarRepository";
import { BibliotecarioRepository } from "../adapter/BibliotecarioRepository";

import { LibroService }    from "../../application/service/LibroService";
import { MiembroService }  from "../../application/service/MiembroService";
import { PrestamoService } from "../../application/service/PrestamoService";
import { MultaService }    from "../../application/service/MultaService";
import { ReservaService }  from "../../application/service/ReservaService";
import { EjemplarService } from "../../application/service/EjemplarService";
import { AuthService }     from "../../application/service/AuthService";
import { BibliotecaUseCase } from "../../application/usecase/BibliotecaUseCase";
import { BibliotecaUseCasePort } from "../../domain/port/BibliotecaUseCasePort";

// Repos expuestos para que JsonLoader pueda inyectar datos semilla
export let bibRepo:      BibliotecarioRepository;
export let multaRepo:    MultaRepository;
export let prestamoRepo: PrestamoRepository;
export let ejemplarRepo: EjemplarRepository;

export class BibliotecaFactory {
  static create(): BibliotecaUseCasePort {
    const libroRepo   = new LibroRepository();
    const miembroRepo = new MiembroRepository();
    prestamoRepo      = new PrestamoRepository();
    multaRepo         = new MultaRepository();
    const reservaRepo = new ReservaRepository();
    ejemplarRepo      = new EjemplarRepository();
    bibRepo           = new BibliotecarioRepository();

    const libroSvc    = new LibroService(libroRepo);
    const miembroSvc  = new MiembroService(miembroRepo);
    const prestamoSvc = new PrestamoService(prestamoRepo);
    const multaSvc    = new MultaService(multaRepo);
    const reservaSvc  = new ReservaService(reservaRepo);
    const ejemplarSvc = new EjemplarService(ejemplarRepo);
    const authSvc     = new AuthService(miembroRepo, bibRepo);

    return new BibliotecaUseCase(
      libroSvc, miembroSvc, prestamoSvc,
      multaSvc, reservaSvc, ejemplarSvc, authSvc
    );
  }
}
