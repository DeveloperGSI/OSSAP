// src/pages/CreateTripPlan.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateTripPlan = () => {
  const navigate = useNavigate();

  // 1. VERIFICACIÓN DE SEGURIDAD 🔒
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
        navigate('/login'); 
    }
  }, [navigate]);

  // Estado del formulario general
  const [formData, setFormData] = useState({
    name: '',           
    code: '',           
    mainLocation: '',   
    startDate: '',      
    endDate: ''         
  });

  // 🟢 ESTADO PARA EL ITINERARIO AÉREO (Arreglo de objetos)
  const [flights, setFlights] = useState([]);

  // Manejar cambios en los inputs generales
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 🟢 FUNCIONES PARA MANEJAR LOS VUELOS DINÁMICOS
  const handleFlightChange = (index, field, value) => {
    const newFlights = [...flights];
    newFlights[index][field] = value;
    setFlights(newFlights);
  };

  const addFlightRow = () => {
    setFlights([...flights, { flightNumber: '', date: '', route: '', time: '' }]);
  };

  const removeFlightRow = (index) => {
    const newFlights = flights.filter((_, i) => i !== index);
    setFlights(newFlights);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token'); 

    // Unimos los datos generales con el arreglo de vuelos para el Backend
    const dataToSend = {
        ...formData,
        flightItinerary: flights
    };

    try {
      const response = await fetch('/api/plans/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': token 
        },
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        alert("¡Plan Maestro creado con éxito!");
        navigate('/planes'); 
      } else {
        const errorData = await response.json();
        alert(`Error: ${errorData.message || "Revisa que el código no esté repetido."}`);
      }
    } catch (error) {
      console.error("Error creando el plan", error);
      alert("Error de conexión con el servidor.");
    }
  };

  // --- ESTILOS VISUALES PREMIUM ---
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f8f9fa',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
      fontFamily: 'system-ui, sans-serif'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '16px',
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
      width: '100%',
      maxWidth: '850px', 
      overflow: 'hidden'
    },
    header: {
      backgroundColor: '#1e3a8a', 
      padding: '30px',
      color: 'white'
    },
    title: {
      fontSize: '24px',
      fontWeight: 'bold',
      margin: 0,
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    subtitle: {
      color: '#bfdbfe', 
      fontSize: '14px',
      marginTop: '8px'
    },
    formContent: {
      padding: '30px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr', 
      gap: '20px',
      marginBottom: '20px'
    },
    fullWidth: {
      gridColumn: '1 / -1' 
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
      backgroundColor: '#f9fafb',
      boxSizing: 'border-box',
      outline: 'none'
    },
    flightSection: {
      marginTop: '30px',
      paddingTop: '20px',
      borderTop: '2px dashed #e5e7eb'
    },
    flightRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 2fr 1fr auto',
      gap: '10px',
      marginBottom: '10px',
      alignItems: 'center',
      backgroundColor: '#f3f4f6',
      padding: '15px',
      borderRadius: '12px'
    },
    btnRemove: {
      background: '#ef4444',
      color: 'white',
      border: 'none',
      width: '35px',
      height: '35px',
      borderRadius: '50%',
      cursor: 'pointer',
      fontWeight: 'bold'
    },
    btnAdd: {
      padding: '10px 20px',
      background: '#10b981',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: 'bold',
      fontSize: '13px'
    },
    buttonGroup: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '12px',
      marginTop: '25px',
      paddingTop: '20px',
      borderTop: '1px solid #f3f4f6'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>🌎 Configurar Nuevo Viaje</h2>
          <p style={styles.subtitle}>Define el plan de viaje y su respectivo itinerario aéreo.</p>
        </div>
        
        <form onSubmit={handleSubmit} style={styles.formContent}>
          <div style={styles.grid}>
            <div style={styles.fullWidth}>
              <label style={styles.label}>Nombre del Grupo / Evento</label>
              <input type="text" name="name" required style={styles.input} placeholder="Ej: Mundial 2026 - Coexito" onChange={handleChange} />
            </div>
            <div>
              <label style={styles.label}>Código de Referencia (ID)</label>
              <input type="text" name="code" required style={styles.input} placeholder="Ej: 00005" onChange={handleChange} />
            </div>
            <div>
              <label style={styles.label}>Sede Principal</label>
              <input type="text" name="mainLocation" style={styles.input} placeholder="Ej: México (Guadalajara)" onChange={handleChange} />
            </div>
            <div>
              <label style={styles.label}>Fecha Inicio</label>
              <input type="date" name="startDate" style={styles.input} onChange={handleChange} />
            </div>
            <div>
              <label style={styles.label}>Fecha Fin</label>
              <input type="date" name="endDate" style={styles.input} onChange={handleChange} />
            </div>
          </div>

          {/* 🟢 SECCIÓN DINÁMICA DE VUELOS */}
          <div style={styles.flightSection}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3 style={{ margin: 0, color: '#1e3a8a', fontSize: '18px' }}>✈️ Itinerario Aéreo</h3>
                <button type="button" onClick={addFlightRow} style={styles.btnAdd}>+ Agregar Vuelo</button>
            </div>
            
            {flights.map((flight, index) => (
                <div key={index} style={styles.flightRow}>
                    <input type="text" placeholder="Vuelo (AM 709)" style={styles.input} value={flight.flightNumber} onChange={(e) => handleFlightChange(index, 'flightNumber', e.target.value)} />
                    <input type="text" placeholder="Fecha (22 Jun)" style={styles.input} value={flight.date} onChange={(e) => handleFlightChange(index, 'date', e.target.value)} />
                    <input type="text" placeholder="Ruta (BOG - MEX)" style={styles.input} value={flight.route} onChange={(e) => handleFlightChange(index, 'route', e.target.value)} />
                    <input type="text" placeholder="Horas (0105-0445)" style={styles.input} value={flight.time} onChange={(e) => handleFlightChange(index, 'time', e.target.value)} />
                    <button type="button" onClick={() => removeFlightRow(index)} style={styles.btnRemove}>✕</button>
                </div>
            ))}
            {flights.length === 0 && <p style={{ color: '#94a3b8', fontSize: '13px', textAlign: 'center' }}>No se han añadido vuelos a este plan.</p>}
          </div>

          <div style={styles.buttonGroup}>
            <button type="button" onClick={() => navigate('/planes')} style={{ padding: '12px 24px', border: '1px solid #d1d5db', background: 'white', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>Cancelar</button>
            <button type="submit" style={{ padding: '12px 24px', border: 'none', background: '#2563eb', color: 'white', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Crear Grupo</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTripPlan;