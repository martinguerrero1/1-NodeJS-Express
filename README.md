# 🚀 Clase 1 — Node.js + Express: Tu primera API

> **Módulo 3 · Backend con Node.js** · Lunes 30 de junio 2026
> Duración: 2 horas · Poca teoría, mucha terminal.

---

## 🧒 La pregunta que abre la clase

> *"Hasta ahora escribiste código que corre en el navegador. Hoy vas a escribir código que corre en un servidor. ¿Cuál es la diferencia?"*

El navegador es el **cliente** — pide cosas.
El servidor es el **backend** — las da.

Hasta ahora construiste la ventana de un negocio. Hoy construís la cocina.

---

## 🎯 Objetivo de la clase

Al terminar tenés que poder:

1. Explicar qué es Node.js y por qué lo usamos para backend.
2. Crear un servidor HTTP desde cero con Node puro.
3. Montar ese mismo servidor con Express (mucho más fácil).
4. Definir rutas `GET`, `POST`, `PUT`, `DELETE`.
5. Escribir middleware propio.
6. Probar todo con **Postman**.

---

## 🗂️ Estructura de este repo

```
backend-clase-01/
├── README.md                    ← Estás acá. Toda la teoría.
├── EJERCICIOS.md                ← Katas para hacer en clase.
├── SOLUCIONES.md                ← Mirá después de intentar.
├── tarea/
│   └── TAREA.md                 ← Lo que llevás a casa.
└── ejemplos/
    ├── 01-hola-node/            ← Node puro, sin nada más
    ├── 02-primer-servidor/      ← Servidor HTTP vanilla
    ├── 03-rutas-express/        ← Express + rutas básicas
    ├── 04-middleware/           ← Middleware propio y de terceros
    └── 05-api-rest-completa/    ← API completa que usamos en clase
```

**Flujo de la clase:** el instructor va abriendo cada carpeta de `ejemplos/` en orden, explica y codea. Después vos hacés los ejercicios.

---

## ⏱️ Agenda (2 horas)

| Tiempo | Bloque | Carpeta |
|---|---|---|
| 0:00 – 0:15 | **Modelo mental** — qué es Node, cómo funciona el backend | (este README) |
| 0:15 – 0:30 | **Node puro** — el event loop, módulos, `http` nativo | `01-hola-node` |
| 0:30 – 0:50 | **Express** — por qué existe, rutas, respuestas | `02` + `03` |
| 0:50 – 0:55 | Pausa ☕ | |
| 0:55 – 1:20 | **Middleware** — qué es, cuándo usarlo, errores | `04-middleware` |
| 1:20 – 1:50 | **API REST completa** — CRUD en memoria + Postman | `05-api-rest-completa` |
| 1:50 – 2:00 | **Cierre** — ejercicios + tarea | `EJERCICIOS.md` |

---

# 📚 TEORÍA

## 1. ¿Qué es Node.js?

### La analogía del restaurante

Imaginate un restaurante:

- **El cliente** (el navegador / React) entra, mira el menú, pide comida.
- **La cocina** (Node.js) recibe el pedido, lo procesa, manda la comida.
- **El mozo** (la API / Express) es el que va y viene entre los dos.

**Hasta ahora vos eras el mozo y la presentación del plato** (el frontend).
**Hoy aprendés a ser la cocina.**

### Técnicamente

Node.js es un **entorno de ejecución de JavaScript que corre fuera del navegador**. Lo creó Ryan Dahl en 2009 tomando el motor V8 de Chrome (el que convierte JS a código de máquina) y poniéndolo en el servidor.

Antes de Node.js, si querías hacer backend, aprendías otro lenguaje: Python, PHP, Java, Ruby. Node.js trajo una idea radical: **usá JavaScript en el servidor también**. Mismo lenguaje, dos mundos.

```
Antes:           Ahora con Node:
Frontend → JS    Frontend → JS
Backend  → PHP   Backend  → JS  ← mismo lenguaje
```

