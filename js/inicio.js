const listaDestacadas = document.querySelector("#peliculas-destacadas");

async function cargarPeliculasDestacadas() {
  try {
    const respuesta = await fetch("datos/peliculas.json");

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const peliculas = await respuesta.json();
    const destacadasPorGenero = new Map();

    for (const pelicula of peliculas) {
      const destacada = destacadasPorGenero.get(pelicula.genero);

      if (!destacada || pelicula.puntuacion > destacada.puntuacion) {
        destacadasPorGenero.set(pelicula.genero, pelicula);
      }
    }

    listaDestacadas.textContent = "";

    for (const pelicula of destacadasPorGenero.values()) {
      listaDestacadas.appendChild(crearTarjeta(pelicula));
    }
  } catch (error) {
    listaDestacadas.textContent = "Error al cargar las películas. Asegúrate de abrir la web desde un servidor local.";
    listaDestacadas.setAttribute("class", "mensaje-estado");
    console.error(error);
  }
}

function crearTarjeta(pelicula) {
  const tarjeta = document.createElement("article");
  tarjeta.setAttribute("class", "tarjeta-pelicula");

  const enlacePoster = document.createElement("a");
  enlacePoster.href = `detalle.html?id=${pelicula.id}`;
  enlacePoster.setAttribute("class", "tarjeta-poster");
  enlacePoster.setAttribute("tabindex", "-1");

  const poster = document.createElement("img");
  poster.src = pelicula.poster;
  poster.alt = `Póster de ${pelicula.titulo}`;
  poster.loading = "lazy";

  const insignia = document.createElement("span");
  insignia.setAttribute("class", "insignia");
  insignia.textContent = `★ ${pelicula.puntuacion}`;

  enlacePoster.appendChild(poster);
  enlacePoster.appendChild(insignia);

  const cuerpo = document.createElement("div");
  cuerpo.setAttribute("class", "tarjeta-cuerpo");

  const titulo = document.createElement("h2");
  titulo.textContent = pelicula.titulo;
  titulo.setAttribute("title", pelicula.titulo);

  const datos = document.createElement("p");
  datos.setAttribute("class", "meta");
  datos.textContent = `${pelicula.anio} · ${pelicula.genero}`;

  const enlaceFicha = document.createElement("a");
  enlaceFicha.href = `detalle.html?id=${pelicula.id}`;
  enlaceFicha.setAttribute("class", "boton-detalle");
  enlaceFicha.textContent = "Ver ficha";

  cuerpo.appendChild(titulo);
  cuerpo.appendChild(datos);
  cuerpo.appendChild(enlaceFicha);
  tarjeta.appendChild(enlacePoster);
  tarjeta.appendChild(cuerpo);

  return tarjeta;
}

cargarPeliculasDestacadas();
