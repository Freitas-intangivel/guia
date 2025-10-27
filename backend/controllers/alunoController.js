const db = require('../config/db');

exports.verOportunidades = async (req, res) => {
    try {
        console.log('alunoController.verOportunidades: buscando oportunidades');
        
        const [results] = await db.query(`
            SELECT 
                o.id,
                o.titulo,
                o.descricao,
                o.data,
                o.beneficios,
                o.remuneracao,
                o.tipo,
                o.criado_em,
                o.cidade,
                u.nome as criador_nome
            FROM oportunidades o
            LEFT JOIN usuarios u ON o.criado_por = u.id
            ORDER BY o.criado_em DESC
        `);

        console.log(`alunoController.verOportunidades: encontradas ${results.length} oportunidades`);
        
        return res.json(results);
    } catch (err) {
        console.error('Erro ao buscar oportunidades:', err);
        res.status(500).json({ message: 'Erro interno ao buscar oportunidades' });
    }
};

exports.candidatar = async (req, res) => {
    try {
        const id_aluno = req.usuario.id;
        const { id_oportunidade } = req.body;

        if (!id_oportunidade) {
            return res.status(400).json({ message: 'ID da oportunidade não fornecido' });
        }

        // Verifica se já existe candidatura
        const [existente] = await db.query(
            'SELECT id FROM candidaturas WHERE id_aluno = ? AND id_oportunidade = ?',
            [id_aluno, id_oportunidade]
        );

        if (existente.length > 0) {
            return res.status(400).json({ message: 'Você já se candidatou a esta oportunidade' });
        }

        // Insere nova candidatura
        await db.query(
            'INSERT INTO candidaturas (id_aluno, id_oportunidade) VALUES (?, ?)',
            [id_aluno, id_oportunidade]
        );

        res.status(201).json({ message: 'Candidatura realizada com sucesso' });
    } catch (err) {
        console.error('Erro ao realizar candidatura:', err);
        res.status(500).json({ message: 'Erro interno ao realizar candidatura' });
    }
};