// src/controllers/meli.controller.js
const meliService = require('../services/meli.service');

const search = async (req, res) => {
    try {
        const query = req.query.q; // ej: /api/meli/search?q=ipod
        const data = await meliService.searchProducts(query);
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getDetails = async (req, res) => {
    try {
        const id = req.params.id; // ej: /api/meli/items/MLA12345
        const data = await meliService.getProductDetails(id);
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getCategories = async (req, res) => {
    try {
        const data = await meliService.getCategories();
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    search,
    getDetails,
    getCategories
};