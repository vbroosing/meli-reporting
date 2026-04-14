const dotenv = require('dotenv');
dotenv.config(); // Carga las variables del archivo .env

// Esquema de configuración de la app
const settings = {
    server: {
        port: process.env.PORT || 8080,
    },
    mercadolibre: {
        baseUrl: process.env.MELI_API_URL || 'https://api.mercadolibre.com',
        // Aquí podrías agregar luego cosas como:
        // clientId: process.env.MELI_CLIENT_ID,
        // clientSecret: process.env.MELI_CLIENT_SECRET,
    },
    endpoints: {
        // Esquema de cómo se verán tus rutas base
        search: '/sites/MLA/search',
        categories: '/sites/MLA/categories'
    }
};

module.exports = settings;