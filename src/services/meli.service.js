// src/services/meli.service.js
const settings = require('../config/settings');
const productDao = require('../daos/product.dao');

class MeliService {
    async searchProducts(query) {
        // TODO: Aquí harás el fetch() o axios() a la API de Meli usando settings.mercadolibre.baseUrl
        // Ejemplo comentado: 
        // const response = await fetch(`${settings.mercadolibre.baseUrl}/sites/MLA/search?q=${query}`);
        // return await response.json();
        
        return { message: "Servicio de búsqueda listo para implementar", query_received: query };
    }

    async getProductDetails(id) {
        // TODO: Lógica para buscar el detalle de un producto por ID
        
        return { message: "Servicio de detalle listo para implementar", id_received: id };
    }

    async getCategories() {
        // TODO: Lógica para obtener el listado de categorías
        
        return { message: "Servicio de categorías listo para implementar" };
    }

    async getProductDetails(id) {
        // Ejemplo de uso: 
        // 1. Primero podríamos buscar si ya tenemos el producto en nuestra DB
        const existingProduct = await productDao.findById(id);
        
        if (existingProduct) {
            return { source: 'database', data: existingProduct };
        }

        // 2. Si no está en la DB, lo vamos a buscar a la API de Meli (TODO)
        const mockMeliData = { id, title: "Producto desde Meli", price: 1000 };
        
        // 3. Y lo guardamos en nuestra DB usando el DAO para la próxima vez
        await productDao.save(mockMeliData);

        return { source: 'api_meli', data: mockMeliData };
    }
}

module.exports = new MeliService();