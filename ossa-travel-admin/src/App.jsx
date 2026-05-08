// src/App.jsx (PROYECTO ADMIN)
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Importamos todas las páginas
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Users from './pages/Users.jsx';
import CreateTripPlan from './pages/CreateTripPlan.jsx';
import PlanList from './pages/PlanList.jsx';
import PlanDetail from './pages/PlanDetail.jsx';
import CreateUser from './pages/CreateUser.jsx';
import Groups from './pages/Groups.jsx'; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta 1: El Login (Página de inicio) */}
        <Route path="/" element={<Login />} />
        
        {/* Ruta 2: El Panel Principal */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* Ruta 3: La Lista de Usuarios */}
        <Route path="/users" element={<Users />} />

        <Route path="/crear-usuario" element={<CreateUser />} />
        
        {/* Ruta 4: Crear Nuevo Plan de Viaje */}
       <Route path="/crear-plan" element={<CreateTripPlan />} />
 
       {/* NUEVA RUTA AQUÍ: */}
    <Route path="/planes" element={<PlanList />} />

    <Route path="/plan/:id" element={<PlanDetail />} />

        {/* Comodín: Si la ruta no existe, mandar al Login */}
        <Route path="*" element={<Navigate to="/" />} />
      
      <Route path="/groups" element={<Groups />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;