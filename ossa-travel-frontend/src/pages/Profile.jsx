// src/pages/Profile.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/profile.css'; 

// 🟢 IMPORTACIONES CORRECTAS Y MODERNAS PARA EL PDF
import { jsPDF } from "jspdf";
import autoTable from 'jspdf-autotable';

const Profile = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false); 
  const [isTipsExpanded, setIsTipsExpanded] = useState(false); 
  const [isDownloading, setIsDownloading] = useState(false); 
  
  // ESTADO DEL USUARIO 
  const [user, setUser] = useState({
    name: 'Cargando...',
    email: '...',
    role: 'viajero'
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
        try {
            setUser(JSON.parse(storedUser));
        } catch (e) {
            console.error("Error leyendo usuario", e);
        }
    }
    setIsVisible(true);
  }, []);

  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de que deseas cerrar sesión?')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  const openWhatsApp = () => {
    window.open('https://wa.me/573208027161?text=Hola%20equipo%20Ossa,%20necesito%20ayuda%20desde%20mi%20perfil', '_blank');
  };

  const showLegalAlert = (title) => {
    alert(`📄 ${title}\n\nEste documento está siendo procesado por el equipo legal para la versión final de la aplicación. Ossa Travel garantiza la protección de todos tus datos según las leyes internacionales.`);
  };

  // =================================================================
  // 🟢 FUNCIÓN MAESTRA CON jsPDF (Sin Pantallas Blancas)
  // =================================================================
  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    const token = localStorage.getItem('token');
    
    if (!token) {
        alert("Debes iniciar sesión para descargar tu itinerario.");
        setIsDownloading(false);
        return;
    }

    try {
        // 1. Traer datos del servidor
        const response = await fetch('https://ossapp.ossayasociados.com.co/api/plans/my-trip', {
            method: 'GET',
            headers: { 'Content-Type': 'application/json', 'auth-token': token }
        });

        const result = await response.json();

        if (!result.success || !result.data) {
            alert("No se encontró un itinerario asignado a tu perfil.");
            setIsDownloading(false);
            return;
        }

        const trip = result.data;
        const { name, mainLocation, startDate, flightItinerary, activities } = trip;
        const fechaTexto = startDate ? new Date(startDate).toLocaleDateString() : 'Fecha por definir';

        // 2. Agrupar actividades por fecha
        const groupedActivities = (activities || []).reduce((grupos, act) => {
            const dia = act.date || 'Días por definir';
            if (!grupos[dia]) { grupos[dia] = []; }
            grupos[dia].push(act);
            return grupos;
        }, {});

        // 3. INICIALIZAR EL DOCUMENTO PDF
        const doc = new jsPDF();
        let currentY = 20;

        // Membrete / Cabecera
        doc.setFontSize(16);
        doc.setTextColor(0, 75, 135); // Azul Ossa
        doc.setFont("helvetica", "bold");
        doc.text("OSSA & ASOCIADOS S.A. - VIAJES Y TURISMO VIP", 14, currentY);
        currentY += 15;

        // Título del Itinerario
        doc.setFontSize(14);
        doc.setTextColor(225, 29, 72); // Rojo
        doc.text(`ITINERARIO OFICIAL: ${name}`, 14, currentY);
        currentY += 8;

        // Subtítulo
        doc.setFontSize(10);
        doc.setTextColor(71, 85, 105); // Gris
        doc.setFont("helvetica", "normal");
        doc.text(`Sede Principal: ${mainLocation}   |   Fecha de Inicio: ${fechaTexto}`, 14, currentY);
        currentY += 10;

        // Línea divisoria
        doc.setDrawColor(0, 75, 135);
        doc.setLineWidth(0.5);
        doc.line(14, currentY, 196, currentY);
        currentY += 15;

        // ✈️ SECCIÓN DE VUELOS
        if (flightItinerary && flightItinerary.length > 0) {
            doc.setFontSize(12);
            doc.setTextColor(30, 41, 59);
            doc.setFont("helvetica", "bold");
            doc.text("ITINERARIO AÉREO", 14, currentY);
            currentY += 5;

            const flightBody = flightItinerary.map(f => [f.flightNumber, f.date, f.route, f.time]);

            // Dibujar tabla usando autoTable
            autoTable(doc, {
                startY: currentY,
                head: [['VUELO', 'FECHA', 'RUTA', 'HORAS']],
                body: flightBody,
                theme: 'striped',
                headStyles: { fillColor: [0, 75, 135], textColor: 255, fontStyle: 'bold' },
                styles: { fontSize: 9, cellPadding: 3 },
            });
            
            // Actualizar la posición Y después de la tabla
            currentY = doc.lastAutoTable.finalY + 15;
        }

        // 📅 SECCIÓN DE ACTIVIDADES
        doc.setFontSize(12);
        doc.setTextColor(30, 41, 59);
        doc.setFont("helvetica", "bold");
        doc.text("CRONOGRAMA DE ACTIVIDADES", 14, currentY);
        currentY += 10;

        // Mapear por días
        Object.keys(groupedActivities).forEach(fecha => {
            // Salto de página preventivo si estamos muy abajo
            if (currentY > 260) {
                doc.addPage();
                currentY = 20;
            }

            // Título del Día (Fondo azul)
            doc.setFillColor(1, 72, 167); 
            doc.rect(14, currentY, 182, 8, 'F');
            doc.setFontSize(11);
            doc.setTextColor(255, 255, 255);
            doc.text(fecha.toUpperCase(), 16, currentY + 6);
            currentY += 15;

            // Actividades del día
            groupedActivities[fecha].forEach(act => {
                // Salto de página si la actividad no cabe
                if (currentY > 270) {
                    doc.addPage();
                    currentY = 20;
                }

                // Hora
                doc.setFontSize(10);
                doc.setFont("helvetica", "bold");
                doc.setTextColor(225, 29, 72); 
                doc.text(act.time || 'A definir', 14, currentY);

                // Título
                doc.setTextColor(30, 41, 59);
                doc.text(act.title, 40, currentY);

                // Descripción
                if (act.description) {
                    currentY += 5;
                    doc.setFontSize(9);
                    doc.setFont("helvetica", "normal");
                    doc.setTextColor(100, 116, 139);
                    // Romper texto largo en líneas para que no se salga de la hoja
                    const splitDesc = doc.splitTextToSize(act.description, 150);
                    doc.text(splitDesc, 40, currentY);
                    currentY += (splitDesc.length * 4);
                }
                currentY += 8;
            });
            currentY += 5;
        });

        // 4. GUARDAR EL ARCHIVO EN EL DISPOSITIVO
        doc.save(`Itinerario_OSSA_${name.replace(/\s+/g, '_')}.pdf`);
        
    } catch (error) {
        console.error("Error al descargar PDF:", error);
        alert("Ocurrió un error al generar tu PDF. Verifica tu conexión.");
    } finally {
        setIsDownloading(false);
    }
  };

  return (
    <div className={`profile-container ${isVisible ? 'fade-in-active' : ''}`} style={{opacity: isVisible ? 1 : 0, transition: 'opacity 0.5s', backgroundColor: '#f0f4f8', minHeight: '100vh', paddingBottom: '120px'}}>
      
      {/* --- HEADER AZUL --- */}
      <div className="profile-header" style={{background: 'linear-gradient(135deg, #002244 0%, #004b87 100%)', padding: '20px 20px 40px 20px'}}>
        <div className="header-top" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div className="back-button" onClick={() => navigate('/home')} style={{cursor: 'pointer'}}>
                <svg width="24" height="24" fill="white" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
            </div>
            <div className="header-title" style={{color: 'white', fontSize: '18px', fontWeight: 'bold'}}>Mi Perfil VIP</div>
            <div style={{width: '24px'}}></div> 
        </div>
      </div>

      {/* --- PROFILE CARD --- */}
      <div className="profile-card" style={{margin: '20px', background: 'white', borderRadius: '24px', padding: '25px', boxShadow: '0 10px 30px rgba(0,0,0,0.08)', position: 'relative', marginTop: '-30px', zIndex: 10, textAlign: 'center'}}>
        <div className="profile-avatar" style={{width: '90px', height: '90px', background: '#0148A7', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '45px', color: 'white', margin: '0 auto 15px auto', border: '5px solid white', boxShadow: '0 5px 15px rgba(0,0,0,0.1)'}}>
            👤
        </div>
        
        <div className="profile-name" style={{fontSize: '22px', fontWeight: '900', color: '#1e293b'}}>{user.name}</div>
        <div className="profile-email" style={{fontSize: '14px', color: '#64748b', marginBottom: '15px'}}>{user.email}</div>
        
        <div className="stats-grid" style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '20px', borderTop: '1px solid #f1f5f9', paddingTop: '20px'}}>
            <div className="stat-item" style={{background: '#f8fafc', padding: '15px', borderRadius: '15px'}}>
                <div className="stat-value" style={{fontSize: '26px', fontWeight: '900', color: '#0148A7'}}>1</div>
                <div className="stat-label" style={{fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold'}}>Viajes Activos</div>
            </div>
            <div className="stat-item" style={{background: '#f8fafc', padding: '15px', borderRadius: '15px'}}>
                <div className="stat-value" style={{fontSize: '26px', fontWeight: '900', color: '#0148A7'}}>0</div>
                <div className="stat-label" style={{fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 'bold'}}>Ossa Puntos</div>
            </div>
        </div>
      </div>

      {/* --- MENU OPTIONS --- */}
      <div className="main-content" style={{padding: '0 20px'}}>
        
        {/* SECCIÓN: MI CUENTA */}
        <div className="menu-section" style={{marginBottom: '20px'}}>
            <div className="menu-title" style={{fontSize: '14px', fontWeight: 'bold', color: '#64748b', marginBottom: '10px', textTransform: 'uppercase'}}>Mi Viaje</div>
            
            <div style={{background: 'white', padding: '20px', borderRadius: '18px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)'}}>
                <div className="menu-item" onClick={() => navigate('/my-trip')} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '15px' }}>
                    <div style={{fontSize: '24px', marginRight: '15px'}}>📋</div>
                    <div style={{flex: 1, fontWeight: 'bold', color: '#334155'}}>Itinerario Detallado</div>
                    <div style={{color: '#cbd5e1', fontSize: '20px'}}>›</div>
                </div>
                
                {/* 🟢 BOTÓN ACTUALIZADO PARA jsPDF */}
                <button 
                    onClick={handleDownloadPDF}
                    disabled={isDownloading}
                    style={{ 
                        width: '100%',
                        cursor: isDownloading ? 'not-allowed' : 'pointer',
                        opacity: isDownloading ? 0.7 : 1,
                        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', 
                        border: '2px dashed #0148A7', background: isDownloading ? '#eff6ff' : 'transparent', 
                        color: '#0148A7', padding: '12px', borderRadius: '12px', fontWeight: 'bold', fontSize: '13px', 
                        transition: 'background 0.2s' 
                    }}
                >
                    {isDownloading ? (
                         <span>⏳ Generando tu documento VIP...</span>
                    ) : (
                        <>
                            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></svg>
                            Descargar Itinerario (PDF)
                        </>
                    )}
                </button>
            </div>
        </div>

        {/* 🟡 SECCIÓN: CONSEJOS ÚTILES */}
        <div className="menu-section" style={{marginBottom: '20px'}}>
            <div className="menu-title" style={{fontSize: '14px', fontWeight: 'bold', color: '#64748b', marginBottom: '10px', textTransform: 'uppercase'}}>Guía de Preparación</div>
            
            <div className="menu-item" onClick={() => setIsTipsExpanded(!isTipsExpanded)} style={{background: 'white', padding: '18px 20px', borderRadius: '18px', display: 'flex', alignItems: 'center', cursor: 'pointer', boxShadow: '0 5px 20px rgba(0,72,167,0.05)', position: 'relative', zIndex: 2, border: isTipsExpanded ? '2px solid #eff6ff' : '1px solid transparent', transition: 'all 0.3s'}}>
                <div style={{fontSize: '26px', marginRight: '15px', color: '#0148A7'}}>🏆</div>
                <div style={{flex: 1}}>
                    <div style={{fontWeight: '900', color: '#0148A7', fontSize: '16px'}}>Checklist del Viajero Experto</div>
                    <div style={{fontSize: '11px', color: '#64748b'}}>Ropa, documentos y recomendaciones.</div>
                </div>
                <div style={{color: '#cbd5e1', fontSize: '28px', transition: 'all 0.3s', transform: isTipsExpanded ? 'rotate(90deg)' : 'rotate(0deg)', marginLeft: '10px'}}>›</div>
            </div>

            <div className="tips-content" style={{ display: isTipsExpanded ? 'block' : 'none', marginTop: '-10px' }}>
                <div style={{ background: '#f8fafc', padding: '25px 20px 20px 20px', borderBottomLeftRadius: '18px', borderBottomRightRadius: '18px', color: '#334155', border: '1px solid #eff6ff', borderTop: 'none', position: 'relative', zIndex: 1, boxShadow: '0 10px 20px rgba(0,0,0,0.02)' }}>
                    <ul style={{ padding: '0', margin: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '15px', fontSize: '13px' }}>
                        <li style={{display: 'flex', alignItems: 'start', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid #e2e8f0'}}>
                            <div style={{fontSize: '20px', flexShrink: '0', marginTop: '-2px'}}>👕</div>
                            <div><span style={{fontWeight: '900', color: '#1e293b'}}>Ropa de Viaje:</span> <span style={{display: 'block', marginTop: '3px', color: '#64748b'}}>Empaca prendas ligeras y cómodas. No olvides una chaqueta o suéter ligero para las noches o el aire acondicionado en estadios.✈️</span></div>
                        </li>
                        <li style={{display: 'flex', alignItems: 'start', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid #e2e8f0'}}>
                            <div style={{fontSize: '20px', flexShrink: '0', marginTop: '-2px'}}>📖</div>
                            <div><span style={{fontWeight: '900', color: '#1e293b'}}>Pasaporte Vigente:</span> <span style={{display: 'block', marginTop: '3px', color: '#64748b'}}>Debe tener una vigencia mínima de 6 meses posteriores a tu fecha de regreso. ¡Revísalo hoy!⚽</span></div>
                        </li>
                        <li style={{display: 'flex', alignItems: 'start', gap: '12px', paddingBottom: '12px', borderBottom: '1px solid #e2e8f0'}}>
                            <div style={{fontSize: '20px', flexShrink: '0', marginTop: '-2px'}}>💉</div>
                            <div><span style={{fontWeight: '900', color: '#1e293b'}}>Vacunas al Día:</span> <span style={{display: 'block', marginTop: '3px', color: '#64748b'}}>Consulta a tu médico sobre las vacunas sugeridas para el continente y mantén tu carnet accesible.🏥</span></div>
                        </li>
                        <li style={{display: 'flex', alignItems: 'start', gap: '12px'}}>
                            <div style={{fontSize: '20px', flexShrink: '0', marginTop: '-2px'}}>🛂</div>
                            <div><span style={{fontWeight: '900', color: '#1e293b'}}>Visas/ETA Verificadas:</span> <span style={{display: 'block', marginTop: '3px', color: '#64748b'}}>Asegúrate de tener confirmados todos tus documentos de entrada (ETA para Canadá, ESTA/Visa para USA).🎟️</span></div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        
        {/* SECCIÓN: SOPORTE Y LEGAL */}
        <div className="menu-section" style={{marginBottom: '20px'}}>
            <div className="menu-title" style={{fontSize: '14px', fontWeight: 'bold', color: '#64748b', marginBottom: '10px', textTransform: 'uppercase'}}>Ayuda</div>
            <div className="menu-item" onClick={openWhatsApp} style={{background: 'white', padding: '15px', borderRadius: '15px', display: 'flex', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.03)', cursor: 'pointer', marginBottom: '10px'}}>
                <div style={{fontSize: '20px', marginRight: '15px'}}>💬</div>
                <div style={{flex: 1, fontWeight: 'bold', color: '#334155'}}>Contactar Soporte VIP (WhatsApp)</div>
                <div style={{color: '#cbd5e1'}}>›</div>
            </div>
            <div className="menu-item" onClick={() => showLegalAlert('Términos y Condiciones')} style={{background: 'white', padding: '15px', borderRadius: '15px', display: 'flex', alignItems: 'center', marginBottom: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.03)', cursor: 'pointer'}}>
                <div style={{fontSize: '20px', marginRight: '15px'}}>📜</div>
                <div style={{flex: 1, fontWeight: 'bold', color: '#334155'}}>Términos y Condiciones</div>
                <div style={{color: '#cbd5e1'}}>›</div>
            </div>
            <div className="menu-item" onClick={() => showLegalAlert('Política de Privacidad')} style={{background: 'white', padding: '15px', borderRadius: '15px', display: 'flex', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.03)', cursor: 'pointer'}}>
                <div style={{fontSize: '20px', marginRight: '15px'}}>🛡️</div>
                <div style={{flex: 1, fontWeight: 'bold', color: '#334155'}}>Política de Privacidad y Datos</div>
                <div style={{color: '#cbd5e1'}}>›</div>
            </div>
        </div>
        
        {/* LOGOUT */}
        <button className="logout-button" onClick={handleLogout} style={{background: '#ffe4e6', color: '#e11d48', fontWeight: 'bold', padding: '15px', borderRadius: '15px', width: '100%', border: 'none', marginBottom: '30px', cursor: 'pointer', fontSize: '14px'}}>Cerrar Sesión Segura</button>
      </div>

      {/* --- BOTTOM NAVIGATION --- */}
      <div className="bottom-nav" style={{position: 'fixed', bottom: 0, width: '100%', background: 'white', display: 'flex', justifyContent: 'space-around', padding: '12px 0 20px 0', boxShadow: '0 -10px 25px rgba(0,0,0,0.05)', zIndex: 100, borderTopLeftRadius: '25px', borderTopRightRadius: '25px'}}>
          <a onClick={() => navigate('/home')} className="nav-item" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer', textDecoration: 'none'}}>
              <svg className="nav-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
              <span className="nav-label" style={{fontSize: '11px', fontWeight: '700', marginTop: '4px'}}>Inicio</span>
          </a>
          <a onClick={() => navigate('/my-trip')} className="nav-item" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer', textDecoration: 'none'}}>
              <svg className="nav-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/></svg>
              <span className="nav-label" style={{fontSize: '11px', fontWeight: '700', marginTop: '4px'}}>Mi viaje</span>
          </a>
          <a onClick={() => navigate('/chat')} className="nav-item" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer', textDecoration: 'none'}}>
              <svg className="nav-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z"/></svg>
              <span className="nav-label" style={{fontSize: '11px', fontWeight: '700', marginTop: '4px'}}>AutoBot</span>
          </a>
          <a onClick={() => navigate('/profile')} className="nav-item active" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#0148A7', cursor: 'pointer', textDecoration: 'none'}}>
              <svg className="nav-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              <span className="nav-label" style={{fontSize: '11px', fontWeight: '800', marginTop: '4px'}}>Perfil</span>
          </a>
      </div>
    </div>
  );
};

export default Profile;