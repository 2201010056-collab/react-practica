const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { API_VERSION } = require("./constante");

const app = express();

// --- Configuración de Middlewares ---

// Configure Body Parser (para recibir datos JSON y urlencoded)
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Configure static folder (para que la carpeta 'uploads' sea pública)
app.use(express.static("uploads"));

// Configure Header HTTP - CORS (para evitar errores de bloqueo entre dominios)
app.use(cors());

const authRoutes = require("./router/auth");

app.use(`/api/${API_VERSION}`, authRoutes);
// --- Configuración de Rutas ---
// (Aquí importarás tus rutas más adelante, por ejemplo:)
// const authRoutes = require("./router/auth");
// const userRoutes = require("./router/user");

// app.use(`/api/${API_VERSION}`, authRoutes);
// app.use(`/api/${API_VERSION}`, userRoutes);

// --- Exportación ---
module.exports = app;