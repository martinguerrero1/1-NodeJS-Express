# 🥋 Ejercicios — Clase 1

> Timebox visible. Intentalo solo. Si no sale, lo resolvemos en vivo.
> Lo que no podés explicar, no cuenta.

---

## 🥋 Ejercicio 1 — Extender la API de productos (25 min)

**Partís del ejemplo `03-rutas-express`** (ya tiene el CRUD de productos).

Agregá estas 3 cosas:

### A) Ruta de estadísticas
```
GET /productos/stats
```
Respuesta esperada:
```json
{
  "total": 4,
  "porCategoria": {
    "tech": 2,
    "hogar": 2
  },
  "precioPromedio": 24425,
  "masBarato": { "nombre": "Mate", "precio": 1500 },
  "masCaros": { "nombre": "Monitor", "precio": 85000 }
}
```

> ⚠️ Acordate: `/stats` tiene que ir **antes** de `/:id` en el router.

### B) Ruta PATCH (actualización parcial)
```
PATCH /productos/:id
```
A diferencia de `PUT` que reemplaza todo, `PATCH` solo cambia los campos que vienen en el body:
```json
{ "precio": 10000 }
```
Solo el precio cambia. Nombre y categoría quedan igual.

### C) Validación en POST y PATCH
- `precio` tiene que ser número mayor a 0.
- `nombre` no puede estar vacío ni solo espacios.
- `categoria` solo puede ser: `"tech"`, `"hogar"`, `"ropa"`, `"alimentos"`.
- Si falla alguna: `400` con mensaje descriptivo de qué falló exactamente.

### Criterios ✅
- [ ] `GET /productos/stats` devuelve los 5 campos del JSON.
- [ ] `PATCH /productos/:id` con `{ "precio": 999 }` cambia solo el precio.
- [ ] POST con precio `-10` devuelve `400`.
- [ ] POST con categoria `"muebles"` devuelve `400`.
- [ ] Todo probado en Postman.

---

## 🥋 Ejercicio 2 — Middleware propio (20 min)

**En el ejemplo `04-middleware`** (o en uno nuevo), creá dos middleware:

### A) Logger de errores 4xx
Un middleware que loguea en consola solo cuando el response tiene status 400-499:

```
[2026-06-30T14:32:00] 404 GET /productos/999 → "Producto 999 no encontrado"
[2026-06-30T14:33:00] 400 POST /productos → "El precio debe ser positivo"
```

Pista: usá `res.on('finish', ...)` para saber el status después de que se envió.

### B) Header de rate limit simulado
Un middleware que agrega estos headers a TODAS las respuestas:

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 99
X-RateLimit-Reset: 1751234567
```

El `Remaining` empieza en 100 y baja con cada request. Cuando llega a 0, devuelve `429 Too Many Requests`. (No necesita ser persistente, solo en memoria mientras corre el servidor.)

### Criterios ✅
- [ ] El logger solo loguea 4xx, no 200 ni 500.
- [ ] Los headers aparecen en TODAS las respuestas (verificar en Postman en los headers de la respuesta).
- [ ] Cuando se agota el límite, la respuesta es `429`.

---

## 🥋 Ejercicio 3 — Arquitectura en capas (30 min)

Tomá el ejemplo `03-rutas-express` (todo en un archivo) y **migralo a la arquitectura del ejemplo 05**:

```
mi-api-productos/
├── .env
├── .env.example
├── .gitignore
├── package.json
└── src/
    ├── index.js
    ├── app.js
    ├── routes/
    │   └── productos.routes.js
    ├── controllers/
    │   └── productos.controller.js
    └── services/
        └── productos.service.js
```

### Reglas
- El `service` no puede importar `express`. Solo maneja datos.
- El `controller` no puede tocar el array de datos directamente. Solo llama al service.
- El `routes` no puede tener lógica. Solo `router.get('/', ctrl.getAll)`.

### Criterios ✅
- [ ] La API funciona igual que antes (mismas respuestas).
- [ ] `npm run dev` levanta sin errores.
- [ ] Si alguien pregunta "¿dónde cambio el puerto?", podés decir "en `.env`".
- [ ] Si alguien pregunta "¿dónde cambio la lógica de filtrado?", podés decir "en el service".
- [ ] Si alguien pregunta "¿dónde cambio el status code de respuesta?", podés decir "en el controller".

> 🗣️ **Defendé tu código:** te van a preguntar "¿por qué separamos en 3 capas si con 1 archivo funciona igual?". Preparate la respuesta.

---

## 🏁 Cierre

1. Colección de Postman exportada y en el repo (carpeta `postman/`).
2. Mirá [`SOLUCIONES.md`](./SOLUCIONES.md) recién después de intentar.
3. Llevá la tarea en [`tarea/TAREA.md`](./tarea/TAREA.md).
