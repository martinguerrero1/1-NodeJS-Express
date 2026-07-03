// ============================================================
// index.js — Express: rutas, parámetros, query y body
// npm install → node index.js (o npm run dev con nodemon)
// ============================================================

const express = require("express");

const app = express();
const PUERTO = 3000;

// ─── MIDDLEWARE ESENCIAL ──────────────────────────────────────
// Sin esta línea, req.body es siempre undefined
app.use(express.json());

// ─── DATOS EN MEMORIA (sin DB todavía) ───────────────────────
let productos = [
  { id: 1, nombre: "Mate", precio: 1500, categoria: "hogar" },
  { id: 2, nombre: "Teclado", precio: 9000, categoria: "tech" },
  { id: 3, nombre: "Yerba 1kg", precio: 2200, categoria: "hogar" },
  { id: 4, nombre: "Monitor", precio: 85000, categoria: "tech" },
];
let nextId = 5;

// ─── RUTAS GET ────────────────────────────────────────────────

// GET / → saludo básico
app.get("/", (req, res) => {
  res.json({
    mensaje: "API de productos 🛒",
    version: "1.0.0",
    endpoints: [
      "GET  /productos",
      "GET  /productos/:id",
      "POST /productos",
      "PUT  /productos/:id",
      "DELETE /productos/:id",
    ],
  });
});

// GET /productos → todos (con filtro opcional por query param)
// Ejemplos:
//   GET /productos
//   GET /productos?categoria=tech
//   GET /productos?categoria=hogar&precioMax=5000
app.get("/productos", (req, res) => {
  const { categoria, precioMax } = req.query;

  let resultado = [...productos];

  if (categoria) {
    resultado = resultado.filter((p) => p.categoria === categoria);
  }

  if (precioMax) {
    resultado = resultado.filter((p) => p.precio <= Number(precioMax));
  }

  // Siempre devolvemos también metadata útil
  res.json({
    total: resultado.length,
    filtros: { categoria, precioMax },
    data: resultado,
  });
});

// GET /productos/:id → uno solo
app.get("/productos/:id", (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find((p) => p.id === id);

  if (!producto) {
    // 404 cuando el recurso no existe
    return res.status(404).json({ error: `Producto con id ${id} no encontrado` });
  }

  res.json(producto);
});

// ─── RUTA POST ────────────────────────────────────────────────

// POST /productos → crear uno nuevo
// Body esperado: { "nombre": "...", "precio": 0, "categoria": "..." }
app.post("/productos", (req, res) => {
  const { nombre, precio, categoria } = req.body;

  // Validación básica (en clases siguientes usamos librerías para esto)
  if (!nombre || precio === undefined || !categoria) {
    return res.status(400).json({
      error: "Faltan campos requeridos: nombre, precio, categoria",
    });
  }

  if (typeof precio !== "number" || precio < 0) {
    return res.status(400).json({ error: "El precio debe ser un número positivo" });
  }

  const nuevo = { id: nextId++, nombre, precio, categoria };
  productos.push(nuevo);

  // 201 Created → cuando creamos un recurso nuevo
  res.status(201).json(nuevo);
});

// ─── RUTA PUT ────────────────────────────────────────────────

// PUT /productos/:id → reemplazar completamente
app.put("/productos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = productos.findIndex((p) => p.id === id);

  if (indice === -1) {
    return res.status(404).json({ error: `Producto ${id} no encontrado` });
  }

  const { nombre, precio, categoria } = req.body;

  if (!nombre || precio === undefined || !categoria) {
    return res.status(400).json({ error: "Faltan campos: nombre, precio, categoria" });
  }

  productos[indice] = { id, nombre, precio, categoria };
  res.json(productos[indice]);
});

// ─── RUTA DELETE ─────────────────────────────────────────────

// DELETE /productos/:id → eliminar
app.delete("/productos/:id", (req, res) => {
  const id = Number(req.params.id);
  const indice = productos.findIndex((p) => p.id === id);

  if (indice === -1) {
    return res.status(404).json({ error: `Producto ${id} no encontrado` });
  }

  const eliminado = productos[indice];
  productos.splice(indice, 1);

  // 200 con el objeto eliminado (para que el cliente sepa qué se borró)
  res.json({ mensaje: "Producto eliminado", data: eliminado });
});

// ─── RUTA 404 (catch-all) ─────────────────────────────────────
// Debe ir DESPUÉS de todas las rutas
app.use((req, res) => {
  res.status(404).json({ error: `Ruta ${req.method} ${req.url} no existe` });
});

// ─── INICIAR SERVIDOR ─────────────────────────────────────────
app.listen(PUERTO, () => {
  console.log(`\n🚀 Servidor Express corriendo en http://localhost:${PUERTO}`);
  console.log("📋 Rutas disponibles:");
  console.log("   GET    /productos");
  console.log("   GET    /productos?categoria=tech");
  console.log("   GET    /productos/:id");
  console.log("   POST   /productos");
  console.log("   PUT    /productos/:id");
  console.log("   DELETE /productos/:id");
  console.log("\n💡 Tip: instalá nodemon para que recargue solo:");
  console.log("   npm install -D nodemon → npm run dev");
});
