// ============================================================
// servidor-http.js — Servidor HTTP sin Express (Node puro)
// Correlo con: node servidor-http.js
// Probalo en: http://localhost:3000
// ============================================================
//
// ⚠️ Este archivo es EDUCATIVO. Mostramos esto para entender
// qué hace Express por nosotros. Nadie usa http nativo en prod.

const http = require("http");

const PUERTO = 3000;

// Datos en memoria (simulamos una mini base de datos)
const tareas = [
  { id: 1, texto: "Aprender Node.js", hecha: false },
  { id: 2, texto: "Hacer una API", hecha: false },
];

// createServer recibe una función que se llama en CADA request
const servidor = http.createServer((req, res) => {
  // req → lo que viene del cliente (método, url, headers, body)
  // res → lo que le respondemos al cliente

  // Siempre devolvemos JSON → header obligatorio
  res.setHeader("Content-Type", "application/json");

  // ─── Routing manual (esto es lo que Express hace por nosotros) ───
  if (req.url === "/" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify({ mensaje: "Hola desde Node puro 🚀" }));

  } else if (req.url === "/tareas" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(tareas));

  } else if (req.url.startsWith("/tareas/") && req.method === "GET") {
    // Parsear el ID de la URL manualmente (no hay req.params)
    const id = parseInt(req.url.split("/")[2]);
    const tarea = tareas.find((t) => t.id === id);

    if (!tarea) {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Tarea no encontrada" }));
      return;
    }

    res.statusCode = 200;
    res.end(JSON.stringify(tarea));

  } else if (req.url === "/tareas" && req.method === "POST") {
    // Leer el body del request (también manual, sin express.json())
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      try {
        const datos = JSON.parse(body);
        const nueva = {
          id: tareas.length + 1,
          texto: datos.texto,
          hecha: false,
        };
        tareas.push(nueva);
        res.statusCode = 201;
        res.end(JSON.stringify(nueva));
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "JSON inválido" }));
      }
    });

  } else {
    // Ruta no encontrada
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Ruta no encontrada" }));
  }
});

servidor.listen(PUERTO, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PUERTO}`);
  console.log("Rutas disponibles:");
  console.log("  GET  /        → saludo");
  console.log("  GET  /tareas  → lista tareas");
  console.log("  GET  /tareas/:id → una tarea");
  console.log("  POST /tareas  → crear tarea");
});

// ─── ¿Ves lo feo que es? ───────────────────────────────────
// - Routing con if/else
// - Parsear body manualmente con eventos
// - Manejar el id con split() de la URL
//
// Esto escala HORRIBLE. Con 20 rutas es un infierno.
// PARA ESO EXISTE EXPRESS → lo vemos en el siguiente ejemplo.
