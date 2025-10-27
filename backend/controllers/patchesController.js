const db = require('../config/db');

exports.listarPatches = async (req, res) => {
    try {
        console.log('Buscando patches...');
        
        const [patches] = await db.query(`
            SELECT p.*, GROUP_CONCAT(pn.nota SEPARATOR '||') as notas
            FROM patches p
            LEFT JOIN patch_notas pn ON p.id = pn.id_patch
            GROUP BY p.id
            ORDER BY p.data_lancamento DESC
        `);

        console.log('Patches encontrados:', patches.length);

        const patchesFormatados = patches.map(patch => ({
            ...patch,
            notas: patch.notas ? patch.notas.split('||') : []
        }));

        res.json(patchesFormatados);
    } catch (err) {
        console.error('Erro ao listar patches:', err);
        res.status(500).json({ message: 'Erro ao listar patches' });
    }
};