const db = require('../config/db');

exports.listarVagas = async (req, res) => {
  try {
    const id_empresa = req.usuario.id;
    const [vagas] = await db.query(`
      SELECT id, titulo, descricao, data, beneficios, remuneracao, criado_em
      FROM oportunidades 
      WHERE criado_por = ? AND tipo = 'emprego'
      ORDER BY criado_em DESC
    `, [id_empresa]);
    
    res.json(vagas);
  } catch (err) {
    console.error('Erro ao listar vagas:', err);
    res.status(500).json({ message: 'Erro ao carregar vagas' });
  }
};


exports.criarVaga = async (req, res) => {
  try {
    const id_empresa = req.usuario.id;
    const { titulo, descricao, data, beneficios, remuneracao, cidade } = req.body;

    const [result] = await db.query(`
      INSERT INTO oportunidades 
      (titulo, descricao, data, beneficios, remuneracao, cidade, tipo, criado_por)
      VALUES (?, ?, ?, ?, ?, ?, 'emprego', ?)
    `, [titulo, descricao, data, beneficios, remuneracao, cidade, id_empresa]);

    res.status(201).json({ 
      message: 'Vaga criada com sucesso',
      id: result.insertId 
    });
  } catch (err) {
    console.error('Erro ao criar vaga:', err);
    res.status(500).json({ message: 'Erro ao criar vaga' });
  }
};

exports.verCandidatosVaga = async (req, res) => {
  try {
    const id_empresa = req.usuario.id;
    const id_vaga = req.params.id;

    const [candidatos] = await db.query(`
      SELECT 
        u.id as id_aluno,
        u.nome,
        u.email,
        c.criado_em
      FROM candidaturas c
      JOIN usuarios u ON c.id_aluno = u.id
      JOIN oportunidades o ON c.id_oportunidade = o.id
      WHERE o.id = ? AND o.criado_por = ? AND o.tipo = 'emprego'
      ORDER BY c.criado_em DESC
    `, [id_vaga, id_empresa]);
    
    res.json(candidatos);
  } catch (err) {
    console.error('Erro ao listar candidatos:', err);
    res.status(500).json({ message: 'Erro ao carregar candidatos' });
  }
};