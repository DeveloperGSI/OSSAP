// server.js CORREGIDO
require('dotenv').config();
const connectDB = require('./config/db');
const express = require('express');
const cors = require('cors'); 
const app = express();

// --- IMPORTACIÓN DE RUTAS ---
const authRoutes = require('./routes/authroutes.js');
const itineraryRoutes = require('./routes/itineraryroutes');
const userRoutes = require('./routes/userroutes');
const groupRoutes = require('./routes/groupRoutes');
const chatRoutes = require('./routes/chatRoutes'); // 🟢 1. IMPORTAR RUTAS DE CHAT
const footballRoutes = require('./routes/footballRoutes');

connectDB();

const port = 3000;

// --- MIDDLEWARES ---
app.use(cors({
  origin: true, 
  credentials: true,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  allowedHeaders: ['Content-Type', 'auth-token'] 
}));

app.use(express.json()); 

// --- RUTAS API ---
app.use('/api/auth', authRoutes);      
app.use('/api/plans', itineraryRoutes); 
app.use('/api/football', footballRoutes);
app.use('/api/users', userRoutes);      
app.use('/api/groups', groupRoutes)
 
// 🟢 2. USAR LA RUTA DEL CHAT
// Esto hace que cuando la app llame a /api/chat, entre aquí
app.use('/api/chat', chatRoutes); 

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('¡Backend funcionando correctamente!');
});

// --- INICIAR SERVIDOR ---
app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Servidor listo en http://localhost:${port}`);
});