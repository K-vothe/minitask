const express = require('express');
const { Pool } = require('pg');

const app = express();

const db = new Pool({
    user: 'postgres',
    password: process.env.DB_PASSWORD,
    host: 'localhost',
    database: 'minitask',
    port: 5432
});

app.use(express.json());
app.use(express.static('public'));

app.post('/tareas', async (req, res) => {
    const { nombre } = req.body;

    await db.query(
        'INSERT INTO tareas (nombre) VALUES ($1)',
        [nombre]    
    );

    res.status(201).json({ mensaje: 'Registrado' });
});

app.listen(3000, () => {
    console.log('Servidor iniciado');
});



