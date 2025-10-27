const db = require('../config/db');

exports.listarOportunidades = async (req, res) => {
  try {
    const id_professor = req.usuario.id;
    const [oportunidades] = await db.query(`
      SELECT id, titulo, descricao, data, beneficios, criado_em
      FROM oportunidades 
      WHERE criado_por = ? AND tipo = 'curso'
      ORDER BY criado_em DESC
    `, [id_professor]);
    
    res.json(oportunidades);
  } catch (err) {
    console.error('Erro ao listar oportunidades:', err);
    res.status(500).json({ message: 'Erro ao carregar oportunidades' });
  }
};

exports.listarCandidatosOportunidade = async (req, res) => {
  try {
    const id_oportunidade = req.params.id;
    const id_professor = req.usuario.id;

    const [candidatos] = await db.query(`
      SELECT 
        u.id,
        u.nome,
        u.email,
        c.criado_em as data_candidatura
      FROM candidaturas c
      JOIN usuarios u ON c.id_aluno = u.id
      JOIN oportunidades o ON c.id_oportunidade = o.id
      WHERE o.id = ? AND o.criado_por = ?
      ORDER BY c.criado_em DESC
    `, [id_oportunidade, id_professor]);

    res.json(candidatos);
  } catch (err) {
    console.error('Erro ao listar candidatos:', err);
    res.status(500).json({ message: 'Erro ao carregar candidatos' });
  }
};


exports.criarCurso = async (req, res) => {
  try {
    const id_professor = req.usuario.id;
    const { titulo, descricao, data, beneficios, cidade } = req.body;

    const [result] = await db.query(`
      INSERT INTO oportunidades 
      (titulo, descricao, data, beneficios, cidade, tipo, criado_por)
      VALUES (?, ?, ?, ?, ?, 'curso', ?)
    `, [titulo, descricao, data, beneficios, cidade, id_professor]);

    res.status(201).json({ 
      message: 'Curso criado com sucesso',
      id: result.insertId 
    });
  } catch (err) {
    console.error('Erro ao criar curso:', err);
    res.status(500).json({ message: 'Erro ao criar curso' });
  }
};