// routes/chatRoutes.js
const express = require('express');
const router = express.Router();
const { chatWithGemini } = require('../controllers/chatController');

// Definimos la ruta POST '/' (que será /api/chat en el server.js)
router.post('/', chatWithGemini);

module.exports = router;