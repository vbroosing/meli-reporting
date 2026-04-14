// src/services/meli.service.js
const settings = require('../config/settings');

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
}

module.exports = new MeliService();