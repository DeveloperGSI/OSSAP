// seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Trip = require('./models/Trip'); // Importamos el nuevo modelo
const connectDB = require('./config/db');

const importData = async () => {
  try {
    await connectDB();
    // 1. Limpiar la base de datos (Borrar todo lo viejo)
    await User.deleteMany();
    await Trip.deleteMany();
    console.log('🗑️  Datos anteriores eliminados...');

    // 2. Crear el Usuario
    const user = await User.create({
      name: "Viajero Ossa",
      email: "demo@ossa.com",
      password: "123456",
      role: "user",

      phone: "+57 300 123 4567"
    });
    console.log('✅ Usuario creado:', user.name);

    // 3. Crear el Viaje vinculado a ese usuario
    const trip = await Trip.create({
        user: user._id, // <--- AQUÍ HACEMOS LA CONEXIÓN MÁGICA
        destination: "Toronto, Canadá 🇨🇦",
        dates: "15 Nov 2026 - 22 Nov 2026",
        budget: "$2.5k",
        stats: {
            days: 7,
            activities: 12,
            cities: 5
        },
        itinerary: [
            {
                dayNumber: 1,
                title: "Día 1 - Llegada y Centro",
                date: "Viernes, 15 de Noviembre",
                timeline: [
                    {
                        time: "09:00 AM",
                        title: "✈️ Llegada al Aeropuerto",
                        location: "Toronto Pearson International",
                        description: "Recogida de equipaje y traslado al hotel. Tu conductor te espera en la puerta 4.",
                        type: "flight"
                    },
                    {
                        time: "11:00 AM",
                        title: "🏨 Check-in Hotel",
                        location: "Fairmont Royal York",
                        description: "Check-in y tiempo libre para descansar.",
                        type: "hotel"
                    },
                    {
                        time: "02:00 PM",
                        title: "🗼 Visita CN Tower",
                        location: "290 Bremner Blvd",
                        description: "Subida a la torre más icónica. Incluye EdgeWalk.",
                        type: "activity"
                    }
                ]
            },
            {
                dayNumber: 2,
                title: "Día 2 - Día de Partido",
                date: "Sábado, 16 de Noviembre",
                timeline: [
                    {
                        time: "10:00 AM",
                        title: "🏟️ Previa Fan Fest",
                        location: "Distillery District",
                        description: "Encuentro con la hinchada.",
                        type: "activity"
                    },
                    {
                        time: "03:00 PM",
                        title: "⚽ COLOMBIA vs BRASIL",
                        location: "BMO Field",
                        description: "Fase de Grupos - Asientos: Zona VIP, Fila A, Sillas 12-14",
                        type: "match"
                    }
                ]
            }
        ]
    });

    console.log('✅ Viaje creado exitosamente para el usuario');
    console.log('✈️ Destino:', trip.destination);
    // ... (después de crear al usuario viajero) ...

    // 4. CREAR EL ADMINISTRADOR (JEFE)
    const admin = await User.create({
      name: "Administrador Ossa",
      email: "admin@ossa.com",
      password: "admin123", // Contraseña del jefe
      role: "admin",        // <--- ¡LA CLAVE ES ESTE ROL!
      phone: "+57 300 999 9999"
    });
    console.log('✅ ADMIN creado:', admin.email);

    // ... (aquí sigue el process.exit) ...

    process.exit();

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};
importData();
// ... dentro de handleLogin en login.jsx ...z