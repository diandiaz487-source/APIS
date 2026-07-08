const express = require('express');
const pool = require('./db');

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3001;

app.get('/hola-mundo', (req, res) => {
  res.send('API de Usuarios funcionando');
});

// Obtener todos los usuarios
app.get('/usuarios', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM usuarios');
    res.json(resultado.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
