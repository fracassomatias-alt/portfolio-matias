const http = require("http");
const fs = require("fs");
const path = require("path");

const rutaDatos = path.join(__dirname, "datos.json");

const server = http.createServer((req, res) => {
  console.log("iniciando peticion");
  console.log(req.url);
  const archivo = fs.readFileSync(rutaDatos, "utf8");
  const datos = JSON.parse(archivo);
  let respuesta;
  if (req.url === "/") {
    respuesta = datos;
  } else if (req.url === "/habilidades") {
    respuesta = datos.habilidades;
  } else if (req.url === "/proyectos") {
    respuesta = datos.proyectos;
  } else if (req.url.startsWith("/habilidades/agregar/")) {
    const nuevaHabilidad = decodeURIComponent(req.url.split("/")[3]);
    datos.habilidades.push(nuevaHabilidad);
    fs.writeFileSync(rutaDatos, JSON.stringify(datos, null, 2));
    respuesta = datos.habilidades;
  } else if (req.url.startsWith("/proyectos/agregar/")) {
    const nuevoProyecto = decodeURIComponent(req.url.split("/")[3]);
    datos.proyectos.push(nuevoProyecto);
    fs.writeFileSync(rutaDatos, JSON.stringify(datos, null, 2));
    respuesta = datos.proyectos;
  } else {
    res.statusCode = 404;
    respuesta = { error: "ruta no encontrada" };
  }

  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(respuesta));
});
server.listen(3000, () => {
  console.log("servidor activo");
  
});
