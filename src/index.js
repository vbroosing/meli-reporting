// src/index.js
const app = require('./app');
const settings = require('./config/settings');

const PORT = settings.server.port;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(` URL Base de MercadoLibre configurada: ${settings.mercadolibre.baseUrl}`);
});