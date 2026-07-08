const express = require('express');
const pool = require('./db');

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3003;

// Ruta de prueba
app.get('/hola-mundo', (req, res) => {
  res.send('API de Libros funcionando');
});

// Obtener todos los libros
app.get('/libros', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM libros ORDER BY id');
    res.json(resultado.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener libro por ID
app.get('/libros/:id', async (req, res) => {
  try {
    const resultado = await pool.query(
      'SELECT * FROM libros WHERE id = $1',
      [req.params.id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: 'Libro no encontrado' });
    }

    res.json(resultado.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Agregar libro
app.post('/libros', async (req, res) => {
  const { titulo, isbn, anio, cantidad, autor_id } = req.body;

  try {
    const resultado = await pool.query(
      `INSERT INTO libros (titulo, isbn, anio, cantidad, autor_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [titulo, isbn, anio, cantidad, autor_id]
    );

    res.status(201).json(resultado.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar libro
app.put('/libros/:id', async (req, res) => {
  const { titulo, isbn, anio, cantidad, autor_id } = req.body;

  try {
    const resultado = await pool.query(
      `UPDATE libros
       SET titulo=$1,
           isbn=$2,
           anio=$3,
           cantidad=$4,
           autor_id=$5
       WHERE id=$6
       RETURNING *`,
      [titulo, isbn, anio, cantidad, autor_id, req.params.id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: 'Libro no encontrado' });
    }

    res.json(resultado.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar libro
app.delete('/libros/:id', async (req, res) => {
  try {
    const resultado = await pool.query(
      'DELETE FROM libros WHERE id=$1 RETURNING *',
      [req.params.id]
    );

    if (resultado.rows.length === 0) {
      return res.status(404).json({ mensaje: 'Libro no encontrado' });
    }

    res.json({ mensaje: 'Libro eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
