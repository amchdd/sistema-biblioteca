import { Livro } from './livro.js';
import { Leitor } from './leitor.js';

export class Biblioteca {
    #livros = [];
    #leitores = [];
    #proximoIdLivro = 1;

    listarLivros() {
        return [...this.#livros];
    }

    listarLeitores() {
        return [...this.#leitores];
    }

    adicionarLivro ({titulo, autor, ano, genero}) {
        const novoLivro = new Livro(
            this.#proximoIdLivro++,
            titulo,
            autor,
            ano,
            genero
        );

        this.#livros.push(novoLivro);
        return novoLivro;
    }

    buscarPorTitulo(termo) {
        const termoNormalizado = termo.toLowerCase();

        return this.#livros.filter(
            livro => livro.titulo.toLowerCase().includes(termoNormalizado)
        );
    }

    filtrarPorGenero(genero) {
        return this.#livros.filter(
            livro => livro.genero.includes(genero)
        );
    }

    marcarComoLido ({ idLivro, avaliacao}) {
        const livro = this.#livros.find(livro => livro.id === idLivro);

        if (!livro) {
            throw new Error("Livro não encontrado!");
        }

        livro.marcarComoLido(avaliacao);
    }

    adicionarLeitor ({ nome, generoFavorito }) {
        const novoLeitor = new Leitor(nome, generoFavorito);
        
        this.#leitores.push(novoLeitor);
        return novoLeitor;
    }
}
