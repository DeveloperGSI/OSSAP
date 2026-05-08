const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// 1. IMPORTAMOS AL GUARDIA DE SEGURIDAD
const verifyToken = require('../middleware/validate-token');

// Rutas de Usuarios

// A. Obtener todos los usuarios (PROTEGIDA 🔒)
// El usuario debe mostrar su token para ver la lista
router.get('/', verifyToken, userController.getAllUsers);

// B. Eliminar usuario (PROTEGIDA 🔒)
// Solo alguien con token puede borrar gente
router.delete('/:id', verifyToken, userController.deleteUser);

// C. Actualizar usuario (PROTEGIDA 🔒)
router.put('/:id', verifyToken, userController.updateUser);

// D. Crear Usuario (PÚBLICA o PROTEGIDA?)
// Por ahora la dejamos PÚBLICA para que puedas crear el primer admin si se te borra todo.
// En el futuro, podrías poner 'verifyToken' aquí también para que solo Admins creen usuarios.
router.post('/register', userController.registerUser);
// ...
// Ruta para que el viajero vea su plan
router.get('/my-trip', verifyToken, userController.getMyPlan);
// ...

module.exports = router;