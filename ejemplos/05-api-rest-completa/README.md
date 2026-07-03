# Ejemplo 05 — API REST Completa con arquitectura real

## Estructura

```
05-api-rest-completa/
├── .env                 ← variables de entorno (no va al repo)
├── .env.example         ← plantilla (sí va al repo)
├── .gitignore
├── package.json
└── src/
    ├── index.js         ← solo levanta el servidor
    ├── app.js           ← Express + middlewares + rutas
    ├── routes/
    │   └── tareas.routes.js    ← define URLs
    ├── controllers/
    │   └── tareas.controller.js ← recibe req, responde
    └── services/
        └── tareas.service.js   ← lógica de negocio
```

## Setup

```bash
cd ejemplos/05-api-rest-completa
npm install
npm run dev
```

## Endpoints — probá en Postman en este orden

### 1. Health check
```
GET http://localhost:3002/health
```

### 2. Ver todas las tareas
```
GET http://localhost:3002/api/tareas
```

### 3. Filtrar por estado
```
GET http://localhost:3002/api/tareas?completada=true
GET http://localhost:3002/api/tareas?prioridad=alta
GET http://localhost:3002/api/tareas?completada=false&prioridad=media
```

### 4. Ver estadísticas
```
GET http://localhost:3002/api/tareas/stats
```

### 5. Ver una tarea
```
GET http://localhost:3002/api/tareas/1
GET http://localhost:3002/api/tareas/999   ← 404
```

### 6. Crear una tarea
```
POST http://localhost:3002/api/tareas
Content-Type: application/json

{ "titulo": "Mi nueva tarea", "prioridad": "alta" }
```

### 7. Crear con datos inválidos (ver validación)
```
POST http://localhost:3002/api/tareas
Content-Type: application/json

{}                                    ← 400, falta titulo
{ "titulo": "" }                      ← 400, titulo vacío
{ "titulo": "Test", "prioridad": "maxima" }  ← 400, prioridad inválida
```

### 8. Actualizar una tarea
```
PUT http://localhost:3002/api/tareas/1
Content-Type: application/json

{ "completada": true }
{ "titulo": "Título nuevo" }
{ "titulo": "Nuevo", "prioridad": "baja", "completada": false }
```

### 9. Eliminar una tarea
```
DELETE http://localhost:3002/api/tareas/4
DELETE http://localhost:3002/api/tareas/999   ← 404
```

## Pregunta de cierre para la clase

> "Si mañana en vez de memoria queremos usar MongoDB, ¿qué archivo tocamos?"
>
> Respuesta correcta: **solo `tareas.service.js`**. El controller, las rutas y la app no cambian. Eso es el poder de separar en capas.
