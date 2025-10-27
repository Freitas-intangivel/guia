const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '7d';

exports.register = async (req, res) => {
  try {
    const { nome, email, senha, tipo } = req.body;
    if (!email || !senha || !tipo) {
      return res.status(400).json({ message: 'Campos obrigatórios faltando' });
    }

    const [exist] = await db.query('SELECT id FROM usuarios WHERE email = ?', [email]);
    if (exist.length > 0) {
      return res.status(400).json({ message: 'Email já cadastrado' });
    }

    const hash = await bcrypt.hash(senha, 10);
    const [result] = await db.query(
      'INSERT INTO usuarios (nome, email, senha, tipo) VALUES (?, ?, ?, ?)',
      [nome || null, email, hash, tipo]
    );

    return res.status(201).json({ message: 'Usuário criado', id: result.insertId });
  } catch (err) {
    console.error('auth.register:', err);
    return res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body;
    if (!email || !senha) {
      return res.status(400).json({ message: 'Email e senha são obrigatórios' });
    }

    const [rows] = await db.query('SELECT id, nome, email, senha, tipo FROM usuarios WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    const user = rows[0];
    const match = await bcrypt.compare(senha, user.senha);
    if (!match) {
      return res.status(401).json({ message: 'Credenciais inválidas' });
    }

    const payload = { id: user.id, nome: user.nome, tipo: user.tipo };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES });

    return res.json({ token, tipo: user.tipo, nome: user.nome });
  } catch (err) {
    console.error('auth.login:', err);
    return res.status(500).json({ message: 'Erro interno no servidor' });
  }
};