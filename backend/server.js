const http = require("http");
const fs = require("fs");
const path = require("path");

const rutaDatos = path.join(__dirname, "datos.json");

const server = http.createServer((req, res) => {
  console.log("iniciando peticion");
  const archivo = fs.readFileSync(rutaDatos, "utf8");
  const habilidades = JSON.parse(archivo);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const habilidadesFormateadas = JSON.stringify(habilidades);
  res.end(habilidadesFormateadas);
});
server.listen(3000, () => {
  console.log("servidor activo");
});

// tarea para repasar conceptoss...
const servidorTareas = http.createServer((req, res) => {
  console.log("intento de correr");
  const repaso = fs.readFileSync(rutaDatos, "utf8");
  const datos = JSON.parse(repaso);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const listaProyectos = JSON.stringify(datos.proyectos);
  res.end(listaProyectos);
});
servidorTareas.listen(3001, () => {
  console.log("funciono? funciono!");
});
