// src/pages/Home.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/main.css'; 
import logoOssa from '../assets/img/logo.png'; 
import logoAutomat from '../assets/img/Automat2.png';

// 🟢 INTEGRACIÓN DE ZOOM: Importaciones necesarias
import Zoom from 'react-medium-image-zoom'
import 'react-medium-image-zoom/dist/styles.css'

// --- IMPORTACIÓN DE ASSETS PARA FIXTURE Y ESTADIOS ---
import imgFixture from '../assets/img/fixture.jpg';
import imgGuadalajara from '../assets/img/guadalajara.png';
import imgMexicoCity from '../assets/img/mexicocity.png';
import imgMiami from '../assets/img/miami.png';
import pdfFixture from '../assets/img/fixture.pdf'
import pdfSeguro1 from '../assets/img/cobertura.pdf';
import pdfRecoEstadio from '../assets/img/reco_estadio.pdf';
import pdfRecoGenerales from '../assets/img/reco_generales.pdf';

// Importaciones del carrusel
import slide1 from '../assets/img/slide1 (1).png';
import slide2 from '../assets/img/slide2.png';
import slide3 from '../assets/img/slide3.png';
import slide4 from '../assets/img/slide4.png';
import slide5 from '../assets/img/slide5.png';
import slide6 from '../assets/img/slide6.png';

// 🟢 1. IMPORTA TUS 3 PDFS DE CITY TOURS
import pdfTour1 from '../assets/img/tour_mexico.pdf';
import pdfTour2 from '../assets/img/tour_guadalajara.pdf';
import pdfTour3 from '../assets/img/tour_miami.pdf';


