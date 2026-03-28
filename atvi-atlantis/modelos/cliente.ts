import Prototipo from "../interfaces/prototipo"
import Documento from "./documento"
import Endereco from "./endereco"
import Telefone from "./telefone"

export default class Cliente {
    public nome: string
    public nomeSocial: string
    public dataNascimento: Date
    public dataCadastro: Date
    public telefones: Telefone[] = []
    public endereco: Endereco
    public documentos: Documento[] = []
    public dependentes: Cliente[] = []
    public titular: Cliente

    public clonar(): Prototipo {
        let cliente = new Cliente()
        cliente.nome = this.nome
        cliente.nomeSocial = this.nomeSocial
        cliente.dataNascimento = this.dataNascimento
        cliente.dataCadastro = this.dataCadastro
        cliente.telefones = this.telefones
        cliente.endereco = this.endereco
        cliente.dependentes = this.dependentes
        cliente.titular = this.titular
        return cliente
    }

}

























































































/*Miguel */