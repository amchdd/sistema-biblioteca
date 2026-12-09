const dadosBiblioteca = {
    livros: [
        {
            id: 1,
            titulo: "O Grande Gatsby",
            autor: "F. Scott Fitzgerald",
            ano: 1925,
            genero: "Ficção",
            lido: false,
            avaliacao: 0,
            emprestado: false,
            emprestadoPara: "",
            dataEmprestimo: ""
        }
    ],
    leitores: [
        {
            nome: "John Smith",
            generoFavorito: "Ficção"
        }
    ]
};

function gerenciarBiblioteca(acoes, dados) {
    const resultados = [];

    for (let i = 0; i < acoes.length; i++) {
        const acaoAtual = acoes[i];
        const dadosAtuais = dados[i];

        switch (acaoAtual) {
            case 'listarLivros':
                resultados.push(dadosBiblioteca.livros);
                break;

            case 'listarLeitores':
                resultados.push(dadosBiblioteca.leitores);
                break;

            // Cadastra um livro com os dados informados e inicializa seu estado
            case 'adicionarLivro': {
                const { titulo, autor, ano, genero } = dadosAtuais;

                const novoLivro = {
                    id: dadosBiblioteca.livros.length + 1,
                    titulo,
                    autor,
                    ano,
                    genero,
                    lido: false,
                    avaliacao: 0,
                    emprestado: false,
                    emprestadoPara: "",
                    dataEmprestimo: ""
                };

                dadosBiblioteca.livros.push(novoLivro);
                resultados.push("Livro adicionado com sucesso!");
                break;
            }

            // Busca de livros por título, ignorando maiúsculas e minúsculas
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

                if (!(avaliacao >= 1 && avaliacao <= 5)) {
                    resultados.push("Avaliação inválida! Avalie entre 1 e 5.");
                    break;
                }

                livro.lido = true;
                livro.avaliacao = avaliacao;

                resultados.push("Livro marcado como lido!");
                break;
            }

            default:
                resultados.push("Ação inválida!");
                break;
            }
        }

    return resultados;
}
