import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Dashboard.css'; 

const API_USERS = '/api/users'; 
const API_PLANS = '/api/plans'; 
const API_GROUPS = '/api/groups'; 

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation(); 

  // --- ESTADOS ---
  const [currentView, setCurrentView] = useState('overview'); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // 🔍 ESTADO PARA EL BUSCADOR
  const [searchTerm, setSearchTerm] = useState('');

  // 🌑 Estado Modo Oscuro
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  // Datos
  const [users, setUsers] = useState([]);
  const [plans, setPlans] = useState([]);     
  const [groups, setGroups] = useState([]);   
  const [plansCount, setPlansCount] = useState(0); 

  // --- EFECTOS ---
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }
    
    if (location.state?.view === 'users') { setCurrentView('users'); }

    if (darkMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');

    loadData(token);
  }, [navigate, location, darkMode]);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode);
    if (newMode) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');
  };

  const loadData = async (token) => {
    try {
        setIsLoading(true);
        const [resUsers, resPlans, resGroups] = await Promise.all([
            fetch(API_USERS, { headers: { 'auth-token': token } }),
            fetch(API_PLANS, { headers: { 'auth-token': token } }),
            fetch(API_GROUPS, { headers: { 'auth-token': token } })
        ]);

        if (resUsers.ok) setUsers(await resUsers.json());
        if (resPlans.ok) {
            const dataPlans = await resPlans.json();
            setPlans(dataPlans);
            setPlansCount(dataPlans.length);
        }
        if (resGroups.ok) setGroups(await resGroups.json());
    } catch (error) { console.error("Error cargando datos", error); } 
    finally { setIsLoading(false); }
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    setIsModalOpen(false);
  };

  // --- CRUD USUARIOS ---
  const handleCreateClick = () => {
    setEditingUser({ name: '', email: '', password: '', assignedPlan: '', group: '', role: 'user' }); 
    setIsModalOpen(true);
  };

  const handleEditClick = (user) => {
    const groupId = user.group && typeof user.group === 'object' ? user.group._id : user.group;
    setEditingUser({ ...user, password: '', group: groupId || '', assignedPlan: user.assignedPlan || '' });
    setIsModalOpen(true);
  };

  const handleSaveUser = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token'); 
    try {
      let method = 'POST';
      let url = `${API_USERS}/register`;
      const userId = editingUser._id || editingUser.id;

      if (userId) {
        method = 'PUT';
        url = `${API_USERS}/${userId}`;
      }

      const payload = { ...editingUser, group: editingUser.group === "" ? null : editingUser.group };
      if (userId && !payload.password) delete payload.password;

      const response = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json', 'auth-token': token },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert(method === 'POST' ? 'Usuario creado' : 'Usuario actualizado');
        setIsModalOpen(false);
        loadData(token);
      } else {
        const err = await response.json();
        alert(`Error: ${err.message}`);
      }
    } catch (error) { alert(`Error de conexión: ${error.message}`); }
  };

  const handleDelete = async (user) => {
    if(!window.confirm(`¿Eliminar a ${user.name}?`)) return;
    const token = localStorage.getItem('token');
    try {
        await fetch(`${API_USERS}/${user._id || user.id}`, { 
            method: 'DELETE', headers: { 'auth-token': token } 
        });
        loadData(token);
    } catch (error) { alert("Error al eliminar"); }
  };

  const getGroupName = (groupId) => {
      if (!groupId) return '--';
      if (typeof groupId === 'object') return groupId.name;
      const g = groups.find(x => x._id === groupId);
      return g ? g.name : '--';
  };

  return (
    <div className="dashboard-container">
      {/* SIDEBAR */}
      <nav className="sidebar">
        <div className="logo"><span style={{fontSize: '1.2rem', fontWeight: 'bold'}}>✈️ GestiónViajes</span></div>
        <ul className="nav-links">
          <li className="nav-item"><div className={`nav-link ${currentView === 'overview' ? 'active' : ''}`} onClick={() => handleViewChange('overview')}>Inicio</div></li>
          <li className="nav-item"><div className={`nav-link ${currentView === 'users' ? 'active' : ''}`} onClick={() => handleViewChange('users')}>Usuarios</div></li>
          <li className="nav-item"><div className="nav-link" onClick={() => navigate('/groups')}>Grupos</div></li>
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
        {/* VISTA: RESUMEN (OVERVIEW) */}
        {currentView === 'overview' && (
          <>
            <header className="header">
                <div><h1>Panel de Control</h1><p style={{marginTop:'5px', opacity: 0.8}}>Bienvenido de nuevo, Administrador</p></div>
                <div className="user-profile"><span>Admin</span><div className="avatar">A</div></div>
            </header>
            
            <div className="stats-grid">
              <div className="stat-card" onClick={() => handleViewChange('users')} style={{cursor: 'pointer'}}>
                  <div className="stat-icon-wrapper" style={{background: 'rgba(233, 69, 96, 0.1)', color: '#e94560'}}>👥</div>
                  <div className="stat-info"><h3>{users.length}</h3><p>Usuarios Registrados</p></div>
              </div>
              <div className="stat-card" onClick={() => navigate('/groups')} style={{cursor: 'pointer'}}>
                  <div className="stat-icon-wrapper" style={{background: 'rgba(22, 163, 74, 0.1)', color: '#16a34a'}}>🏢</div>
                  <div className="stat-info"><h3>{groups.length}</h3><p>Grupos Corporativos</p></div>
              </div>
              <div className="stat-card" onClick={() => navigate('/planes')} style={{cursor: 'pointer'}}>
                  <div className="stat-icon-wrapper" style={{background: 'rgba(234, 88, 12, 0.1)', color: '#ea580c'}}>✈️</div>
                  <div className="stat-info"><h3>{plansCount}</h3><p>Planes Activos</p></div>
              </div>
            </div>

            <div className="section-card" style={{marginTop:'30px'}}>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px'}}>
                    <h3>Últimos Viajeros Registrados</h3>
                    <button className="btn-secondary" onClick={() => handleViewChange('users')}>Ver Todos</button>
                </div>
                <table className="custom-table">
                    <thead><tr><th>Nombre</th><th>Email</th><th>Grupo</th><th>Estado</th></tr></thead>
                    <tbody>
                        {users.slice(0, 5).map(user => (
                            <tr key={user._id || user.id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td><span className="badge-group">{getGroupName(user.group)}</span></td>
                                <td><span className="badge-active">Activo</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </>
        )}

        {/* VISTA: USUARIOS CON BUSCADOR 🔍 */}
        {currentView === 'users' && (
          <>
            <header className="header" style={{flexWrap:'wrap', gap:'15px'}}>
                <h1 style={{marginRight:'auto'}}>Gestión de Usuarios</h1>
                
                {/* 🔍 BARRA DE BÚSQUEDA */}
                <div className="search-container">
                    <span className="search-icon">🔍</span>
                    <input 
                        type="text" 
                        className="search-input" 
                        placeholder="Buscar por nombre o email..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <button className="btn-primary" onClick={handleCreateClick}>+ Nuevo Viajero</button>
            </header>
            
            <div className="section-card">
              <table className="custom-table">
                <thead><tr><th>Nombre</th><th>Email</th><th>Grupo</th><th>Plan</th><th>Acciones</th></tr></thead>
                <tbody>
                  {users
                    // 🔍 FILTRO EN TIEMPO REAL
                    .filter(u => 
                        u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        u.email.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map(u => (
                    <tr key={u._id || u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td><span className="badge-group">{getGroupName(u.group)}</span></td>
                      <td>{u.assignedPlan || '--'}</td>
                      <td>
                        <button onClick={() => handleEditClick(u)} className="btn-icon">✏️</button>
                        <button onClick={() => handleDelete(u)} className="btn-icon delete">🗑️</button>
                      </td>
                    </tr>
                  ))}
                  {/* Mensaje si no hay resultados */}
                  {users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase())).length === 0 && (
                      <tr><td colSpan="5" style={{textAlign:'center', padding:'30px', color:'var(--text-muted)'}}>No se encontraron viajeros con ese nombre.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* MODAL (Sin cambios funcionales) */}
        {isModalOpen && editingUser && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h2>{editingUser._id ? 'Editar Usuario' : 'Crear Usuario'}</h2>
              <form onSubmit={handleSaveUser}>
                <div className="form-group"><label>Nombre</label><input className="form-input" name="name" value={editingUser.name} onChange={(e) => setEditingUser({...editingUser, name: e.target.value})} required /></div>
                <div className="form-group"><label>Email</label><input className="form-input" name="email" value={editingUser.email} onChange={(e) => setEditingUser({...editingUser, email: e.target.value})} required /></div>
                <div className="form-group"><label>Grupo</label>
                    <select className="form-input" name="group" value={editingUser.group} onChange={(e) => setEditingUser({...editingUser, group: e.target.value})}>
                        <option value="">-- Sin Grupo --</option>
                        {groups.map(g => <option key={g._id} value={g._id}>{g.name}</option>)}
                    </select>
                </div>
                <div className="form-group"><label>Plan (Código)</label><input className="form-input" name="assignedPlan" value={editingUser.assignedPlan} onChange={(e) => setEditingUser({...editingUser, assignedPlan: e.target.value})} placeholder="Ej: 001" /></div>
                <div className="form-group"><label>Contraseña</label><input className="form-input" name="password" type="password" value={editingUser.password} onChange={(e) => setEditingUser({...editingUser, password: e.target.value})} required={!editingUser._id} placeholder="******" /></div>
                <div className="modal-actions">
                  <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                  <button type="submit" className="btn-primary">Guardar</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;