### ¿Qué lo hace especial? El event loop

Node.js es **single-threaded** (un solo hilo) pero **non-blocking** (no se traba esperando). Esto suena contradictorio. Acá la analogía:

> **Un chef malo** toma un pedido, espera a que el agua hierva, espera a que la pasta se cocine, espera a que el pollo esté listo... uno por uno. Bloqueado.
>
> **Un chef bueno** (Node.js) pone el agua a hervir, mientras tanto pica verduras, manda el pollo al horno, vuelve al agua cuando hierve... Todo en paralelo con un solo par de manos.

El event loop es el mecanismo que permite esto. No lo vas a programar vos — lo usa Node internamente. Lo importante es entender el resultado: **Node puede manejar miles de requests simultáneos sin necesitar miles de hilos**.

---

## 2. El módulo `http` de Node (sin Express)

Node viene con un módulo `http` incorporado para crear servidores. Es lo más básico posible:

```js
const http = require('http');

const servidor = http.createServer((req, res) => {
  res.end('Hola mundo');
});

servidor.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});
```

**¿Por qué mostrarlo si después vamos a usar Express?** Porque Express **está construido sobre esto**. Si entendés esto, entendés qué hace Express por debajo.

El problema del `http` nativo: si querés manejar rutas distintas, tenés que hacer esto:

```js
const servidor = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    res.end('Home');
  } else if (req.url === '/usuarios' && req.method === 'GET') {
    res.end('Lista de usuarios');
  } else if (req.url === '/usuarios' && req.method === 'POST') {
    res.end('Crear usuario');
  } else {
    res.statusCode = 404;
    res.end('No encontrado');
  }
});
```

Ese `if/else` escala horrible. Con 20 rutas, el archivo es ilegible. **Para eso existe Express.**

---

## 3. Express: el framework que hace todo más humano

Express es una capa finita sobre `http` de Node. Agrega:

- **Router**: manejo de rutas elegante.
- **Middleware**: funciones que se ejecutan en el medio de un request.
- **Helpers**: `res.json()`, `res.status()`, `req.body`, etc.

### Instalación

```bash
npm init -y          # crea package.json
npm install express  # instala Express
```

### El servidor más simple con Express

```js
const express = require('express');
const app = express();

app.use(express.json()); // para leer body JSON

app.get('/', (req, res) => {
  res.json({ mensaje: 'Hola desde Express' });
});

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});
```

**Comparalo con el `if/else` de antes.** Mismo resultado, infinitamente más legible.

---

## 4. Rutas HTTP: los 4 verbos del CRUD

Cada verbo HTTP tiene un significado semántico. No es una convención arbitraria — es un estándar.

| Verbo HTTP | Operación | Ejemplo |
|---|---|---|
| `GET` | Leer / obtener | Traer la lista de posts |
| `POST` | Crear | Publicar un nuevo post |
| `PUT` / `PATCH` | Actualizar | Editar un post |
| `DELETE` | Eliminar | Borrar un post |

> 🧒 **Analogía Feynman:** es como los botones de un banco por teléfono. *"Presione 1 para consultar saldo (GET), 2 para transferir (POST), 3 para modificar datos (PUT), 4 para cancelar cuenta (DELETE)."* Mismos datos, distintas operaciones.

### En Express

```js
app.get('/posts', (req, res) => { ... });       // Leer todos
app.get('/posts/:id', (req, res) => { ... });   // Leer uno
app.post('/posts', (req, res) => { ... });      // Crear
app.put('/posts/:id', (req, res) => { ... });   // Actualizar
app.delete('/posts/:id', (req, res) => { ... });// Eliminar
```

### ¿Qué es `:id`?

Es un **parámetro de ruta**. Es un comodín que captura lo que venga:

- Request a `/posts/42` → `req.params.id` es `"42"`
- Request a `/posts/abc` → `req.params.id` es `"abc"`

```js
app.get('/posts/:id', (req, res) => {
  const { id } = req.params;
  res.json({ mensaje: `Pediste el post con id ${id}` });
});
```

### Query params vs body

```js
// Query params: /productos?categoria=tech&precio=1000
app.get('/productos', (req, res) => {
  const { categoria, precio } = req.query;
  // úsalos para filtrar
});

// Body (POST/PUT): datos en el cuerpo del request
app.post('/productos', (req, res) => {
  const { nombre, precio } = req.body; // viene del JSON que mandaste
});
```

---

## 5. Middleware: la parte más importante

### La analogía del aeropuerto

Un middleware es como los controles de seguridad del aeropuerto. Cuando querés subir al avión (llegar al endpoint), pasás por varios puestos:

1. **Mostrar pasaporte** → verificar que sos vos (auth)
2. **Pasar valija por rayos X** → validar los datos
3. **Pasar detector de metales** → chequear permisos
4. **Abordar** → el endpoint responde

Cada puesto puede:
- ✅ Dejarte pasar al siguiente (`next()`)
- ❌ Frenarte y mandarte de vuelta (responder con error)

```js
function miMiddleware(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next(); // seguí al siguiente middleware o al endpoint
}

app.use(miMiddleware); // aplica a TODAS las rutas
```

### Middleware de Express que ya usamos

```js
app.use(express.json());      // parsea el body JSON
app.use(express.urlencoded()); // parsea formularios
```

Sin `express.json()`, `req.body` es `undefined`. **Es el error #1 de los principiantes.**

### Middleware de terceros: Morgan

Morgan logea cada request en la consola. Muy útil para desarrollo:

```bash
npm install morgan
```

```js
const morgan = require('morgan');
app.use(morgan('dev'));
// GET /posts 200 5ms - 234b
// POST /posts 201 12ms - 89b
```

### Middleware de error

Los middleware de error tienen **4 parámetros** (el primero es `err`):

```js
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});
```

**Tiene que ir al FINAL** — después de todas las rutas. Express lo reconoce por tener 4 parámetros.

---

## 6. Status codes: decí exactamente qué pasó

Los status codes no son decorativos. Le dicen al cliente exactamente qué pasó:

| Código | Significa | Cuándo |
|---|---|---|
| `200` | OK | Request exitoso, tenés lo que pediste |
| `201` | Created | Recurso creado exitosamente |
| `204` | No Content | Éxito pero sin body (ej: DELETE) |
| `400` | Bad Request | El cliente mandó datos incorrectos |
| `401` | Unauthorized | No estás autenticado (falta token) |
| `403` | Forbidden | Estás autenticado pero no tenés permiso |
| `404` | Not Found | El recurso no existe |
| `500` | Server Error | Algo se rompió en el servidor |

```js
// ✅ Correcto: 201 al crear
app.post('/posts', (req, res) => {
  const post = crearPost(req.body);
  res.status(201).json(post);
});

// ❌ Mal: siempre 200 aunque sea un error
app.post('/posts', (req, res) => {
  res.json({ error: 'Datos inválidos' }); // status 200 pero error 🤔
});
```

---

## 7. Postman: probá tu API como un profesional

Postman es la herramienta que usan todos los backend devs para probar APIs. Es un cliente HTTP con interfaz gráfica.

**Instalá:** https://www.postman.com/downloads/

### Lo básico que necesitás saber hoy

1. **Nueva request** → elegís el verbo (GET/POST/etc.) y ponés la URL.
2. **Body** → tab "Body" → "raw" → "JSON" → escribís el JSON.
3. **Send** → mandás el request y ves la respuesta.

### Colecciones

Una colección agrupa todos los requests de un proyecto. Creá una llamada `Backend Clase 1` y guardá todos los requests que probemos hoy. Al final de la clase, **exportala** (`...` → Export) y subila al repo.

