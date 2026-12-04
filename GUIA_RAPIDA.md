# 🚑 SIS-MED - Guía Rápida de Uso

## ⚡ Inicio Rápido (5 minutos)

### Paso 1: Abrir dos terminales

**Terminal 1 (Backend):**
```bash
cd C:\Users\arbey\Desktop\AMBULANCIAS\backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd C:\Users\arbey\Desktop\AMBULANCIAS\frontend
npm run dev
```

### Paso 2: Acceder a la aplicación
1. Abre tu navegador
2. Ve a: **http://localhost:5173**
3. ¡Deberías ver la página de login!

---

## 👤 Crear Usuario (Primer acceso)

### Opción A: Registrarse como nuevo usuario
1. Haz clic en **"Regístrate"**
2. Completa los datos:
   - **Nombre:** Dr. Carlos Pérez (o tu nombre)
   - **Email:** doctor@test.com
   - **Contraseña:** Password123
3. Haz clic en **"Registrarse"**
4. ¡Automáticamente inicia sesión! 🎉

### Opción B: Usar usuario de prueba (si existe)
```
Email: doctor@sis-med.com
Contraseña: Password123
```

---

## 📋 Funcionalidades Principales

### 1. 📊 Dashboard
Accede automáticamente después de login
- Ver resumen de historias clínicas
- Estadísticas rápidas (Total, Atenciones hoy)
- Accesos directos a otras secciones

### 2. 📝 Nueva Historia Clínica
1. Haz clic en **"Nueva Historia"** (en sidebar)
2. Completa los campos requeridos (marcados con *)
3. Llena los 5 formularios:
   - Datos del Paciente
   - Datos de la Atención
   - Signos Vitales
   - Diagnóstico y Traslado
   - Profesional Responsable
4. Haz clic en **"Guardar Historia"**

**Campos Requeridos (*):**
- Nombre del paciente
- Documento de identidad
- Motivo de consulta
- Nombre del profesional
- Cargo del profesional

### 3. 📋 Reportes
1. Haz clic en **"Reportes"** (en sidebar)
2. Verás:
   - Total de atenciones
   - Atenciones del día
   - Traslados en ambulancia
   - Tabla de atenciones
3. Puedes buscar por:
   - Nombre del paciente
   - Número de cédula

### 4. 🚪 Cerrar Sesión
Haz clic en **"Cerrar Sesión"** (abajo a la izquierda)

---

## 🎨 Características Visuales

### Página de Login
- 🚑 **Ambulancia animada** en movimiento
- 📈 **Gráfico de EKG** (electrocardiograma)
- Gradiente morado-azul de fondo

### Dashboard
- Sidebar con navegación verde
- Tarjetas de estadísticas en púrpura
- Interfaz moderna y profesional

### Formularios
- Campos organizados en secciones
- Validación de datos en tiempo real
- Botones claramente marcados

---

## 🔐 Seguridad

✅ Las contraseñas se encriptan automáticamente  
✅ Tokens JWT válidos por 24 horas  
✅ Sesión se cierra al hacer logout  
✅ Los datos se guardan de forma segura  

---

## 🛠️ Troubleshooting

### "Port 5000 is already in use" (Backend)
```bash
# Cambiar puerto en backend/.env
PORT=5001
```

### "Port 5173 is already in use" (Frontend)
```bash
# Vite usará el siguiente puerto disponible automáticamente
# O especificar en frontend/vite.config.js
```

### "Cannot connect to MongoDB"
La aplicación funciona sin MongoDB (almacenamiento en memoria)
Los datos se pierden al reiniciar el servidor
Cuando MongoDB esté disponible, descomentar Mongoose en:
- `backend/src/routes/auth.js`
- `backend/src/routes/historias.js`

### "npm not found"
Asegúrate de tener Node.js instalado:
```bash
node --version
npm --version
```

### "Cannot POST /api/auth/registro"
1. Verifica que el backend esté corriendo
2. Revisa que sea http://localhost:5000 (no https)
3. Recarga la página (Ctrl+R)

---

## 📱 Responsividad

La aplicación funciona en:
- ✅ Escritorio (1920px+)
- ✅ Laptop (1366px)
- ✅ Tablets (768px)
- ✅ Móviles (375px+)

---

## 💾 Datos

### Dónde se guardan los datos
Actualmente: En la memoria del servidor
- Se pierden al reiniciar
- Perfectos para desarrollo y testing
- Para producción: Cambiar a MongoDB

### Estructura de una Historia Clínica
```json
{
  "paciente": {
    "nombre": "Juan Rodríguez",
    "cédula": "1234567890",
    "edad": 45,
    "sexo": "M",
    "teléfono": "3001234567",
    "dirección": "Calle 15 #22",
    "eps": "EPS Salud"
  },
  "atención": {
    "fecha": "2026-12-04T20:49",
    "motivoConsulta": "Dolor toráxico",
    "signosVitales": {
      "frecuenciaCardíaca": 95,
      "frecuenciaRespiratoria": 22,
      "presiónArterial": "140/90",
      "saturación": 94,
      "temperatura": 36.5
    }
  }
}
```

---

## 🔗 URLs Importantes

| Sección | URL |
|---|---|
| **Login** | http://localhost:5173/login |
| **Dashboard** | http://localhost:5173 |
| **Nueva Historia** | http://localhost:5173/nueva-historia |
| **Reportes** | http://localhost:5173/reportes |
| **Backend API** | http://localhost:5000/api |

---

## 📞 Endpoints API Rápidos

### Registro
```bash
POST http://localhost:5000/api/auth/registro
Content-Type: application/json

{
  "nombre": "Dr. Carlos",
  "email": "doctor@test.com",
  "password": "Password123",
  "rol": "doctor"
}
```

### Login
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "doctor@test.com",
  "password": "Password123"
}
```

### Crear Historia
```bash
POST http://localhost:5000/api/historias
Authorization: Bearer <token>
Content-Type: application/json

{
  "paciente": { ... },
  "atención": { ... },
  "signosVitales": { ... },
  "profesional": { ... }
}
```

---

## 🚀 Próximos Pasos

1. **Crear algunos registros** de prueba
2. **Ver los reportes** generados
3. **Explorar todas las secciones** del formulario
4. **Customizar** colores, textos, campos según necesites
5. **Desplegar** a producción cuando esté listo

---

## 📚 Documentación Completa

Para detalles técnicos, ver:
- **README.md** - Documentación completa del proyecto
- **PROYECTO_COMPLETADO.md** - Resumen ejecutivo

---

## ✅ Checklist de Uso

- [ ] Backend corriendo en terminal 1
- [ ] Frontend corriendo en terminal 2
- [ ] Página abierta en http://localhost:5173
- [ ] Usuario creado/registrado
- [ ] Dashboard visible
- [ ] Primera historia clínica creada
- [ ] Reportes mostrando datos
- [ ] ¡Listo para usar! 🎉

---

**¡Disfruta usando SIS-MED!** 🚑📋💉
