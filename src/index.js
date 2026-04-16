// src/index.js
const app = require('./app');
const settings = require('./config/settings');
const db = require('./database/connection');

const PORT = settings.server.port;

const startServer = async () => {
    try {
        // 1. Conectamos a la DB antes de levantar el servidor
        await db.connect();

        // 2. Levantamos Express
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
            console.log(`URL Base de MercadoLibre configurada: ${settings.mercadolibre.baseUrl}`);
        });
    } catch (error) {
        console.error("No se pudo iniciar la aplicación:", error);
        process.exit(1);
    }
};

startServer();