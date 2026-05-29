require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: {
        rejectUnauthorized: false
    }
});

app.get('/mensagens', async (req, res) => {
    try {

        const result = await pool.query(`
            SELECT * 
            FROM mensagens
            ORDER BY timestamp DESC
        `);

        res.json(result.rows);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            erro: 'Erro ao buscar mensagens'
        });
    }
});

app.listen(3001, () => {
    console.log('Servidor rodando na porta 3001');
});

