const listaPeliculas = document.querySelector("#lista-peliculas");
const buscador = document.querySelector("#buscador");
const filtroGenero = document.querySelector("#filtro-genero");
const contadorResultados = document.querySelector("#contador-resultados");

let peliculas = [];

// Pide el JSON y, si todo va bien, pinta el catálogo
async function cargarPeliculas() {
  try {
    const respuesta = await fetch("datos/peliculas.json");

    if (!respuesta.ok) {
      throw new Error("No se pudo cargar el archivo de datos.");
    }

    peliculas = await respuesta.json();
    cargarGeneros();
    mostrarPeliculas(peliculas);
  } catch (error) {
    mostrarEstado("Error al cargar el catálogo. Asegúrate de abrir la web desde un servidor local.");
    console.log(error);
  }
}

// Añade al desplegable cada género una sola vez
function cargarGeneros() {
  const generos = [];

  for (const pelicula of peliculas) {
    let repetido = false;

    for (const genero of generos) {
      if (genero === pelicula.genero) {
        repetido = true;
      }
    }

    if (!repetido) {
      generos.push(pelicula.genero);

      const opcion = document.createElement("option");
      opcion.setAttribute("value", pelicula.genero);
      opcion.textContent = pelicula.genero;
      filtroGenero.appendChild(opcion);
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

  const poster = document.createElement("img");
  poster.src = pelicula.poster;
  poster.setAttribute("alt", `Póster de ${pelicula.titulo}`);

  const cuerpo = document.createElement("div");
  cuerpo.setAttribute("class", "tarjeta-cuerpo");

  const titulo = document.createElement("h2");
  titulo.textContent = pelicula.titulo;

  const datos = document.createElement("p");
  datos.setAttribute("class", "meta");
  datos.textContent = `${pelicula.anio} · ${pelicula.genero} · ★ ${pelicula.puntuacion}`;

  const enlace = document.createElement("a");
  enlace.href = `detalle.html?id=${pelicula.id}`;
  enlace.setAttribute("class", "boton-detalle");
  enlace.textContent = "Ver ficha";

  cuerpo.appendChild(titulo);
  cuerpo.appendChild(datos);
  cuerpo.appendChild(enlace);
  tarjeta.appendChild(poster);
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

function aplicarFiltros() {
  // toLowerCase e includes no salen en los apuntes: hacen falta para el buscador
  const texto = buscador.value.toLowerCase();
  const generoElegido = filtroGenero.value;
  const filtradas = [];

  for (const pelicula of peliculas) {
    const coincideTitulo = pelicula.titulo.toLowerCase().includes(texto);
    const coincideGenero = generoElegido === "todos" || pelicula.genero === generoElegido;

    if (coincideTitulo && coincideGenero) {
      filtradas.push(pelicula);
    }
  }

  mostrarPeliculas(filtradas);
}

buscador.addEventListener("input", aplicarFiltros);
filtroGenero.addEventListener("input", aplicarFiltros);

cargarPeliculas();
