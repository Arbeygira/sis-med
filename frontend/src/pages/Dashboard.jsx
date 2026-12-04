import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Dashboard.css';

function Dashboard({ usuario, onLogout }) {
  const [historias, setHistorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [config, setConfig] = useState({
    nombre: 'SIS-MED',
    logo: null
  });
  const navigate = useNavigate();

  useEffect(() => {
    cargarHistorias();
    cargarConfiguracion();
  }, []);

  const cargarConfiguracion = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/config');
      const data = await response.json();
      setConfig(data);
    } catch (err) {
      console.log('Error cargando config:', err);
    }
  };

  const cargarHistorias = async () => {
    try {
      const response = await axios.get('/api/historias', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setHistorias(response.data);
    } catch (error) {
      console.error('Error cargando historias:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          {config.logo ? (
            <img src={config.logo} alt="Logo" className="sidebar-logo" />
          ) : (
            <div className="logo">🏥</div>
          )}
          <h2>{config.nombre}</h2>
        </div>

        <nav className="sidebar-nav">
          <Link to="/" className="nav-item active" title="Dashboard">📈 <span className="nav-label">Dashboard</span></Link>
          <Link to="/nueva-historia" className="nav-item" title="Nueva Historia">📋 <span className="nav-label">Historia</span></Link>
          <Link to="/reportes" className="nav-item" title="Reportes">📊 <span className="nav-label">Reportes</span></Link>
          {usuario?.rol === 'admin' && (
            <>
              <Link to="/admin/usuarios" className="nav-item" title="Gestión de Usuarios">👥 <span className="nav-label">Usuarios</span></Link>
              <Link to="/admin/config" className="nav-item" title="Configuración">⚙️ <span className="nav-label">Configuración</span></Link>
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <p className="user-name">{usuario?.nombre}</p>
            <p className="user-role">{usuario?.rol}</p>
          </div>
          <button className="btn-logout" onClick={handleLogout} title="Cerrar Sesión">🚪 Cerrar Sesión</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="dashboard-header">
          <div className="header-top">
            <div>
              <h1>Bienvenido, {usuario?.nombre}</h1>
              <p>Gestión de Historia Clínica y Reportes de Atención</p>
            </div>
            <button className="btn-logout-mobile" onClick={handleLogout} title="Cerrar Sesión">🚪</button>
          </div>
        </header>

        <section className="dashboard-section">
          <div className="section-header">
            <h2>Historias Clínicas Recientes</h2>
            <Link to="/nueva-historia" className="btn-primary">+ Nueva Historia</Link>
          </div>

          {loading ? (
            <div className="loading">Cargando historias...</div>
          ) : historias.length === 0 ? (
            <div className="empty-state">
              <p>No hay historias clínicas registradas</p>
              <Link to="/nueva-historia" className="btn-secondary">Crear Primera Historia</Link>
            </div>
          ) : (
            <div className="historias-grid">
              {historias.map((historia) => (
                <div key={historia._id} className="historia-card">
                  <div className="card-header">
                    <h3>{historia.paciente.nombre}</h3>
                    <span className="card-date">
                      {new Date(historia.createdAt).toLocaleDateString('es-CO')}
                    </span>
                  </div>
                  <div className="card-content">
                    <p><strong>Cédula:</strong> {historia.paciente.cédula}</p>
                    <p><strong>Motivo:</strong> {historia.atención.motivoConsulta}</p>
                    <p><strong>Profesional:</strong> {historia.profesional.nombre}</p>
                  </div>
                  <div className="card-footer">
                    <button className="btn-view" onClick={() => navigate(`/historia/${historia._id}`)}>
                      Ver Detalles
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="stats-section">
          <div className="stat-card">
            <h4>Total Historias</h4>
            <p className="stat-number">{historias.length}</p>
          </div>
          <div className="stat-card">
            <h4>Atenciones Hoy</h4>
            <p className="stat-number">
              {historias.filter(h => {
                const hoy = new Date().toDateString();
                return new Date(h.createdAt).toDateString() === hoy;
              }).length}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
                    <button className="btn-view" onClick={() => navigate(`/historia/${historia._id}`)}>
                      Ver Detalles
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="stats-section">
          <div className="stat-card">
            <h4>Total Historias</h4>
            <p className="stat-number">{historias.length}</p>
          </div>
          <div className="stat-card">
            <h4>Atenciones Hoy</h4>
            <p className="stat-number">
              {historias.filter(h => {
                const hoy = new Date().toDateString();
                return new Date(h.createdAt).toDateString() === hoy;
              }).length}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
