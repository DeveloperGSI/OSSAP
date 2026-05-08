// En tu archivo de rutas
const { chatWithGemini } = require('../controllers/chatController');

// Ruta POST para chatear
// /api/chat
router.post('/chat', chatWithGemini); 

// (Recuerda exportar el router si creaste archivo nuevo)