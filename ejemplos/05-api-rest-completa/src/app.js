// ============================================================
// src/app.js — Configuración de Express
// Configura middlewares y monta las rutas.
// Separado de index.js para poder testear la app sin levantar el server.
// ============================================================

const express = require("express");
const morgan = require("morgan");
const tareasRouter = require("./routes/tareas.routes");

const app = express();

// ─── Middlewares globales ──────────────────────────────────
app.use(morgan("dev"));
app.use(express.json());

// Header que dice quién sirve la API (buena práctica)
app.use((req, res, next) => {
  res.setHeader("X-API-Version", "1.0.0");
  next();
});

// ─── Health check ─────────────────────────────────────────
// Endpoint simple para saber si el servidor está vivo.
// Lo usan los sistemas de monitoreo (Render, Railway, etc.)
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// ─── Rutas de la API ──────────────────────────────────────
// El prefijo /api/tareas queda definido UNA VEZ acá
app.use("/api/tareas", tareasRouter);

// ─── 404 (catch-all para rutas que no existen) ───────────
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    ruta: `${req.method} ${req.url}`,
    sugerencia: "Revisá /health para ver si el server está vivo",
  });
});

// ─── Manejador global de errores ─────────────────────────
// 4 parámetros = Express lo identifica como error handler
app.use((err, req, res, next) => {
  console.error(`❌ Error: ${err.message}`);

  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    error: err.message || "Error interno del servidor",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

module.exports = app;
