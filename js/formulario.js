const formulario = document.querySelector("#formulario-sugerencia");
const campoTitulo = document.querySelector("#titulo");
const campoAnio = document.querySelector("#anio");
const campoGenero = document.querySelector("#genero");
const botonEnviar = document.querySelector(".boton-enviar");
const mensajeFormulario = document.querySelector("#mensaje-formulario");
const listaPropuestas = document.querySelector("#lista-propuestas");
const textoVacio = document.querySelector("#texto-vacio");

const anioActual = new Date().getFullYear();
campoAnio.max = anioActual; // el límite del HTML se actualiza solo cada año

const titulosPropuestos = []; // títulos (en minúscula) enviados en esta sesión

function mostrarMensaje(texto, tipo) {
  mensajeFormulario.textContent = texto;
  mensajeFormulario.setAttribute("class", `mensaje-formulario ${tipo}`);
}

function agregarPropuesta(titulo, anio, genero) {
  const item = document.createElement("li");
  item.setAttribute("class", "item-propuesta");

  const etiquetaGenero = document.createElement("span");
  etiquetaGenero.textContent = genero;

  const cabecera = document.createElement("h3");
  cabecera.textContent = `${titulo} (${anio})`;

  item.appendChild(etiquetaGenero);
  item.appendChild(cabecera);
  listaPropuestas.appendChild(item);
  textoVacio.hidden = true;
}

// ¿Está ya esa película en el catálogo? Se pregunta al mismo JSON con fetch
async function existeEnCatalogo(titulo) {
  const respuesta = await fetch("datos/peliculas.json");

  if (!respuesta.ok) {
    throw new Error(`Error HTTP: ${respuesta.status}`);
  }

  const peliculas = await respuesta.json();

  for (const pelicula of peliculas) {
    if (pelicula.titulo.toLowerCase() === titulo.toLowerCase()) {
      return true;
    }
  }

  return false;
}

formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  // El HTML ya valida (required, min, max), pero se vuelve a comprobar en JS:
  // el cliente se puede saltar, y un "   " (solo espacios) pasa el required.
  const titulo = campoTitulo.value.trim();
  const anio = Number(campoAnio.value);
  const genero = campoGenero.value;

  if (titulo === "" || campoAnio.value === "" || genero === "") {
    mostrarMensaje("Por favor, completa todos los campos obligatorios.", "error");
    return;
  }

  if (anio < 1900 || anio > anioActual) {
    mostrarMensaje(`Introduce un año válido entre 1900 y ${anioActual}.`, "error");
    return;
  }

  if (titulosPropuestos.includes(titulo.toLowerCase())) {
    mostrarMensaje(`Ya has propuesto "${titulo}" en esta sesión.`, "error");
    return;
  }

  botonEnviar.disabled = true; // evita enviar dos veces mientras se comprueba

  try {
    if (await existeEnCatalogo(titulo)) {
      mostrarMensaje(`"${titulo}" ya está en el catálogo.`, "error");
      return;
    }

    titulosPropuestos.push(titulo.toLowerCase());
    agregarPropuesta(titulo, anio, genero);
    mostrarMensaje(`Propuesta "${titulo}" registrada correctamente.`, "exito");

    // Vacía los campos
    campoTitulo.value = "";
    campoAnio.value = "";
    campoGenero.value = "";
  } catch (error) {
    mostrarMensaje("No se pudo comprobar el catálogo. Inténtalo de nuevo.", "error");
    console.log(error);
  } finally {
    botonEnviar.disabled = false; // se ejecuta siempre, haya ido bien o mal
  }
});
