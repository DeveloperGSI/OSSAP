import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css'; 

const API_URL = '/api';

const Groups = () => {
  const navigate = useNavigate();
  
  // --- ESTADOS ---
  const [groups, setGroups] = useState([]);
  const [plans, setPlans] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 🔍 ESTADO PARA BUSCADOR EN EL MODAL DE MIEMBROS
  const [memberSearchTerm, setMemberSearchTerm] = useState('');

  // 🌑 Estado Modo Oscuro
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  // Estados Modales
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: '', description: '' });
  const [selectedPlanId, setSelectedPlanId] = useState({}); 

  // Estados para Miembros y AGREGAR miembro
  const [isMembersModalOpen, setIsMembersModalOpen] = useState(false);
  const [selectedGroupMembers, setSelectedGroupMembers] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [userToAdd, setUserToAdd] = useState(''); 

  // --- EFECTOS ---
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }

    if (darkMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');

    fetchData(token);
  }, [darkMode, navigate]);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
    if (newMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');
  };

  const fetchData = async (token) => {
    try {
        const [resGroups, resPlans, resUsers] = await Promise.all([
            fetch(`${API_URL}/groups`, { headers: { 'auth-token': token } }),
            fetch(`${API_URL}/plans`, { headers: { 'auth-token': token } }),
            fetch(`${API_URL}/users`, { headers: { 'auth-token': token } })
        ]);

        if (resGroups.ok) setGroups(await resGroups.json());
        if (resPlans.ok) setPlans(await resPlans.json());
        if (resUsers.ok) setUsers(await resUsers.json());
    } catch (error) { console.error("Error cargando datos:", error); } 
    finally { setLoading(false); }
  };

  // --- CREAR GRUPO ---
  const handleCreateGroup = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
        const res = await fetch(`${API_URL}/groups`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'auth-token': token },
            body: JSON.stringify(newGroup)
        });
        if (res.ok) {
            alert("Grupo creado");
            setIsModalOpen(false);
            setNewGroup({ name: '', description: '' });
            fetchData(token); 
        } else alert("Error al crear");
    } catch (error) { alert("Error de conexión"); }
  };

  // --- ASIGNAR PLAN MASIVO ---
  const handleBulkAssign = async (groupId, groupName) => {
    const planCode = selectedPlanId[groupId]; 
    if (!planCode) return alert("Selecciona un plan primero");
    if (!window.confirm(`¿Asignar ${planCode} a todo el grupo ${groupName}?`)) return;

    const token = localStorage.getItem('token');
    try {
        const res = await fetch(`${API_URL}/groups/${groupId}/assign`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'auth-token': token },
            body: JSON.stringify({ planCode }) 
        });
        const data = await res.json();
        if (res.ok) { alert(data.message); fetchData(token); }
        else alert("Error: " + data.message);
    } catch (error) { alert("Error de conexión"); }
  };

  // --- ABRIR MODAL MIEMBROS ---
  const handleViewMembers = (group) => {
      const members = users.filter(u => {
          const userGroupId = u.group && typeof u.group === 'object' ? u.group._id : u.group;
          return userGroupId === group._id;
      });
      setSelectedGroupMembers(members);
      setSelectedGroup(group);
      setUserToAdd(''); 
      setMemberSearchTerm(''); // Limpiamos la búsqueda al abrir
      setIsMembersModalOpen(true);
  };

  // --- AGREGAR USUARIO AL GRUPO ---
  const handleAddUserToGroup = async (e) => {
      e.preventDefault();
      if (!userToAdd) return alert("Selecciona un usuario primero");

      const token = localStorage.getItem('token');
      try {
          const userOriginal = users.find(u => (u._id || u.id) === userToAdd);
          if(!userOriginal) return;

          const res = await fetch(`${API_URL}/users/${userToAdd}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json', 'auth-token': token },
              body: JSON.stringify({ ...userOriginal, group: selectedGroup._id })
          });

          if (res.ok) {
              await fetchData(token);
              setIsMembersModalOpen(false);
              alert(`Usuario agregado a ${selectedGroup.name}`);
          } else { alert("Error al agregar usuario"); }
      } catch (error) { alert("Error de conexión"); }
  };

  return (
    <div className="dashboard-container">
      {/* SIDEBAR */}
      <nav className="sidebar">
        <div className="logo"><span style={{fontSize: '1.2rem', fontWeight: 'bold'}}>✈️ GestiónViajes</span></div>
        <ul className="nav-links">
          <li className="nav-item"><div className="nav-link" onClick={() => navigate('/dashboard')}>Inicio</div></li>
          <li className="nav-item"><div className="nav-link" onClick={() => navigate('/dashboard', { state: { view: 'users' } })}>Usuarios</div></li>
          <li className="nav-item"><div className="nav-link active">Grupos</div></li>
          <li className="nav-item"><div className="nav-link" onClick={() => navigate('/planes')}>Planes</div></li>
          <li className="nav-item" style={{marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px'}}>
             <div className="nav-link" onClick={toggleDarkMode} style={{cursor: 'pointer'}}>
               {darkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
             </div>
          </li>
        </ul>
        <div style={{marginTop: 'auto'}}><div className="nav-link logout" onClick={() => { localStorage.removeItem('token'); navigate('/login'); }}>Cerrar Sesión</div></div>
      </nav>

      <main className="main-content">
        <div className="header">
            <h1>🏢 Grupos Corporativos</h1>
            <button onClick={() => setIsModalOpen(true)} className="btn-primary">+ Nuevo Grupo</button>
        </div>

        {loading ? <p>Cargando...</p> : (
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px'}}>
                {groups.map(group => {
                    const memberCount = users.filter(u => (u.group?._id || u.group) === group._id).length;
                    return (
                        <div key={group._id} className="card">
                            <div style={{display:'flex', justifyContent:'space-between', alignItems:'start'}}>
                                <h3>{group.name}</h3>
                                <span className="badge-group">{memberCount} miembros</span>
                            </div>
                            <p style={{opacity: 0.7, fontSize: '14px', marginBottom:'15px'}}>{group.description || 'Sin descripción'}</p>
                            
                            <button className="btn-secondary" style={{width:'100%', marginBottom:'15px'}} onClick={() => handleViewMembers(group)}>
                                👁️ Ver / Agregar Integrantes
                            </button>

                            <div style={{padding: '10px', background: 'rgba(0,0,0,0.05)', borderRadius: '8px'}}>
                                <label style={{display:'block', fontSize:'11px', fontWeight:'bold', marginBottom:'5px', opacity:0.7}}>ASIGNAR PLAN MASIVO</label>
                                <div style={{display:'flex', gap:'5px'}}>
                                    <select 
                                        className="form-input"
                                        style={{padding:'6px'}}
                                        onChange={(e) => setSelectedPlanId({...selectedPlanId, [group._id]: e.target.value})}
                                        defaultValue=""
                                    >
                                        <option value="" disabled>Seleccionar...</option>
                                        {plans.filter(p => p.name).map(p => <option key={p._id} value={p.code}>{p.name}</option>)}
                                    </select>
                                    <button className="btn-primary" style={{padding:'0 10px'}} onClick={() => handleBulkAssign(group._id, group.name)}>🚀</button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        )}

        {/* MODAL CREAR GRUPO */}
        {isModalOpen && (
            <div className="modal-overlay">
                <div className="modal-content">
                    <h2>Crear Nuevo Grupo</h2>
                    <form onSubmit={handleCreateGroup}>
                        <div className="form-group"><label>Nombre</label><input className="form-input" required onChange={e => setNewGroup({...newGroup, name: e.target.value})} /></div>
                        <div className="form-group"><label>Descripción</label><input className="form-input" onChange={e => setNewGroup({...newGroup, description: e.target.value})} /></div>
                        <div className="modal-actions">
                            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">Cancelar</button>
                            <button type="submit" className="btn-primary">Guardar</button>
                        </div>
                    </form>
                </div>
            </div>
        )}

        {/* 🟢 MODAL MIEMBROS + BUSCADOR */}
        {isMembersModalOpen && selectedGroup && (
            <div className="modal-overlay">
                <div className="modal-content" style={{maxWidth: '550px'}}>
                    <div style={{display:'flex', justifyContent:'space-between', marginBottom:'15px'}}>
                        <h2>{selectedGroup.name}</h2>
                        <button onClick={() => setIsMembersModalOpen(false)} style={{background:'none', border:'none', fontSize:'20px', cursor:'pointer'}}>✖️</button>
                    </div>

                    {/* SECCIÓN AGREGAR MIEMBRO */}
                    <div style={{background: 'rgba(233, 69, 96, 0.05)', padding:'20px', borderRadius:'12px', marginBottom:'25px', border:'1px solid rgba(233, 69, 96, 0.2)'}}>
                        <label style={{display:'block', fontSize:'13px', fontWeight:'bold', marginBottom:'10px', color:'var(--primary)'}}>AGREGAR NUEVO MIEMBRO</label>
                        
                        {/* 🔍 BUSCADOR PARA FILTRAR EL SELECT */}
                        <div className="search-container" style={{marginBottom:'10px', maxWidth:'100%'}}>
                            <span className="search-icon">🔍</span>
                            <input 
                                className="search-input" 
                                placeholder="Filtrar lista por nombre..."
                                value={memberSearchTerm}
                                onChange={(e) => setMemberSearchTerm(e.target.value)}
                            />
                        </div>

                        <form onSubmit={handleAddUserToGroup} style={{display:'flex', gap:'10px'}}>
                            <select 
                                className="form-input" 
                                value={userToAdd} 
                                onChange={(e) => setUserToAdd(e.target.value)}
                                style={{flex:1}}
                            >
                                <option value="">Selecciona un usuario de la lista...</option>
                                {/* Filtro combinado: Ni en grupo Y coincide con búsqueda */}
                                {users
                                    .filter(u => {
                                        const gid = u.group && typeof u.group === 'object' ? u.group._id : u.group;
                                        // 1. Que no esté en este grupo
                                        // 2. Que coincida con el buscador
                                        return (gid !== selectedGroup._id) && 
                                               (u.name.toLowerCase().includes(memberSearchTerm.toLowerCase()) || u.email.includes(memberSearchTerm.toLowerCase()));
                                    })
                                    .map(u => (
                                        <option key={u._id || u.id} value={u._id || u.id}>{u.name} ({u.email})</option>
                                    ))
                                }
                            </select>
                            <button type="submit" className="btn-primary" disabled={!userToAdd}>+</button>
                        </form>
                    </div>

                    {/* LISTA DE MIEMBROS ACTUALES */}
                    <h3 style={{fontSize:'16px', marginBottom:'10px'}}>Miembros Actuales ({selectedGroupMembers.length})</h3>
                    <div style={{maxHeight:'250px', overflowY:'auto', border:'1px solid var(--border-color)', borderRadius:'12px'}}>
                        <table className="custom-table">
                            <thead><tr><th>Nombre</th><th>Plan</th></tr></thead>
                            <tbody>
                                {selectedGroupMembers.map(m => (
                                    <tr key={m._id}><td>{m.name}</td><td>{m.assignedPlan || '--'}</td></tr>
                                ))}
                                {selectedGroupMembers.length === 0 && <tr><td colSpan="2" style={{textAlign:'center', padding:'20px'}}>Sin miembros aún</td></tr>}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        )}
      </main>
    </div>
  );
};

export default Groups;  