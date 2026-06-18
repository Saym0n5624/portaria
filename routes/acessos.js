/**
 * routes/acessos.js
 * Define as rotas HTTP relacionadas ao registro de entrada/saída
 * e ao histórico de acessos.
 */

const express            = require('express');
const router             = express.Router();
const RegistroController = require('../controllers/RegistroController');

// Tela de entrada e saída
router.get('/', RegistroController.telaAcessos);

// Registrar entrada
router.post('/entrada', RegistroController.registrarEntrada);

// Registrar saída
router.post('/saida', RegistroController.registrarSaida);

module.exports = router;
