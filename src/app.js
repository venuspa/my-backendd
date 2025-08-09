// src/app.js
const express = require('express');
const app = express();

app.get('/api/add', (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    return res.status(400).send('Parâmetros inválidos');
  }
  return res.send(String(a + b));
});

module.exports = app;

// Se rodar standalone: `node src/server.js` (vamos criar já)
