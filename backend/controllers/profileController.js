const db = require('../config/db');

exports.getProfile = async (req, res) => {
  try {
    const id = req.usuario.id;
    const [rows] = await db.query(`
      SELECT id, nome, email, foto, curriculo, descricao,
             telefone, cidade, instituicao, ra_rga, rs, cnpj, tipo
      FROM usuarios 
      WHERE id = ?
    `, [id]);

    if (!rows.length) {
      return res.status(404).json({ message: 'Perfil não encontrado' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    res.status(500).json({ message: 'Erro ao buscar perfil' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const id = req.usuario.id;
    const tipo = req.usuario.tipo;
    const { nome, telefone, cidade, descricao, instituicao, ra_rga, rs, cnpj } = req.body;

    let updateFields = {
      nome,
      telefone,
      cidade,
      descricao
    };

    // Adiciona campos específicos baseado no tipo de usuário
    if (tipo === 'aluno') {
      updateFields = { ...updateFields, instituicao, ra_rga };
    } else if (tipo === 'professor') {
      updateFields = { ...updateFields, instituicao, rs };
    } else if (tipo === 'empresa') {
      updateFields = { ...updateFields, cnpj };
    }

    // Remove campos undefined
    Object.keys(updateFields).forEach(key => 
      updateFields[key] === undefined && delete updateFields[key]
    );

    if (Object.keys(updateFields).length === 0) {
      return res.status(400).json({ message: 'Nenhum campo para atualizar' });
    }

    const query = `
      UPDATE usuarios 
      SET ${Object.keys(updateFields).map(key => `${key} = ?`).join(', ')}
      WHERE id = ?
    `;

    await db.query(query, [...Object.values(updateFields), id]);
    res.json({ message: 'Perfil atualizado com sucesso' });
  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    res.status(500).json({ message: 'Erro ao atualizar perfil' });
  }
};

exports.getAlunoProfile = async (req, res) => {
  try {
    const alunoId = req.params.id;
    const requesterId = req.usuario.id;
    const requesterTipo = req.usuario.tipo;

    if (requesterTipo !== 'professor' && requesterTipo !== 'empresa') {
      return res.status(403).json({ message: 'Acesso não autorizado' });
    }

    const [alunos] = await db.query(`
      SELECT 
        u.id, u.nome, u.email, u.foto, u.curriculo, u.descricao,
        u.telefone, u.cidade, u.instituicao, u.ra_rga
      FROM usuarios u
      INNER JOIN candidaturas c ON c.id_aluno = u.id
      INNER JOIN oportunidades o ON c.id_oportunidade = o.id
      WHERE u.id = ? AND o.criado_por = ? AND u.tipo = 'aluno'
      LIMIT 1
    `, [alunoId, requesterId]);

    if (alunos.length === 0) {
      return res.status(404).json({ message: 'Aluno não encontrado ou não se candidatou' });
    }

    res.json(alunos[0]);
  } catch (error) {
    console.error('Erro ao buscar perfil do aluno:', error);
    res.status(500).json({ message: 'Erro ao buscar perfil do aluno' });
  }
};