const db = require('../config/db');

exports.listAll = async () => {
  const [rows] = await db.query('SELECT * FROM oportunidades ORDER BY criado_em DESC');
  return rows;
};

exports.create = async (data) => {
  const { titulo, descricao, dataEvento, beneficios, remuneracao, tipo, criado_por } = data;
  const [result] = await db.query(
    'INSERT INTO oportunidades (titulo, descricao, `data`, beneficios, remuneracao, tipo, criado_por) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [titulo, descricao, dataEvento || null, beneficios || null, remuneracao || null, tipo, criado_por]
  );
  return result.insertId;
};