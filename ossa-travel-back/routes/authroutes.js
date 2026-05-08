const express = require('express');
const router = express.Router();
const authController = require('../controllers/authcontroller');

// OJO AQUÍ: Solo ponemos '/login'.
// Como en server.js ya pusimos '/api/auth', la ruta final será automática:
// /api/auth + /login = /api/auth/login

router.post('/login', authController.loginUser);

module.exports = router;