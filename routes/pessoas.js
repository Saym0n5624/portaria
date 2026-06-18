/**
 * routes/pessoas.js
 * Define as rotas HTTP relacionadas ao cadastro de pessoas.
 *
 * Padrão RESTful:
 *  GET    /pessoas           → listar todas
 *  GET    /pessoas/novo      → formulário de cadastro
 *  POST   /pessoas           → criar nova pessoa
 *  GET    /pessoas/:id/editar → formulário de edição
 *  PUT    /pessoas/:id       → atualizar pessoa
 *  DELETE /pessoas/:id       → remover pessoa
 */

const express          = require('express');
const router           = express.Router();
const PessoaController = require('../controllers/PessoaController');

// Listar todas as pessoas
router.get('/', PessoaController.index);

// Formulário de nova pessoa (deve vir antes de /:id para não conflitar)
router.get('/novo', PessoaController.novo);

// Criar nova pessoa
router.post('/', PessoaController.criar);

// Formulário de edição
router.get('/:id/editar', PessoaController.editar);

// Atualizar pessoa
router.put('/:id', PessoaController.atualizar);

// Remover pessoa
router.delete('/:id', PessoaController.remover);

module.exports = router;
