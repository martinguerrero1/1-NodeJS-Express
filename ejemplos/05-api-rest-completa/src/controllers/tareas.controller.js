// ============================================================
// src/controllers/tareas.controller.js — Controller
// Responsabilidades:
//   1. Recibir el request (req)
//   2. Validar los datos de entrada
//   3. Llamar al service con los datos limpios
//   4. Enviar la respuesta (res) con el status correcto
//   5. Pasar errores inesperados con next(err)
//
// NO tiene lógica de negocio. Si el controller crece mucho,
// la lógica se mueve al service.
// ============================================================

const tareasService = require("../services/tareas.service");

// GET /api/tareas
// Query params opcionales: ?completada=true&prioridad=alta
function getAll(req, res, next) {
  try {
    const { completada, prioridad } = req.query;
    const tareas = tareasService.obtenerTodas({ completada, prioridad });

    res.status(200).json({
      ok: true,
      total: tareas.length,
      data: tareas,
    });
  } catch (err) {
    next(err); // pasa al error handler global
  }
}

// GET /api/tareas/stats
function getStats(req, res, next) {
  try {
    const stats = tareasService.obtenerStats();
    res.json({ ok: true, data: stats });
  } catch (err) {
    next(err);
  }
}

// GET /api/tareas/:id
function getOne(req, res, next) {
  try {
    const tarea = tareasService.obtenerPorId(req.params.id);

    if (!tarea) {
      return res.status(404).json({
        ok: false,
        error: `Tarea con id ${req.params.id} no encontrada`,
      });
    }

    res.status(200).json({ ok: true, data: tarea });
  } catch (err) {
    next(err);
  }
}

// POST /api/tareas
// Body: { titulo: string, prioridad?: "alta"|"media"|"baja" }
function create(req, res, next) {
  try {
    const { titulo, prioridad } = req.body;

    // Validación de campos requeridos
    if (!titulo || typeof titulo !== "string" || titulo.trim() === "") {
      return res.status(400).json({
        ok: false,
        error: "El campo 'titulo' es requerido y debe ser un texto no vacío",
      });
    }

    // Validación del enum
    const prioridadesValidas = ["alta", "media", "baja"];
    if (prioridad && !prioridadesValidas.includes(prioridad)) {
      return res.status(400).json({
        ok: false,
        error: `'prioridad' debe ser una de: ${prioridadesValidas.join(", ")}`,
      });
    }

    const nueva = tareasService.crear({ titulo: titulo.trim(), prioridad });
    res.status(201).json({ ok: true, data: nueva }); // 201 = Created
  } catch (err) {
    next(err);
  }
}

// PUT /api/tareas/:id
// Body: cualquier combinación de { titulo, completada, prioridad }
function update(req, res, next) {
  try {
    const { titulo, completada, prioridad } = req.body;

    // Al menos un campo debe venir
    if (
      titulo === undefined &&
      completada === undefined &&
      prioridad === undefined
    ) {
      return res.status(400).json({
        ok: false,
        error:
          "Mandá al menos un campo para actualizar: titulo, completada, prioridad",
      });
    }

    const actualizada = tareasService.actualizar(req.params.id, {
      ...(titulo !== undefined && { titulo: titulo.trim() }),
      ...(completada !== undefined && { completada: Boolean(completada) }),
      ...(prioridad !== undefined && { prioridad }),
    });

    if (!actualizada) {
      return res.status(404).json({
        ok: false,
        error: `Tarea con id ${req.params.id} no encontrada`,
      });
    }

    res.json({ ok: true, data: actualizada });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/tareas/:id
function remove(req, res, next) {
  try {
    const eliminada = tareasService.eliminar(req.params.id);

    if (!eliminada) {
      return res.status(404).json({
        ok: false,
        error: `Tarea con id ${req.params.id} no encontrada`,
      });
    }

    res.json({ ok: true, mensaje: "Tarea eliminada", data: eliminada });
  } catch (err) {
    next(err);
  }
}

module.exports = { getAll, getStats, getOne, create, update, remove };
