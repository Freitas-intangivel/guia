const mysql = require('mysql2');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const promisePool = pool.promise();

// Teste inicial de conexão
promisePool.query('SELECT 1')
  .then(() => {
    console.log('📦 Conexão com MySQL estabelecida com sucesso!');
    console.log(`📄 Banco de dados: ${process.env.DB_NAME}`);
  })
  .catch((err) => {
    console.error('❌ Erro ao conectar ao MySQL:', err);
    process.exit(1);
  });

module.exports = promisePool;