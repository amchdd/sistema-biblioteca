import { Biblioteca } from './biblioteca.js';

const biblioteca = new Biblioteca();

// Inicializa o acervo com dados de exemplo
biblioteca.adicionarLivro({
    titulo: "O Grande Gatsby",
    autor: "F. Scott Fitzgerald",
    ano: 1925,
    genero: "Ficção"
});

biblioteca.adicionarLeitor({
    nome: "John Smith",
    generoFavorito: "Ficção"
});

function gerenciarBiblioteca(acoes, dados = []) {
    const resultados = [];

    for (let i = 0; i < acoes.length; i++) {
        const acaoAtual = acoes[i];
        const dadosAtuais = dados[i];

        switch (acaoAtual) {
            // Retorna todos os livros cadastrados
            case 'listarLivros':
                resultados.push(biblioteca.listarLivros());
                break;

            // Retorna todos os leitores cadastrados
            case 'listarLeitores':
                resultados.push(biblioteca.listarLeitores());
                break;

            // Cadastra um novo leitor
            case 'adicionarLeitor':
                biblioteca.adicionarLeitor(dadosAtuais);
                resultados.push("Leitor adicionado com sucesso!");
                break;

            // Instancia um novo livro e o adiciona ao acervo
            case 'adicionarLivro':
                biblioteca.adicionarLivro(dadosAtuais);
                resultados.push("Livro adicionado com sucesso!");
                break;

            // Busca livros pelo título, ignorando maiúsculas e minúsculas
            case 'buscarPorTitulo':
                resultados.push(biblioteca.buscarPorTitulo(dadosAtuais));
                break;

            // Filtra livros pelo gênero informado
            case 'filtrarPorGenero': 
                resultados.push(biblioteca.filtrarPorGenero(dadosAtuais));
                break;

            // Marca o livro como lido após validar sua existência e avaliação
            case 'marcarComoLido':
                try {
                    biblioteca.marcarComoLido(dadosAtuais);
                    resultados.push("Livro marcado como lido!");
                } catch (error) {
                    resultados.push(error.message);
                }

                break;

            default:
                resultados.push("Ação inválida!");
                break;
        }
    }

    return resultados;
}
