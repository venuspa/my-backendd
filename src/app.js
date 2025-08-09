// src/app.js (trecho novo)
const express = require('express');
const app = express();
app.use(express.json());

const { pool } = require('./db');

// ... sua rota /api/add já existente ...

// POST /users { name, email } -> cria usuário
app.post('/users', async (req, res) => {
  try {
    const { name, email } = req.body || {};
    if (!name || !email) return res.status(400).json({ error: 'name e email são obrigatórios' });
    const { rows } = await pool.query('INSERT INTO users(name, email) VALUES ($1, $2) RETURNING id, name, email', [name, email]);
    return res.status(201).json(rows[0]);
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ error: 'email já cadastrado' });
    return res.status(500).json({ error: e.message });
  }
});

// GET /users -> lista
app.get('/users', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT id, name, email FROM users ORDER BY id ASC');
    return res.json(rows);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

module.exports = app;

