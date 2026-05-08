// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login.jsx';  // <--- Importamos Login real
import Home from './pages/Home.jsx';      // <--- Importamos Home real
import MyTrip from './pages/MyTrip.jsx';  // <--- Importamos MyTrip real
import Chat from './pages/Chat.jsx'; // <--- Importamos Chat real
import Profile from './pages/Profile.jsx'; // <--- Importamos Profile real
import Wallet from './pages/Wallet.jsx'; 
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        
        {/* Rutas Protegidas (en teoría) */}
        <Route path="/home" element={<Home />} />
        <Route path="/my-trip" element={<MyTrip />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/wallet" element={<Wallet />} />
        
        {/* Ruta para manejar 404 - Página no encontrada */}
        <Route path="*" element={<div>Página no encontrada. <a href="/home">Ir al Home</a></div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;