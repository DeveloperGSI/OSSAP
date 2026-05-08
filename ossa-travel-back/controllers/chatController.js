const https = require('https');

// Tu clave real
const GEN_AI_KEY = "AIzaSyBN2lvvtMTZT8kq6bTLC__b4yYK3tJzdTM";   

// Función segura para consultar Clima y Moneda
const safeRequest = (url) => {
    return new Promise((resolve) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); } 
                catch (e) { resolve(null); }
            });
        }).on('error', () => resolve(null));
    });
};

// 🟢 CONEXIÓN DIRECTA A GOOGLE
const callGeminiDirectly = (promptText) => {
    return new Promise((resolve, reject) => {
        const payload = JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }]
        });

        const options = {
            hostname: 'generativelanguage.googleapis.com',
            // 🟢 LA COMBINACIÓN EXACTA: La ruta v1beta con el modelo gemini-1.5-flash
        path: '/v1beta/models/gemini-1.0-pro:generateContent?key=${GEN_AI_KEY}',   
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(payload)
            }
        };

        const req = https.request(options, (res) => {
            let responseBody = '';
            res.on('data', chunk => responseBody += chunk);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(responseBody);
                    if (parsed.error) {
                        reject(new Error(parsed.error.message));
                    } else if (parsed.candidates && parsed.candidates.length > 0) {
                        resolve(parsed.candidates[0].content.parts[0].text);
                    } else {
                        reject(new Error("Respuesta vacía de Google"));
                    }
                } catch (e) {
                    reject(new Error("Error procesando la respuesta de Google"));
                }
            });
        });

        req.on('error', (e) => reject(e));
        req.write(payload);
        req.end();
    });
};

const chatWithGemini = async (req, res) => {
    try {
        const { message } = req.body;
        
        const now = new Date();
        const fechaActual = now.toLocaleDateString('es-CO');
        const horaActual = now.toLocaleTimeString('es-CO');

        // Consultar Moneda
        let usdToCOP = 3900; let usdToMXN = 17.00;
        const dataMoneda = await safeRequest('https://api.exchangerate-api.com/v4/latest/USD');
        if (dataMoneda && dataMoneda.rates) {
            usdToCOP = dataMoneda.rates.COP || usdToCOP;
            usdToMXN = dataMoneda.rates.MXN || usdToMXN;
        }

        // Consultar Clima
        let climaSedes = "CDMX: 22°C | Miami: 28°C | Guadalajara: 25°C";
        const weatherData = await safeRequest('https://api.open-meteo.com/v1/forecast?latitude=19.43,25.76,20.65&longitude=-99.13,-80.19,-103.34&current=temperature_2m');
        if (weatherData && weatherData.length === 3) {
            climaSedes = `CDMX: ${weatherData[0].current.temperature_2m}°C | Miami: ${weatherData[1].current.temperature_2m}°C | Guadalajara: ${weatherData[2].current.temperature_2m}°C`;
        }

        const systemInstruction = `
            Actúa como AutoBot para OSSAP (Mundial 2026).
            Hoy es: ${fechaActual} a las ${horaActual}.
            TRM ACTUAL: 1 USD = ${usdToCOP} COP | ${usdToMXN} MXN. Usa estos valores para conversiones.
            CLIMA ACTUAL: ${climaSedes}.
            Responde CUALQUIER pregunta amablemente usando emojis.
        `;

        const fullPrompt = `${systemInstruction}\n\nPREGUNTA DEL USUARIO: ${message}`;

        const text = await callGeminiDirectly(fullPrompt);

        // Si llega aquí, significa que Google respondió perfecto
        return res.status(200).json({ reply: text });

    } catch (error) {
        console.error("❌ ERROR DEL SERVIDOR:", error.message);
        return res.status(200).json({ 
            reply: `⚠️ ERROR DE GOOGLE DIRECTO: ${error.message}`
        });
    }
};

module.exports = { chatWithGemini };