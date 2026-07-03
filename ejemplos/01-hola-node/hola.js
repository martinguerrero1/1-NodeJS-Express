// ============================================================
// hola.js — Lo más básico de Node.js
// Correlo con: node hola.js
// ============================================================

// En el browser tenés: window, document, localStorage...
// En Node NO tenés nada de eso. En cambio tenés:

console.log("Hola desde Node.js 🚀");
console.log("Versión de Node:", process.version);
console.log("Sistema operativo:", process.platform);
console.log("Directorio actual:", process.cwd());

// process es el equivalente de window en Node
// Siempre está disponible, sin importar nada

// Lo que SÍ existe en Node pero NO en el browser:
const os = require("os"); // módulo built-in de Node

console.log("\n--- Info del sistema ---");
console.log("CPU cores:", os.cpus().length);
console.log("Memoria total:", Math.round(os.totalmem() / 1024 / 1024 / 1024), "GB");
console.log("Usuario:", os.userInfo().username);

// Lo que NO existe en Node:
// document.getElementById(...)  → ReferenceError: document is not defined
// window.location                → ReferenceError: window is not defined
// localStorage                   → ReferenceError: localStorage is not defined
