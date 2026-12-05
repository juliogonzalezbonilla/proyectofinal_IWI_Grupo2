const listaPeliculas = document.querySelector("#lista-peliculas");
const controles = document.querySelector("#controles");
const buscador = document.querySelector("#buscador");
const selectorOrden = document.querySelector("#orden");
const chipsGeneros = document.querySelector("#chips-generos");
const contadorResultados = document.querySelector("#contador-resultados");

let peliculas = [];
let generoElegido = "todos";

// Pide el JSON y, si todo va bien, pinta el catálogo
async function cargarPeliculas() {
  try {
    const respuesta = await fetch("datos/peliculas.json");

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    peliculas = await respuesta.json();
    cargarGeneros();
    aplicarFiltros();
  } catch (error) {
    mostrarEstado("Error al cargar el catálogo. Asegúrate de abrir la web desde un servidor local.");
    console.log(error);
  }
}

// Crea un "chip" de género: un radio (con su label) que se ve como un botón.
// Todos comparten name="genero", así que solo se puede elegir uno.
function crearChip(genero, texto, indice, marcado) {
  const radio = document.createElement("input");
  radio.setAttribute("type", "radio");
  radio.setAttribute("name", "genero");
  radio.setAttribute("id", `genero-${indice}`);
  radio.setAttribute("value", genero);
  radio.checked = marcado;

  const etiqueta = document.createElement("label");
  etiqueta.setAttribute("for", `genero-${indice}`);
  etiqueta.textContent = texto;

  radio.addEventListener("change", () => {
    generoElegido = radio.value;
    aplicarFiltros();
  });

  chipsGeneros.appendChild(radio);
  chipsGeneros.appendChild(etiqueta);
}

// Un chip "Todos" y uno por cada género (sin repetir)
function cargarGeneros() {
  const generos = [];
  crearChip("todos", "Todos", 0, true);

  for (const pelicula of peliculas) {
    let repetido = false;

    for (const genero of generos) {
      if (genero === pelicula.genero) {
        repetido = true;
      }
    }

    if (!repetido) {
      generos.push(pelicula.genero);
      crearChip(pelicula.genero, pelicula.genero, generos.length, false);
    }
  }
}

function mostrarEstado(texto) {
  listaPeliculas.textContent = ""; // vacía la lista

  const mensaje = document.createElement("p");
  mensaje.setAttribute("class", "mensaje-estado");
  mensaje.textContent = texto;
  listaPeliculas.appendChild(mensaje);
}

// Crea los elementos de una película
function crearTarjeta(pelicula) {
  const tarjeta = document.createElement("article");
  tarjeta.setAttribute("class", "tarjeta-pelicula");

  // El póster va dentro de un enlace con proporción fija (se controla desde el CSS)
  const enlacePoster = document.createElement("a");
  enlacePoster.href = `detalle.html?id=${pelicula.id}`;
  enlacePoster.setAttribute("class", "tarjeta-poster");
  enlacePoster.setAttribute("tabindex", "-1"); // el botón "Ver ficha" ya es el enlace con teclado

  const poster = document.createElement("img");
  poster.src = pelicula.poster;
  poster.setAttribute("alt", `Póster de ${pelicula.titulo}`);
  poster.setAttribute("loading", "lazy");

  const insignia = document.createElement("span");
  insignia.setAttribute("class", "insignia");
  insignia.textContent = `★ ${pelicula.puntuacion}`;

  enlacePoster.appendChild(poster);
  enlacePoster.appendChild(insignia);

  const cuerpo = document.createElement("div");
  cuerpo.setAttribute("class", "tarjeta-cuerpo");

  const titulo = document.createElement("h2");
  titulo.textContent = pelicula.titulo;
  titulo.setAttribute("title", pelicula.titulo); // título completo al pasar el ratón

  const datos = document.createElement("p");
  datos.setAttribute("class", "meta");
  datos.textContent = `${pelicula.anio} · ${pelicula.genero}`;

  const enlace = document.createElement("a");
  enlace.href = `detalle.html?id=${pelicula.id}`;
  enlace.setAttribute("class", "boton-detalle");
  enlace.textContent = "Ver ficha";

  cuerpo.appendChild(titulo);
  cuerpo.appendChild(datos);
  cuerpo.appendChild(enlace);
  tarjeta.appendChild(enlacePoster);
  tarjeta.appendChild(cuerpo);

  return tarjeta;
}

function mostrarPeliculas(lista) {
  contadorResultados.textContent = `Mostrando ${lista.length} de ${peliculas.length} películas`;

  if (lista.length === 0) {
    mostrarEstado("No se encontraron películas con esos filtros.");
    return;
  }

  listaPeliculas.textContent = "";

  for (const pelicula of lista) {
    listaPeliculas.appendChild(crearTarjeta(pelicula));
  }
}

// Ordena la lista ya filtrada según la opción elegida en el <select>
function ordenar(lista, criterio) {
  if (criterio === "puntuacion") {
    lista.sort((a, b) => b.puntuacion - a.puntuacion);
  } else if (criterio === "rotten") {
    lista.sort((a, b) => b.rotten - a.rotten);
  } else if (criterio === "anio") {
    lista.sort((a, b) => b.anio - a.anio);
  } else if (criterio === "titulo") {
    lista.sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));
  }
  // "original": se deja como viene en el JSON
}

// input → update → render: leemos los controles, calculamos la lista y la pintamos
function aplicarFiltros() {
  const texto = buscador.value.trim().toLowerCase();
  const filtradas = [];

  for (const pelicula of peliculas) {
    const coincideTitulo = pelicula.titulo.toLowerCase().includes(texto);
    const coincideGenero = generoElegido === "todos" || pelicula.genero === generoElegido;

    if (coincideTitulo && coincideGenero) {
      filtradas.push(pelicula);
    }
  }

  ordenar(filtradas, selectorOrden.value);
  mostrarPeliculas(filtradas);
}

// Al pulsar Enter en el buscador no hay que enviar ni recargar nada
controles.addEventListener("submit", (evento) => {
  evento.preventDefault();
});

buscador.addEventListener("input", aplicarFiltros);
selectorOrden.addEventListener("input", aplicarFiltros);

cargarPeliculas();
