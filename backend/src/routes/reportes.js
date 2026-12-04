import express from 'express';

const router = express.Router();

// Base de datos en memoria (compartida con historias.js)
let historiasDB = [];

// Generar reporte de atención
router.get('/:id', async (req, res) => {
  try {
    // Aquí se obtendría de la BD real
    res.json({ mensaje: 'Reporte no encontrado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Listar todos los reportes
router.get('/', async (req, res) => {
  try {
    res.json([]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
