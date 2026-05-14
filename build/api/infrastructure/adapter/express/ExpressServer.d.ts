import http from "http";
import { ApiServer } from "../../../domain/model/ApiServer";
import { ServerConfig } from "../../../domain/config/ServerConfig";
export declare class ExpressServer implements ApiServer {
    private readonly config;
    private readonly server;
    private readonly staticDir;
    constructor(config: ServerConfig, apiHandler: http.RequestListener);
    listen(): void;
    close(): void;
}
