const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

// Inicializa o express
const app = express();

// Middleware para logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    next();
});

// Importa rotas
const authRoutes = require('./routes/authRoutes');
const alunoRoutes = require('./routes/alunoRoutes');
const professorRoutes = require('./routes/professorRoutes');
const empresaRoutes = require('./routes/empresaRoutes');
const profileRoutes = require('./routes/profileRoutes');
const patchRoutes = require('./routes/patchRoutes');
const authMiddleware = require('./middleware/authMiddleware');

// Middlewares globais
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configura rotas
app.use('/login', authRoutes);
app.use('/auth', authRoutes);
app.use('/profile', profileRoutes);
app.use('/aluno', authMiddleware, alunoRoutes);
app.use('/professor', authMiddleware, professorRoutes);
app.use('/empresa', authMiddleware, empresaRoutes);
app.use('/patches', patchRoutes);

// Configura pasta estática
const staticPath = path.join(__dirname, '..', 'frontend', 'public');
app.use(express.static(staticPath));

// Rotas básicas
app.get('/ping', (req, res) => res.json({ ok: true }));
app.get('/', (req, res) => res.sendFile(path.join(staticPath, 'login.html')));

// Inicia o servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`📦 Servindo arquivos estáticos de: ${staticPath}`);
});