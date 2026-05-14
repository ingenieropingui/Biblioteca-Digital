import http from "http";
import { BibliotecaUseCasePort } from "../../../../biblioteca/domain/port/BibliotecaUseCasePort";
export declare class ExpressRouter {
    private readonly authCtrl;
    private readonly libroCtrl;
    private readonly prestamoCtrl;
    private readonly reservaCtrl;
    private readonly miembroCtrl;
    private readonly multaCtrl;
    private readonly reporteCtrl;
    constructor(useCase: BibliotecaUseCasePort);
    handler(): http.RequestListener;
}
