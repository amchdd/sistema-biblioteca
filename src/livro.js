export class Livro {
    #lido;
    #avaliacao;

    constructor(id, titulo, autor, ano, genero) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.ano = ano;
        this.genero = genero;
        this.#lido = false;
        this.#avaliacao = 0; // Indica que o livro ainda não foi avaliado
        this.emprestado = false;
        this.emprestadoPara = "";
        this.dataEmprestimo = "";
    }

    // Valida a avaliação antes de atualizar o estado de leitura
    marcarComoLido(avaliacao) {
        if (!Number.isInteger(avaliacao) || avaliacao < 1 || avaliacao > 5) {
            throw new Error("Avaliação inválida!");
        }

        this.#lido = true;
        this.#avaliacao = avaliacao;
    }

    get lido() {
        return this.#lido;
    }

    get avaliacao() {
        return this.#avaliacao;
    }
}