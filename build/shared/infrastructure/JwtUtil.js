"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signJwt = signJwt;
exports.verifyJwt = verifyJwt;
const crypto_1 = require("crypto");
const SECRET = process.env.JWT_SECRET ?? "biblioteca-hex-secret-2026";
function b64url(buf) {
    const b = typeof buf === "string" ? Buffer.from(buf) : buf;
    return b.toString("base64url");
}
function signJwt(payload, ttlSeconds = 7200) {
    const header = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const iat = Math.floor(Date.now() / 1000);
    const body = b64url(JSON.stringify({ ...payload, iat, exp: iat + ttlSeconds }));
    const sig = (0, crypto_1.createHmac)("sha256", SECRET).update(`${header}.${body}`).digest("base64url");
    return `${header}.${body}.${sig}`;
}
function verifyJwt(token) {
    try {
        const parts = token.split(".");
        if (parts.length !== 3)
            return null;
        const [header, body, sig] = parts;
        const expected = (0, crypto_1.createHmac)("sha256", SECRET).update(`${header}.${body}`).digest("base64url");
        // timing-safe compare
        const a = Buffer.from(sig, "base64url");
        const b = Buffer.from(expected, "base64url");
        if (a.length !== b.length || !(0, crypto_1.timingSafeEqual)(a, b))
            return null;
        const payload = JSON.parse(Buffer.from(body, "base64url").toString());
        if (payload.exp < Math.floor(Date.now() / 1000))
            return null;
        return payload;
    }
    catch {
        return null;
    }
}
//# sourceMappingURL=JwtUtil.js.map