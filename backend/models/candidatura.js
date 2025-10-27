const db = require('../config/db');

exports.create = async (id_aluno, id_oportunidade) => {
  const [result] = await db.query(
    'INSERT INTO candidaturas (id_aluno, id_oportunidade) VALUES (?, ?)',
    [id_aluno, id_oportunidade]
  );
  return result.insertId;
};

exports.listByOportunidade = async (id_oportunidade) => {
  const [rows] = await db.query(
    'SELECT u.* FROM candidaturas c JOIN usuarios u ON c.id_aluno = u.id WHERE c.id_oportunidade = ?',
    [id_oportunidade]
  );
  return rows;
};