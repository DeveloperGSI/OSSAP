// src/pages/Wallet.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/wallet.css';

const Wallet = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null); // null = vista principal

  // Datos simulados para cada categoría (Visualización demo premium)
  const walletData = {
    flights: {
      title: 'Pases de Abordar',
      items: [
        { id: 1, title: 'BOG → YYZ', desc: 'Vuelo AM402 • Asiento 12A • 10 Jun 08:00 AM', color: '#2196F3' }
      ]
    },
    hotels: {
      title: 'Reservas de Hotel',
      items: [
        { id: 1, title: 'Fairmont Royal York', desc: 'Check-in: 10 Jun • 5 Noches • Conf: #HTL-8892', color: '#9C27B0' }
      ]
    },
    tickets: {
      title: 'Tickets y Entradas',
      items: [
        { id: 1, title: 'CN Tower Access', desc: 'Entrada General • 11 Jun 02:00 PM', color: '#4CAF50' }
      ]
    },
    documents: {
      title: 'Documentos Personales',
      items: [
        { id: 1, title: 'Seguro de Viaje', desc: 'Póliza #992811 • Assist Card', color: '#FF9800' },
        { id: 2, title: 'Pasaporte Digital', desc: 'Pendiente de carga', color: '#e2e8f0' },
        { id: 3, title: 'Visa / ETA', desc: 'Pendiente de carga', color: '#e2e8f0' }
      ]
    }
  };

  // 🟢 ALERTA ESTRATÉGICA PARA GANAR TIEMPO Y DAR SEGURIDAD
  const handleUploadClick = () => {
    alert("🔒 Bóveda de Seguridad Nivel Bancario:\n\nPor regulaciones internacionales de protección de datos personales, el módulo de carga de Pasaportes y Visas se habilitará en tu cuenta meses previos al Mundial 2026. ¡Te notificaremos cuando puedas subir tus documentos de forma encriptada!");
  };

  return (
    <div className="wallet-container" style={{ paddingBottom: '90px' }}>
        
        {/* HEADER SIMPLE */}
        <div className="header" style={{paddingBottom: '10px', background: 'linear-gradient(135deg, #002244 0%, #004b87 100%)'}}>
             <div className="header-top" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px' }}>
                <div className="back-button" onClick={() => navigate('/home')} style={{ cursor: 'pointer' }}>
                    <svg width="24" height="24" fill="white" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
                </div>
                <div className="header-title" style={{ color: 'white', fontSize: '18px', fontWeight: 'bold' }}>Mi Billetera VIP</div>
                <div style={{width: '24px'}}></div> {/* Espaciador */}
            </div>
        </div>

        <div className="main-content-wallet" style={{ padding: '20px' }}>
            
            {/* VISTA PRINCIPAL (Categorías) */}
            {!selectedCategory && (
                <div id="wallet-main-view" className="fade-in-active">
                    <div style={{ marginBottom: '20px' }}>
                        <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#1e293b' }}>Bóveda de Viaje</h2>
                        <p style={{ fontSize: '13px', color: '#64748b' }}>Todos tus documentos centralizados en un solo lugar.</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px' }}>
                        {/* CARD VUELOS */}
                        <button className="category-card" onClick={() => setSelectedCategory('flights')} style={{ background: 'white', border: 'none', borderRadius: '16px', padding: '15px', display: 'flex', alignItems: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', width: '100%', cursor: 'pointer' }}>
                            <div style={{ background: '#eff6ff', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '24px', marginRight: '15px' }}>✈️</div>
                            <div style={{ flex: 1, textAlign: 'left' }}>
                                <div style={{ fontWeight: '800', color: '#334155', fontSize: '16px' }}>Pases de Abordar</div>
                                <div style={{ fontSize: '12px', color: '#94a3b8' }}>{walletData.flights.items.length} documentos</div>
                            </div>
                            <div style={{ color: '#cbd5e1', fontSize: '24px' }}>›</div>
                        </button>

                        {/* CARD HOTELES */}
                        <button className="category-card" onClick={() => setSelectedCategory('hotels')} style={{ background: 'white', border: 'none', borderRadius: '16px', padding: '15px', display: 'flex', alignItems: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', width: '100%', cursor: 'pointer' }}>
                            <div style={{ background: '#faf5ff', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '24px', marginRight: '15px' }}>🏨</div>
                            <div style={{ flex: 1, textAlign: 'left' }}>
                                <div style={{ fontWeight: '800', color: '#334155', fontSize: '16px' }}>Reservas de Hotel</div>
                                <div style={{ fontSize: '12px', color: '#94a3b8' }}>{walletData.hotels.items.length} documentos</div>
                            </div>
                            <div style={{ color: '#cbd5e1', fontSize: '24px' }}>›</div>
                        </button>

                        {/* CARD TICKETS */}
                        <button className="category-card" onClick={() => setSelectedCategory('tickets')} style={{ background: 'white', border: 'none', borderRadius: '16px', padding: '15px', display: 'flex', alignItems: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', width: '100%', cursor: 'pointer' }}>
                            <div style={{ background: '#f0fdf4', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '24px', marginRight: '15px' }}>🎟️</div>
                            <div style={{ flex: 1, textAlign: 'left' }}>
                                <div style={{ fontWeight: '800', color: '#334155', fontSize: '16px' }}>Tickets y Entradas</div>
                                <div style={{ fontSize: '12px', color: '#94a3b8' }}>{walletData.tickets.items.length} documentos</div>
                            </div>
                            <div style={{ color: '#cbd5e1', fontSize: '24px' }}>›</div>
                        </button>

                        {/* CARD DOCUMENTOS */}
                        <button className="category-card" onClick={() => setSelectedCategory('documents')} style={{ background: 'white', border: 'none', borderRadius: '16px', padding: '15px', display: 'flex', alignItems: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', width: '100%', cursor: 'pointer', borderLeft: '4px solid #0148A7' }}>
                            <div style={{ background: '#fff7ed', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '24px', marginRight: '15px' }}>🪪</div>
                            <div style={{ flex: 1, textAlign: 'left' }}>
                                <div style={{ fontWeight: '800', color: '#334155', fontSize: '16px' }}>Mis Documentos</div>
                                <div style={{ fontSize: '12px', color: '#f59e0b', fontWeight: 'bold' }}>Acción Requerida</div>
                            </div>
                            <div style={{ color: '#cbd5e1', fontSize: '24px' }}>›</div>
                        </button>
                    </div>
                </div>
            )}

            {/* VISTA DETALLE */}
            {selectedCategory && (
                <div id="wallet-detail-view" className="fade-in-active">
                    <button id="back-to-wallet" onClick={() => setSelectedCategory(null)} style={{ background: 'transparent', border: 'none', color: '#64748b', fontSize: '14px', fontWeight: 'bold', display: 'flex', alignItems: 'center', marginBottom: '20px', cursor: 'pointer' }}>
                        <span style={{ fontSize: '20px', marginRight: '5px', lineHeight: '1' }}>‹</span> Volver a categorías
                    </button>
                    
                    <h2 style={{ fontSize: '24px', fontWeight: '900', color: '#0148A7', marginBottom: '20px' }}>
                        {walletData[selectedCategory].title}
                    </h2>
                    
                    <div id="detail-content" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {walletData[selectedCategory].items.map((item) => (
                            <div key={item.id} className="wallet-item-card" style={{ background: 'white', padding: '15px', borderRadius: '12px', borderLeft: `5px solid ${item.color}`, boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
                                <div style={{ fontWeight: '800', color: '#1e293b', fontSize: '16px' }}>{item.title}</div>
                                <div style={{ color: '#64748b', fontSize: '13px', marginTop: '5px' }}>{item.desc}</div>
                                
                                {/* Mostrar botón "Ver" solo en documentos ya cargados (color diferente a gris) */}
                                {item.color !== '#e2e8f0' && (
                                    <div style={{textAlign: 'right', marginTop: '10px'}}>
                                        <button style={{padding: '6px 15px', background: '#f1f5f9', color: '#334155', fontWeight: 'bold', border: 'none', borderRadius: '8px', fontSize: '12px', cursor: 'pointer'}}>
                                            Ver Archivo
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* 🟢 BOTÓN DE SUBIDA SOLO EN LA CATEGORÍA DE DOCUMENTOS */}
                        {selectedCategory === 'documents' && (
                            <button onClick={handleUploadClick} style={{ width: '100%', padding: '16px', background: 'linear-gradient(135deg, #0148A7 0%, #00C851 100%)', color: 'white', border: 'none', borderRadius: '16px', marginTop: '15px', fontWeight: '900', fontSize: '15px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', cursor: 'pointer', boxShadow: '0 8px 20px rgba(1, 72, 167, 0.3)' }}>
                                <span>⬆️</span> Subir Documento Oficial
                            </button>
                        )}
                    </div>
                </div>
            )}

        </div>

        {/* BOTTOM NAV ACTUALIZADO */}
        <div style={{ position: 'fixed', bottom: 0, left: 0, width: '100%', background: 'white', display: 'flex', justifyContent: 'space-around', padding: '12px 0 20px 0', boxShadow: '0 -10px 25px rgba(0,0,0,0.05)', zIndex: 100, borderTopLeftRadius: '25px', borderTopRightRadius: '25px' }}>
            <a onClick={() => navigate('/home')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer', textDecoration: 'none' }}>
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
                <span style={{ fontSize: '11px', fontWeight: '700', marginTop: '4px' }}>Inicio</span>
            </a>
            <a onClick={() => navigate('/my-trip')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer', textDecoration: 'none' }}>
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/></svg>
                <span style={{ fontSize: '11px', fontWeight: '700', marginTop: '4px' }}>Mi Viaje</span>
            </a>
            <a onClick={() => navigate('/chat')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer', textDecoration: 'none' }}>
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z"/></svg>
                <span style={{ fontSize: '11px', fontWeight: '700', marginTop: '4px' }}>AutoBot</span>
            </a>
             <a onClick={() => navigate('/profile')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--primary-color, #0148A7)', cursor: 'pointer', textDecoration: 'none' }}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              <span style={{ fontSize: '11px', fontWeight: '800', marginTop: '4px' }}>Mi Wallet</span>
          </a>
        </div>

    </div>
  );
};

export default Wallet;