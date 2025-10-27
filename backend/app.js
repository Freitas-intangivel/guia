

// filepath: 
// ...existing code...
const express = require('express');
const app = express();
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const alunoRoutes = require('./routes/alunoRoutes');
const professorRoutes = require('./routes/professorRoutes');
const empresaRoutes = require('./routes/empresaRoutes');
const authMiddleware = require('./middleware/authMiddleware');

app.use(express.json());
app.use(cors());

app.use('/auth', authRoutes);
app.use('/aluno', authMiddleware, alunoRoutes);
app.use('/professor', authMiddleware, professorRoutes);
app.use('/empresa', authMiddleware, empresaRoutes);

module.exports = app;
// ...existing code...