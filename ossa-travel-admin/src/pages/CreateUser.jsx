import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateUser = () => {
  const navigate = useNavigate();
  
  // Datos del nuevo usuario
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: 'mundial2026', // Contraseña por defecto temporal
    role: 'user',
    assignedPlan: '' // El código del plan (ej: 00002)
  });

  // Lista de planes disponibles (para el select)
  const [availablePlans, setAvailablePlans] = useState([]);

  // Cargar planes al inicio
  useEffect(() => {
    fetch('/api/plans')
      .then(res => res.json())
      .then(data => setAvailablePlans(data))
      .catch(err => console.error("Error cargando planes:", err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // NOTA IMPORTANTE: Asegúrate que tu backend espere 'assignedPlan'.
      // Si en el backend lo llamaste diferente, cámbialo aquí antes de enviar.
      const res = await fetch('/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        // Opcional: podrías usar una notificación tipo "Toast" más bonita aquí
        alert("¡Viajero registrado correctamente!");
        navigate('/usuarios');
      } else {
        const errorData = await res.json();
        alert(`Error: ${errorData.message || "No se pudo registrar"}`);
      }
    } catch (error) {
      console.error(error);
      alert("Error de conexión con el servidor");
    }
  };

  // --- ESTILOS VISUALES (MODERNOS) ---
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f8f9fa', // Mismo fondo que las otras vistas
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'system-ui, sans-serif'
    },
    formCard: {
      backgroundColor: 'white',
      padding: '40px',
      borderRadius: '16px',
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
      width: '100%',
      maxWidth: '500px' // Ancho máximo para que se vea elegante
    },
    headerTitle: {
      color: '#1e3a8a', // Azul corporativo
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    formGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: '600',
      color: '#374151',
      fontSize: '14px'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      borderRadius: '8px',
      border: '1px solid #d1d5db',
      fontSize: '14px',
      backgroundColor: '#fff',
      transition: 'border-color 0.2s',
      outline: 'none',
      boxSizing: 'border-box' // Importante para que el padding no afecte el ancho
    },
    select: {
        width: '100%',
        padding: '12px 16px',
        borderRadius: '8px',
        border: '1px solid #d1d5db',
        fontSize: '14px',
        backgroundColor: '#f9fafb', // Un gris muy sutil para diferenciarlo
        cursor: 'pointer',
        outline: 'none',
        boxSizing: 'border-box'
    },
    helperText: {
        fontSize: '12px',
        color: '#6b7280',
        marginTop: '6px'
    },
    buttonGroup: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '12px',
      marginTop: '32px'
    },
    btnCancel: {
      padding: '10px 20px',
      border: '1px solid #d1d5db',
      background: 'white',
      color: '#374151',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'background 0.2s'
    },
    btnSubmit: {
      padding: '10px 24px',
      border: 'none',
      background: '#1e3a8a', // Azul vibrante pero profesional
      color: 'white',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: 'bold',
      boxShadow: '0 4px 6px rgba(30, 58, 138, 0.2)',
      transition: 'background 0.2s'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formCard}>
        <h2 style={styles.headerTitle}>
            👤 Registrar Nuevo Viajero
        </h2>
        
        <form onSubmit={handleSubmit}>
          
          {/* Nombre */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Nombre Completo</label>
            <input 
              type="text" 
              style={styles.input}
              placeholder="Ej: Juan Pérez"
              onChange={e => setFormData({...formData, name: e.target.value})}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'} // Efecto focus simple
              onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
              required
            />
          </div>

          {/* Email */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Correo Electrónico</label>
            <input 
              type="email" 
              style={styles.input}
              placeholder="usuario@ejemplo.com"
              onChange={e => setFormData({...formData, email: e.target.value})}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
              required
            />
          </div>

          {/* ASIGNACIÓN DE PLAN */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Asignar Paquete / Plan Inicial</label>
            <select 
              style={styles.select}
              onChange={e => setFormData({...formData, assignedPlan: e.target.value})}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
            >
              <option value="">-- Sin Plan Asignado --</option>
              {availablePlans.map(plan => (
                <option key={plan._id} value={plan.code}>
                  {plan.name} (Cód: {plan.code})
                </option>
              ))}
            </select>
            <p style={styles.helperText}>ℹ️ El usuario verá el itinerario de este plan en su aplicación móvil.</p>
          </div>

          {/* Botones */}
          <div style={styles.buttonGroup}>
            <button 
              type="button" 
              onClick={() => navigate('/usuarios')}
              style={styles.btnCancel}
              onMouseOver={(e) => e.target.style.backgroundColor = '#f3f4f6'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              style={styles.btnSubmit}
              onMouseOver={(e) => e.target.style.backgroundColor = '#1e40af'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#1e3a8a'}
            >
              Registrar Viajero
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateUser;