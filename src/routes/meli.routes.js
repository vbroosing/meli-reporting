// src/routes/meli.routes.js
const express = require('express');
const router = express.Router();
const meliController = require('../controllers/meli.controller');

// 1. Ruta para buscar productos (ej: GET /api/meli/search?q=celular)
router.get('/search', meliController.search);

// 2. Ruta para detalle de un ítem (ej: GET /api/meli/items/MLA123)
router.get('/items/:id', meliController.getDetails);

// 3. Ruta para obtener categorías (ej: GET /api/meli/categories)
router.get('/categories', meliController.getCategories);

module.exports = router;