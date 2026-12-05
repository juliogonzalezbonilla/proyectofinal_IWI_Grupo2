const contenedorDetalle = document.getElementById("detalle-pelicula");

async function cargarDetalle() {
  const parametros = new URLSearchParams(window.location.search);
  const idPelicula = Number(parametros.get("id"));

  if (!idPelicula) {
    mostrarError("No se ha especificado ninguna película.");
    return;
  }

  try {
    const respuesta = await fetch("datos/peliculas.json");

    if (!respuesta.ok) {
      throw new Error("No se pudo cargar el catálogo.");
    }

    const peliculas = await respuesta.json();
    const pelicula = peliculas.find((item) => item.id === idPelicula);

    if (!pelicula) {
      mostrarError("La película solicitada no existe en el catálogo.");
      return;
    }

    document.title = `${pelicula.titulo} | CinePulse`;
    renderizarDetalle(pelicula);
  } catch (error) {
    mostrarError("Ocurrió un error al cargar los datos de la película.");
    console.error(error);
  }
}

function renderizarDetalle(pelicula) {
  contenedorDetalle.innerHTML = `
    <article class="ficha-detalle">
      <div class="ficha-poster">
        <img src="${pelicula.poster}" alt="Póster de ${pelicula.titulo}">
      </div>

      <div class="ficha-info">
        <h1>${pelicula.titulo}</h1>
        <p class="meta">
          ${pelicula.anio} &middot; ${pelicula.genero} &middot; ${pelicula.duracion} &middot; ★ ${pelicula.puntuacion}
        </p>

        <div class="bloque-texto">
          <h2>Sinopsis</h2>
          <p>${pelicula.sinopsis}</p>
        </div>

        <dl class="ficha-datos">
          <div>
            <dt>Dirección</dt>
            <dd>${pelicula.director}</dd>
          </div>
        </dl>
      </div>
    </article>
  `;
}

function mostrarError(mensaje) {
  contenedorDetalle.innerHTML = `<p class="mensaje-estado">${mensaje}</p>`;
}

cargarDetalle();