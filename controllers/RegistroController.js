/**
 * controllers/RegistroController.js
 * Controller responsável por receber as requisições HTTP relacionadas
 * aos registros de entrada e saída, e ao histórico de acessos.
 */

const RegistroModel = require('../models/RegistroModel');
const PessoaModel   = require('../models/PessoaModel');

const RegistroController = {

    /**
     * GET /
     * Página inicial: exibe o painel com estatísticas e status atual das pessoas.
     */
    dashboard(req, res) {
        try {
            const stats  = RegistroModel.estatisticas();
            const status = RegistroModel.statusAtualPessoas();

            res.render('dashboard', {
                titulo:    'Painel de Controle',
                stats,
                status,
                mensagem:  req.query.msg  || null,
                erro:      req.query.erro || null
            });
        } catch (err) {
            console.error('Erro no dashboard:', err);
            res.status(500).render('erro', { mensagem: 'Erro ao carregar o painel.' });
        }
    },

    /**
     * GET /acessos
     * Exibe a tela de registro de entrada e saída.
     * Lista todas as pessoas com seu status atual (dentro/fora).
     */
    telaAcessos(req, res) {
        try {
            const status = RegistroModel.statusAtualPessoas();

            res.render('acessos/index', {
                titulo:   'Registrar Entrada / Saída',
                status,
                mensagem: req.query.msg  || null,
                erro:     req.query.erro || null
            });
        } catch (err) {
            console.error('Erro ao carregar tela de acessos:', err);
            res.status(500).render('erro', { mensagem: 'Erro ao carregar tela de acessos.' });
        }
    },

    /**
     * POST /acessos/entrada
     * Registra a entrada de uma pessoa.
     * Body: { pessoa_id, observacao }
     */
    registrarEntrada(req, res) {
        try {
            const { pessoa_id, observacao } = req.body;

            if (!pessoa_id) {
                return res.redirect('/acessos?erro=Selecione uma pessoa.');
            }

            const resultado = RegistroModel.registrarEntrada(
                parseInt(pessoa_id),
                observacao || null
            );

            if (resultado.sucesso) {
                res.redirect(`/acessos?msg=${encodeURIComponent(resultado.mensagem)}`);
            } else {
                res.redirect(`/acessos?erro=${encodeURIComponent(resultado.mensagem)}`);
            }
        } catch (err) {
            console.error('Erro ao registrar entrada:', err);
            res.redirect('/acessos?erro=Erro interno ao registrar entrada.');
        }
    },

    /**
     * POST /acessos/saida
     * Registra a saída de uma pessoa.
     * Body: { pessoa_id, observacao }
     */
    registrarSaida(req, res) {
        try {
            const { pessoa_id, observacao } = req.body;

            if (!pessoa_id) {
                return res.redirect('/acessos?erro=Selecione uma pessoa.');
            }

            const resultado = RegistroModel.registrarSaida(
                parseInt(pessoa_id),
                observacao || null
            );

            if (resultado.sucesso) {
                res.redirect(`/acessos?msg=${encodeURIComponent(resultado.mensagem)}`);
            } else {
                res.redirect(`/acessos?erro=${encodeURIComponent(resultado.mensagem)}`);
            }
        } catch (err) {
            console.error('Erro ao registrar saída:', err);
            res.redirect('/acessos?erro=Erro interno ao registrar saída.');
        }
    },

    /**
     * GET /historico
     * Exibe o histórico completo de todos os acessos.
     * Aceita filtro por pessoa via query string: ?pessoa_id=X
     */
    historico(req, res) {
        try {
            const { pessoa_id } = req.query;
            const pessoas = PessoaModel.listarTodas();

            let registros;
            let pessoaSelecionada = null;

            if (pessoa_id) {
                registros        = RegistroModel.listarPorPessoa(parseInt(pessoa_id));
                pessoaSelecionada = PessoaModel.buscarPorId(parseInt(pessoa_id));
            } else {
                registros = RegistroModel.listarTodos();
            }

            res.render('historico/index', {
                titulo:           'Histórico de Acessos',
                registros,
                pessoas,
                pessoaSelecionada,
                pessoaFiltro:     pessoa_id || '',
                mensagem:         req.query.msg  || null,
                erro:             req.query.erro || null
            });
        } catch (err) {
            console.error('Erro ao carregar histórico:', err);
            res.status(500).render('erro', { mensagem: 'Erro ao carregar histórico.' });
        }
    }

};

module.exports = RegistroController;
