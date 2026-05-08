const Trip = require('../models/Trip');
const User = require('../models/User'); // 🟢 IMPORTANTE: Necesitamos esto para buscar al usuario

// 1. NUEVA FUNCIÓN: OBTENER MI VIAJE
// 1. NUEVA FUNCIÓN MEJORADA: OBTENER MI VIAJE
const getMyTrip = async (req, res) => {
    try {
        // 🕵️‍♂️ 1. Imprimimos lo que trae el token
        console.log("--- DEBUG MI VIAJE ---");
        console.log("Datos del Token:", req.user);

        // 2. Buscamos el ID en las diferentes formas en que suele guardarse
        const userId = req.user.id || req.user._id || (typeof req.user === 'string' ? req.user : null);
        console.log("ID Extraído:", userId);

        if (!userId) {
            return res.status(400).json({ success: false, message: "El token no contiene un ID válido" });
        }

        // 3. Buscamos al usuario
        const user = await User.findById(userId);
        
        if (!user) {
            console.log("❌ FALLA: No hay ningún usuario en la BD con el ID:", userId);
            return res.status(404).json({ success: false, message: "Usuario no encontrado en la base de datos" });
        }

        console.log("✅ Usuario encontrado:", user.email);

        // 4. Vemos si tiene plan asignado
        const planCode = user.assignedPlan;
        console.log("Código de plan asignado:", planCode);
        
        if (!planCode) {
            return res.status(404).json({ success: false, message: "No tienes un plan asignado aún." });
        }

        // 5. Buscamos el plan por CÓDIGO
        const myTrip = await Trip.findOne({ code: planCode });
        
        if (!myTrip) {
            console.log("❌ FALLA: El plan con código", planCode, "no existe en la colección de viajes.");
            return res.status(404).json({ success: false, message: `El plan asignado (${planCode}) no existe.` });
        }

        console.log("✅ Viaje encontrado con éxito. Enviando al Frontend...");
        res.json({ success: true, data: myTrip });

    } catch (error) {
        console.error("Error getMyTrip:", error);
        res.status(500).json({ success: false, message: "Error al obtener tu viaje" });
    }
};

// 2. OBTENER TODOS LOS PLANES
const getAllItineraries = async (req, res) => {
    try {
        const trips = await Trip.find();
        res.status(200).json(trips);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener los planes", error: error.message });
    }
};

// 3. CREAR UN NUEVO PLAN
const createItinerary = async (req, res) => {
    try {
        // 🟢 SOLUCIÓN: Agregamos flightItinerary a la extracción del body
        const { name, code, mainLocation, startDate, endDate, activities, flightItinerary } = req.body;

        const existingTrip = await Trip.findOne({ code });
        if (existingTrip) {
            return res.status(400).json({ message: "El código del plan ya existe" });
        }

        const newTrip = new Trip({
            name,
            code,
            mainLocation,
            startDate,
            endDate,
            flightItinerary: flightItinerary || [], // 🟢 SOLUCIÓN: Lo guardamos en la base de datos
            activities: activities || [] 
        });

        await newTrip.save();
        res.status(201).json({ message: "Plan creado exitosamente", plan: newTrip });
    } catch (error) {
        res.status(500).json({ message: "Error al crear el plan", error: error.message });
    }
};

// 4. OBTENER UN PLAN POR ID
const getItineraryById = async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id);
        if (!trip) return res.status(404).json({ message: "Plan no encontrado" });
        res.json(trip);
    } catch (error) {
        res.status(500).json({ message: "Error al buscar el plan" });
    }
};

// 5. ACTUALIZAR PLAN
const updateItinerary = async (req, res) => {
    try {
        // 🟢 SOLUCIÓN: Explicitamos la actualización incluyendo flightItinerary para mayor seguridad
        const { name, code, mainLocation, startDate, endDate, activities, flightItinerary } = req.body;

        const updatedTrip = await Trip.findByIdAndUpdate(
            req.params.id, 
            { name, code, mainLocation, startDate, endDate, activities, flightItinerary }, 
            { new: true }
        );

        if (!updatedTrip) return res.status(404).json({ message: "Plan no encontrado" });
        res.json({ message: "Plan actualizado", plan: updatedTrip });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar" });
    }
};

// 6. ELIMINAR PLAN
const deleteItinerary = async (req, res) => {
    try {
        const deletedTrip = await Trip.findByIdAndDelete(req.params.id);
        if (!deletedTrip) return res.status(404).json({ message: "Plan no encontrado" });
        res.json({ message: "Plan eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar" });
    }
};

// --- ACTIVIDADES ---
const addActivity = async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id);
        if (!trip) return res.status(404).json({ message: "Plan no encontrado" });

        trip.activities.push(req.body); 
        await trip.save();
        
        res.json({ message: "Actividad agregada", plan: trip });
    } catch (error) {
        res.status(500).json({ message: "Error agregando actividad" });
    }
};

const deleteActivity = async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id);
        if (!trip) return res.status(404).json({ message: "Plan no encontrado" });

        trip.activities = trip.activities.filter(act => act._id.toString() !== req.params.activityId);
        
        await trip.save();
        res.json({ message: "Actividad eliminada", plan: trip });
    } catch (error) {
        res.status(500).json({ message: "Error eliminando actividad" });
    }
};

module.exports = {
    getMyTrip, // 🟢 AGREGADO
    getAllItineraries,
    createItinerary,
    getItineraryById,
    updateItinerary,
    deleteItinerary,
    addActivity,    
    deleteActivity
};