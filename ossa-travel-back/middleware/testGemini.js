const { GoogleGenerativeAI } = require("@google/generative-ai");

const GEN_AI_KEY = "AIzaSyBN2lvvtMTZT8kq6bTLC__b4yYK3tJzdTM"; // <--- Pega tu clave AIza...
const genAI = new GoogleGenerativeAI(GEN_AI_KEY);

async function listModels() {
  try {
    console.log("🔍 Consultando modelos disponibles...");
    // Esto debería listar todos los modelos que tu clave puede usar
    // Si falla aquí, el problema es la CLAVE o la CUENTA.
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hola, ¿funcionas?");
    console.log("✅ ¡ÉXITO! El modelo funciona. Respuesta: ", result.response.text());
  } catch (error) {
    console.error("❌ ERROR FATAL:", error.message);
    if (error.response) {
        console.error("Detalles:", JSON.stringify(error.response, null, 2));
    }
  }
}

listModels();