let dadosBiblioteca = {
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
    let resultados = [];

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

            case 'adicionarLivro': {
                const novoLivro = {
                    id: dadosBiblioteca.livros.length + 1,
                    titulo: dadosAtuais.titulo,
                    autor: dadosAtuais.autor,
                    ano: dadosAtuais.ano,
                    genero: dadosAtuais.genero,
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

            case 'buscarPorTitulo': {
                let resultadosBusca = [];

                for (const livro of dadosBiblioteca.livros) {
                    if (livro.titulo.toLowerCase().includes(dadosAtuais.toLowerCase())) {
                        resultadosBusca.push(livro);
                    }
                }

                resultados.push(resultadosBusca);
                break;
            }

            case 'filtrarPorGenero': {
                let resultadosFiltrados = [];

                for (const livro of dadosBiblioteca.livros) {
                    if (livro.genero.includes(dadosAtuais)) {
                        resultadosFiltrados.push(livro);
                    }
                }

                resultados.push(resultadosFiltrados);
                break;
            }

            case 'marcarComoLido': {
                const { idLivro, avaliacao } = dadosAtuais;
                let encontrado = false;

                for (const livro of dadosBiblioteca.livros) {
                    if (livro.id === idLivro) {
                        encontrado = true;

                        if (avaliacao >= 1 && avaliacao <= 5) {
                            livro.lido = true;
                            livro.avaliacao = avaliacao;
                            resultados.push("Livro marcado como lido!");
                        } else {
                            resultados.push("Avaliação inválida! Avalie entre 1 e 5.");
                        }

                        break;
                    }
                }

                if (!encontrado) {
                    resultados.push("Livro não encontrado!");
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
