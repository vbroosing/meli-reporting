class Database {
    constructor() {
        // Magia del Singleton: Si ya existe una instancia, devuelve la misma.
        if (Database.instance) {
            return Database.instance;
        }
        
        this.connection = null;
        Database.instance = this;
    }

    async connect() {
        try {
            if (this.connection) {
                console.log('Ya existe una conexión a la base de datos.');
                return this.connection;
            }

            // TODO: Aquí irá tu lógica de conexión real (ej: mongoose.connect)
            console.log('Conectando a la base de datos...');
            this.connection = "CONEXION_ESTABLECIDA_MOCK"; 
            
            console.log('Conexión exitosa a la base de datos.');
            return this.connection;
        } catch (error) {
            console.error('Error conectando a la base de datos:', error.message);
            throw error;
        }
    }
}

// Exportamos una única instancia ya creada
module.exports = new Database();