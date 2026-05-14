import { createHmac, timingSafeEqual } from "crypto";

const SECRET = process.env.JWT_SECRET ?? "biblioteca-hex-secret-2026";

export interface JwtPayload {
  sub:   string;   // id del usuario
  email: string;
  rol:   string;   // MIEMBRO | BIBLIOTECARIO | ADMIN
  iat:   number;
  exp:   number;
}

function b64url(buf: Buffer | string): string {
  const b = typeof buf === "string" ? Buffer.from(buf) : buf;
  return b.toString("base64url");
}

export function signJwt(payload: Omit<JwtPayload, "iat" | "exp">, ttlSeconds = 7200): string {
  const header = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const iat    = Math.floor(Date.now() / 1000);
  const body   = b64url(JSON.stringify({ ...payload, iat, exp: iat + ttlSeconds }));
  const sig    = createHmac("sha256", SECRET).update(`${header}.${body}`).digest("base64url");
  return `${header}.${body}.${sig}`;
}

export function verifyJwt(token: string): JwtPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [header, body, sig] = parts;
    const expected = createHmac("sha256", SECRET).update(`${header}.${body}`).digest("base64url");
    // timing-safe compare
    const a = Buffer.from(sig,      "base64url");
    const b = Buffer.from(expected, "base64url");
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
    const payload: JwtPayload = JSON.parse(Buffer.from(body, "base64url").toString());
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch { return null; }
}
