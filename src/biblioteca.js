import { Livro } from './livro.js';
import { Leitor } from './leitor.js';

// Mantém a sequência de IDs independente do tamanho do acervo,
// evitando identificadores duplicados após remoções
let proximoIdLivro = 1;

// Inicializa o acervo e os leitores com dados de exemplo
const dadosBiblioteca = {
    livros: [
        new Livro(proximoIdLivro++, "O Grande Gatsby", "F. Scott Fitzgerald", 1925, "Ficção")
    ],
    leitores: [
        new Leitor("John Smith", "Ficção")
    ]
};

function gerenciarBiblioteca(acoes, dados) {
    const resultados = [];

    for (let i = 0; i < acoes.length; i++) {
        const acaoAtual = acoes[i];
        const dadosAtuais = dados[i];

        switch (acaoAtual) {
            // Retorna todos os livros cadastrados
            case 'listarLivros':
                resultados.push(dadosBiblioteca.livros);
                break;

            // Retorna todos os leitores cadastrados
            case 'listarLeitores':
                resultados.push(dadosBiblioteca.leitores);
                break;

            // Instancia um novo livro e o adiciona ao acervo
            case 'adicionarLivro': {
                const { titulo, autor, ano, genero } = dadosAtuais;

                const novoLivro = new Livro(
                    proximoIdLivro++,
                    titulo,
                    autor,
                    ano,
                    genero
                );

                dadosBiblioteca.livros.push(novoLivro);
                resultados.push("Livro adicionado com sucesso!");
                break;
            }

            // Localiza o livro por ID e delega a validação e atualização à instância
            case 'buscarPorTitulo': {
                const termo = dadosAtuais.toLowerCase();

                const resultadosFiltrados = dadosBiblioteca.livros.filter(
                    livro => livro.titulo.toLowerCase().includes(termo)
                );

                resultados.push(resultadosFiltrados);
                break;
            }

            // Filtra livros pelo gênero informado
            case 'filtrarPorGenero': {
                const resultadosFiltrados = dadosBiblioteca.livros.filter(
                    livro => livro.genero.includes(dadosAtuais)
                );

                resultados.push(resultadosFiltrados);
                break;
            }

            // Marca o livro como lido após validar sua existência e avaliação
            case 'marcarComoLido': {
                const { idLivro, avaliacao } = dadosAtuais;

                const livro = dadosBiblioteca.livros.find(
                    livro => livro.id === idLivro
                );

                if (!livro) {
                    resultados.push("Livro não encontrado!");
                    break;
                }

                try {
                    livro.marcarComoLido(avaliacao);
                    resultados.push("Livro marcado como lido!");
                } catch (error) {
                    resultados.push(error.message);
                }

                break;
            }

            default:
                resultados.push("Ação inválida!");
                break;
        }
    }

    return resultados;
}