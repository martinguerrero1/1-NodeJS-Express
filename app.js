const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hola mundo!");
});

server.listen(3000, () => {
  console.log("Server running port 3000");
});
