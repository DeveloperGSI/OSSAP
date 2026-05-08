// config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Aquí le decimos que lea la variable MONGO_URI de tu archivo .env
        await mongoose.connect(process.env.MONGO_URI);
        
        console.log('🔥 MongoDB Conectado Exitosamente');
    } catch (error) {
        console.error('❌ Error de conexión a MongoDB:', error.message);
        // Si falla, detenemos el servidor para no trabajar en falso
        process.exit(1); 
    }
};

module.exports = connectDB;