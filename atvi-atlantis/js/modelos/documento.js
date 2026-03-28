"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Documento {
    clonar() {
        let documento = new Documento();
        documento.numero = this.numero;
        documento.tipo = this.tipo;
        documento.dataExpedicao = this.dataExpedicao;
        return documento;
    }
}
exports.default = Documento;
