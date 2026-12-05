const contenedorDetalle = document.querySelector("#detalle-pelicula");

// Crea un elemento con su texto y lo mete dentro de "padre"
function crearTexto(etiqueta, texto, padre) {
  const elemento = document.createElement(etiqueta);
  elemento.textContent = texto;
  padre.appendChild(elemento);
  return elemento;
}

// Crea un título y debajo una lista con cada elemento del array
function crearLista(titulo, elementos, padre) {
  crearTexto("h2", titulo, padre);
  const lista = document.createElement("ul");

  for (const elemento of elementos) {
    crearTexto("li", elemento, lista);
  }

  padre.appendChild(lista);
}

function mostrarMensaje(texto) {
  contenedorDetalle.textContent = "";
  const mensaje = crearTexto("p", texto, contenedorDetalle);
  mensaje.setAttribute("class", "mensaje-estado");
}

// Muestra hasta 4 películas del mismo género (usa el mismo JSON, sin pedir nada más)
function mostrarRelacionadas(pelicula, todas) {
  const relacionadas = [];

  for (const otra of todas) {
    if (otra.genero === pelicula.genero && otra.id !== pelicula.id && relacionadas.length < 4) {
      relacionadas.push(otra);
    }
  }

  if (relacionadas.length === 0) {
    return;
  }

  const seccion = document.createElement("section");
  seccion.setAttribute("class", "relacionadas");
  crearTexto("h2", `Más películas de ${pelicula.genero}`, seccion);

  const lista = document.createElement("div");
  lista.setAttribute("class", "lista-relacionadas");

  for (const otra of relacionadas) {
    const enlace = document.createElement("a");
    enlace.href = `detalle.html?id=${otra.id}`;
    enlace.setAttribute("class", "relacionada");

    const poster = document.createElement("img");
    poster.src = otra.poster;
    poster.setAttribute("alt", `Póster de ${otra.titulo}`);
    poster.setAttribute("loading", "lazy");

    const nombre = document.createElement("span");
    nombre.textContent = otra.titulo;

    enlace.appendChild(poster);
    enlace.appendChild(nombre);
    lista.appendChild(enlace);
  }

  seccion.appendChild(lista);
  contenedorDetalle.appendChild(seccion);
}

function mostrarDetalle(pelicula, todas) {
  contenedorDetalle.textContent = "";

  const ficha = document.createElement("article");
  ficha.setAttribute("class", "ficha-detalle");

  const poster = document.createElement("img");
  poster.src = pelicula.poster;
  poster.setAttribute("alt", `Póster de ${pelicula.titulo}`);
  poster.setAttribute("class", "ficha-poster");

  const info = document.createElement("div");
  info.setAttribute("class", "ficha-info");

  crearTexto("h1", pelicula.titulo, info);
  const datos = crearTexto("p", `${pelicula.anio} · ${pelicula.genero} · ${pelicula.duracion}`, info);
  datos.setAttribute("class", "meta");
  crearTexto("h2", "Sinopsis", info);
  crearTexto("p", pelicula.sinopsis, info);
  crearTexto("h2", "Dirección", info);
  crearTexto("p", pelicula.director, info);

  crearLista("Reparto principal", pelicula.actores, info);

  if (pelicula.premios.length === 0) {
    crearTexto("h2", "Premios destacados", info);
    crearTexto("p", "No hay premios destacados registrados.", info);
  } else {
    crearLista("Premios destacados", pelicula.premios, info);
  }

  crearTexto("h2", "Valoraciones", info);
  const valoraciones = document.createElement("div");
  valoraciones.setAttribute("class", "valoraciones");
  crearTexto("span", `★ IMDb ${pelicula.puntuacion} / 10`, valoraciones);
  crearTexto("span", `Rotten Tomatoes ${pelicula.rotten} %`, valoraciones);
  info.appendChild(valoraciones);

  ficha.appendChild(poster);
  ficha.appendChild(info);
  contenedorDetalle.appendChild(ficha);
  mostrarRelacionadas(pelicula, todas);
}

async function cargarDetalle() {
  // Lee el ?id= de la dirección de la página
  const parametros = new URLSearchParams(location.search);
  const idPedido = parametros.get("id"); // es un texto

  if (!idPedido) {
    mostrarMensaje("No se ha especificado ninguna película.");
    return;
  }

  try {
    const respuesta = await fetch("datos/peliculas.json");

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const peliculas = await respuesta.json();

    for (const pelicula of peliculas) {
      // `${pelicula.id}` convierte el número en texto para poder comparar
      if (`${pelicula.id}` === idPedido) {
        document.querySelector("title").textContent = `${pelicula.titulo} | CinePulse`;
        mostrarDetalle(pelicula, peliculas);
        return;
      }
    }

    mostrarMensaje("La película solicitada no existe en el catálogo.");
  } catch (error) {
    mostrarMensaje("Ocurrió un error al cargar los datos de la película.");
    console.log(error);
  }
}

cargarDetalle();
