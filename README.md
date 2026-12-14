# Equipo desarrollador

- Julio González Bonilla
- Alejandro Sánchez García
- Javier Montiel Solís

# CinePulse · Catálogo de películas

CinePulse es una aplicación web estática para descubrir películas populares y explorar información de sus fichas. El catálogo incluye títulos de varios géneros, con datos como año, dirección, reparto, sinopsis, premios y valoraciones.

La web permite consultar películas destacadas por género, buscar y ordenar títulos, filtrar por género y proponer nuevas películas. Las propuestas se muestran durante la sesión actual; no se guardan en un servidor.

## Instrucciones de instalación/ejecución

La web está implementada con HTML, CSS y JavaScript estándar. No requiere instalar dependencias ni compilar el proyecto.

Como las páginas cargan `datos/peliculas.json` mediante `fetch()`, hay que abrirlas desde un servidor local; abrir `index.html` directamente como archivo puede impedir que se carguen los datos. Por ejemplo, se puede iniciar un servidor desde la carpeta del proyecto con Python:

```bash
python -m http.server 8000
```

Después, abrir `http://localhost:8000` en el navegador.

## Detalles de diseño

La web se divide en varios documentos conectados mediante enlaces:

- Inicio (index.html): presenta la película con la mejor puntuación de cada género y enlaza al catálogo.
- Catálogo (catalogo.html): permite buscar por título, filtrar por género y ordenar las películas por puntuación, crítica de Rotten Tomatoes, año o título.
- Ficha de película (detalle.html): muestra información detallada de la película indicada mediante el parámetro `?id=` de la URL, además de títulos relacionados del mismo género.
- Propuestas (sugerencias.html): formulario para sugerir títulos y panel con las propuestas añadidas durante la sesión.

Todas las páginas comparten cabecera, navegación y pie de página. Las tarjetas del inicio y del catálogo enlazan a las fichas individuales.

*User journeys* contemplados:

- Inicio → explorar películas destacadas → abrir una ficha.
- Inicio → catálogo → buscar, filtrar u ordenar → abrir una ficha.
- Ficha de película → explorar títulos relacionados.
- Cualquier página → proponer una película → consultar la propuesta en el panel de la sesión.

## Estilos y diseño

Se ha optado por una interfaz oscura, con superficies en tonos azul grisáceo y un color dorado para resaltar acciones, enlaces y puntuaciones. La paleta está definida mediante variables CSS en `css/estilos.css`.

El diseño se adapta a distintos tamaños de pantalla mediante CSS Grid, Flexbox y media queries. Las tarjetas del catálogo usan una cuadrícula adaptable; en pantallas estrechas, los formularios y las fichas pasan a una sola columna. También se incluyen estilos visibles de foco para enlaces, botones y campos de formulario.

## Detalles de implementación

## Tecnologías utilizadas

- HTML
  - cabecera, navegación, contenido principal y pie de página
  - formularios y enlaces entre páginas
- CSS
  - hoja de estilos común para todas las páginas
  - variables para colores, bordes y sombras
  - maquetación con Flexbox y Grid, estados interactivos y media queries
- JavaScript
  - carga asíncrona de datos locales con `fetch()`
  - creación dinámica de tarjetas, fichas y elementos de formulario
  - búsqueda, filtros, ordenación y validación de propuestas
- JSON
  - `datos/peliculas.json` contiene el catálogo y los datos de cada película

### Elementos comunes: cabecera, navegación y pie de página

Todas las páginas comparten una cabecera con el logotipo y nombre de CinePulse, enlaces al catálogo y al formulario de propuestas, y un pie con una breve descripción del sitio. La página actual se indica en la navegación mediante la clase `activo` cuando corresponde.

Cada documento enlaza la hoja de estilos común y carga su propio archivo JavaScript con el atributo `defer`, para ejecutar el código cuando el documento HTML ya se ha procesado.

### index.html

Es la página de inicio. El script `js/inicio.js` carga el JSON y selecciona la película con mayor puntuación de cada género. Para cada título crea una tarjeta con el póster, el año, el género, la puntuación y un enlace a su ficha.

### catalogo.html

Presenta los controles de búsqueda y ordenación, los filtros por género y la cuadrícula de resultados. El script `js/catalogo.js` carga las películas, genera las opciones de género a partir de los datos y actualiza los resultados al cambiar el texto buscado, el género o el criterio de ordenación. Si no hay coincidencias, muestra un mensaje de estado.

### detalle.html

El documento contiene inicialmente un espacio de carga para la ficha. `js/detalle.js` lee el parámetro `id` de la URL, busca la película correspondiente en el JSON y muestra su póster, sinopsis, dirección, reparto, premios y valoraciones. También presenta hasta cuatro películas del mismo género. Si falta el identificador o no existe el título, se muestra un mensaje informativo.

### sugerencias.html

Incluye un formulario para indicar título, año y género, junto a un panel de propuestas recientes. El script `js/formulario.js` comprueba los campos, el rango del año y que el título no se haya propuesto ya en la sesión ni esté en el catálogo. Las propuestas se mantienen en memoria y se pierden al recargar la página.

### JavaScript y datos

Los scripts están separados por página para mantener cada comportamiento junto a los elementos HTML que utiliza:

- `js/inicio.js`: carga y muestra una película destacada por género.
- `js/catalogo.js`: carga los datos, genera filtros, busca, ordena y renderiza el catálogo.
- `js/detalle.js`: resuelve el identificador de la URL y renderiza la ficha y las películas relacionadas.
- `js/formulario.js`: valida las propuestas y actualiza el panel de la sesión.

El archivo `datos/peliculas.json` es la fuente de datos compartida. Los pósteres y el logotipo se encuentran en `img/`.

### CSS

Los estilos compartidos se centralizan en `css/estilos.css`. Además de la paleta y los estilos comunes de navegación, tarjetas y botones, incluye reglas para las fichas, filtros, formularios, estados de carga y diseños adaptables para móvil.

## Disclaimers de IA y autorías externas

Se ha utilizado Gemini Neon 4 y Claude Opus 5.5 para el desarrollo, con el grueso del código siendo generado por estos a partir de sucesivos prompts. Se ha revisado el código y efectuado algunas ediciones a mano. El README se ha redactado a mano. Las portadas de las películas están todas sacadas de Wikipedia, y el logo ha sido generado por Gemini.