require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('./src/routes');
const db = require('./src/db');

const app = express();
app.use(cors());
app.use(express.json());
app.use(routes);

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await db.query('SELECT 1');
    console.log(`Conectado ao banco '${process.env.DB_NAME}' com o usuário '${process.env.DB_USER}'.`);
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (err) {
    console.error('[ERRO DE CONEXÃO COM O BANCO DE DADOS]:');
    if (err.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error(`-> Usuário ou senha incorretos para '${process.env.DB_USER}'. Verifique o arquivo .env.`);
    } else {
      console.error('->', err.message);
    }
    process.exit(1);
  }
}

start();