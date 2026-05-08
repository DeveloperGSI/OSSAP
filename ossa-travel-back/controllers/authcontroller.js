const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Buscar usuario
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Correo no registrado" });

        // 2. Verificar contraseña
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).json({ message: "Contraseña incorrecta" });

        // 3. (ELIMINADO) Ya no bloqueamos si no es admin. Todos pueden entrar.

        // 4. Generar Token
        const token = jwt.sign(
            { _id: user._id, role: user.role }, // Guardamos el rol aquí
            'SECRET_KEY_OSSA', 
            { expiresIn: '1d' }
        );

        res.header('auth-token', token).json({
            message: "Bienvenido",
            token: token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role, // El frontend usará esto
                assignedPlan: user.assignedPlan // Enviamos el código del plan al loguearse
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Error en el servidor" });
    }
};

module.exports = { loginUser };