import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css'; // Usa los estilos globales

const Users = () => {
    const navigate = useNavigate();
    
    // Estados
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [darkMode, setDarkMode] = useState(false);

    // --- EFECTOS ---
    useEffect(() => {
        // Verificar token antes de nada
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        // Sincronizar Tema
        const savedMode = localStorage.getItem('darkMode') === 'true';
        setDarkMode(savedMode);
        if (savedMode) document.body.classList.add('dark-mode');
        else document.body.classList.remove('dark-mode');
        
        // Cargar Usuarios
        fetchUsers(token);
    }, [navigate]);

    const toggleDarkMode = () => {
        const newMode = !darkMode;
        setDarkMode(newMode);
        localStorage.setItem('darkMode', newMode);
        if (newMode) document.body.classList.add('dark-mode');
        else document.body.classList.remove('dark-mode');
    };

    // Función Cargar Datos (RECIBE TOKEN)
    const fetchUsers = (token) => {
        fetch('/api/users', {
            headers: { 'auth-token': token } // <--- CABECERA DE SEGURIDAD
        })
            .then(res => {
                if (!res.ok) throw new Error("Acceso Denegado");
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) setUsers(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error:", err);
                setLoading(false);
            });
    };

    const handleDelete = async (id, name) => {
        const token = localStorage.getItem('token');
        if (!window.confirm(`¿Estás seguro de eliminar al viajero "${name}"?`)) return;
        
        try {
            const res = await fetch(`/api/users/${id}`, { 
                method: 'DELETE',
                headers: { 'auth-token': token } // <--- CABECERA DE SEGURIDAD
            });
            
            if (res.ok) {
                alert("Usuario eliminado correctamente");
                fetchUsers(token); // Recargamos la lista
            } else {
                alert("Error al eliminar el usuario");
            }
        } catch (error) {
            alert("Error de conexión");
        }
    };

    return (
        <div className="dashboard-container">
            {/* SIDEBAR */}
            <nav className="sidebar">
                <div className="logo"><span style={{fontSize: '1.2rem', fontWeight: 'bold'}}>✈️ GestiónViajes</span></div>
                <ul className="nav-links">
                    <li className="nav-item"><a href="/dashboard" className="nav-link">Inicio</a></li>
                    <li className="nav-item"><div className="nav-link active">Usuarios</div></li> 
                    <li className="nav-item"><a href="/planes" className="nav-link">Planes</a></li>
                    
                    <li className="nav-item" style={{marginTop: '2rem', borderTop: '1px solid #333', paddingTop: '10px'}}>
                        <div className="nav-link" onClick={toggleDarkMode} style={{cursor: 'pointer'}}>
                        {darkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
                        </div>
                    </li>
                </ul>
                <div style={{marginTop: 'auto'}}><a href="/logout" className="nav-link" style={{color: '#ef4444'}}>Cerrar Sesión</a></div>
            </nav>

            {/* MAIN CONTENT */}
            <main className="main-content">
                <div className="header">
                    <div>
                        <h1>👥 Gestión de Usuarios</h1>
                        <p style={{color: 'var(--secondary)'}}>Administra los accesos y roles de los viajeros.</p>
                    </div>
                    <button onClick={() => navigate('/dashboard')} className="btn-primary">
                        + Nuevo Viajero
                    </button>
                </div>

                <div className="section-card">
                    {loading ? <p>Cargando usuarios...</p> : (
                        <table className="custom-table">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Plan</th>
                                    <th style={{textAlign: 'right'}}>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user._id}>
                                        <td style={{fontWeight: '600'}}>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            {(!user.assignedPlan || user.assignedPlan === '--') ? 
                                                <span style={{color: 'var(--secondary)'}}>--</span> :
                                                <span style={{backgroundColor: '#fef3c7', color: '#d97706', padding: '4px 8px', borderRadius: '4px', fontSize: '0.85rem', border: '1px solid #fcd34d'}}>
                                                    {user.assignedPlan}
                                                </span>
                                            }
                                        </td>
                                        <td style={{textAlign: 'right'}}>
                                            <div style={{display: 'flex', justifyContent: 'flex-end', gap: '10px'}}>
                                                <button 
                                                    onClick={() => handleDelete(user._id, user.name)}
                                                    style={{background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444'}}
                                                    title="Eliminar"
                                                >
                                                    <svg style={{width: 20}} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Users;