import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NuevaHistoria from './pages/NuevaHistoria';
import Reportes from './pages/Reportes';
import AdminUsuarios from './pages/AdminUsuarios';
import AdminConfig from './pages/AdminConfig';
import './styles/App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado));
    }
  }, []);

  const handleLogin = (token, usuario) => {
    setToken(token);
    setUsuario(usuario);
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', JSON.stringify(usuario));
  };

  const handleLogout = () => {
    setToken(null);
    setUsuario(null);
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  };

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={!token ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} 
        />
        <Route 
          path="/" 
          element={token ? <Dashboard usuario={usuario} onLogout={handleLogout} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/nueva-historia" 
          element={token ? <NuevaHistoria /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/reportes" 
          element={token ? <Reportes /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/admin/usuarios" 
          element={token ? <AdminUsuarios usuario={usuario} token={token} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/admin/config" 
          element={token ? <AdminConfig usuario={usuario} token={token} /> : <Navigate to="/login" />} 
        />
      </Routes>
    </Router>
  );
}

export default App;
