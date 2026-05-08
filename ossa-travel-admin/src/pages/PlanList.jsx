import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css'; // Importante para que tome los estilos globales

const PlanList = () => {
  const navigate = useNavigate();
  
  // --- ESTADOS ---
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Estado para el Modal (Sirve para Crear y Editar)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);

  // 🌑 Estado Modo Oscuro
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');

  // --- EFECTOS ---
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }

    // Sincronizar clases del body
    if (darkMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');

    fetchPlans(token);
  }, [navigate, darkMode]);

  // --- TOGGLE MODO OSCURO ---
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
    if (newMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');
  };

  // --- CARGAR PLANES ---
  const fetchPlans = async (token) => {
    try {
      const res = await fetch('/api/plans', { headers: { 'auth-token': token } });
      if (res.ok) setPlans(await res.json());
    } catch (err) { console.error(err); } 
    finally { setLoading(false); }
  };

  // --- ABRIR MODAL PARA CREAR ---
  const handleCreateClick = () => {
    setEditingPlan({ 
        name: '', 
        code: '', 
        mainLocation: '', 
        startDate: '', 
        endDate: '',
        flightItinerary: [] // 🟢 Inicializamos el arreglo de vuelos vacío
    }); 
    setIsModalOpen(true);
  };

  // --- ABRIR MODAL PARA EDITAR ---
  const handleEditClick = (plan) => {
    setEditingPlan({ 
        ...plan,
        flightItinerary: plan.flightItinerary || [] // 🟢 Aseguramos que tenga el arreglo aunque sea viejo
    });
    setIsModalOpen(true);
  };

  // 🟢 --- FUNCIONES PARA VUELOS DINÁMICOS ---
  const addFlightRow = () => {
    setEditingPlan({
        ...editingPlan,
        flightItinerary: [...(editingPlan.flightItinerary || []), { flightNumber: '', date: '', route: '', time: '' }]
    });
  };

  const handleFlightChange = (index, field, value) => {
    const updatedFlights = [...editingPlan.flightItinerary];
    updatedFlights[index][field] = value;
    setEditingPlan({ ...editingPlan, flightItinerary: updatedFlights });
  };

  const removeFlightRow = (index) => {
    const updatedFlights = editingPlan.flightItinerary.filter((_, i) => i !== index);
    setEditingPlan({ ...editingPlan, flightItinerary: updatedFlights });
  };

  // --- GUARDAR (CREAR O EDITAR) ---
  const handleSavePlan = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    // Si tiene _id es EDICIÓN (PUT), si no, es CREACIÓN (POST)
    const isEditing = editingPlan._id;
    const url = isEditing 
        ? `/api/plans/${editingPlan._id}`
        : `/api/plans`;
    
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json', 'auth-token': token },
        body: JSON.stringify(editingPlan),
      });

      if (res.ok) { 
          fetchPlans(token); // Recargar lista
          setIsModalOpen(false); 
          alert(isEditing ? "Plan actualizado" : "Plan creado exitosamente"); 
      } else {
          const err = await res.json();
          alert("Error: " + err.message);
      }
    } catch (e) { alert("Error de conexión"); }
  };

  // --- ELIMINAR ---
  const handleDelete = async (id, name) => {
    if (!window.confirm(`¿Eliminar plan "${name}"? Se borrarán sus itinerarios.`)) return;
    const token = localStorage.getItem('token');
    try {
        const res = await fetch(`/api/plans/${id}`, { method: 'DELETE', headers: { 'auth-token': token } });
        if (res.ok) setPlans(plans.filter(p => p._id !== id));
    } catch (e) { alert("Error"); }
  };

  return (
    <div className="dashboard-container">
      {/* SIDEBAR */}
      <nav className="sidebar">
        <div className="logo">✈️ GestiónViajes</div>
        <ul className="nav-links">
          <li className="nav-item"><div className="nav-link" onClick={() => navigate('/dashboard')}>Inicio</div></li>
          <li className="nav-item"><div className="nav-link" onClick={() => navigate('/dashboard', { state: { view: 'users' } })}>Usuarios</div></li>
          <li className="nav-item"><div className="nav-link" onClick={() => navigate('/groups')}>Grupos</div></li>
          <li className="nav-item"><div className="nav-link active">Planes</div></li>
          <li className="nav-item" style={{marginTop: '2rem', borderTop: '1px solid #333', paddingTop: '10px'}}>
             <div className="nav-link" onClick={toggleDarkMode} style={{cursor: 'pointer'}}>
               {darkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
             </div>
          </li>
        </ul>
        <div style={{marginTop: 'auto'}}><div className="nav-link logout" onClick={() => { localStorage.removeItem('token'); navigate('/login'); }}>Cerrar Sesión</div></div>
      </nav>

      <main className="main-content">
        <div className="header">
            <div>
                <h1>📋 Planes de Viaje</h1>
                <p style={{opacity: 0.7, marginTop:'5px'}}>Paquetes activos para el Mundial 2026</p>
            </div>
            {/* BOTONES DE ACCIÓN */}
            <div style={{display:'flex', gap:'10px'}}>
                <button className="btn-primary" onClick={handleCreateClick}>+ Nuevo Plan</button>
                <button className="btn-secondary" onClick={() => navigate('/dashboard')}>⬅ Volver</button>
            </div>
        </div>

        {loading ? <p>Cargando...</p> : (
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px'}}>
            {plans.filter(p => p.name).map((plan) => (
              // TARJETA VISUAL MEJORADA
              <div key={plan._id} className="card">
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'start', marginBottom:'15px'}}>
                    <div style={{width:'40px', height:'40px', background:'#dbeafe', borderRadius:'8px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px'}}>🏆</div>
                    <span className="badge-active" style={{fontFamily:'monospace'}}>{plan.code}</span>
                </div>
                
                <h3>{plan.name}</h3>
                <p style={{opacity:0.7, marginBottom:'20px'}}>📍 {plan.mainLocation || 'Sede por definir'}</p>

                <div style={{display:'flex', gap:'10px', marginTop:'auto'}}>
                  <button className="btn-primary" style={{flex:1}} onClick={() => navigate(`/plan/${plan._id}`)}>Itinerario</button>
                  <button className="btn-secondary" onClick={() => handleEditClick(plan)}>✏️</button>
                  <button className="btn-secondary" style={{color:'red', borderColor:'red'}} onClick={() => handleDelete(plan._id, plan.name)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* MODAL (CREAR / EDITAR) */}
      {isModalOpen && editingPlan && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '650px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2>{editingPlan._id ? 'Editar Plan' : 'Crear Nuevo Plan'}</h2>
            <form onSubmit={handleSavePlan}>
              <div className="form-group"><label>Nombre</label><input className="form-input" name="name" value={editingPlan.name} onChange={e => setEditingPlan({...editingPlan, name: e.target.value})} required /></div>
              <div className="form-group"><label>Código (ID Único)</label><input className="form-input" name="code" value={editingPlan.code} onChange={e => setEditingPlan({...editingPlan, code: e.target.value})} required placeholder="Ej: COL-2026" /></div>
              <div className="form-group"><label>Sede Principal</label><input className="form-input" name="mainLocation" value={editingPlan.mainLocation} onChange={e => setEditingPlan({...editingPlan, mainLocation: e.target.value})} placeholder="Ej: Ciudad de México" /></div>
              <div style={{display:'flex', gap:'10px'}}>
                  <div className="form-group"><label>Inicio</label><input type="date" className="form-input" name="startDate" value={editingPlan.startDate ? editingPlan.startDate.split('T')[0] : ''} onChange={e => setEditingPlan({...editingPlan, startDate: e.target.value})} /></div>
                  <div className="form-group"><label>Fin</label><input type="date" className="form-input" name="endDate" value={editingPlan.endDate ? editingPlan.endDate.split('T')[0] : ''} onChange={e => setEditingPlan({...editingPlan, endDate: e.target.value})} /></div>
              </div>

{/* 🟢 SECCIÓN DE ITINERARIO AÉREO (DISEÑO MEJORADO) */}
              <div style={{ marginTop: '25px', borderTop: '2px dashed #e2e8f0', paddingTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <h4 style={{ margin: 0, color: '#1e3a8a', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        ✈️ Itinerario Aéreo <span style={{ fontSize: '11px', backgroundColor: '#e2e8f0', color: '#475569', padding: '2px 8px', borderRadius: '12px', fontWeight: 'normal' }}>Opcional</span>
                    </h4>
                    <button type="button" onClick={addFlightRow} style={{ backgroundColor: '#10b981', color: 'white', border: 'none', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', boxShadow: '0 2px 4px rgba(16,185,129,0.2)' }}>+ Agregar Vuelo</button>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {(editingPlan.flightItinerary || []).map((flight, index) => (
                        <div key={index} style={{ backgroundColor: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '12px', padding: '16px', position: 'relative' }}>
                            
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid #e2e8f0', paddingBottom: '10px' }}>
                                <span style={{ fontSize: '14px', fontWeight: '900', color: '#334155' }}>Vuelo #{index + 1}</span>
                                <button type="button" onClick={() => removeFlightRow(index)} style={{ background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '6px', cursor: 'pointer', padding: '6px 12px', fontSize: '11px', fontWeight: '900' }}>✕ Eliminar</button>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div>
                                    <label style={{ fontSize: '11px', color: '#64748b', fontWeight: '800', display: 'block', marginBottom: '6px', textTransform: 'uppercase' }}>Aerolínea / Vuelo</label>
                                    <input type="text" className="form-input" placeholder="Ej: Aeroméxico - AM 709" value={flight.flightNumber} onChange={(e) => handleFlightChange(index, 'flightNumber', e.target.value)} style={{ padding: '10px', fontSize: '13px', width: '100%', boxSizing: 'border-box', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '11px', color: '#64748b', fontWeight: '800', display: 'block', marginBottom: '6px', textTransform: 'uppercase' }}>Fecha de Vuelo</label>
                                    <input type="date" className="form-input" value={flight.date} onChange={(e) => handleFlightChange(index, 'date', e.target.value)} style={{ padding: '10px', fontSize: '13px', width: '100%', boxSizing: 'border-box', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
                                </div>
                                <div style={{ gridColumn: '1 / -1' }}>
                                    <label style={{ fontSize: '11px', color: '#64748b', fontWeight: '800', display: 'block', marginBottom: '6px', textTransform: 'uppercase' }}>Ruta (Origen - Destino)</label>
                                    <input type="text" className="form-input" placeholder="Ej: Bogotá (BOG) - Ciudad de México (MEX)" value={flight.route} onChange={(e) => handleFlightChange(index, 'route', e.target.value)} style={{ padding: '10px', fontSize: '13px', width: '100%', boxSizing: 'border-box', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
                                </div>
                                <div style={{ gridColumn: '1 / -1' }}>
                                    <label style={{ fontSize: '11px', color: '#64748b', fontWeight: '800', display: 'block', marginBottom: '6px', textTransform: 'uppercase' }}>Horarios (Salida - Llegada)</label>
                                    <input type="text" className="form-input" placeholder="Ej: 01:05 AM - 04:45 AM" value={flight.time} onChange={(e) => handleFlightChange(index, 'time', e.target.value)} style={{ padding: '10px', fontSize: '13px', width: '100%', boxSizing: 'border-box', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
              </div>

              <div className="modal-actions" style={{ marginTop: '25px' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                <button type="submit" className="btn-primary">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlanList;