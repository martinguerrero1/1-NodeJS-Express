// ============================================================
// src/services/tareas.service.js — Lógica de negocio
// Esta capa NO sabe nada de HTTP (no conoce req ni res).
// Hoy guarda en memoria. En la Clase 2 esto se reemplaza con MongoDB.
// ============================================================

// "Base de datos" en memoria para hoy
let tareas = [
  { id: 1, titulo: "Aprender Node.js", completada: false, prioridad: "alta",   creadaEn: new Date("2026-06-01") },
  { id: 2, titulo: "Armar una API REST", completada: false, prioridad: "alta", creadaEn: new Date("2026-06-02") },
  { id: 3, titulo: "Probar con Postman", completada: true,  prioridad: "media", creadaEn: new Date("2026-06-03") },
  { id: 4, titulo: "Subir al repo",      completada: false, prioridad: "baja",  creadaEn: new Date("2026-06-04") },
];
let nextId = 5;

// ─── Leer ────────────────────────────────────────────────────

function obtenerTodas({ completada, prioridad } = {}) {
  let resultado = [...tareas];

  // Filtros opcionales
  if (completada !== undefined) {
    const valor = completada === "true" || completada === true;
    resultado = resultado.filter((t) => t.completada === valor);
  }

  if (prioridad) {
    resultado = resultado.filter((t) => t.prioridad === prioridad);
  }

  return resultado;
}

function obtenerPorId(id) {
  return tareas.find((t) => t.id === Number(id)) || null;
}

function obtenerStats() {
  const total = tareas.length;
  const completadas = tareas.filter((t) => t.completada).length;
  const pendientes = total - completadas;
  const porPrioridad = {
    alta:  tareas.filter((t) => t.prioridad === "alta").length,
    media: tareas.filter((t) => t.prioridad === "media").length,
    baja:  tareas.filter((t) => t.prioridad === "baja").length,
  };
  return { total, completadas, pendientes, porPrioridad };
}

// ─── Crear ───────────────────────────────────────────────────

function crear({ titulo, prioridad = "media" }) {
  const nueva = {
    id: nextId++,
    titulo,
    completada: false,
    prioridad,
    creadaEn: new Date(),
  };
  tareas.push(nueva);
  return nueva;
}

// ─── Actualizar ──────────────────────────────────────────────

function actualizar(id, datos) {
  const indice = tareas.findIndex((t) => t.id === Number(id));
  if (indice === -1) return null;

  // Spread: mantenemos los datos viejos y pisamos con los nuevos
  tareas[indice] = {
    ...tareas[indice],
    ...datos,
    id: Number(id),           // el id nunca cambia
    actualizadaEn: new Date(),
  };

  return tareas[indice];
}

// ─── Eliminar ────────────────────────────────────────────────

function eliminar(id) {
  const indice = tareas.findIndex((t) => t.id === Number(id));
  if (indice === -1) return null;

  const [eliminada] = tareas.splice(indice, 1);
  return eliminada;
}

// ─── Exportar ────────────────────────────────────────────────
module.exports = {
  obtenerTodas,
  obtenerPorId,
  obtenerStats,
  crear,
  actualizar,
  eliminar,
};
