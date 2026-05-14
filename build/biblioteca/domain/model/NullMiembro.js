"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NullMiembro = void 0;
const Miembro_1 = require("./Miembro");
const TipoMiembro_1 = require("./enums/TipoMiembro");
class NullMiembro extends Miembro_1.Miembro {
    constructor() {
        super("null-id", "Null", "null@null.com", "", TipoMiembro_1.TipoMiembro.ESTUDIANTE, "bloqueado", false);
    }
    isNull() { return true; }
    puedePedir() { return false; }
}
exports.NullMiembro = NullMiembro;
//# sourceMappingURL=NullMiembro.js.map