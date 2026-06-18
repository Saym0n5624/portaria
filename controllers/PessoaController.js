/**
 * controllers/PessoaController.js
 * Controller responsável por receber as requisições HTTP relacionadas
 * a pessoas, chamar o Model adequado e retornar a View correta.
 *
 * No padrão MVC, o Controller é o intermediário entre a View e o Model.
 */

const PessoaModel = require('../models/PessoaModel');

const PessoaController = {

    /**
     * GET /pessoas
     * Exibe a lista de todas as pessoas cadastradas.
     */
    index(req, res) {
        try {
            const pessoas = PessoaModel.listarTodas();
            res.render('pessoas/index', {
                titulo: 'Pessoas Cadastradas',
                pessoas,
                mensagem: req.query.msg   || null,
                erro:     req.query.erro  || null
            });
        } catch (err) {
            console.error('Erro ao listar pessoas:', err);
            res.status(500).render('erro', { mensagem: 'Erro ao carregar lista de pessoas.' });
        }
    },

    /**
     * GET /pessoas/novo
     * Exibe o formulário de cadastro de nova pessoa.
     */
    novo(req, res) {
        res.render('pessoas/form', {
            titulo:  'Cadastrar Pessoa',
            pessoa:  null,
            acao:    '/pessoas',
            metodo:  'POST',
            erro:    req.query.erro || null
        });
    },

    /**
     * POST /pessoas
     * Processa o cadastro de uma nova pessoa.
     */
    criar(req, res) {
        try {
            const { nome, documento, tipo_doc } = req.body;

            // Validação básica dos campos obrigatórios
            if (!nome || !nome.trim()) {
                return res.render('pessoas/form', {
                    titulo:  'Cadastrar Pessoa',
                    pessoa:  req.body,
                    acao:    '/pessoas',
                    metodo:  'POST',
                    erro:    'O nome é obrigatório.'
                });
            }

            if (!documento || !documento.trim()) {
                return res.render('pessoas/form', {
                    titulo:  'Cadastrar Pessoa',
                    pessoa:  req.body,
                    acao:    '/pessoas',
                    metodo:  'POST',
                    erro:    'O documento (CPF ou RG) é obrigatório.'
                });
            }

            // Verifica se o documento já está cadastrado
            const existente = PessoaModel.buscarPorDocumento(documento.trim());
            if (existente) {
                return res.render('pessoas/form', {
                    titulo:  'Cadastrar Pessoa',
                    pessoa:  req.body,
                    acao:    '/pessoas',
                    metodo:  'POST',
                    erro:    `Já existe uma pessoa cadastrada com este documento: ${existente.nome}.`
                });
            }

            PessoaModel.criar({
                nome:      nome.trim(),
                documento: documento.trim(),
                tipo_doc:  tipo_doc || 'CPF'
            });

            res.redirect('/pessoas?msg=Pessoa cadastrada com sucesso!');
        } catch (err) {
            console.error('Erro ao criar pessoa:', err);
            res.render('pessoas/form', {
                titulo:  'Cadastrar Pessoa',
                pessoa:  req.body,
                acao:    '/pessoas',
                metodo:  'POST',
                erro:    'Erro ao cadastrar pessoa. Tente novamente.'
            });
        }
    },

    /**
     * GET /pessoas/:id/editar
     * Exibe o formulário de edição de uma pessoa existente.
     */
    editar(req, res) {
        try {
            const pessoa = PessoaModel.buscarPorId(req.params.id);
            if (!pessoa) {
                return res.redirect('/pessoas?erro=Pessoa não encontrada.');
            }

            res.render('pessoas/form', {
                titulo:  'Editar Pessoa',
                pessoa,
                acao:    `/pessoas/${pessoa.id}`,
                metodo:  'PUT',
                erro:    null
            });
        } catch (err) {
            console.error('Erro ao buscar pessoa para edição:', err);
            res.redirect('/pessoas?erro=Erro ao carregar dados da pessoa.');
        }
    },

    /**
     * PUT /pessoas/:id
     * Processa a atualização dos dados de uma pessoa.
     */
    atualizar(req, res) {
        try {
            const { nome, documento, tipo_doc } = req.body;
            const id = req.params.id;

            if (!nome || !nome.trim() || !documento || !documento.trim()) {
                return res.render('pessoas/form', {
                    titulo:  'Editar Pessoa',
                    pessoa:  { ...req.body, id },
                    acao:    `/pessoas/${id}`,
                    metodo:  'PUT',
                    erro:    'Nome e documento são obrigatórios.'
                });
            }

            // Verifica se o documento pertence a outra pessoa
            const existente = PessoaModel.buscarPorDocumento(documento.trim());
            if (existente && existente.id != id) {
                return res.render('pessoas/form', {
                    titulo:  'Editar Pessoa',
                    pessoa:  { ...req.body, id },
                    acao:    `/pessoas/${id}`,
                    metodo:  'PUT',
                    erro:    `Este documento já está cadastrado para: ${existente.nome}.`
                });
            }

            PessoaModel.atualizar(id, {
                nome:      nome.trim(),
                documento: documento.trim(),
                tipo_doc:  tipo_doc || 'CPF'
            });

            res.redirect('/pessoas?msg=Dados atualizados com sucesso!');
        } catch (err) {
            console.error('Erro ao atualizar pessoa:', err);
            res.redirect(`/pessoas/${req.params.id}/editar?erro=Erro ao atualizar dados.`);
        }
    },

    /**
     * DELETE /pessoas/:id
     * Remove uma pessoa do sistema.
     */
    remover(req, res) {
        try {
            PessoaModel.remover(req.params.id);
            res.redirect('/pessoas?msg=Pessoa removida com sucesso.');
        } catch (err) {
            console.error('Erro ao remover pessoa:', err);
            res.redirect('/pessoas?erro=Erro ao remover pessoa.');
        }
    }

};

module.exports = PessoaController;
