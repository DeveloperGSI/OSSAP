// src/pages/MyTrip.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../assets/css/my-trip.css'; 

const MyTrip = () => {
  const navigate = useNavigate();
  const location = useLocation(); 
  
  const [tripData, setTripData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeFilter, setActiveFilter] = useState(location.state?.category || 'todo');

  const API_URL = 'https://ossapp.ossayasociados.com.co/api/plans/my-trip';

  useEffect(() => {
    const fetchTrip = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                setErrorMsg("Debes iniciar sesión primero");
                setLoading(false);
                return;
            }

            const response = await fetch(API_URL, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json', 'auth-token': token }
            });

            const data = await response.json();

            if (data.success) {
                setTripData(data.data);
            } else {
                setErrorMsg(data.message || "No tienes un viaje asignado.");
            }
        } catch (err) {
            setErrorMsg("Error de conexión con el servidor.");
        } finally {
            setLoading(false);
        }
    };
    fetchTrip();
  }, []);

  if (loading) return <div style={{textAlign:'center', padding:'50px', backgroundColor: 'white', color: '#1e293b'}}>Cargando tu experiencia... ✈️</div>;
  if (errorMsg) return <div style={{padding:'50px', textAlign:'center', color:'red', backgroundColor: 'white'}}>{errorMsg}</div>;
  if (!tripData) return <div style={{textAlign:'center', backgroundColor: 'white', color: '#1e293b'}}>No hay datos disponibles.</div>;

  const { name, mainLocation, startDate, activities, flightItinerary } = tripData;
  const fechaTexto = startDate ? new Date(startDate).toLocaleDateString() : 'Fecha por definir';
  
  const openGoogleMaps = (destination) => {
    if (!destination) return;
    const url = `http://googleusercontent.com/maps.google.com/?q=${encodeURIComponent(destination)}`;
    window.open(url, '_blank'); 
  };

  const filteredActivities = activities ? activities.filter(act => {
      if (activeFilter === 'todo') return true;
      return act.type === activeFilter;
  }) : [];

  const groupedActivities = filteredActivities.reduce((grupos, act) => {
      const dia = act.date || 'Días por definir';
      if (!grupos[dia]) { grupos[dia] = []; }
      grupos[dia].push(act);
      return grupos;
  }, {});

  const tabStyles = {
    container: { display: 'flex', overflowX: 'auto', gap: '10px', padding: '10px 0', marginBottom: '20px', scrollbarWidth: 'none' },
    button: (isActive) => ({ padding: '8px 16px', borderRadius: '20px', border: 'none', whiteSpace: 'nowrap', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer', transition: 'all 0.3s ease', backgroundColor: isActive ? 'var(--primary-color, #004b87)' : '#f1f5f9', color: isActive ? 'white' : '#64748b', boxShadow: isActive ? '0 4px 10px rgba(0,75,135,0.3)' : 'none' })
  };

  return (
    <div className="my-trip-container" style={{ backgroundColor: '#f0f4f8', minHeight: '100vh', paddingBottom: '100px' }}>
      
      {/* 🟢 BLINDAJE CONTRA MODO OSCURO GLOBAL EN ESTE COMPONENTE */}
      <style>{`
        * { color-scheme: light !important; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* HEADER */}
      <div style={{ background: '#004b87', padding: '20px', color: 'white', display: 'flex', alignItems: 'center' }}>
        <div onClick={() => navigate('/home')} style={{ cursor: 'pointer', marginRight: '15px' }}>
          <svg width="24" height="24" fill="white" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </div>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>Mi Viaje</div>
      </div>

      <div style={{ padding: '20px' }}>
        
        {/* RESUMEN DEL PLAN */}
        <div style={{ marginBottom: '20px', background: 'white', padding: '20px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <div style={{ fontSize: '22px', fontWeight: '900', color: '#1e293b' }}>{name}</div>
            <div style={{ color: '#64748b', marginTop: '5px', fontSize: '14px' }}>Inicio: {fechaTexto}</div>
            <div style={{ fontSize: '14px', color: '#004b87', marginTop: '5px', fontWeight: 'bold' }}>📍 {mainLocation}</div>
        </div>

        {/* 🟢 NUEVO ITINERARIO AÉREO RESPONSIVO (TARJETAS) */}
        {flightItinerary && flightItinerary.length > 0 && (
            <div style={{ marginBottom: '25px', backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 25px rgba(0,0,0,0.06)', border: '1px solid #bde0fe' }}>
                <div style={{ backgroundColor: '#004b87', padding: '12px', textAlign: 'center', fontWeight: '900', color: 'white', textTransform: 'uppercase', fontSize: '14px', letterSpacing: '1px' }}>
                    ✈️ Tiquetes Aéreos
                </div>
                <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '12px', backgroundColor: 'white' }}>
                    {flightItinerary.map((flight, idx) => (
                        <div key={idx} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '15px', position: 'relative' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px dashed #cbd5e1', paddingBottom: '8px', marginBottom: '8px' }}>
                                <div style={{ fontWeight: '900', color: '#004b87', fontSize: '15px' }}>Vuelo: {flight.flightNumber}</div>
                                <div style={{ fontWeight: 'bold', color: '#e11d48', fontSize: '13px' }}>📅 {flight.date}</div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ color: '#334155', fontWeight: '800', fontSize: '14px', maxWidth: '65%' }}>📍 {flight.route}</div>
                                <div style={{ color: '#1e293b', fontWeight: '900', fontSize: '13px', background: '#e0f2fe', padding: '5px 10px', borderRadius: '8px' }}>⏱ {flight.time}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* MENÚ DE FILTROS */}
        <div style={tabStyles.container} className="hide-scrollbar">
            <button style={tabStyles.button(activeFilter === 'todo')} onClick={() => setActiveFilter('todo')}>🗓️ Todo el Itinerario</button>
            <button style={tabStyles.button(activeFilter === 'hotel')} onClick={() => setActiveFilter('hotel')}>🏨 Hoteles</button>
            <button style={tabStyles.button(activeFilter === 'traslado')} onClick={() => setActiveFilter('traslado')}>🚐 Traslados</button>
            <button style={tabStyles.button(activeFilter === 'tour')} onClick={() => setActiveFilter('tour')}>📷 Tours</button>
        </div>

        {/* LISTA DE ACTIVIDADES */}
        <div>
            {Object.keys(groupedActivities).length > 0 ? (
                Object.keys(groupedActivities).map((fecha, index) => (
                    <div key={index} style={{ marginBottom: '35px' }}>
                        <div style={{ backgroundColor: '#004b87', color: 'white', padding: '12px 15px', borderRadius: '14px', fontWeight: '900', fontSize: '15px', marginBottom: '15px', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,75,135,0.2)' }}>
                            📅 {fecha.toUpperCase()}
                        </div>
                        <div>
                            {groupedActivities[fecha].map((act, actIndex) => (
                                <div key={actIndex} style={{ background: 'white', padding: '18px', borderRadius: '16px', marginBottom: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.04)', borderLeft: '5px solid #004b87' }}>
                                    <div style={{ fontWeight: '900', color: '#e74c3c', fontSize: '14px', marginBottom: '8px' }}>⏰ {act.time || 'A definir'}</div>
                                    <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1e293b' }}>
                                        {act.type === 'vuelo' && '✈️ '}{act.type === 'hotel' && '🏨 '}{act.type === 'partido' && '⚽ '}{act.type === 'traslado' && '🚐 '}{act.title}
                                    </div>
                                    {act.description && <div style={{ fontSize: '13px', color: '#64748b', marginTop: '5px' }}>{act.description}</div>}
                                    {act.location && (
                                        <button onClick={() => openGoogleMaps(act.location)} style={{ marginTop: '12px', background: '#e0f2fe', color: '#0369a1', border: 'none', padding: '8px 15px', borderRadius: '20px', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer' }}>📍 Ver en Maps</button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            ) : (
                <div style={{textAlign:'center', padding:'40px', background:'white', borderRadius:'20px', border:'1px dashed #cbd5e1'}}>
                    <p style={{fontWeight: 'bold', color: '#475569'}}>No hay actividades disponibles</p>
                </div>
            )}
        </div>
      </div>

      {/* 🟢 BARRA DE NAVEGACIÓN INFERIOR BLINDADA */}
      <div style={{position: 'fixed', bottom: 0, left: 0, right: 0, width: '100%', background: 'white', display: 'flex', justifyContent: 'space-between', padding: '12px 15px 20px 15px', boxShadow: '0 -10px 25px rgba(0,0,0,0.05)', zIndex: 99999, borderTopLeftRadius: '25px', borderTopRightRadius: '25px', boxSizing: 'border-box'}}>
          <div onClick={() => navigate('/home')} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer' }}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
              <span style={{ fontSize: '11px', fontWeight: '800', marginTop: '4px' }}>Inicio</span>
          </div>
          <div onClick={() => navigate('/my-trip')} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#004b87', cursor: 'pointer' }}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/></svg>
              <span style={{ fontSize: '11px', fontWeight: '900', marginTop: '4px' }}>Mi Viaje</span>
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

export default MyTrip;