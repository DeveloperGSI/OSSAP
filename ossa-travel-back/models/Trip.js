const mongoose = require('mongoose');

// 1. Esquema para los Vuelos (Itinerario Aéreo)
const flightSchema = new mongoose.Schema({
    flightNumber: { type: String }, // Ej: AM 709
    date: { type: String },         // Ej: 22 Jun-26
    route: { type: String },        // Ej: Bogotá - Ciudad de México
    time: { type: String }          // Ej: 0105 - 0445
});

// 2. Esquema para las actividades (Relajado y optimizado para el Mundial)
const activitySchema = new mongoose.Schema({
    type: { 
        type: String, 
        default: 'actividad' 
    },
    title: { type: String, required: true },
    date: { type: String }, 
    time: { type: String }, 
    location: String,
    description: String
});

// 3. Esquema Principal (El Plan)
const tripSchema = new mongoose.Schema({
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    mainLocation: { type: String, default: '' },
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    
    // 🟢 NUEVO: Lista de Vuelos
    flightItinerary: [flightSchema],
    
    // Lista de actividades
    activities: [activitySchema]
}, { timestamps: true });

module.exports = mongoose.model('Trip', tripSchema);