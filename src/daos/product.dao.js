const ProductModel = require('../models/product.model');
// Aquí también importarías el driver de tu DB cuando lo tengas

class ProductDAO {
    async save(productData) {
        // 1. Instanciamos el modelo para validar/dar formato a la data
        const newProduct = new ProductModel(productData);
        
        // 2. TODO: Aquí harías el "INSERT INTO" o "Model.create()" real
        console.log(`[DAO] Guardando en DB el producto: ${newProduct.title}`);
        
        return newProduct;
    }

    async findById(id) {
        // TODO: Aquí harías el "SELECT * WHERE id=" o "Model.findById()"
        console.log(`[DAO] Buscando producto con ID: ${id}`);
        return null; // Simulando que aún no hay datos
    }
}

module.exports = new ProductDAO();