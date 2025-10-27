const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (!authHeader) return res.status(401).json({ message: 'Token não fornecido' });

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({ message: 'Formato de token inválido' });
    }

    const token = parts[1];
    const secret = process.env.JWT_SECRET || 'secret';
    const decoded = jwt.verify(token, secret);

    // decoded deve conter id e tipo. Ajuste conforme payload do seu auth
    req.usuario = {
      id: decoded.id ?? decoded.userId ?? decoded.user?.id,
      tipo: decoded.tipo ?? decoded.user?.tipo
    };

    if (!req.usuario.id) {
      return res.status(401).json({ message: 'Token inválido (payload)' });
    }

    next();
  } catch (err) {
    console.error('authMiddleware:', err.message || err);
    return res.status(401).json({ message: 'Token inválido' });
  }
};