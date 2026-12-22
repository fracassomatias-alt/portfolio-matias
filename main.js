console.log("hello world");

const titulo = document.querySelector("h1");
console.log(titulo.innerText, "(El titulo original)");

titulo.innerText = "Aprendiendo javascript";
console.log(titulo.innerText, "(El titulo cambiado)");

const btnNav = document.querySelector("#btn-nav");
btnNav.addEventListener("click", function () {
  console.log("saludo desde el boton");
  titulo.innerText = "Desarrollador en progreso";
});

const inputPaginas = document.querySelector("#input-paginas");
const btnCotizar = document.querySelector("#btn-cotizar");
const resultadoCotizar = document.querySelector("#resultado-cotizar");

btnCotizar.addEventListener("click", function () {
  const precioBase = 100;
  const paginas = Number(inputPaginas.value);
  const total = paginas * precioBase;
  resultadoCotizar.innerText = `un sitio de ${paginas} pagina(s) te cuesta ${total} dolares`;

  localStorage.setItem("paginas", paginas);
});

const paginasGuardadas = localStorage.getItem("paginas");
if (paginasGuardadas !== null) {
  inputPaginas.value = paginasGuardadas;
  btnCotizar.click();
}

const contenedorHabilidades = document.querySelector("#lista-habilidades");
fetch("https://portfolio-matias-nine.vercel.app/api/habilidades")
  .then((res) => {
    console.log("respuesta del servidor");
    return res.json();
  })
  .then((habilidades) => {
    console.log(habilidades);
    habilidades.forEach((habilidad) => {
      const itemLi = document.createElement("li");
      itemLi.textContent = habilidad;
      itemLi.classList.add("habilidad");
      contenedorHabilidades.appendChild(itemLi);
    });
  });

console.log("DESPUES DEL FETCH");


const proyectos = [
  { titulo: "Mi Portfolio", descripcion: "Proyecto de aprendizaje" },
  { titulo: "Proyecto s-89", descripcion: "Proyecto de aprendizaje" },
  { titulo: "Clinica", descripcion: "Proyecto de aprendizaje" },
];

const contenedorProyectos = document.querySelector("#lista-proyectos");

proyectos.forEach((proyecto) => {
  const article = document.createElement("article");
  const titulo = document.createElement("h3");
  const parrafo = document.createElement("p");
  titulo.textContent = proyecto.titulo;
  parrafo.textContent = proyecto.descripcion;
  article.appendChild(titulo);
  article.appendChild(parrafo);
  article.classList.add("proyecto");
  contenedorProyectos.appendChild(article);
});

const redes = [
  { titulo: "tiktok", enlace: "tiktok.com" },
  { titulo: "facebook", enlace: "facebook.com" },
  { titulo: "whatsapp", enlace: "whatsapp.com" },
  { titulo: "instagram", enlace: "instagram.com" },
];

const contenedorRedes = document.querySelector("#lista-redes");

const redesTexto = JSON.stringify(redes);
localStorage.setItem("redes", redesTexto);

const redesGuardadas = localStorage.getItem("redes");

const redesJSON = JSON.parse(redesGuardadas);

redesJSON.forEach((red) => {
  const itemLi = document.createElement("li");
  const itemA = document.createElement("a");
  const icono = document.createElement("i");

  icono.className = `fa-brands fa-${red.titulo}`;

  itemA.appendChild(icono);
  itemA.append(` ${red.titulo}`);
  itemA.setAttribute("href", `https://${red.enlace}`);

  itemA.classList.add("social");
  itemLi.appendChild(itemA);
  contenedorRedes.appendChild(itemLi);
});

JSON.parse('{"titulo":"instagram"}');
