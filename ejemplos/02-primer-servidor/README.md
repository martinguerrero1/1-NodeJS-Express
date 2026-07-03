# Ejemplo 02 — Servidor HTTP nativo

## Objetivo

Ver cómo se crea un servidor SIN Express para entender qué hace Express por debajo.

## Correrlo

```bash
cd ejemplos/02-primer-servidor
node servidor-http.js
```

Abrir en otro terminal o en Postman:
- `GET http://localhost:3000/`
- `GET http://localhost:3000/tareas`
- `GET http://localhost:3000/tareas/1`
- `POST http://localhost:3000/tareas` con body `{ "texto": "Nueva tarea" }`

## Pregunta que el instructor hace después

> "¿Qué pasaría si agregamos 10 rutas más? ¿Cómo se vería ese `if/else`?"

La respuesta lleva directo al ejemplo 03 con Express.
