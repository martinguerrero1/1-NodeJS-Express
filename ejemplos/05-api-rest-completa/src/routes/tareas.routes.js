// ============================================================
// src/routes/tareas.routes.js — Definición de rutas
// Solo conecta URL + verbo HTTP con el controller.
// No tiene lógica, no tiene acceso a la DB.
// ============================================================

const { Router } = require("express");
const ctrl = require("../controllers/tareas.controller");

const router = Router();

// ⚠️ ORDEN IMPORTA: /stats antes de /:id
// Si ponés /:id primero, Express va a interpretar
// /stats como id="stats" y no va a llegar al handler correcto.

router.get("/stats", ctrl.getStats); // GET  /api/tareas/stats
router.get("/", ctrl.getAll); // GET  /api/tareas
router.get("/:id", ctrl.getOne); // GET  /api/tareas/:id
router.post("/", ctrl.create); // POST /api/tareas
router.put("/:id", ctrl.update); // PUT  /api/tareas/:id
router.delete("/:id", ctrl.remove); // DELETE /api/tareas/:id

module.exports = router;
