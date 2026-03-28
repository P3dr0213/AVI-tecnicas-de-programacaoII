"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Cliente {
    constructor() {
        this.telefones = [];
        this.documentos = [];
        this.dependentes = [];
    }
    clonar() {
        let cliente = new Cliente();
        cliente.nome = this.nome;
        cliente.nomeSocial = this.nomeSocial;
        cliente.dataNascimento = this.dataNascimento;
        cliente.dataCadastro = this.dataCadastro;
        cliente.telefones = this.telefones;
        cliente.endereco = this.endereco;
        cliente.dependentes = this.dependentes;
        cliente.titular = this.titular;
        return cliente;
    }
}
exports.default = Cliente;
