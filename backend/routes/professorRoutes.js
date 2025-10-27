// ...existing code...
const express = require('express');
const router = express.Router();
const professorController = require('../controllers/professorController');

// Rotas que correspondem às funções exportadas em controllers/professorController.js
router.post('/criar', professorController.criarCurso);
router.get('/oportunidades', professorController.listarOportunidades);
router.get('/oportunidade/:id/candidatos', professorController.listarCandidatosOportunidade);

module.exports = router;
// ...existing code...