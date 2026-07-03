// ============================================================
// modulos.js — Cómo funcionan los módulos en Node
// Correlo con: node modulos.js
// ============================================================

// En Node cada archivo ES un módulo.
// Para compartir cosas entre archivos: require / module.exports

// --- IMPORTAR módulos built-in de Node ---
const path = require("path");

console.log("--- Módulo path ---");
console.log("Nombre del archivo:", path.basename(__filename));
console.log("Carpeta del archivo:", path.dirname(__filename));
console.log("Extensión:", path.extname(__filename));
console.log("Unir paths:", path.join("/usuarios", "ada", "docs", "archivo.txt"));

// __filename → ruta absoluta del archivo actual
// __dirname  → carpeta del archivo actual
// Son variables mágicas que Node inyecta en cada módulo

// --- CREAR tu propio módulo ---
// Normalmente estaría en otro archivo, pero acá lo hacemos inline
// para no complicar. En el ejemplo 05 lo hacemos separado.

const miModulo = {
  saludar(nombre) {
    return `Hola, ${nombre}! Soy un módulo de Node.`;
  },
  VERSION: "1.0.0",
};

// Para exportar desde un archivo: module.exports = miModulo
// Para importar en otro archivo: const m = require('./mi-modulo')

console.log("\n--- Mi módulo ---");
console.log(miModulo.saludar("Ada"));
console.log("Versión:", miModulo.VERSION);

// --- Los módulos se cachean ---
// Si hacés require('./algo') dos veces, Node carga el archivo
// UNA SOLA VEZ y devuelve el mismo objeto. No hay doble ejecución.
console.log("\n✅ Los módulos se cachean: require() dos veces = misma instancia.");
