const formulario = document.querySelector("#formulario-sugerencia");
const campoTitulo = document.querySelector("#titulo");
const campoAnio = document.querySelector("#anio");
const campoGenero = document.querySelector("#genero");
const mensajeFormulario = document.querySelector("#mensaje-formulario");
const listaPropuestas = document.querySelector("#lista-propuestas");
const textoVacio = document.querySelector("#texto-vacio");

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

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const titulo = campoTitulo.value;
  const anio = campoAnio.value;
  const genero = campoGenero.value;

  if (titulo === "" || anio === "" || genero === "") {
    mostrarMensaje("Por favor, completa todos los campos obligatorios.", "error");
    return;
  }

  if (anio < 1900 || anio > 2026) {
    mostrarMensaje("Introduce un año válido entre 1900 y 2026.", "error");
    return;
  }

  agregarPropuesta(titulo, anio, genero);
  mostrarMensaje(`Propuesta "${titulo}" registrada correctamente.`, "exito");

  // Vacía los campos
  campoTitulo.value = "";
  campoAnio.value = "";
  campoGenero.value = "";
});
