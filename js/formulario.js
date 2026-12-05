const formulario = document.getElementById("formulario-sugerencia");
const mensajeFormulario = document.getElementById("mensaje-formulario");
const listaPropuestas = document.getElementById("lista-propuestas");
const textoVacio = document.getElementById("texto-vacio");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const titulo = formulario.titulo.value.trim();
  const anio = Number(formulario.anio.value);
  const genero = formulario.genero.value;

  if (!titulo || !genero || !anio) {
    mostrarMensaje("Por favor, completa todos los campos obligatorios.", "error");
    return;
  }

  if (anio < 1900 || anio > 2026) {
    mostrarMensaje("Introduce un año válido entre 1900 y 2026.", "error");
    return;
  }

  agregarPropuesta({titulo, anio, genero});
  mostrarMensaje(`Propuesta "${titulo}" registrada correctamente.`, "exito");
  formulario.reset();
});

function mostrarMensaje(texto, tipo) {
  mensajeFormulario.textContent = texto;
  mensajeFormulario.className = `mensaje-formulario ${tipo}`;
}

function agregarPropuesta({titulo, anio, genero}) {

  const item = document.createElement("li");
  item.className = "item-propuesta";

  const cabecera = document.createElement("h3");
  cabecera.textContent = `${titulo} (${anio})`;

  const etiquetaGenero = document.createElement("span");
  etiquetaGenero.textContent = genero;

  item.append(etiquetaGenero, cabecera);
  listaPropuestas.prepend(item);
  textoVacio.hidden = true;
}