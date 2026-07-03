// ============================================================
// sincrono-vs-asincrono.js — El event loop en acción
// Correlo con: node sincrono-vs-asincrono.js
// ============================================================

// Este es el concepto más importante de Node.js.
// Leé los comentarios MIENTRAS corrés el archivo.

const fs = require("fs");
const path = require("path");

// ─── EJEMPLO 1: Síncrono (se traba esperando) ────────────────

console.log("=== SÍNCRONO ===");
console.log("1. Antes de leer el archivo");

// fs.readFileSync BLOQUEA hasta que termine de leer
// Mientras lee, Node no puede hacer NADA más
const contenido = fs.readFileSync(__filename, "utf-8");
console.log("2. Archivo leído:", contenido.length, "caracteres");

console.log("3. Después de leer el archivo");

// Salida:
// 1. Antes de leer el archivo
// 2. Archivo leído: XXXX caracteres
// 3. Después de leer el archivo
// → Todo en orden, pero Node estuvo bloqueado durante la lectura

console.log("\n=== ASÍNCRONO (la magia de Node) ===");
console.log("A. Arrancamos la lectura del archivo");

// fs.readFile NO BLOQUEA. Le dice a Node:
// "empezá a leer, y cuando termines llamame con el resultado"
fs.readFile(__filename, "utf-8", (err, data) => {
  // Esta función (callback) se ejecuta CUANDO EL ARCHIVO YA ESTÁ LEÍDO
  if (err) return console.error("Error:", err.message);
  console.log("C. Archivo leído:", data.length, "caracteres");
  console.log("   (me llegó después que el paso B)");
});

// Este console.log se ejecuta ANTES de que la lectura termine
console.log("B. Esta línea corre MIENTRAS Node está leyendo");

// Salida:
// A. Arrancamos la lectura del archivo
// B. Esta línea corre MIENTRAS Node está leyendo  ← primero esto
// C. Archivo leído: XXXX caracteres               ← después esto

// ─── ¿Por qué importa esto para el backend? ──────────────────
// Con código síncrono: si 100 usuarios piden datos a la DB al mismo tiempo,
// el usuario 2 espera al 1, el 3 al 2, etc. Un cuello de botella enorme.
//
// Con código asíncrono: Node manda las 100 queries a la DB y sigue haciendo
// otras cosas. Cuando la DB responde (en cualquier orden), Node procesa.
// Un solo proceso manejando miles de requests → eso es Node.

console.log("\n✅ Próximo nivel: Promises y async/await (que es lo que usamos en Express)");
