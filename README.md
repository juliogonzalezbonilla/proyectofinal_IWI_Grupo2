# CinePulse — Catálogo de películas con más tráfico en Internet

Aplicación web estática desarrollada con HTML, CSS y JavaScript que recopila películas con alto volumen de búsquedas y conversación en Internet.

## Estructura del proyecto

```text
catalogo-cine/
├── index.html          # Inicio con una película destacada por género
├── catalogo.html       # Catálogo con buscador, filtro por género y cuadrícula de películas
├── detalle.html        # Ficha dinámica cargada mediante el parámetro ?id= en la URL
├── sugerencias.html    # Formulario para proponer nuevas películas en tendencia
├── css/
│   └── estilos.css     # Hoja de estilos externa responsive (Flexbox, Grid y media queries)
├── js/
│   ├── inicio.js       # Selección y renderizado de películas destacadas
│   ├── catalogo.js     # Carga del JSON con fetch(), filtros y renderizado del catálogo
│   ├── detalle.js      # Lectura de URLSearchParams y renderizado de la ficha individual
│   └── formulario.js   # Validación en cliente y visualización de propuestas en sesión
├── datos/
│   └── peliculas.json  # Fuente de datos local del catálogo
├── img/                # Pósteres de las películas
└── README.md           # Documentación del proyecto