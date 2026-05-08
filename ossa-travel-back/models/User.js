const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    assignedPlan: { type: String }, // Código del plan (Ej: "001")
    
    // NUEVO CAMPO 👇
    group: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Group', // Relación con el modelo de arriba
        default: null 
    },
    
    role: { type: String, default: 'user' },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);