// src/app.js
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const meliRoutes = require('./routes/meli.routes');


const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json()); // Para que entienda JSON en el body
app.use(morgan('dev'));  // Loggea las peticiones en consola

// Rutas de la API
app.use('/api/meli', meliRoutes);

// Ruta base para comprobar estado
app.get('/', (req, res) => {
    res.json({ message: "Servidor Meli-Backend funcionando." });
});

module.exports = app;