const User = require('../models/User');
const bcrypt = require('bcryptjs');

// 1. REGISTRAR USUARIO
// 1. REGISTRAR USUARIO (Crear)
const registerUser = async (req, res) => {
    try {
        // AGREGAMOS 'group' AQUÍ 👇
        const { name, email, password, role, assignedPlan, group } = req.body;

        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "El correo ya está registrado" });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // AGREGAMOS 'group' AL CREAR EL OBJETO 👇
        user = new User({
            name,
            email,
            password: hashedPassword,
            role: role || 'user',
            assignedPlan, // Guardamos el plan
            group: group || null // Guardamos el grupo (o null si no tiene)
        });

        await user.save();
        res.json({ message: "Usuario creado exitosamente", user });

    } catch (error) {
        res.status(500).json({ message: "Error al registrar usuario" });
    }
};

// 2. OBTENER TODOS (Ya lo tenías bien, con populate)
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().populate('group'); // Trae el nombre del grupo
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener usuarios" });
    }
};

// 3. ACTUALIZAR USUARIO (Editar)
const updateUser = async (req, res) => {
    try {
        // AGREGAMOS 'group' AQUÍ TAMBIÉN 👇
        const { name, email, password, role, assignedPlan, group } = req.body;
        
        // Buscamos al usuario viejo
        let user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

        // Actualizamos los campos
        user.name = name || user.name;
        user.email = email || user.email;
        user.role = role || user.role;
        user.assignedPlan = assignedPlan; // Actualizamos plan
        user.group = group; // <--- ¡AQUÍ FALTABA GUARDAR EL GRUPO! 🚨

        // Solo actualizamos contraseña si enviaron una nueva
        if (password && password.length > 0) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);
        }

        await user.save();
        res.json({ message: "Usuario actualizado", user });

    } catch (error) {
        res.status(500).json({ message: "Error al actualizar usuario" });
    }
};

// 4. ELIMINAR USUARIO
const deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "Usuario eliminado" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar" });
    }
};
// ... (código anterior)

// NUEVA FUNCIÓN: OBTENER MI PLAN ASIGNADO
const getMyPlan = async (req, res) => {
    try {
        // 1. Identificar quién pide el plan (gracias al Token)
        const userId = req.user._id;

        // 2. Buscar datos del usuario
        const user = await User.findById(userId);
        if (!user || !user.assignedPlan) {
            return res.status(404).json({ message: "No tienes plan asignado" });
        }

        // 3. Buscar el plan que coincida con el código asignado
        // IMPORTANTE: Asegúrate de importar el modelo Trip arriba: const Trip = require('../models/Trip');
        const Trip = require('../models/Trip'); 
        const myTrip = await Trip.findOne({ code: user.assignedPlan });

        if (!myTrip) {
             return res.status(404).json({ message: "Plan no encontrado" });
        }

        res.json(myTrip); // Enviamos el itinerario al celular

    } catch (error) {
        res.status(500).json({ message: "Error al obtener plan" });
    }
};

// ⚠️ IMPORTANTE: Asegúrate de incluir 'deleteUser' aquí abajo 👇
module.exports = {
    registerUser,
    getAllUsers,
    updateUser,
    deleteUser,
    getMyPlan
};