const Home = () => {
  // ==========================================
  // 🧠 EL CEREBRO: Lógica, Funciones y Estados
  // ==========================================
  const navigate = useNavigate();
  
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [footballData, setFootballData] = useState({ matches: [], standings: [] });
  const [loadingData, setLoadingData] = useState(true);
  const [slideIndex, setSlideIndex] = useState(0);
  const [showRecomendacionesModal, setShowRecomendacionesModal] = useState(false);
  const [showConectividadModal, setShowConectividadModal] = useState(false);


  // Estados de Modals
  const [showFixture, setShowFixture] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [currentStadiumIndex, setCurrentStadiumIndex] = useState(0);
  const [showInsuranceModal, setShowInsuranceModal] = useState(false);
const [showCityToursModal, setShowCityToursModal] = useState(false);

 // Datos de los Estadios para el Slider con Rutas REALES de Google Maps
  const stadiums = [
    {
      country: "🇲🇽 México",
      name: "Estadio Azteca",
      city: "Ciudad de México",
      image: imgMexicoCity,
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Estadio+Azteca+Ciudad+de+Mexico"
    },
    {
      country: "🇲🇽 México",
      name: "Estadio Akron",
      city: "Guadalajara",
      image: imgGuadalajara,
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Estadio+Akron+Guadalajara"
    },
    {
      country: "🇺🇸 Estados Unidos",
      name: "Hard Rock Stadium",
      city: "Miami",
      image: imgMiami,
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Hard+Rock+Stadium+Miami"
    }
  ];
  // Funciones para cambiar de estadio
  const nextStadium = () => {
      setCurrentStadiumIndex((prev) => (prev === stadiums.length - 1 ? 0 : prev + 1));
  };

  const prevStadium = () => {
      setCurrentStadiumIndex((prev) => (prev === 0 ? stadiums.length - 1 : prev - 1));
  };

  const sliderImages = [ slide1, slide2, slide3, slide4, slide5, slide6 ];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  useEffect(() => {
    const targetDate = new Date("2026-06-11T00:00:00").getTime();
    const calculateTime = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    };
    calculateTime(); 
    const interval = setInterval(calculateTime, 1000); 
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchFootball = async () => {
      try {
        const response = await fetch('https://ossapp.ossayasociados.com.co/api/football/worldcup');
        const result = await response.json();
        if (result.success) setFootballData(result.data);
      } catch (error) {
        console.error("Error cargando fútbol:", error);
      } finally {
        setLoadingData(false);
      }
    };
    fetchFootball();
  }, []);

  const goTo = (path) => navigate(path);

  const nextMatch = footballData.matches.length > 0 
    ? (footballData.matches.find(m => m.fixture.status.short === 'NS') || footballData.matches[footballData.matches.length - 1]) 
    : null;

  const groupStandings = footballData.standings.length > 0 
    ? (footballData.standings[0]?.league?.standings[0] || []) 
    : [];

  // ==========================================
  // 🎨 LA CARA: Todo lo que se pinta en pantalla
  // ==========================================
  return (
    <div style={{ backgroundColor: '#f0f4f8', minHeight: '100vh', fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif", paddingBottom: '90px' }}>
        
        <style>{`
            @keyframes pulse-wa { 0% { box-shadow: 0 0 0 0 rgba(37,211,102,0.6); } 70% { box-shadow: 0 0 0 15px rgba(37,211,102,0); } 100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); } }
            .whatsapp-float { animation: pulse-wa 2s infinite; transition: transform 0.3s; }
            .whatsapp-float:active { transform: scale(0.9); }
            .service-card { transition: all 0.3s ease; }
            .service-card:active { transform: translateY(3px) scale(0.98); box-shadow: 0 5px 10px rgba(0,0,0,0.05) !important; }
            @keyframes fadeInModal { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
            .modal-content { animation: fadeInModal 0.3s ease-out forwards; }
        `}</style>
        {/* --- HEADER --- */}
        <div style={{ background: 'linear-gradient(135deg, var(--primary-color, #002244) 0%, #004b87 100%)', padding: '30px 25px 30px 25px', borderBottomLeftRadius: '30px', borderBottomRightRadius: '30px', boxShadow: '0 5px 20px rgba(0,34,68,0.15)', position: 'relative', overflow: 'hidden' }}>
            <img src={logoOssa} alt="Fondo Ossa" style={{ position: 'absolute', top: '-40px', right: '-40px', width: '260px', height: '260px', objectFit: 'contain', opacity: 0.15, zIndex: 0, transform: 'rotate(-15deg)', filter: 'brightness(0) invert(1)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ width: '60px', height: '60px', padding: '10px', backgroundColor: 'white', borderRadius: '18px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
                        <img src={logoOssa} alt="Ossa Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }}/>
                    </div>
                    <div style={{ color: 'white' }}>
                        <div style={{ fontSize: '14px', opacity: 0.9 }}>Mundial 2026</div>
                        <div style={{ fontSize: '24px', fontWeight: '900' }}>O S S A P</div>
                    </div>
                </div>
            </div>
        </div>

        {/* --- MAIN CONTENT --- */}
        <div style={{ padding: '25px 20px 100px 20px', position: 'relative', zIndex: 10 }}>
            
            {/* CARRUSEL */}
            <div style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0,0,0,0.15)', marginBottom: '35px', position: 'relative', height: '280px', backgroundColor: '#1e293b' }}>
                {sliderImages.map((img, index) => (
                    <img key={index} src={img} alt={`Mundial ${index}`} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: index === slideIndex ? 1 : 0, transition: 'opacity 1.5s ease-in-out' }} />
                ))}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '60%', background: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)' }}></div>
                <div style={{ position: 'absolute', top: '20px', left: 0, width: '100%', padding: '0 15px', textAlign: 'center' }}>
                    <h3 style={{ margin: '0 0 15px 0', fontSize: '12px', color: '#ffd700', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '900', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>Inauguración Mundial 2026</h3>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                        <div style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '10px 12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', minWidth: '65px' }}><div style={{ fontSize: '26px', fontWeight: '900', color: '#fff', textShadow: '0 2px 5px rgba(0,0,0,0.5)', lineHeight: '1' }}>{timeLeft.days}</div><div style={{ fontSize: '9px', color: '#ffd700', fontWeight: '800', marginTop: '4px' }}>DÍAS</div></div>
                        <div style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '10px 12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', minWidth: '65px' }}><div style={{ fontSize: '26px', fontWeight: '900', color: '#fff', textShadow: '0 2px 5px rgba(0,0,0,0.5)', lineHeight: '1' }}>{timeLeft.hours.toString().padStart(2, '0')}</div><div style={{ fontSize: '9px', color: '#ffd700', fontWeight: '800', marginTop: '4px' }}>HRS</div></div>
                        <div style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '10px 12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)', minWidth: '65px' }}><div style={{ fontSize: '26px', fontWeight: '900', color: '#fff', textShadow: '0 2px 5px rgba(0,0,0,0.5)', lineHeight: '1' }}>{timeLeft.minutes.toString().padStart(2, '0')}</div><div style={{ fontSize: '9px', color: '#ffd700', fontWeight: '800', marginTop: '4px' }}>MIN</div></div>
                        <div style={{ background: 'rgba(225,29,72,0.6)', backdropFilter: 'blur(8px)', padding: '10px 12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.3)', minWidth: '65px' }}><div style={{ fontSize: '26px', fontWeight: '900', color: '#fff', textShadow: '0 2px 5px rgba(0,0,0,0.5)', lineHeight: '1' }}>{timeLeft.seconds.toString().padStart(2, '0')}</div><div style={{ fontSize: '9px', color: '#ffb3c1', fontWeight: '800', marginTop: '4px' }}>SEG</div></div>
                    </div>
                </div>
                <div style={{ position: 'absolute', bottom: '15px', left: 0, width: '100%', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                    {sliderImages.map((_, i) => (<div key={i} style={{ width: i === slideIndex ? '20px' : '8px', height: '8px', borderRadius: '4px', background: i === slideIndex ? '#ffd700' : 'rgba(255,255,255,0.5)', transition: 'all 0.3s ease' }} />))}
                </div>
            </div>

            {/* MENÚ DE ACCESO RÁPIDO - TOTALMENTE RESPONSIVO */}
<div style={{ marginBottom: '35px', width: '100%', boxSizing: 'border-box', overflow: 'hidden' }}>
    <h2 style={{ fontSize: '20px', fontWeight: '900', color: '#1e293b', margin: '0 0 20px 5px' }}>Servicios Premium</h2>
    
    {/* 🟢 Cuadrícula corregida */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', width: '100%' }}>
        
        {/* RECOMENDACIONES */}
        <div className="service-card" onClick={() => setShowRecomendacionesModal(true)} style={{ backgroundColor: 'white', padding: '15px 10px', borderRadius: '20px', display: 'flex', alignItems: 'center', cursor: 'pointer', boxShadow: '0 8px 20px rgba(0,0,0,0.03)', boxSizing: 'border-box' }}>
            <div style={{ fontSize: '24px', marginRight: '10px', background: '#fef3c7', minWidth: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '12px' }}>💡</div>
            <div style={{ overflow: 'hidden' }}>
                <div style={{ fontWeight: '800', fontSize: '13px', color: '#334155', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>Guía Viaje</div>
                <div style={{ fontSize: '10px', color: '#d97706', fontWeight: '700' }}>Recomendaciones</div>
            </div>
        </div>

        {/* CONECTIVIDAD */}
        <div className="service-card" onClick={() => setShowConectividadModal(true)} style={{ backgroundColor: 'white', padding: '15px 10px', borderRadius: '20px', display: 'flex', alignItems: 'center', cursor: 'pointer', boxShadow: '0 8px 20px rgba(0,0,0,0.03)', boxSizing: 'border-box' }}>
            <div style={{ fontSize: '24px', marginRight: '10px', background: '#e0e7ff', minWidth: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '12px' }}>📶</div>
            <div style={{ overflow: 'hidden' }}>
                <div style={{ fontWeight: '800', fontSize: '13px', color: '#334155', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>Internet</div>
                <div style={{ fontSize: '10px', color: '#4f46e5', fontWeight: '700' }}>SIM/eSIM 5G</div>
            </div>
        </div>
        
        {/* FIXTURE */}
        <div className="service-card" onClick={() => setShowFixture(true)} style={{ backgroundColor: 'white', padding: '15px 10px', borderRadius: '20px', display: 'flex', alignItems: 'center', cursor: 'pointer', boxShadow: '0 8px 20px rgba(0,0,0,0.03)', boxSizing: 'border-box' }}>
            <div style={{ fontSize: '24px', marginRight: '10px', background: '#f0fdf4', minWidth: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '12px' }}>🗓️</div>
            <div style={{ overflow: 'hidden' }}>
                <div style={{ fontWeight: '800', fontSize: '13px', color: '#334155', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>Fixture</div>
                <div style={{ fontSize: '10px', color: '#16a34a', fontWeight: '700' }}>Calendario</div>
            </div>
        </div>

        {/* ESTADIOS */}
        <div className="service-card" onClick={() => setShowMap(true)} style={{ backgroundColor: 'white', padding: '15px 10px', borderRadius: '20px', display: 'flex', alignItems: 'center', cursor: 'pointer', boxShadow: '0 8px 20px rgba(0,0,0,0.03)', boxSizing: 'border-box' }}>
            <div style={{ fontSize: '24px', marginRight: '10px', background: '#eff6ff', minWidth: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '12px' }}>🏟️</div>
            <div style={{ overflow: 'hidden' }}>
                <div style={{ fontWeight: '800', fontSize: '13px', color: '#334155', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>Estadios</div>
                <div style={{ fontSize: '10px', color: '#2563eb', fontWeight: '700' }}>Sedes</div>
            </div>
        </div>

        {/* SEGURO */}
        <div className="service-card" onClick={() => setShowInsuranceModal(true)} style={{ backgroundColor: 'white', padding: '15px 10px', borderRadius: '20px', display: 'flex', alignItems: 'center', cursor: 'pointer', boxShadow: '0 8px 20px rgba(225,29,72,0.08)', border: '1px solid #ffe4e6', boxSizing: 'border-box' }}>
            <div style={{ fontSize: '24px', marginRight: '10px', background: '#fff1f2', minWidth: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '12px' }}>🏥</div>
            <div style={{ overflow: 'hidden' }}>
                <div style={{ fontWeight: '800', fontSize: '13px', color: '#e11d48', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>Asistencia</div>
                <div style={{ fontSize: '10px', color: '#fb7185', fontWeight: '600' }}>150K USD</div>
            </div>
        </div>

        {/* CITY TOURS */}
        <div className="service-card" onClick={() => setShowCityToursModal(true)} style={{ backgroundColor: 'white', padding: '15px 10px', borderRadius: '20px', display: 'flex', alignItems: 'center', cursor: 'pointer', boxShadow: '0 8px 20px rgba(0,0,0,0.03)', boxSizing: 'border-box' }}>
            <div style={{ fontSize: '24px', marginRight: '10px', background: '#f8fafc', border: '1px solid #e2e8f0', minWidth: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '12px' }}>🏙️</div>
            <div style={{ overflow: 'hidden' }}>
                <div style={{ fontWeight: '800', fontSize: '13px', color: '#334155', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>Tours</div>
                <div style={{ fontSize: '10px', color: '#94a3b8', fontWeight: '600' }}>Guías VIP</div>
            </div>
        </div>
    </div>
</div>
            
            {/* PARTIDO DESTACADO */}
            <div style={{ marginBottom: '35px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '15px', padding: '0 5px' }}>
                    <h2 style={{ fontSize: '20px', fontWeight: '900', color: '#1e293b', margin: 0 }}>¡Asi va el mundial hoy!</h2>
                </div>
                <div style={{ background: 'url("https://www.transparenttextures.com/patterns/cubes.png"), linear-gradient(135deg, var(--primary-color, #003b73) 0%, #001224 100%)', borderRadius: '24px', color: 'white', padding: '30px 20px', position: 'relative', overflow: 'hidden', boxShadow: '0 15px 30px rgba(0,59,115,0.2)' }}>
                    {loadingData ? (
                        <div style={{ textAlign: 'center', padding: '20px' }}>Conectando al estadio... 📡</div>
                    ) : nextMatch ? (
                        <>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px', marginBottom: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', opacity: 0.9 }}><span>📍</span> {nextMatch.fixture.venue.name || "Sede oficial"}</div>
                                <div style={{ fontSize: '12px', fontWeight: '800', color: '#ffd700', background: 'rgba(255,215,0,0.1)', padding: '4px 10px', borderRadius: '12px' }}>MATCH {nextMatch.fixture.id || "001"}</div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ textAlign: 'center', width: '35%' }}>
                                    <div style={{ width: '60px', height: '60px', margin: '0 auto', background: 'white', borderRadius: '50%', padding: '5px', boxShadow: '0 5px 15px rgba(0,0,0,0.3)' }}><img src={nextMatch.teams.home.logo} alt={nextMatch.teams.home.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} /></div>
                                    <div style={{ fontSize: '15px', fontWeight: '800', marginTop: '10px' }}>{nextMatch.teams.home.name}</div>
                                </div>
                                <div style={{ fontSize: '24px', fontWeight: '900', textAlign: 'center' }}>{nextMatch.goals.home !== null ? `${nextMatch.goals.home} - ${nextMatch.goals.away}` : 'VS'}</div>
                                <div style={{ textAlign: 'center', width: '35%' }}>
                                    <div style={{ width: '60px', height: '60px', margin: '0 auto', background: 'white', borderRadius: '50%', padding: '5px', boxShadow: '0 5px 15px rgba(0,0,0,0.3)' }}><img src={nextMatch.teams.away.logo} alt={nextMatch.teams.away.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} /></div>
                                    <div style={{ fontSize: '15px', fontWeight: '800', marginTop: '10px' }}>{nextMatch.teams.away.name}</div>
                                </div>
                            </div>
                        </>
                    ) : (
                         <div style={{ textAlign: 'center', padding: '15px' }}><div style={{ fontSize: '40px', marginBottom: '10px' }}>🏆</div><h3 style={{ margin: 0 }}>Sorteo Pendiente</h3><p style={{ fontSize: '13px', opacity: 0.8 }}>Preparando calendario 2026.</p></div>
                    )}
                </div>
            </div>

            {/* TABLA DE POSICIONES */}
            <div style={{ marginBottom: '35px' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '900', color: '#1e293b', margin: '0 0 15px 5px' }}>Estadísticas Grupo A</h2>
                <div style={{ backgroundColor: 'white', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 15px 35px rgba(0,0,0,0.05)' }}>
                    {loadingData ? (
                         <div style={{ textAlign: 'center', padding: '20px' }}>Cargando estadísticas... 📊</div>
                    ) : groupStandings.length > 0 ? (
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', fontSize: '14px' }}>
                            <thead>
                                <tr style={{ backgroundColor: '#f8fafc', color: '#64748b', fontSize: '12px', textTransform: 'uppercase' }}>
                                    <th style={{ padding: '18px 15px', textAlign: 'left' }}>Selección</th>
                                    <th style={{ padding: '18px 5px' }}>PJ</th><th style={{ padding: '18px 5px' }}>DG</th><th style={{ padding: '18px', color: '#0f172a' }}>Pts</th>
                                </tr>
                            </thead>
                            <tbody>
                                {groupStandings.map((team, index) => (
                                    <tr key={team.team.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                        <td style={{ padding: '15px', textAlign: 'left', display: 'flex', alignItems: 'center', fontWeight: '800', color: '#334155' }}>
                                            <span style={{ width: '20px', color: index < 2 ? 'var(--primary-color)' : '#94a3b8', marginRight: '8px', fontSize: '13px' }}>{index + 1}</span>
                                            <img src={team.team.logo} alt={team.team.name} style={{ width: '25px', height: '25px', marginRight: '10px', borderRadius: '50%', border: '1px solid #e2e8f0', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }} />
                                            {team.team.name.substring(0, 10)}
                                        </td>
                                        <td style={{ padding: '15px 5px', color: '#64748b', fontWeight: '600' }}>{team.all.played}</td>
                                        <td style={{ padding: '15px 5px', color: '#64748b', fontWeight: '600' }}>{team.goalsDiff}</td>
                                        <td style={{ padding: '15px', fontWeight: '900', color: '#0f172a', backgroundColor: '#f8fafc' }}>{team.points}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '30px', color: '#94a3b8' }}><p style={{ margin: 0, fontWeight: '600' }}>Los grupos se definirán tras el sorteo de la FIFA.</p></div>
                    )}
                </div>
            </div>

           {/* BANNER ASISTENTE VIRTUAL OSSA / AUTOBOT AI */}
            <div onClick={() => goTo('/chat')} style={{ background: 'linear-gradient(90deg, #ffffff 0%, #f8fafc 100%)', borderRadius: '24px', padding: '20px', display: 'flex', alignItems: 'center', boxShadow: '0 10px 25px rgba(0,0,0,0.04)', cursor: 'pointer', border: '1px solid #f1f5f9', marginBottom: '20px' }}>
                
                {/* ⚠️ EL TRUCO DEL ZOOM: Quitamos padding al div y pusimos scale(1.8) a la imagen */}
                <div style={{ width: '55px', height: '55px', background: 'white', borderRadius: '18px', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '0', marginRight: '15px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                    <img 
                        src={logoAutomat} 
                        alt="Logo AutoBot" 
                        style={{ 
                            width: '100%', 
                            height: '100%', 
                            objectFit: 'contain',
                            transform: 'scale(2.8)' /* <--- El zoom mágico al 180% */
                        }} 
                    />
                </div>
                
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '900', color: '#0f172a' }}>AutoBot AI</h3>
                <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#64748b', fontWeight: '600' }}>
                    Tu asistente virtual del Mundial 2026. 🌍 ¡Pregúntame lo que quieras!
                </p>
            </div>
            <div style={{ color: 'var(--primary-color)', background: '#f1f5f9', padding: '8px', borderRadius: '50%', display: 'flex' }}>
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
            </div>
            </div>
            
        </div> {/* FIN DEL MAIN CONTENT */}

        {/* ========================================================= */}
        {/* MODALS (Ventanas Emergentes) */}
        {/* ========================================================= */}
     {/* 3. Modal de Opciones del Seguro */}
        {showInsuranceModal && (
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(4px)' }}>
                <div className="modal-content" style={{ width: '85%', maxWidth: '380px', backgroundColor: 'white', borderRadius: '24px', position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', padding: '25px 20px' }}>
                    
                    {/* Botón Cerrar */}
                    <button onClick={() => setShowInsuranceModal(false)} style={{ position: 'absolute', top: '15px', right: '15px', background: '#f1f5f9', color: '#64748b', border: 'none', borderRadius: '50%', width: '30px', height: '30px', fontSize: '14px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold' }}>✖</button>
                    
                    <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                        <div style={{ fontSize: '40px', marginBottom: '10px' }}>🏥</div>
                        <h3 style={{ margin: 0, color: '#e11d48', fontSize: '20px', fontWeight: '900' }}>Asistencia Assist Card</h3>
                        <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '13px' }}>Selecciona el documento que deseas consultar o contacta mediante la linea directa autorizada.</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {/* Botón PDF 1 */} 
                        <a href={pdfSeguro1} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '15px', background: '#f0fdf4', color: '#16a34a', padding: '16px', borderRadius: '16px', textDecoration: 'none', fontWeight: '800', border: '1px solid #bbf7d0', transition: 'transform 0.2s' }}>
                            <span style={{ fontSize: '22px' }}>📄</span> Detalle cobertura USD 150.000
                        </a>
                    
                        <div style={{ height: '1px', background: '#e2e8f0', margin: '5px 0' }}></div>

                        {/* Botón Web Oficial - Redirigido a WhatsApp */}
                        <a href="https://api.whatsapp.com/send?l=es&phone=13055654317" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '15px', background: '#fff1f2', color: '#e11d48', padding: '16px', borderRadius: '16px', textDecoration: 'none', fontWeight: '800', border: '1px solid #ffe4e6', transition: 'transform 0.2s' }}>
                            <span style={{ fontSize: '22px' }}>📞</span> Linea de atención
                        </a>
                    </div>
                </div>
            </div>
        )}

        {/* ========================================================= */}
        {/* 1. Modal del Fixture */}
        {showFixture && (
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(5px)' }}>
                <div className="modal-content" style={{ width: '90%', maxWidth: '500px', backgroundColor: 'white', borderRadius: '24px', overflow: 'hidden', position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}>
                    
                   {/* Botón de Cerrar */}
<button onClick={() => setShowFixture(false)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', fontSize: '16px', cursor: 'pointer', zIndex: 10, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 0 }}>✖</button>
                    <div style={{ padding: '20px', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'center' }}>
                        <h3 style={{ margin: 0, fontSize: '18px', color: '#1e293b', fontWeight: '900' }}>Calendario Oficial</h3>
                        <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Fase de Grupos Mundial 2026</p>
                    </div>
                    
                    {/* IMAGEN DEL FIXTURE */}
                    <div style={{ padding: '10px', maxHeight: '55vh', overflowY: 'auto', backgroundColor: '#e2e8f0', display: 'flex', justifyContent: 'center' }}>
                        <img src={imgFixture} alt="Fixture del Mundial" style={{ width: '100%', borderRadius: '12px' }} />
                    </div>

                    {/* BOTÓN DE DESCARGA PDF */}
                    <div style={{ padding: '15px', backgroundColor: 'white', textAlign: 'center', borderTop: '1px solid #f1f5f9' }}>
                        <a 
                            href={pdfFixture} 
                            download="Fixture_Mundial_2026.pdf" 
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--primary-color, #004b87)', color: 'white', textDecoration: 'none', padding: '12px 25px', borderRadius: '14px', fontWeight: '800', fontSize: '14px', boxShadow: '0 4px 12px rgba(0,75,135,0.3)', transition: 'transform 0.2s' }}
                        >
                            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                            Descargar en PDF
                        </a>
                    </div>

                </div>
            </div>
        )}

       {/* 2. Modal del Mapa de Estadios */}
        {showMap && (
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 10000, display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(5px)' }}>
                <div className="modal-content" style={{ width: '90%', maxWidth: '500px', backgroundColor: 'white', borderRadius: '24px', overflow: 'hidden', position: 'relative', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', display: 'flex', flexDirection: 'column', maxHeight: '90vh' }}>
                    
                   {/* Botón de Cerrar */}
                    <button onClick={() => setShowMap(false)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', fontSize: '16px', cursor: 'pointer', zIndex: 10, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 0 }}>✖</button>
                    
                    {/* Cabecera del estadio */}
                    <div style={{ padding: '20px 20px 15px 20px', backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', textAlign: 'center', flexShrink: 0 }}>
                        <div style={{ fontSize: '12px', fontWeight: '800', color: 'var(--primary-color, #004b87)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>
                            {stadiums[currentStadiumIndex].country}
                        </div>
                        <h3 style={{ margin: 0, fontSize: '20px', color: '#1e293b', fontWeight: '900' }}>
                            {stadiums[currentStadiumIndex].name}
                        </h3>
                        <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#64748b' }}>
                            📍 {stadiums[currentStadiumIndex].city}
                        </p>
                    </div>
                    
                    {/* Imagen del estadio (Limpia y sin estorbos) */}
                    <div style={{ padding: '0', backgroundColor: '#e2e8f0', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflowY: 'auto' }}>
                        
                        {/* Contador flotante pequeño */}
                        <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(0,0,0,0.6)', color: 'white', padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold', zIndex: 5 }}>
                            {currentStadiumIndex + 1} / {stadiums.length}
                        </div>

                        <img 
                            src={stadiums[currentStadiumIndex].image} 
                            alt={stadiums[currentStadiumIndex].name} 
                            style={{ width: '100%', height: 'auto', display: 'block' }} 
                        />
                    </div>

                    {/* 🟢 NUEVO BOTÓN: CÓMO LLEGAR (Independiente y centrado) */}
                    <div style={{ backgroundColor: 'white', padding: '20px 20px 5px 20px', display: 'flex', justifyContent: 'center' }}>
                         <button 
                            onClick={() => window.open(stadiums[currentStadiumIndex].mapUrl, '_blank')}
                            style={{ background: 'linear-gradient(135deg, #0148A7 0%, #0088ff 100%)', color: 'white', border: 'none', padding: '12px 30px', borderRadius: '25px', fontSize: '16px', fontWeight: '900', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 5px 15px rgba(1, 72, 167, 0.3)' }}
                        >
                            <span style={{fontSize: '18px'}}>🗺️</span> Cómo llegar
                        </button>
                    </div>

                    {/* Controles Anterior / Siguiente */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 20px', backgroundColor: 'white', flexShrink: 0 }}>
                        <button onClick={prevStadium} style={{ background: '#f1f5f9', color: '#334155', border: 'none', padding: '10px 20px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            ◀ Anterior
                        </button>
                        <button onClick={nextStadium} style={{ background: 'var(--primary-color, #004b87)', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            Siguiente ▶
                        </button>
                    </div>
                </div>
            </div>
        )}
{/* ========================================================= */}
        {/* 4. Modal de City Tours */}
        {showCityToursModal && (
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 10001, display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(5px)' }}>
                <div className="modal-content" style={{ width: '90%', maxWidth: '400px', backgroundColor: '#f8fafc', borderRadius: '28px', position: 'relative', boxShadow: '0 25px 50px rgba(0,0,0,0.4)', padding: '25px 15px', maxHeight: '85vh', overflowY: 'auto' }}>
                    
                    {/* Botón Cerrar */}
                    <button onClick={() => setShowCityToursModal(false)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'white', color: '#64748b', border: 'none', borderRadius: '50%', width: '35px', height: '35px', fontSize: '14px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>✖</button>
                    
                    <div style={{ textAlign: 'center', marginBottom: '25px' }}>
                        <h3 style={{ margin: 0, color: '#0f172a', fontSize: '22px', fontWeight: '900' }}>Mis City Tours 🏙️</h3>
                        <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '14px' }}>¡Descarga tu aventura ahora!</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        
                        {/* BOX 1 - MÉXICO CDMX */}
                        <div style={{ background: 'white', borderRadius: '20px', padding: '15px', display: 'flex', alignItems: 'center', gap: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                            <div style={{ fontSize: '30px', background: '#fff7ed', padding: '10px', borderRadius: '15px' }}>🌮</div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: '800', color: '#1e293b', fontSize: '15px' }}>City Tour CDMX</div>
                                <div style={{ fontSize: '12px', color: '#94a3b8' }}>Historia y Gastronomía</div>
                            </div>
                            <a href={pdfTour1} download="Tour_CDMX.pdf" style={{ background: '#0148A7', color: 'white', padding: '10px', borderRadius: '12px', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                ⬇️
                            </a>
                        </div>

                        {/* BOX 2 - GUADALAJARA */}
                        <div style={{ background: 'white', borderRadius: '20px', padding: '15px', display: 'flex', alignItems: 'center', gap: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                            <div style={{ fontSize: '30px', background: '#eef2ff', padding: '10px', borderRadius: '15px' }}>🎺</div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: '800', color: '#1e293b', fontSize: '15px' }}>Tour Guadalajara</div>
                                <div style={{ fontSize: '12px', color: '#94a3b8' }}>Mariachi y Tradición</div>
                            </div>
                            <a href={pdfTour2} download="Tour_Guadalajara.pdf" style={{ background: '#0148A7', color: 'white', padding: '10px', borderRadius: '12px', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                ⬇️
                            </a>
                        </div>

                        {/* BOX 3 - MIAMI (Ajustado según tus imports) */}
                        <div style={{ background: 'white', borderRadius: '20px', padding: '15px', display: 'flex', alignItems: 'center', gap: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                            <div style={{ fontSize: '30px', background: '#f0fdf4', padding: '10px', borderRadius: '15px' }}>🏖️</div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: '800', color: '#1e293b', fontSize: '15px' }}>Tour Miami</div>
                                <div style={{ fontSize: '12px', color: '#94a3b8' }}>Playas y Modernidad</div>
                            </div>
                            <a href={pdfTour3} download="Tour_Miami.pdf" style={{ background: '#0148A7', color: 'white', padding: '10px', borderRadius: '12px', textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                ⬇️
                            </a>
                        </div>

                    </div>
                </div>
            </div>    
        )}

{/* ========================================================= */}
        {/* 5. Modal de Recomendaciones de Viaje */}
        {showRecomendacionesModal && (
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.7)', zIndex: 10001, display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(5px)' }}>
                <div className="modal-content" style={{ width: '90%', maxWidth: '400px', backgroundColor: '#f8fafc', borderRadius: '28px', position: 'relative', boxShadow: '0 25px 50px rgba(0,0,0,0.4)', padding: '25px 20px', maxHeight: '85vh', overflowY: 'auto' }}>
                    <button onClick={() => setShowRecomendacionesModal(false)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'white', color: '#64748b', border: 'none', borderRadius: '50%', width: '35px', height: '35px', fontSize: '14px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>✖</button>
                    
                    <div style={{ textAlign: 'center', marginBottom: '25px' }}>
                        <div style={{ fontSize: '40px', marginBottom: '10px' }}>💡</div>
                        <h3 style={{ margin: 0, color: '#0f172a', fontSize: '22px', fontWeight: '900' }}>Recomendaciones</h3>
                        <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '14px' }}>Todo lo que necesitas saber para tu experiencia mundialista.</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <a href={pdfRecoGenerales} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '15px', background: 'white', color: '#334155', padding: '16px', borderRadius: '16px', textDecoration: 'none', fontWeight: '800', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                            <span style={{ fontSize: '24px' }}>🌍</span> 
                            <div>
                                <div style={{ fontSize: '15px' }}>Recomendaciones Generales</div>
                                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '500' }}>Documentación, equipaje y clima</div>
                            </div>
                        </a>
                        
                        <a href={pdfRecoEstadio} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '15px', background: 'white', color: '#334155', padding: '16px', borderRadius: '16px', textDecoration: 'none', fontWeight: '800', border: '1px solid #cbd5e1', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                            <span style={{ fontSize: '24px' }}>🏟️</span> 
                            <div>
                                <div style={{ fontSize: '15px' }}>Ingreso al Estadio</div>
                                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: '500' }}>Objetos permitidos y controles</div>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        )}

        {/* ========================================================= */}
        {/* 6. Modal de Conectividad (Landing Page Mockup) */}
        {showConectividadModal && (
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 10002, display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(5px)' }}>
                <div className="modal-content" style={{ width: '100%', maxWidth: '420px', height: '100%', maxHeight: '90vh', backgroundColor: 'white', borderRadius: '28px', position: 'relative', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
                    
                    <button onClick={() => setShowConectividadModal(false)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.5)', borderRadius: '50%', width: '35px', height: '35px', fontSize: '14px', cursor: 'pointer', zIndex: 10, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>✖</button>
                    
                    {/* Header Azul */}
                    <div style={{ backgroundColor: '#004b87', padding: '30px 20px', textAlign: 'center', borderTopLeftRadius: '28px', borderTopRightRadius: '28px' }}>
                         <img src={logoOssa} alt="Ossa Logo" style={{ height: '40px', filter: 'brightness(0) invert(1)' }} />
                    </div>

                    <div style={{ padding: '25px', color: '#334155' }}>
                        <div style={{ textAlign: 'center', marginBottom: '25px' }}>
                            <p style={{ margin: '0 0 5px 0', fontSize: '14px' }}>En tu plan según el paquete adquirido</p>
                            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '900' }}>incluye uno de estos dos planes</h3>
                        </div>

                        {/* PLANES A Y B */}
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                            <div style={{ flex: 1, backgroundColor: '#2563eb', color: 'white', borderRadius: '16px', padding: '15px 10px', textAlign: 'center', boxShadow: '0 4px 10px rgba(37,99,235,0.3)' }}>
                                <div style={{ fontSize: '20px', fontWeight: '900' }}>Plan A</div>
                                <div style={{ fontSize: '11px', marginTop: '5px' }}>México - USA - Canadá</div>
                            </div>
                            <div style={{ flex: 1, backgroundColor: 'white', color: '#2563eb', borderRadius: '16px', padding: '15px 10px', textAlign: 'center', border: '2px solid #e2e8f0' }}>
                                <div style={{ fontSize: '20px', fontWeight: '900' }}>Plan B</div>
                                <div style={{ fontSize: '11px', marginTop: '5px' }}>USA</div>
                            </div>
                            <div style={{ flex: 1, backgroundColor: 'white', color: '#2563eb', borderRadius: '16px', padding: '15px 10px', textAlign: 'center', border: '2px solid #e2e8f0' }}>
                                <div style={{ fontSize: '20px', fontWeight: '900' }}>Plan C</div>
                                <div style={{ fontSize: '11px', marginTop: '5px' }}>México</div>
                            </div>
                        </div>
                        <div style={{ textAlign: 'center', color: '#2563eb', fontSize: '14px', fontWeight: '600', marginBottom: '30px' }}>Datos ilimitados</div>

                        {/* COBERTURA */}
                        <h4 style={{ color: '#2563eb', fontSize: '18px', borderBottom: '1px solid #bfdbfe', paddingBottom: '5px', marginBottom: '15px' }}>Cobertura:</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
                            <div style={{ backgroundColor: '#f8fafc', padding: '15px', borderRadius: '12px', flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', fontSize: '14px', fontWeight: '500' }}>🇲🇽 México</div>
                                <div style={{ height: '1px', background: '#e2e8f0', marginBottom: '10px' }}></div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', fontSize: '14px', fontWeight: '500' }}>🇺🇸 Estados Unidos</div>
                                <div style={{ height: '1px', background: '#e2e8f0', marginBottom: '10px' }}></div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '500' }}>🇨🇦 Canadá</div>
                            </div>
                            <div style={{ fontSize: '60px' }}>🌎</div> {/* Placeholder del mapa */}
                        </div>

                        {/* MANUALES */}
                        <h4 style={{ color: '#2563eb', fontSize: '18px', borderBottom: '1px solid #bfdbfe', paddingBottom: '5px', marginBottom: '15px' }}>Manuales de instalación:</h4>
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
                            <button style={{ flex: 1, backgroundColor: '#004b87', color: 'white', border: 'none', padding: '12px', borderRadius: '25px', fontWeight: 'bold', display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
                                🍎 Iphone
                            </button>
                            <button style={{ flex: 1, backgroundColor: '#004b87', color: 'white', border: 'none', padding: '12px', borderRadius: '25px', fontWeight: 'bold', display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
                                🤖 Android
                            </button>
                        </div>

                        {/* TIPS */}
                        <h4 style={{ color: '#2563eb', fontSize: '18px', borderBottom: '1px solid #bfdbfe', paddingBottom: '5px', marginBottom: '15px' }}>Tips de uso:</h4>
                        <p style={{ fontSize: '12px', lineHeight: '1.5', color: '#475569', marginBottom: '10px' }}>
                            🔔 Recuerda que tu dispositivo debe contar con bandas abiertas y no debe tener ningún tipo de bloqueo por parte del operador.
                        </p>
                        <div style={{ height: '1px', background: '#e2e8f0', margin: '10px 0' }}></div>
                        <p style={{ fontSize: '12px', lineHeight: '1.5', color: '#475569', marginBottom: '30px' }}>
                            📶 Nuestros planes requieren habilitar la función de roaming de datos de la SIM/eSIM Conecty para la conexión del plan. No te preocupes, esto no genera ningún costo extra.
                        </p>

                        {/* BOTÓN WHATSAPP */}
                        <div style={{ textAlign: 'center', paddingBottom: '20px' }}>
                            <a href="https://api.whatsapp.com/send/?phone=573052555249&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', backgroundColor: '#22c55e', color: 'white', textDecoration: 'none', padding: '15px 30px', borderRadius: '30px', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 5px 15px rgba(34,197,94,0.3)' }}>
                                <div style={{ fontSize: '24px', marginBottom: '5px' }}>💬</div>
                                ¿Tienes dudas? <span style={{ fontWeight: 'normal' }}>Habla con el equipo de soporte</span>
                            </a>
                        </div>

                    </div>
                </div>
            </div>
        )}
{/* --- BOTTOM NAVIGATION (CORRECCIÓN DEFINITIVA) --- */}
      <div className="bottom-nav" style={{position: 'fixed', bottom: 0, left: 0, right: 0, width: '100%', background: 'white', display: 'flex', justifyContent: 'space-between', padding: '12px 15px 20px 15px', boxShadow: '0 -10px 25px rgba(0,0,0,0.05)', zIndex: 999999, borderTopLeftRadius: '25px', borderTopRightRadius: '25px', boxSizing: 'border-box'}}>
          
          <div onClick={() => navigate('/home')} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--primary-color, #004b87)', cursor: 'pointer' }}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
              <span style={{ fontSize: '11px', fontWeight: '800', marginTop: '4px' }}>Inicio</span>
          </div>

          <div onClick={() => navigate('/my-trip')} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer' }}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/></svg>
              <span style={{ fontSize: '11px', fontWeight: '700', marginTop: '4px' }}>Mi Viaje</span>
          </div>

          <div onClick={() => navigate('/chat')} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer' }}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z"/></svg>
              <span style={{ fontSize: '11px', fontWeight: '700', marginTop: '4px' }}>AutoBot</span>
          </div>

          <div onClick={() => navigate('/profile')} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer' }}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              <span style={{ fontSize: '11px', fontWeight: '700', marginTop: '4px' }}>Perfil</span>
          </div>
      </div>
    </div>
  );
};

export default Home;