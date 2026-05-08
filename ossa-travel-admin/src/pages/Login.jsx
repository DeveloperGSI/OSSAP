import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// 1. IMPORTAMOS LA IMAGEN DE FONDO
import loginBg from '../assets/login-logo.png';

const Login = () => {
  const navigate = useNavigate();
  
  // Estados
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/dashboard');
      } else {
        setError(data.message || 'Error al iniciar sesión');
      }
    } catch (err) {
      console.error("Error de conexión:", err);
      setError('No se pudo conectar con el servidor. Verifica que el backend esté corriendo.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- ESTILOS ---
  const styles = {
    container: {
      height: '100vh',
      width: '100vw',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      // 2. AQUÍ ESTÁ LA MAGIA DEL FONDO:
      // Usamos una capa oscura semitransparente (rgba) sobre la imagen (url) para que la tarjeta resalte.
      background: `linear-gradient(rgba(15, 23, 42, 0.6), rgba(30, 58, 138, 0.6)), url(${loginBg})`,
      backgroundSize: 'cover',      // Asegura que la imagen cubra toda la pantalla sin deformarse
      backgroundPosition: 'center', // Centra la imagen
      backgroundRepeat: 'no-repeat',
      fontFamily: 'system-ui, sans-serif'
    },
    // Tarjeta blanca (se mantiene igual, pero le damos un poco más de transparencia al borde)
    card: {
        background: 'rgba(255, 255, 255, 0.95)', // Ligeramente translúcido para un efecto moderno
        padding: '40px 30px',
        borderRadius: '16px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', // Sombra más fuerte para que flote
        width: '90%',
        maxWidth: '400px',
        textAlign: 'center',
        backdropFilter: 'blur(5px)' // Efecto de desenfoque detrás de la tarjeta (opcional)
    },
    // El resto de estilos se mantienen para que el interior quede igual
    logo: { fontSize: '3rem', marginBottom: '10px' },
    title: { color: '#1e293b', fontSize: '24px', fontWeight: 'bold', margin: '5px 0' },
    subtitle: { color:'#64748b', margin:'0 0 30px 0', fontSize: '14px', fontWeight: '500' },
    inputGroup: { marginBottom: '20px', textAlign: 'left' },
    label: { display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: '#334155' },
    input: { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '16px', boxSizing: 'border-box', transition: 'border-color 0.2s', outline: 'none', backgroundColor: 'white' },
    button: { width: '100%', padding: '14px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px', transition: 'background-color 0.2s' },
    errorMessage: { background: '#fee2e2', color: '#991b1b', padding: '12px', borderRadius: '8px', fontSize: '14px', marginBottom: '20px', border: '1px solid #fecaca' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* MANTENEMOS EL ICONO Y TÍTULO ORIGINALES */}
        <div style={styles.logo}>✈️</div>
        <h1 style={styles.title}>OSSA TRAVEL</h1>
        <p style={styles.subtitle}>Panel Administrativo</p>
        
        {error && <div style={styles.errorMessage}>⚠️ {error}</div>}

        <form onSubmit={handleLogin}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Correo Electrónico</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} required placeholder="user@ossa.com" />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Contraseña</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={styles.input} required placeholder="••••••••" />
          </div>
          <button type="submit" style={{...styles.button, opacity: isLoading ? 0.7 : 1}} disabled={isLoading} onMouseOver={(e) => e.target.style.backgroundColor = '#1d4ed8'} onMouseOut={(e) => e.target.style.backgroundColor = '#2563eb'}>
            {isLoading ? 'Ingresando...' : 'Ingresar al Panel'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;