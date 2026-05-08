const jwt = require('jsonwebtoken');

// Middleware para validar el token (Rutas protegidas)
const verifyToken = (req, res, next) => {
    // 1. Buscamos el token en el encabezado de la petición
    const token = req.header('auth-token');

    // 2. Si no hay token, denegamos el acceso
    if (!token) {
        return res.status(401).json({ message: "Acceso denegado. Falta el token." });
    }

    try {
        // 3. Verificamos si el token es real y no ha expirado
        // 'SECRET_KEY_OSSA' debe ser LA MISMA frase que usaste en authController.js
        const verified = jwt.verify(token, 'SECRET_KEY_OSSA');
        
        // 4. Si es válido, guardamos los datos del usuario en la petición y dejamos pasar
        req.user = verified;
        next(); // ¡Pase usted!
    } catch (error) {
        res.status(400).json({ message: "Token no válido o expirado." });
    }
};

module.exports = verifyToken;