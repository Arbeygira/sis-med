import express from 'express';
import HistoriaClínica from '../models/HistoriaClinica.js';

const router = express.Router();

// Generar reporte de atención
router.get('/:id', async (req, res) => {
  try {
    const historia = await HistoriaClínica.findById(req.params.id);
    if (!historia) {
      return res.status(404).json({ error: 'Historia no encontrada' });
    }
    res.json(historia);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Listar todos los reportes
router.get('/', async (req, res) => {
  try {
    const reportes = await HistoriaClínica.find({}).sort({ createdAt: -1 });
    res.json(reportes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