### Variables de entorno

En vez de escribir `http://localhost:3000` en cada request:

1. Creá un entorno `Local`
2. Variable: `BASE_URL` = `http://localhost:3000`
3. Usala: `{{BASE_URL}}/posts`

Si después cambiás el puerto o deployás, cambiás la variable en un lugar y listo.

---

## 8. Estructura de carpetas (la que usamos en el módulo)

Desde la Clase 1 usamos esta estructura. Es la que vas a encontrar en proyectos reales:

```
mi-api/
├── src/
│   ├── index.js          ← entrada: crea la app y el servidor
│   ├── app.js            ← configura express, middlewares y rutas
│   ├── routes/           ← define las URLs y llama a los controllers
│   │   └── posts.routes.js
│   ├── controllers/      ← recibe el request, llama al service, responde
│   │   └── posts.controller.js
│   └── services/         ← lógica de negocio (más adelante: llama a la DB)
│       └── posts.service.js
├── .env                  ← variables de entorno (NUNCA al repo)
├── .env.example          ← plantilla de .env (SÍ va al repo)
├── .gitignore
└── package.json
```

### ¿Por qué separar en capas?

| Capa | Responsabilidad | Ejemplo |
|---|---|---|
| `routes` | "¿Qué URL hace qué?" | `GET /posts → PostsController.getAll` |
| `controllers` | "¿Cómo respondo?" | Recibir req, llamar service, enviar res |
| `services` | "¿Cómo proceso los datos?" | Filtrar, calcular, llamar a la DB |

**Si alguien cambia la DB**, solo tocás el service. El controller y las rutas no cambian.
**Si alguien cambia la URL**, solo tocás las rutas. Nada más.

Esto lo vas a agradecer cuando el proyecto tenga 30 endpoints.

---

## 9. Variables de entorno: el `.env`

Nunca subas al repo:
- Contraseñas
- API Keys
- Strings de conexión a la DB
- Secretos de JWT

Eso va en un archivo `.env` que va en el `.gitignore`:

```bash
# .env
PORT=3000
NODE_ENV=development
```

```bash
# .gitignore
.env
node_modules/
```

Para usarlo en Node:

```bash
npm install dotenv
```

```js
// al principio de index.js, ANTES de todo lo demás
require('dotenv').config();

const PORT = process.env.PORT || 3000;
```

Y subís al repo un `.env.example` con las variables pero sin los valores:

```bash
# .env.example — este SÍ va al repo
PORT=
NODE_ENV=
```

---

## 📎 Documentación oficial (guardala)

| Herramienta | Link | Cuándo usarla |
|---|---|---|
| Node.js docs | https://nodejs.org/docs/latest/api/ | Módulos nativos (fs, http, path) |
| Express docs | https://expressjs.com/en/4x/api.html | API de Express: req, res, app |
| Postman docs | https://learning.postman.com/ | Colecciones, tests, variables |
| MDN HTTP status | https://developer.mozilla.org/en-US/docs/Web/HTTP/Status | Cuándo usar cada status code |
| npmjs.com | https://www.npmjs.com/ | Buscar paquetes |

---

## ✅ Checklist de salida

- [ ] Sé qué es Node.js y en qué se diferencia del browser.
- [ ] Sé crear un servidor con `http` nativo.
- [ ] Sé crear rutas GET/POST/PUT/DELETE con Express.
- [ ] Entiendo qué es un middleware y la firma `(req, res, next)`.
- [ ] Sé leer `req.params`, `req.query` y `req.body`.
- [ ] Sé devolver el status code correcto.
- [ ] Tengo Postman y puedo probar una API.
- [ ] Entiendo por qué separamos en routes / controllers / services.
- [ ] Sé qué es `.env` y por qué no va al repo.

➡️ **Siguiente paso:** abrí la carpeta `ejemplos/01-hola-node/` y arrancamos a codear.
