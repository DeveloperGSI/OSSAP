const Group = require('../models/Group');
const User = require('../models/User'); // Importamos usuarios para poder editarlos masivamente

// 1. CREAR UN GRUPO (Ej: "Bancolombia")
const createGroup = async (req, res) => {
    try {
        const { name, description } = req.body;
        const newGroup = new Group({ name, description });
        await newGroup.save();
        res.status(201).json({ message: "Grupo creado", group: newGroup });
    } catch (error) {
        res.status(500).json({ message: "Error creando grupo", error: error.message });
    }
};

// 2. OBTENER TODOS LOS GRUPOS
const getGroups = async (req, res) => {
    try {
        const groups = await Group.find();
        res.json(groups);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener grupos" });
    }
};

// 3. EL BOTÓN MÁGICO: ASIGNAR PLAN A TODO UN GRUPO 🪄
const assignPlanToGroup = async (req, res) => {
    try {
        const { groupId } = req.params; // ID del grupo (Ej: Bancolombia)
        const { planCode } = req.body;  // Código del plan (Ej: "MUNDIAL26")

        // A. Actualizamos el Grupo para recordar qué plan tienen
        await Group.findByIdAndUpdate(groupId, { assignedPlanCode: planCode });

        // B. ¡ACTUALIZACIÓN MASIVA! 
        // Buscamos a TODOS los usuarios que pertenezcan a este grupo y les cambiamos el plan
        const result = await User.updateMany(
            { group: groupId },          // Filtro: Solo usuarios de este grupo
            { $set: { assignedPlan: planCode } } // Acción: Cambiar su plan
        );

        res.json({ 
            message: `Plan asignado correctamente.`,
            usersUpdated: result.modifiedCount // Nos dice cuántos usuarios se actualizaron
        });

    } catch (error) {
        res.status(500).json({ message: "Error en asignación masiva", error: error.message });
    }
};

module.exports = { createGroup, getGroups, assignPlanToGroup };