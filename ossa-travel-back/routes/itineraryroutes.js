const express = require('express');
const router = express.Router();
const itineraryController = require('../controllers/itinerarycontroller'); 
const verifyToken = require('../middleware/validate-token');

// --- RUTAS DE PLANES ---

// 🟢 IMPORTANTE: Esta ruta debe ir ANTES de /:id
router.get('/my-trip', verifyToken, itineraryController.getMyTrip);

// Obtener todos los planes
router.get('/', verifyToken, itineraryController.getAllItineraries);

// 🟢 CORREGIDO: Crear un nuevo plan (Ahora escucha en /api/plans)
router.post('/', verifyToken, itineraryController.createItinerary);

// Obtener un plan por ID
router.get('/:id', verifyToken, itineraryController.getItineraryById);

// Actualizar un plan
router.put('/:id', verifyToken, itineraryController.updateItinerary);

// Eliminar un plan
router.delete('/:id', verifyToken, itineraryController.deleteItinerary);

// --- RUTAS DE ACTIVIDADES ---
router.post('/:id/activity', verifyToken, itineraryController.addActivity);
router.delete('/:id/activity/:activityId', verifyToken, itineraryController.deleteActivity);

module.exports = router;    