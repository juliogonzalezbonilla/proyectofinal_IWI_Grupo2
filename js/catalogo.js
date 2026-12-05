const listaPeliculas = document.getElementById("lista-peliculas");
const buscador = document.getElementById("buscador");
const filtroGenero = document.getElementById("filtro-genero");
const contadorResultados = document.getElementById("contador-resultados");

let peliculas = [];

async function cargarPeliculas() {
  try {
    const respuesta = await fetch("datos/peliculas.json");

    if (!respuesta.ok) {
      throw new Error("No se pudo cargar el archivo de datos.");
    }

    peliculas = await respuesta.json();
    cargarGeneros(peliculas);
    renderizarPeliculas(peliculas);
  } catch (error) {
    listaPeliculas.innerHTML = `
      <p class="mensaje-estado">
        Error al cargar el catálogo. Asegúrate de abrir la web desde un servidor local.
      </p>
    `;
    console.error(error);
  }
}

function cargarGeneros(lista) {
  const generosUnicos = [...new Set(lista.map((pelicula) => pelicula.genero))];

  generosUnicos.forEach((genero) => {
    const opcion = document.createElement("option");
    opcion.value = genero;
    opcion.textContent = genero;
    filtroGenero.appendChild(opcion);
  });
}

function renderizarPeliculas(lista) {
  contadorResultados.textContent = `Mostrando ${lista.length} de ${peliculas.length} películas`;

  if (lista.length === 0) {
    listaPeliculas.innerHTML = `<p class="mensaje-estado">No se encontraron películas con esos filtros.</p>`;
    return;
  }

  listaPeliculas.innerHTML = lista
    .map(
      (pelicula) => `
        <article class="tarjeta-pelicula">
          <img src="${pelicula.poster}" alt="Póster de ${pelicula.titulo}" loading="lazy">
          <div class="tarjeta-cuerpo">
            <h2>${pelicula.titulo}</h2>
            <p class="meta">${pelicula.anio} &middot; ${pelicula.genero} &middot; ★ ${pelicula.puntuacion}</p>
            <a href="detalle.html?id=${pelicula.id}" class="boton-detalle">Ver ficha</a>
          </div>
        </article>
      `
    )
    .join("");
}

function aplicarFiltros() {
  const texto = buscador.value.trim().toLowerCase();
  const generoSeleccionado = filtroGenero.value;

  const filtradas = peliculas.filter((pelicula) => {
    const coincideTitulo = pelicula.titulo.toLowerCase().includes(texto);
    const coincideGenero =
      generoSeleccionado === "todos" || pelicula.genero === generoSeleccionado;

    return coincideTitulo && coincideGenero;
  });

  renderizarPeliculas(filtradas);
}

buscador.addEventListener("input", aplicarFiltros);
filtroGenero.addEventListener("change", aplicarFiltros);

cargarPeliculas();