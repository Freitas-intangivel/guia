const express = require('express');
const router = express.Router();
const empresaController = require('../controllers/empresaController');
const authMiddleware = require('../middleware/authMiddleware');

// Rotas protegidas
router.get('/vagas', authMiddleware, empresaController.listarVagas);
router.post('/criar', authMiddleware, empresaController.criarVaga);
router.get('/vaga/:id/candidatos', authMiddleware, empresaController.verCandidatosVaga);

module.exports = router;