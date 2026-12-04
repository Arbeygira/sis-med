import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Base de datos en memoria
let usuariosDB = [
  {
    id: 1,
    nombre: 'Luis Giraldo',
    email: 'arbey261@gmail.com',
    password: '$2a$10$m8XFKCmzaZFsgc73bKJk1e0Mz2FAWWybd4cG3aKBCWlBC7RZGxUUi', // arpegio14
    rol: 'admin',
    cedula: '1001640011',
    telefono: '3003159080'
  }
];

// Crear usuario (solo admin puede hacerlo)
router.post('/crear-usuario', async (req, res) => {
  try {
    const { nombre, email, password, rol, cedula, telefono } = req.body;
    const tokenUser = req.headers['x-user-role'];

    // Verificar que el usuario sea admin
    if (tokenUser !== 'admin') {
      return res.status(403).json({ error: 'Solo administradores pueden crear usuarios' });
    }

    if (!nombre || !email || !password) {
      return res.status(400).json({ error: 'Faltan campos requeridos' });
    }

    const usuarioExistente = usuariosDB.find(u => u.email === email);
    if (usuarioExistente) {
      return res.status(400).json({ error: 'El email ya está registrado' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const nuevoUsuario = {
      id: usuariosDB.length + 1,
      nombre,
      email,
      password: hashedPassword,
      rol: rol || 'paramedico',
      cedula: cedula || '',
      telefono: telefono || ''
    };

    usuariosDB.push(nuevoUsuario);
    res.status(201).json({ 
      mensaje: 'Usuario creado exitosamente',
      usuario: {
        id: nuevoUsuario.id,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email,
        rol: nuevoUsuario.rol
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña requeridos' });
    }

    const usuario = usuariosDB.find(u => u.email === email);
    if (!usuario) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const passwordValida = await bcrypt.compare(password, usuario.password);
    if (!passwordValida) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET || 'tu_clave_secreta_aqui',
      { expiresIn: '24h' }
    );

    res.json({
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
        cedula: usuario.cedula,
        telefono: usuario.telefono
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener lista de usuarios (solo admin)
router.get('/usuarios', async (req, res) => {
  try {
    const tokenUser = req.headers['x-user-role'];

    if (tokenUser !== 'admin') {
      return res.status(403).json({ error: 'No autorizado' });
    }

    const usuarios = usuariosDB.map(u => ({
      id: u.id,
      nombre: u.nombre,
      email: u.email,
      rol: u.rol,
      cedula: u.cedula,
      telefono: u.telefono
    }));

    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
