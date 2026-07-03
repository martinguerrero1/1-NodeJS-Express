// ============================================================
// src/index.js — Punto de entrada
// Solo hace UNA cosa: crear el servidor y escuchar
// ============================================================

require("dotenv").config(); // SIEMPRE lo primero
const app = require("./app");

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`\n🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📌 Entorno: ${process.env.NODE_ENV || "development"}`);
  console.log("\n📋 Endpoints disponibles:");
  console.log(`   GET    http://localhost:${PORT}/api/tareas`);
  console.log(`   GET    http://localhost:${PORT}/api/tareas/:id`);
  console.log(`   POST   http://localhost:${PORT}/api/tareas`);
  console.log(`   PUT    http://localhost:${PORT}/api/tareas/:id`);
  console.log(`   DELETE http://localhost:${PORT}/api/tareas/:id`);
  console.log(`   GET    http://localhost:${PORT}/api/tareas/stats`);
  console.log(`\n   GET    http://localhost:${PORT}/health`);
});
