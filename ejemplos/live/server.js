const express = require("express");
const app = express();
const morgan = require("morgan");

const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded());
app.use(morgan("dev"));

function miMiddleware(req, res, next) {
  console.log("SE EJECUTA EL MIDDLEWARE");
  console.log(`${req.method} ${req.url}`);
  next();
}

app.use(miMiddleware);

app.get("/", (req, res) => {
  console.log("\n DESDE EL ENDPOINT \n");
  res.json({
    ok: true,
    status: 200,
    mensaje: "Success",
    data: {
      id: 1,
      nombre: "pedro",
    },
  });
  // res.send("GANO PARAGUAY");
});

// app.get("/posts", (req, res) => {}); // Leer todos
// app.get("/posts/:id", (req, res) => {
//   const id = req.params.id;
// }); // Leer uno
// app.post("/posts", (req, res) => {}); // Crear
// app.put("/posts/:id", async (req, res) => {
//   const { id } = req.params;

//   const post = await Post.findById(id);

//   const statusUpdate = await Post.updatePost(id, { ...req.body });

//   res.status(200).json({ message: "Update complted" });
// }); // Actualizar
// app.delete("/posts/:id", (req, res) => {}); // Eliminar

app.use((err, req, res, next) => {
  console.log(err.stack);
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`Port running ${PORT}`);
});
