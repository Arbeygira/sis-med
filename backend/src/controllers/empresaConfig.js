import EmpresaConfig from '../models/EmpresaConfig.js';

export const obtenerConfiguracion = async (req, res) => {
  try {
    let config = await EmpresaConfig.findOne();
    
    // Si no existe, crear una configuración por defecto
    if (!config) {
      config = new EmpresaConfig();
      await config.save();
    }

    res.json(config);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const actualizarConfiguracion = async (req, res) => {
  try {
    const tokenUser = req.headers['x-user-role'];

    // Solo admin puede actualizar configuración
    if (tokenUser !== 'admin') {
      return res.status(403).json({ error: 'Solo administradores pueden actualizar la configuración' });
    }

    const { nombre, logo, favicon, descripcion, personaAutorizada, telefonoEmergencia, direccion, email, colorPrimario, colorSecundario } = req.body;

    let config = await EmpresaConfig.findOne();

    if (!config) {
      config = new EmpresaConfig();
    }

    if (nombre !== undefined) config.nombre = nombre;
    if (logo !== undefined) config.logo = logo;
    if (favicon !== undefined) config.favicon = favicon;
    if (descripcion !== undefined) config.descripcion = descripcion;
    if (personaAutorizada !== undefined) config.personaAutorizada = personaAutorizada;
    if (telefonoEmergencia !== undefined) config.telefonoEmergencia = telefonoEmergencia;
    if (direccion !== undefined) config.direccion = direccion;
    if (email !== undefined) config.email = email;
    if (colorPrimario !== undefined) config.colorPrimario = colorPrimario;
    if (colorSecundario !== undefined) config.colorSecundario = colorSecundario;

    config.updatedAt = Date.now();
    await config.save();

    res.json({ 
      mensaje: 'Configuración actualizada exitosamente',
      config 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const subirLogo = async (req, res) => {
  try {
    const tokenUser = req.headers['x-user-role'];

    if (tokenUser !== 'admin') {
      return res.status(403).json({ error: 'Solo administradores pueden actualizar el logo' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Archivo de imagen requerido' });
    }

    // Convertir archivo a base64
    const base64 = req.file.buffer.toString('base64');
    const logoData = `data:${req.file.mimetype};base64,${base64}`;

    let config = await EmpresaConfig.findOne();
    if (!config) {
      config = new EmpresaConfig();
    }

    config.logo = logoData;
    config.updatedAt = Date.now();
    await config.save();

    res.json({ 
      mensaje: 'Logo actualizado exitosamente',
      config 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const subirFavicon = async (req, res) => {
  try {
    const tokenUser = req.headers['x-user-role'];

    if (tokenUser !== 'admin') {
      return res.status(403).json({ error: 'Solo administradores pueden actualizar el favicon' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'Archivo de imagen requerido' });
    }

    // Convertir archivo a base64
    const base64 = req.file.buffer.toString('base64');
    const faviconData = `data:${req.file.mimetype};base64,${base64}`;

    let config = await EmpresaConfig.findOne();
    if (!config) {
      config = new EmpresaConfig();
    }

    config.favicon = faviconData;
    config.updatedAt = Date.now();
    await config.save();

    res.json({ 
      mensaje: 'Favicon actualizado exitosamente',
      config 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
