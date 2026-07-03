# 🏠 Tarea — Clase 1

> **Entrega:** antes de la Clase 2 (miércoles).
> Repo en GitHub + link al commit en el canal.

---

## 🎯 Contexto

Esta tarea es el **primer bloque de tu proyecto del módulo**. Elegiste un proyecto (Red Social, E-commerce o SaaS de Proyectos). Esta semana arrancás el backend.

---

## 📦 Entregable — API base de tu proyecto

Creá un nuevo repo: `[tu-proyecto]-backend` (ej: `red-social-backend`, `ecommerce-backend`, `proyectos-backend`).

Estructura obligatoria desde el día 1:

```
[tu-proyecto]-backend/
├── src/
│   ├── index.js
│   ├── app.js
│   ├── routes/
│   ├── controllers/
│   └── services/
├── .env              ← no va al repo
├── .env.example      ← SÍ va al repo
├── .gitignore        ← incluye .env y node_modules
├── package.json
└── README.md         ← instrucciones para correrlo
```

---

## ✅ Lo que tiene que tener

### 1. Servidor que levante sin errores

```bash
git clone tu-repo
npm install
cp .env.example .env
npm run dev
```
Tiene que mostrar el mensaje del servidor. Sin errores en consola.

### 2. Al menos 2 recursos con CRUD completo

Según tu proyecto:

| Proyecto | Recursos sugeridos |
|---|---|
| 🌐 Red Social | `usuarios` + `posts` |
| 🛒 E-commerce | `productos` + `categorias` |
| 📋 SaaS Proyectos | `proyectos` + `tareas` |

Cada recurso tiene sus 5 endpoints: `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id`.

### 3. Datos en memoria (todavía sin DB)

Al menos 4-5 items hardcodeados en el service para que se pueda probar.

### 4. Validación básica en POST y PUT

Si falta un campo requerido → `400` con mensaje claro.
Si el tipo no es correcto → `400` con qué está mal.

### 5. Status codes correctos

- `200` para GETs y PUTs exitosos
- `201` para POSTs exitosos
- `404` cuando el recurso no existe
- `400` cuando los datos son incorrectos

### 6. Colección de Postman

Carpeta `postman/` en el repo con la colección exportada.
Tiene que tener TODOS los endpoints probados con ejemplos.

### 7. README con instrucciones

```markdown
# [Nombre del proyecto] — Backend

## Setup
npm install
cp .env.example .env
npm run dev

## Endpoints
[tabla con todos los endpoints]
```

---

## 🏆 Puntos extra (opcionales pero suman)

- **Endpoint `/health`** con uptime y timestamp.
- **Endpoint de stats** por recurso (totales, conteos, etc.).
- **Filtros por query params** en los GETs.
- **Morgan** configurado para ver los logs en consola.
- **Middleware de tiempo** que muestra cuánto tardó cada request.

---

## ❓ Preguntas frecuentes

**¿Tiene que estar en producción/deployado?**
No todavía. Solo que corra local con `npm run dev`.

**¿Puedo usar TypeScript?**
Sí, si ya lo dominás. Pero priorizá que funcione. No te traves con tipos.

**¿Puedo usar IA?**
Sí. Pero en la próxima clase te puedo preguntar cualquier línea. Solo entregás lo que podés explicar.

**¿El frontend tiene que conectarse ya?**
No. El frontend y el backend se conectan en las semanas 7-8. Por ahora, el backend se prueba todo con Postman.

---

## 🗣️ En la Clase 2

Al azar, 2-3 alumnos muestran su repo y responden:
- *"¿Por qué tu service no importa express?"*
- *"¿Qué pasa si alguien hace POST sin el campo X?"*
- *"Mostrá en Postman un 400 y un 201."*
