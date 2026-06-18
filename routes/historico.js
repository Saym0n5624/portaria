/**
 * routes/historico.js
 * Define as rotas HTTP para consulta do histórico de acessos.
 */

const express            = require('express');
const router             = express.Router();
const RegistroController = require('../controllers/RegistroController');

// Histórico completo ou filtrado por pessoa
router.get('/', RegistroController.historico);

module.exports = router;
