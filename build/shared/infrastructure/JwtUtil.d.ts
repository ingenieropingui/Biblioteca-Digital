export interface JwtPayload {
    sub: string;
    email: string;
    rol: string;
    iat: number;
    exp: number;
}
export declare function signJwt(payload: Omit<JwtPayload, "iat" | "exp">, ttlSeconds?: number): string;
export declare function verifyJwt(token: string): JwtPayload | null;
