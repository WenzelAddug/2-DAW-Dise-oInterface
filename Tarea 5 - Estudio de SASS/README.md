# Tarea 5 - Estudio de SASS

Tarea opcional del tema 2.1 (Preprocesadores) de Diseño de Interfaces Web: hacer un proyecto con Sass, o retocar uno ya hecho, probando los conceptos vistos en la teoría.

He retocado el proyecto `ejemplo-sass` de clase y lo he convertido en unos apuntes de SASS hechos con SASS: una página para cada parte de la teoría (SASS I a SASS V) y otra para las recomendaciones de [alfonsomarin.com](https://alfonsomarin.com/sass-iv-ejemplos-de-uso-y-recomendaciones/). En cada página está la explicación, el código SCSS y el resultado.

## Archivos

- [`estudio-sass/`](estudio-sass): el proyecto. Las páginas están en la raíz, el código Sass en `SASS/` (parciales en `SASS/componentes/` y `SASS/paginas/`) y el CSS generado en `CSS/`.

## Cómo probarlo

No hace falta compilar: el CSS ya está generado, solo hay que abrir `estudio-sass/index.html` en el navegador.

Para volver a compilarlo con Dart Sass, dentro de la carpeta `estudio-sass`:

```bash
sass SASS/estilos.scss CSS/estilos.css
```

## Qué se trabaja

- SASS I: comentarios, anidación, `&`, propiedades anidadas, tipos de datos, variables y `!global`.
- SASS II: parciales con `@use` (en vez de `@import`), `@media`, `@extend` y `@debug`.
- SASS III: mixins con y sin parámetros, mixins dentro de mixins.
- SASS IV: `@if`, `@else if`, `@for`, `@each` (lista, asignación múltiple y mapa) y `@while`.
- SASS V: funciones de los módulos `sass:color`, `sass:math`, `sass:string`, `sass:list` y `sass:map`, y funciones propias con `@function`.
- Recomendaciones: `vendor-prefix`, `@font-face` con `@each`, opacidad, no anidar demasiado y un módulo de botones con variables `!default`.
