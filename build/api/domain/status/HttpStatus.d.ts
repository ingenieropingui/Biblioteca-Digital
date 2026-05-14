export declare const HttpStatus: {
    readonly OK: 200;
    readonly CREATED: 201;
    readonly NO_CONTENT: 204;
    readonly BAD_REQUEST: 400;
    readonly NOT_FOUND: 404;
    readonly SERVER_ERROR: 500;
};
export type HttpStatusCode = typeof HttpStatus[keyof typeof HttpStatus];
