import express from 'express';
import HistoriaClínica from '../models/HistoriaClinica.js';

const router = express.Router();

// Crear nueva historia clínica
router.post('/', async (req, res) => {
  try {
    const nuevaHistoria = new HistoriaClínica(req.body);
    await nuevaHistoria.save();
    res.status(201).json(nuevaHistoria);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener todas las historias
router.get('/', async (req, res) => {
  try {
    const historias = await HistoriaClínica.find().sort({ createdAt: -1 });
    res.json(historias);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener historia por ID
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

// Actualizar historia
router.put('/:id', async (req, res) => {
  try {
    const historia = await HistoriaClínica.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true }
    );
    res.json(historia);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Eliminar historia
router.delete('/:id', async (req, res) => {
  try {
    await HistoriaClínica.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Historia eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
