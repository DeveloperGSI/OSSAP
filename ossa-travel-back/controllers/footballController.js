// backend/controllers/footballController.js

// Usamos el fetch nativo de Node.js
const getWorldCupData = async (req, res) => {
    try {
        // 1. Verificamos que tengas tu llave configurada
        const apiKey = process.env.API_FOOTBALL_KEY;
        if (!apiKey) {
            return res.status(500).json({ success: false, message: "Falta la API_FOOTBALL_KEY en el archivo .env" });
        }

        // El ID de la Copa del Mundo en API-Sports suele ser el '1'. La temporada es '2026'.
        const leagueId = 1;
        const season = 2026; // Cambiamos temporalmente a 2022 para ver la magia

        console.log("⚽ Consultando API de Fútbol...");

        // 2. Pedimos los Partidos (Fixtures)
        const responseFixtures = await fetch(`https://v3.football.api-sports.io/fixtures?league=${leagueId}&season=${season}`, {
            method: 'GET',
            headers: {
                'x-rapidapi-host': 'v3.football.ap i-sports.io',
                'x-rapidapi-key': apiKey
            }
        });
        const dataFixtures = await responseFixtures.json();

        // 3. Pedimos las Tablas de Posiciones (Standings)
        const responseStandings = await fetch(`https://v3.football.api-sports.io/standings?league=${leagueId}&season=${season}`, {
            method: 'GET',
            headers: {
                'x-rapidapi-host': 'v3.football.api-sports.io',
                'x-rapidapi-key': apiKey
            }
        });
        const dataStandings = await responseStandings.json();

        // 4. Enviamos todo empacado al Frontend
        res.json({
            success: true,
            data: {
                matches: dataFixtures.response || [],
                standings: dataStandings.response || []
            }
        });

    } catch (error) {
        console.error("❌ Error conectando con API-Football:", error);
        res.status(500).json({ success: false, message: "Error al obtener datos del mundial" });
    }
};

module.exports = {
    getWorldCupData
};