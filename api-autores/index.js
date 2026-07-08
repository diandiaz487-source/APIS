const express = require('express');
const pool = require('./db');

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3002;

app.get('/hola-mundo', (req, res) => {
  res.send('API de Autores funcionando');
});

// Obtener todos
app.get('/autores', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM autores');
    res.json(resultado.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener por ID
app.get('/autores/:id', async (req, res) => {
  try {
    const resultado = await pool.query(
      'SELECT * FROM autores WHERE id=$1',
      [req.params.id]
    );
    res.json(resultado.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Insertar
app.post('/autores', async (req, res) => {

const { nombre, apellido, pais } = req.body;

try {

const resultado = await pool.query(

`INSERT INTO autores(nombre,apellido,pais)
VALUES($1,$2,$3)
RETURNING *`,

[nombre,apellido,pais]

);

res.json(resultado.rows[0]);

} catch(err){

res.status(500).json({error:err.message});

}

});

// Actualizar

app.put('/autores/:id', async(req,res)=>{

const {nombre,apellido,pais}=req.body;

try{

const resultado=await pool.query(

`UPDATE autores
SET nombre=$1,
apellido=$2,
pais=$3
WHERE id=$4
RETURNING *`,

[nombre,apellido,pais,req.params.id]

);

res.json(resultado.rows[0]);

}catch(err){

res.status(500).json({error:err.message});

}

});

// Eliminar

app.delete('/autores/:id', async(req,res)=>{

try{

await pool.query(
'DELETE FROM autores WHERE id=$1',
[req.params.id]
);

res.json({mensaje:"Autor eliminado"});

}catch(err){

res.status(500).json({error:err.message});

}

});

app.listen(PORT, () => {
console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
