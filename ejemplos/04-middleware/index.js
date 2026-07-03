// ============================================================
// index.js — Middleware: propio, morgan, errores
// npm install → npm run dev
// ============================================================

const express = require("express");
const morgan = require("morgan");

const app = express();
const PUERTO = 3001; // puerto diferente para correr junto al ejemplo 03

// ─────────────────────────────────────────────────────────────
// MIDDLEWARES GLOBALES
// Se ejecutan en ORDEN de registro para CADA request.
// Pensá en ellos como capas de una cebolla que el request atraviesa.
// ─────────────────────────────────────────────────────────────

// 1. Morgan: loguea cada request en consola (de terceros)
//    dev → "GET /ruta 200 5ms - 234b"
app.use(morgan("dev"));

// 2. Parseo de JSON (built-in de Express)
app.use(express.json());

// 3. Middleware propio: cronómetro de requests
app.use((req, res, next) => {
  req.tiempoInicio = Date.now(); // guardamos el momento de inicio en req
  console.log(`⏱️  Nuevo request: ${req.method} ${req.url}`);

  // Hacemos algo cuando termina la respuesta
  res.on("finish", () => {
    const duracion = Date.now() - req.tiempoInicio;
    console.log(`⏱️  Tardó ${duracion}ms`);
  });

  next(); // SIN next(), el request se queda colgado para siempre
});

// 4. Middleware propio: agregar headers de seguridad básicos
app.use((req, res, next) => {
  res.setHeader("X-Powered-By", "Mi API Express");
  res.setHeader("X-Version", "1.0.0");
  next();
});

// ─────────────────────────────────────────────────────────────
// MIDDLEWARE DE RUTA ESPECÍFICA
// Solo se ejecuta para una ruta o grupo de rutas
// ─────────────────────────────────────────────────────────────

// Middleware que verifica si hay un header "x-api-key"
function verificarApiKey(req, res, next) {
  const apiKey = req.headers["x-api-key"];

  if (!apiKey) {
    return res.status(401).json({ error: "Falta el header x-api-key" });
  }

  if (apiKey !== "clave-secreta-123") {
    return res.status(403).json({ error: "API key inválida" });
  }

  // La key es válida → seguimos
  req.apiKeyVerificada = true;
  next();
}

// ─────────────────────────────────────────────────────────────
// RUTAS
// ─────────────────────────────────────────────────────────────

// Ruta pública (sin verificarApiKey)
app.get("/publico", (req, res) => {
  res.json({ mensaje: "Esta ruta es pública, cualquiera puede verla" });
});

// Ruta protegida (requiere API key)
// El middleware va ENTRE la ruta y el handler
app.get("/privado", verificarApiKey, (req, res) => {
  res.json({
    mensaje: "¡Pasaste la verificación! Esta ruta es privada.",
    apiKeyOk: req.apiKeyVerificada,
  });
});

// Ruta que simula un error inesperado
app.get("/error-simulado", (req, res, next) => {
  // En vez de manejar el error acá, lo pasamos al middleware de error
  // Con next(error) Express salta directo al error handler
  const error = new Error("Algo explotó en el servidor 💥");
  error.statusCode = 500;
  next(error);
});

// Ruta que simula un error de negocio (no un crash)
app.get("/no-autorizado", (req, res) => {
  return res.status(403).json({
    error: "No tenés permiso para ver esto",
    codigo: "FORBIDDEN",
  });
});

// ─────────────────────────────────────────────────────────────
// MIDDLEWARE DE ERROR (siempre al final, siempre 4 parámetros)
// Express lo reconoce por tener 4 parámetros: (err, req, res, next)
// ─────────────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error("❌ Error capturado:", err.message);
  console.error(err.stack);

  const status = err.statusCode || 500;
  res.status(status).json({
    error: err.message || "Error interno del servidor",
    // En producción NO mandás el stack trace al cliente
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
});

// ─────────────────────────────────────────────────────────────
app.listen(PUERTO, () => {
  console.log(`\n🚀 Servidor en http://localhost:${PUERTO}`);
  console.log("\n🧪 Probá estas rutas en Postman:");
  console.log("   GET /publico                         → pública");
  console.log("   GET /privado                         → 401 sin key");
  console.log("   GET /privado (header x-api-key: clave-secreta-123) → ok");
  console.log("   GET /error-simulado                  → 500 con mensaje");
  console.log("   GET /no-autorizado                   → 403 limpio");
});
