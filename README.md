# CODECOMP · página web

Página de inicio de CODECOMP en HTML, CSS y JavaScript, sin frameworks ni compilación. Es el proyecto web que la infraestructura de CloudFormation empaqueta en un `.zip`, sube a S3 (`app/`) y publica con Apache en las instancias EC2.

## Estructura

```
index.html      página
css/styles.css  estilos (sistema visual neubrutalista de CODECOMP)
js/main.js      contenido dinámico: hero, noticias y preguntas frecuentes
img/            imágenes, logo y mascota
```

## Ver en local

Abre `index.html` en el navegador, o sirve la carpeta con cualquier servidor estático:

```
python -m http.server 8080
```
