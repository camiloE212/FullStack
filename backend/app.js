const express = require('express');
require('dotenv').config();
const cors = require('cors');
const pool = require('./src/config/db');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET','POST','PUT','DELETE']
}));

app.get('/', async (req, res) => {
    res.send('Servidor Node.js + Express + PostgreSQL ');

});

// Importar y usar rutas de usuarios

// 1. Importar el enrutador de usuarios
const rutas = require('./src/routes/index');

// 2. Usar el enrutador de usuarios con un prefijo de ruta
app.use('/api', rutas);

// 3. App listen en el puerrto definido
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});