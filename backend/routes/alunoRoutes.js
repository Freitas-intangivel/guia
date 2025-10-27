const express = require('express');
const router = express.Router();
const alunoController = require('../controllers/alunoController');
const authMiddleware = require('../middleware/authMiddleware');

// Validação para garantir que os handlers existem
if (!alunoController.verOportunidades || typeof alunoController.verOportunidades !== 'function') {
    throw new Error('alunoController.verOportunidades não é uma função');
}

if (!alunoController.candidatar || typeof alunoController.candidatar !== 'function') {
    throw new Error('alunoController.candidatar não é uma função');
}

// Rotas
router.get('/oportunidades', authMiddleware, alunoController.verOportunidades);
router.post('/candidatar', authMiddleware, alunoController.candidatar);

module.exports = router;