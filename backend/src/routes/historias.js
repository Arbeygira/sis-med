import express from 'express';

const router = express.Router();

// Base de datos en memoria
let historiasDB = [];
let historiasId = 1;

// Crear nueva historia clínica
router.post('/', async (req, res) => {
  try {
    const nuevaHistoria = {
      _id: historiasId++,
      ...req.body,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    historiasDB.push(nuevaHistoria);
    res.status(201).json(nuevaHistoria);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener todas las historias
router.get('/', async (req, res) => {
  try {
    res.json(historiasDB.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener historia por ID
router.get('/:id', async (req, res) => {
  try {
    const historia = historiasDB.find(h => h._id == req.params.id);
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
    const index = historiasDB.findIndex(h => h._id == req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Historia no encontrada' });
    }
    historiasDB[index] = { ...historiasDB[index], ...req.body, updatedAt: new Date() };
    res.json(historiasDB[index]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Eliminar historia
router.delete('/:id', async (req, res) => {
  try {
    const index = historiasDB.findIndex(h => h._id == req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Historia no encontrada' });
    }
    historiasDB.splice(index, 1);
    res.json({ mensaje: 'Historia eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
