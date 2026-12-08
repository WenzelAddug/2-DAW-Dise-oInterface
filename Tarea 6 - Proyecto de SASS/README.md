# Tarea 6 - Proyecto de SASS

Tarea del tema 2.1 (Preprocesadores) de Diseño de Interfaces Web: hacer un pequeño proyecto con Sass usando el máximo de conceptos vistos. El tema es libre, pero se recomienda usar un prototipo ya hecho.

He usado mi prototipo del tema 1, [Mi instituto](../1%C2%BAEVA/Mi%20Instituto%20Dise%C3%B1o%20Interface%20%28Fase2%29), y he pasado su hoja de estilos a Sass. Las tres páginas tienen el mismo contenido, pero he simplificado el diseño (sin animaciones y con menos adornos) para que el código sea más sencillo.

## Verlo publicado

**<https://wenzeladdug.github.io/2-DAW-Dise-oInterface/proyecto-sass/>**

## Archivos

- [`proyecto-sass/index.html`](proyecto-sass/index.html), [`centro.html`](proyecto-sass/centro.html) y [`estudios.html`](proyecto-sass/estudios.html): las tres páginas.
- [`proyecto-sass/scss/`](proyecto-sass/scss): el código Sass. `estilos.scss` importa los 9 parciales.
- [`proyecto-sass/css/`](proyecto-sass/css): el CSS generado, con su mapa.
- [`proyecto-sass/README.md`](proyecto-sass/README.md): qué hay en cada parcial y qué he usado de Sass.

## Cómo probarlo

El CSS ya está generado, así que basta con abrir `proyecto-sass/index.html` en el navegador.

Para compilarlo otra vez, dentro de la carpeta `proyecto-sass`:

```bash
sass --silence-deprecation=import scss/estilos.scss css/estilos.css
```

También se puede compilar con la extensión Live Sass Compiler de VS Code.

## Qué se trabaja

- Variables, comentarios, anidamiento con `&` y propiedades anidadas.
- Parciales con `@import`.
- Mixins con parámetros, valores por defecto y `@content`, y una función propia, `rem()`.
- `@extend` con placeholders y con clases.
- `@if` / `@else`, `@each`, `@for` y `@while`.
- Interpolación, mapas y listas, `@debug` y `@warn`.
