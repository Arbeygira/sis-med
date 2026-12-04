import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import '../styles/Reportes.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Reportes() {
  const [historias, setHistorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState('');

  useEffect(() => {
    cargarReportes();
  }, []);

  const cargarReportes = async () => {
    try {
      const response = await axios.get('/api/reportes', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setHistorias(response.data);
    } catch (error) {
      console.error('Error cargando reportes:', error);
    } finally {
      setLoading(false);
    }
  };

  const historiasFiltradas = historias.filter(h =>
    h.paciente.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
    h.paciente.cédula.includes(filtro)
  );

  // Datos para gráficos
  const datosGrafico = {
    atencionesPorDia: historias.reduce((acc, h) => {
      const fecha = new Date(h.createdAt).toLocaleDateString('es-CO');
      acc[fecha] = (acc[fecha] || 0) + 1;
      return acc;
    }, {}),
    
    signosVitalesPromedio: {
      frecuenciaCardíaca: Math.round(
        historias.reduce((acc, h) => acc + (h.atención?.signosVitales?.frecuenciaCardíaca || 0), 0) / historias.length
      ),
      frecuenciaRespiratoria: Math.round(
        historias.reduce((acc, h) => acc + (h.atención?.signosVitales?.frecuenciaRespiratoria || 0), 0) / historias.length
      ),
      saturación: Math.round(
        historias.reduce((acc, h) => acc + (h.atención?.signosVitales?.saturación || 0), 0) / historias.length
      )
    }
  };

  const chartData = {
    labels: Object.keys(datosGrafico.atencionesPorDia),
    datasets: [
      {
        label: 'Atenciones por Día',
        data: Object.values(datosGrafico.atencionesPorDia),
        borderColor: '#00a86b',
        backgroundColor: 'rgba(0, 168, 107, 0.1)',
        tension: 0.4
      }
    ]
  };

  const signosVitalesChartData = {
    labels: ['Frecuencia Cardíaca', 'Frecuencia Respiratoria', 'Saturación O2'],
    datasets: [
      {
        label: 'Valores Promedio',
        data: [
          datosGrafico.signosVitalesPromedio.frecuenciaCardíaca,
          datosGrafico.signosVitalesPromedio.frecuenciaRespiratoria,
          datosGrafico.signosVitalesPromedio.saturación
        ],
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(75, 192, 75, 0.6)'
        ]
      }
    ]
  };

  return (
    <div className="reportes-container">
      <header className="reportes-header">
        <h1>Reportes de Atención</h1>
        <Link to="/" className="btn-back">← Volver al Dashboard</Link>
      </header>

      {/* Filtro */}
      <div className="filtro-section">
        <input
          type="text"
          placeholder="Buscar por nombre o cédula..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="filtro-input"
        />
      </div>

      {/* Estadísticas */}
      <section className="stats-row">
        <div className="stat-box">
          <h3>Total de Atenciones</h3>
          <p className="stat-value">{historias.length}</p>
        </div>
        <div className="stat-box">
          <h3>Atenciones Hoy</h3>
          <p className="stat-value">
            {historias.filter(h => {
              const hoy = new Date().toDateString();
              return new Date(h.createdAt).toDateString() === hoy;
            }).length}
          </p>
        </div>
        <div className="stat-box">
          <h3>Traslados en Ambulancia</h3>
          <p className="stat-value">
            {historias.filter(h => h.atención?.trasladoAmbulancia).length}
          </p>
        </div>
      </section>

      {/* Gráficos */}
      {historias.length > 0 && (
        <section className="graficos-section">
          <div className="grafico-container">
            <h2>Atenciones por Día</h2>
            <Line data={chartData} options={{ responsive: true }} />
          </div>

          <div className="grafico-container">
            <h2>Signos Vitales Promedio</h2>
            <Bar data={signosVitalesChartData} options={{ responsive: true }} />
          </div>
        </section>
      )}

      {/* Tabla de Reportes */}
      <section className="reportes-table-section">
        <h2>Detalle de Atenciones</h2>
        
        {loading ? (
          <div className="loading">Cargando reportes...</div>
        ) : historiasFiltradas.length === 0 ? (
          <div className="empty-state">
            <p>No hay reportes disponibles</p>
          </div>
        ) : (
          <table className="reportes-table">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Paciente</th>
                <th>Cédula</th>
                <th>Motivo</th>
                <th>Profesional</th>
                <th>Traslado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {historiasFiltradas.map((historia) => (
                <tr key={historia._id}>
                  <td>{new Date(historia.createdAt).toLocaleDateString('es-CO')}</td>
                  <td>{historia.paciente.nombre}</td>
                  <td>{historia.paciente.cédula}</td>
                  <td>{historia.atención.motivoConsulta}</td>
                  <td>{historia.profesional.nombre}</td>
                  <td>
                    <span className={`badge ${historia.atención.trasladoAmbulancia ? 'si' : 'no'}`}>
                      {historia.atención.trasladoAmbulancia ? 'Sí' : 'No'}
                    </span>
                  </td>
                  <td>
                    <button className="btn-view">Ver Detalles</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default Reportes;
