import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Dashboard.css';

const PlanDetail = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [plan, setPlan] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editingActivityId, setEditingActivityId] = useState(null);
  const [activityForm, setActivityForm] = useState({ 
      type: 'partido', 
      title: '', 
      date: '', 
      time: '', 
      location: '',
      description: ''
  });

  // --- EFECTO CARGA ---
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }

    const savedMode = localStorage.getItem('darkMode') === 'true';
    if (savedMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');

    if (!id) return;
    fetch(`/api/plans/${id}`, {
        headers: { 'auth-token': token }
    })
      .then(res => res.json())
      .then(data => {
        setPlan(data);
        if (data.activities && Array.isArray(data.activities)) setActivities(data.activities);
        setLoading(false);
      })
      .catch(err => {
        setError("Error al cargar datos.");
        setLoading(false);
      });
  }, [id, navigate]);

  const handleInputChange = (e) => setActivityForm({ ...activityForm, [e.target.name]: e.target.value });

  const handleSaveActivity = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`/api/plans/${id}/activity`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'auth-token': token 
        },
        body: JSON.stringify(activityForm)
      });

      if (response.ok) {
        if (editingActivityId) {
            await fetch(`/api/plans/${id}/activity/${editingActivityId}`, { 
                method: 'DELETE',
                headers: { 'auth-token': token } 
            });
        }
        window.location.reload(); 
      } else {
        alert("Error al guardar actividad");
      }
    } catch (error) { alert("Error de conexión"); }
  };

  const handleDeleteActivity = async (actId) => {
    const token = localStorage.getItem('token');
    if(!window.confirm("¿Estás seguro de eliminar esta actividad?")) return;
    
    try {
        const res = await fetch(`/api/plans/${id}/activity/${actId}`, { 
            method: 'DELETE',
            headers: { 'auth-token': token } 
        });
        
        if (res.ok) {
            setActivities(activities.filter(a => a._id !== actId));
        }
    } catch (error) { alert("Error al eliminar"); }
  };

  const handleEditClick = (act) => {
    let safeDate = act.date || '';
    if (safeDate.includes('T')) {
        safeDate = safeDate.split('T')[0];
    }

    setActivityForm({ 
        type: act.type || 'partido', 
        title: act.title || '', 
        date: safeDate, 
        time: act.time || '',
        location: act.location || '',
        description: act.description || ''
    });
    setEditingActivityId(act._id);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
      setEditingActivityId(null);
      setActivityForm({ type: 'partido', title: '', date: '', time: '', location: '', description: '' });
  };

  // --- ESTILOS ---
  const styles = {
    container: { padding: '40px', fontFamily: 'system-ui, sans-serif', minHeight: '100vh' },
    headerCard: { background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)', borderRadius: '16px', padding: '30px', color: 'white', marginBottom: '30px', boxShadow: '0 4px 15px rgba(37, 99, 235, 0.3)', position: 'relative' },
    title: { fontSize: '32px', margin: '0 0 10px 0', fontWeight: 'bold' },
    badges: { display: 'flex', gap: '10px', marginTop: '10px' },
    badge: { backgroundColor: 'rgba(255, 255, 255, 0.2)', padding: '5px 12px', borderRadius: '20px', fontSize: '14px' },
    btnBack: { position: 'absolute', top: '30px', right: '30px', background: 'white', color: '#1e3a8a', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
    contentGrid: { display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', alignItems: 'start' },
    formCard: { background: 'var(--white)', padding: '24px', borderRadius: '16px', boxShadow: 'var(--card-shadow)', border: '1px solid var(--secondary)' },
    itineraryContainer: { background: 'var(--white)', padding: '24px', borderRadius: '16px', boxShadow: 'var(--card-shadow)', border: '1px solid var(--secondary)', minHeight: '200px' },
    sectionTitle: { marginBottom:'20px', color: 'var(--text-main)' },
    label: { fontSize:'12px', fontWeight:'bold', color: 'var(--text-main)', display:'block', marginBottom:'5px' },
    input: { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--secondary)', marginBottom: '16px', fontSize: '14px', boxSizing: 'border-box', background: 'var(--bg-body)', color: 'var(--text-main)' },
    select: { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--secondary)', marginBottom: '16px', fontSize: '14px', background: 'var(--bg-body)', color: 'var(--text-main)' },
    btnSave: { width: '100%', background: editingActivityId ? '#f59e0b' : '#16a34a', color: 'white', padding: '12px', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' },
    btnCancel: { width: '100%', background: 'transparent', color: '#ef4444', padding: '10px', border: '1px solid #ef4444', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' },
    activityItem: { display: 'flex', borderBottom: '1px solid var(--secondary)', padding: '16px 0', alignItems: 'center', justifyContent: 'space-between', color: 'var(--text-main)' },
    activityDateBox: { background: '#eff6ff', color: '#1e40af', padding: '10px', borderRadius: '8px', textAlign: 'center', minWidth: '90px', marginRight: '16px', fontWeight: 'bold', fontSize: '11px', display: 'flex', flexDirection: 'column', gap: '5px' },
    actions: { display: 'flex', gap: '8px' },
    btnIcon: { background: 'none', border: 'none', cursor: 'pointer', padding: '5px', fontSize: '16px' },
    grid2Col: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }
  };

  if (loading) return <div style={{padding:'40px', color:'var(--text-main)', textAlign:'center'}}>Cargando...</div>;
  if (error) return <div style={styles.container}><p style={{color:'red'}}>{error}</p><button onClick={() => navigate('/planes')}>Volver</button></div>;

  return (
    <div style={styles.container}>
      <div style={styles.headerCard}>
        <button style={styles.btnBack} onClick={() => navigate('/planes')}>⬅ Volver</button>
        {plan && (
            <>
                <h1 style={styles.title}>{plan.name}</h1>
                <div style={styles.badges}>
                    <span style={styles.badge}>🏷️ {plan.code}</span>
                    <span style={styles.badge}>📍 {plan.mainLocation}</span>
                </div>
            </>
        )}
      </div>

      <div style={styles.contentGrid}>
        {/* FORMULARIO DE ACTIVIDADES */}
        <div style={styles.formCard}>
            <h3 style={styles.sectionTitle}>{editingActivityId ? '✏️ Editar Actividad' : '➕ Agregar Actividad'}</h3>
            <form onSubmit={handleSaveActivity}>
                
                <label style={styles.label}>Categoría</label>
                <select name="type" value={activityForm.type} onChange={handleInputChange} style={styles.select}>
                    <option value="partido">⚽ Partido</option>
                    <option value="vuelo">✈️ Vuelo</option>
                    <option value="hotel">🏨 Hotel / Alojamiento</option>
                    <option value="desayuno">☕ Desayuno / Comida</option>
                    <option value="traslado">🚐 Traslado</option>
                    <option value="tiempo_libre">🕒 Tiempo Libre</option>
                    {/* 🟢 NUEVA OPCIÓN DE CHECK IN */}
                    <option value="checkin">🛎️ Check In</option>
                    <option value="checkout">🛎️ Check Out</option>
                    <option value="tour">📷 Tour / Turismo</option>
                    <option value="encuentro">🤝 Encuentro / Reunión</option>
                </select>

                <label style={styles.label}>Nombre de la Actividad</label>
                <input type="text" name="title" value={activityForm.title} onChange={handleInputChange} style={styles.input} required />

                <div style={styles.grid2Col}>
                    <div>
                        <label style={styles.label}>Día / Fecha</label>
                        <input type="date" name="date" value={activityForm.date} onChange={handleInputChange} style={styles.input} required />
                    </div>
                    <div>
                        <label style={styles.label}>Hora / Rango</label>
                        <input type="text" name="time" value={activityForm.time} onChange={handleInputChange} style={styles.input} placeholder="Ej: 06:30 - 09:30" />
                    </div>
                </div>

                <label style={styles.label}>Ubicación (Opcional)</label>
                <input type="text" name="location" value={activityForm.location} onChange={handleInputChange} style={styles.input} />

                <label style={styles.label}>Descripción Adicional (Opcional)</label>
                <textarea name="description" value={activityForm.description} onChange={handleInputChange} style={{...styles.input, resize: 'vertical', minHeight: '60px'}} />

                <button type="submit" style={styles.btnSave}>
                    {editingActivityId ? 'Actualizar Actividad' : 'Guardar Actividad'}
                </button>
                
                {editingActivityId && (
                    <button type="button" onClick={handleCancelEdit} style={styles.btnCancel}>
                        Cancelar Edición
                    </button>
                )}
            </form> 
        </div>

        {/* LISTA DE ACTIVIDADES EN EL ADMIN */}
        <div style={styles.itineraryContainer}>
            <h3 style={styles.sectionTitle}>📅 Actividades del Grupo</h3>
            {activities.length === 0 ? <p style={{color:'var(--secondary)', textAlign:'center'}}>Vacío</p> : (
                <div>
                    {activities.map((act) => (
                        <div key={act._id} style={styles.activityItem}>
                            <div style={{display:'flex', alignItems:'center'}}>
                                
                                <div style={styles.activityDateBox}>
                                    <span>{act.date || 'Sin Fecha'}</span>
                                    <span style={{color: '#e74c3c'}}>{act.time || '--:--'}</span>
                                </div>
                                
                                <div>
                                    <div style={{fontWeight:'bold', fontSize:'15px'}}>
                                        {act.type === 'partido' && '⚽ '}
                                        {act.type === 'vuelo' && '✈️ '}
                                        {act.type === 'hotel' && '🏨 '}
                                        {act.type === 'desayuno' && '☕ '}
                                        {act.type === 'traslado' && '🚐 '}
                                        {act.type === 'tiempo_libre' && '🕒 '}
                                        {/* 🟢 ICONO AGREGADO PARA EL CHECK IN */}
                                        {act.type === 'checkin' && '🛎️ '}
                                        {act.type === 'checkout' && '🛎️ '}
                                        {act.type === 'tour' && '📷 '}
                                        {act.type === 'encuentro' && '🤝 '}
                                        {act.title}
                                    </div>
                                    <div style={{fontSize:'12px', color:'var(--secondary)', marginTop:'2px'}}>
                                        {act.location ? `📍 ${act.location}` : 'No requiere ubicación'}
                                    </div>
                                </div>
                            </div>
                            <div style={styles.actions}>
                                <button onClick={() => handleEditClick(act)} style={styles.btnIcon} title="Editar">✏️</button>
                                <button onClick={() => handleDeleteActivity(act._id)} style={{...styles.btnIcon, color:'#ef4444'}} title="Eliminar">🗑️</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default PlanDetail;