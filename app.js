// ==========================================
// ARCHIVO PRINCIPAL - Configuración del Servidor
// ==========================================

// Importar dependencias principales
const express = require("express");
const app = express();

// Importar dependencias de base de datos y configuración
const mongoose = require("mongoose");
const env = require('dotenv').config(); // Carga variables de entorno desde .env
const bodyParser = require('body-parser');

// ==========================================
// MIDDLEWARE
// ==========================================
// Configurar body-parser para procesar JSON en las peticiones
app.use(bodyParser.json());

// ==========================================
// IMPORTAR RUTAS
// ==========================================
const postRuta = require('./routes/post');

// ==========================================
// RUTAS / ENDPOINTS
// ==========================================

// Ruta de prueba - verifica que el servidor está funcionando
app.get("/", (req, res) => {
  res.send("Prueba de respuesta del servidor ....");
});

// Usar las rutas de posts en la ruta /api/posts
app.use('/api/posts', postRuta);

// ==========================================
// CONEXION A BASE DE DATOS
// ==========================================
// Conectar a MongoDB usando la URI definida en .env
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✓ MongoDB conectado correctamente'))
  .catch((error) => console.error('✗ Error al conectar MongoDB:', error));

// ==========================================
// INICIAR SERVIDOR
// ==========================================
// Escuchar en el puerto 3000 (puede ser configurado en .env)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✓ Servidor iniciado en http://localhost:${PORT}`));
