// src/pages/Login.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// IMPORTACIÓN DE ASSETS
import videoBg from '../assets/img/LOGUIN OSSAPP.mp4';
import logoOssa from '../assets/img/logo.png';
import logoAutomat from '../assets/img/Automat2.png';
import logoAutomatOssaGrande from '../assets/img/loginautomat.png'; 

import '../assets/css/login.css'; 

const Login = () => {
  const navigate = useNavigate();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // ESTADOS DEL POP-UP DE TÉRMINOS
  const [showTerms, setShowTerms] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
      const hasAccepted = localStorage.getItem('ossa_terms_accepted');
      if (!hasAccepted) {
          setShowTerms(true);
      }
  }, []);

  const handleAcceptTerms = () => {
      localStorage.setItem('ossa_terms_accepted', 'true');
      setShowTerms(false);
  };

  const handleLogin = async (e) => {
      e.preventDefault();
      setLoading(true);
      if (typeof setError === 'function') setError(""); 

      try {
          const response = await fetch('https://ossapp.ossayasociados.com.co/api/auth/login', { 
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email, password }),
          });

          const data = await response.json();

          if (response.ok) {
              localStorage.setItem('token', data.token);
              localStorage.setItem('user', JSON.stringify(data.user));
              navigate('/home'); 

          } else {
              setError(data.message || "Credenciales incorrectas");
          }
      } catch (error) {
          console.error("Error:", error);
          setError("Error de conexión con el servidor");
      } finally {
          setLoading(false);
      }
  };

  return (
    <div className="login-page-wrapper">
        
        {/* 🟢 ESTILOS CSS CORREGIDOS Y BLINDADOS */}
        <style>{`
            /* Forzar color de texto en iOS y quitar estilos de autocompletado */
            input {
                color: #1e293b !important;
                background-color: white !important;
                -webkit-text-fill-color: #1e293b !important;
                opacity: 1 !important;
            }
            input:-webkit-autofill,
            input:-webkit-autofill:hover, 
            input:-webkit-autofill:focus, 
            input:-webkit-autofill:active {
                -webkit-box-shadow: 0 0 0 30px white inset !important;
                -webkit-text-fill-color: #1e293b !important;
            }
            .vip-overlay {
                position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
                background: rgba(0, 15, 30, 0.8); backdrop-filter: blur(8px);
                z-index: 9999; display: flex; align-items: flex-end; justify-content: center;
                animation: fadeIn 0.3s ease-out; box-sizing: border-box;
            }
            .vip-sheet {
                width: 100%; max-width: 480px; background: white;
                border-top-left-radius: 30px; border-top-right-radius: 30px;
                padding: 30px 25px; box-shadow: 0 -10px 40px rgba(0,0,0,0.3);
                animation: slideUpVIP 0.4s cubic-bezier(0.16, 1, 0.3, 1);
                max-height: 85vh; 
                display: flex; 
                flex-direction: column; /* LA CORRECCIÓN CLAVE */
                align-items: stretch;
                box-sizing: border-box;
            }
            .vip-header {
                text-align: center; margin-bottom: 15px; flex-shrink: 0;
            }
            .vip-scroll-box {
                background: #f8fafc; border: 1px solid #e2e8f0;
                border-radius: 16px; padding: 20px; margin-bottom: 20px;
                overflow-y: auto; flex-grow: 1; text-align: left;
            }
            .vip-scroll-box::-webkit-scrollbar { width: 5px; }
            .vip-scroll-box::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
            
            .vip-actions {
                flex-shrink: 0;
            }
            .vip-checkbox-wrapper {
                display: flex; align-items: center; gap: 15px;
                padding: 15px; background: #f0f9ff; border-radius: 14px;
                border: 1px solid #bae6fd; cursor: pointer; transition: all 0.2s;
                text-align: left; margin-bottom: 15px;
            }
            .vip-btn {
                width: 100%; padding: 18px; border: none; border-radius: 14px;
                background: linear-gradient(135deg, #004b87 0%, #002244 100%);
                color: white; font-size: 15px; font-weight: 800; text-transform: uppercase;
                letter-spacing: 1px; box-shadow: 0 8px 15px rgba(0, 75, 135, 0.2);
                cursor: pointer; display: block;
            }
            .vip-btn:disabled { background: #d1d5db; box-shadow: none; color: #9ca3af; cursor: not-allowed; }
            
            @keyframes slideUpVIP { from { transform: translateY(100%); } to { transform: translateY(0); } }
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        `}</style>

        {/* --- VIDEO BACKGROUND --- */}
        <div className="video-background">
            <video autoPlay muted loop playsInline id="bgVideo">
                <source src={videoBg} type="video/mp4" />
            </video>
        </div>
        <div className="video-overlay"></div>

        {/* --- CONTENEDOR PRINCIPAL --- */}
        <div className="login-container">
            <div className="header-logos">
                <div className="ossa-logo floating"><img src={logoOssa} alt="Logo Ossa" /></div>
                <div className="automat-logo-container floating"><img src={logoAutomat} alt="Logo AUTOMAT" /></div>
            </div>

            <div className="login-title">
                <h1>¡Bienvenido!</h1>
                <p><b>Viaje seguro con los expertos</b></p>  
            </div>
            <div className="welcome-text">¡Inicia tu aventura rumbo al Mundial 2026! ⚽</div>

            {error && <div className="error-message" style={{ display: 'block' }}>{error}</div>}

            <form id="loginForm" onSubmit={handleLogin}>
                <div className="form-group">
                    <label htmlFor="email">Correo Electrónico</label>
                    <input type="email" id="email" name="email" placeholder="usuario@ossa.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Contraseña</label>
                    <input type="password" id="password" name="password" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <div className="forgot-password"><a href="#" onClick={(e) => e.preventDefault()}>¿Olvidaste tu contraseña?</a></div>
                <button type="submit" className="login-button" disabled={loading}>{loading ? 'Ingresando...' : 'Iniciar Sesión'}</button>
            </form>

            <div className="divider"><span>o</span></div>

            <div className="social-login">
                <a href="#" className="social-btn" onClick={(e) => e.preventDefault()}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" />
                    <span>Continuar con Google</span>
                </a>
                <a href="#" className="social-btn" onClick={(e) => e.preventDefault()}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" />
                    <span>Continuar con Microsoft</span>
                </a>
            </div>

            <a href="https://automatsoft.com/website/" target="_blank" rel="noopener noreferrer" className="powered-by" style={{ textDecoration: 'none', color: 'inherit', display: 'block', textAlign: 'center' }}>
                <div style={{ marginBottom: '8px', fontSize: '13px', fontWeight: 'bold' }}>DESIGNED BY</div>
                <div className="powered-logos" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                    <img src={logoAutomatOssaGrande} alt="Automat" style={{ width: '100%', maxWidth: '340px', height: 'auto', objectFit: 'contain' }} />
                </div>
            </a>
        </div>

        {/* 🚀 POP-UP DE PRIVACIDAD CORREGIDO */}
        {showTerms && (
            <div className="vip-overlay">
                <div className="vip-sheet">
                    
                    <div className="vip-header">
                        <div style={{ fontSize: '45px', marginBottom: '8px' }}>🛡️</div>
                        <h2 style={{ fontSize: '22px', fontWeight: '900', color: '#0f172a', margin: 0 }}>Aviso de Privacidad</h2>
                        <p style={{ fontSize: '14px', color: '#64748b', marginTop: '5px', marginBottom: 0 }}>Revisa y acepta para continuar.</p>
                    </div>
                    
                    <div className="vip-scroll-box">
                        <p style={{ fontSize: '13px', color: '#334155', lineHeight: '1.6', margin: '0 0 15px 0' }}>
                            <strong>Ossa & Asociados S.A. Viajes y Turismo Grupo Nobel</strong> (NIT 830.099.911-1) solicita tu autorización para el tratamiento de tus datos personales.
                        </p>
                        
                        <div style={{ marginBottom: '15px' }}>
                            <div style={{ fontSize: '14px', fontWeight: '900', color: '#004b87', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <span style={{fontSize: '16px'}}>📸</span> Datos recolectados:
                            </div>
                            <p style={{ fontSize: '13px', color: '#475569', margin: '5px 0 0 0', lineHeight: '1.5' }}>Imágenes/videos, correo, nombre, teléfono y registros de uso de la app.</p>
                        </div>

                        <div style={{ marginBottom: '15px' }}>
                            <div style={{ fontSize: '14px', fontWeight: '900', color: '#004b87', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <span style={{fontSize: '16px'}}>🎯</span> Finalidad:
                            </div>
                            <p style={{ fontSize: '13px', color: '#475569', margin: '5px 0 0 0', lineHeight: '1.5' }}>Cumplimiento contractual, prestación de servicios turísticos y promoción en canales digitales/sociales.</p>
                        </div>

                        <div style={{ marginBottom: '5px' }}>
                            <div style={{ fontSize: '14px', fontWeight: '900', color: '#004b87', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                <span style={{fontSize: '16px'}}>⚖️</span> Tus Derechos:
                            </div>
                            <p style={{ fontSize: '13px', color: '#475569', margin: '5px 0 10px 0', lineHeight: '1.5' }}>
                                Tienes derecho a conocer, actualizar y rectificar tus datos. El registro implica aceptación total de nuestra política.
                            </p>
                            <a 
                                href="https://ossayasociados.com.co/web/wp-content/uploads/2025/05/POLITICA-DE-TRATAMIENTO-DE-DATOS-OSSA-Y-ASOCIADOS-S.A.-1.pdf" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                style={{ color: '#004b87', fontWeight: '900', textDecoration: 'underline', fontSize: '13px', display: 'inline-block' }}
                            >
                                LEER POLÍTICA COMPLETA AQUÍ (PDF)
                            </a>
                        </div>
                    </div>

                    <div className="vip-actions">
                        <label className="vip-checkbox-wrapper" onClick={() => setAccepted(!accepted)}>
                            <div style={{ 
                                width: '24px', height: '24px', borderRadius: '6px', 
                                border: accepted ? 'none' : '2px solid #94a3b8', 
                                background: accepted ? '#10b981' : 'white',
                                display: 'flex', justifyContent: 'center', alignItems: 'center', transition: 'all 0.2s',
                                flexShrink: 0
                            }}>
                                {accepted && <svg width="16" height="16" fill="white" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>}
                            </div>
                            <span style={{ fontSize: '14px', fontWeight: '800', color: '#1e293b' }}>
                                Acepto la recolección y tratamiento de datos
                            </span>
                        </label>
                        
                        <button className="vip-btn" disabled={!accepted} onClick={handleAcceptTerms}>
                            ACEPTAR Y CONTINUAR
                        </button>
                    </div>

                </div>
            </div>
        )}

    </div>
  );
};

export default Login;