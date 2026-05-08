// backend/routes/footballRoutes.js
const express = require('express');
const router = express.Router();
const footballController = require('../controllers/footballController');

// Ruta principal para obtener todo lo del mundial
// Quedará en la URL: /api/football/worldcup
router.get('/worldcup', footballController.getWorldCupData);

module.exports = router;