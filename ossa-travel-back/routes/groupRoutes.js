const express = require('express');
const router = express.Router();
const groupController = require('../controllers/groupController');
const verifyToken = require('../middleware/validate-token'); // Seguridad ante todo

// Rutas (Prefijo será /api/groups)
router.post('/', verifyToken, groupController.createGroup);           // Crear grupo
router.get('/', verifyToken, groupController.getGroups);              // Ver grupos
router.put('/:groupId/assign', verifyToken, groupController.assignPlanToGroup); // Asignar Plan Masivo

module.exports = router;