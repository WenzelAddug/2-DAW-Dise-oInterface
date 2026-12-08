# Tarea 6 - Proyecto de SASS

Tarea del tema 2.1 (Preprocesadores) de Diseño de Interfaces Web: hacer un pequeño proyecto con Sass usando el máximo de conceptos vistos. El tema es libre, pero se recomienda usar un prototipo ya hecho.

He usado mi prototipo del tema 1, [Mi instituto](../1%C2%BAEVA/Mi%20Instituto%20Dise%C3%B1o%20Interface%20%28Fase2%29), y he pasado toda su hoja de estilos a Sass con la estructura del curso de OpenWebinars *Desarrollo FrontEnd con Sass y Gulp*. Las páginas se ven igual que en la fase 2; lo que cambia es cómo está hecho el CSS.

## Verlo publicado

- La web: **<https://wenzeladdug.github.io/2-DAW-Dise-oInterface/proyecto-sass/>**
- La documentación de SassDoc: <https://wenzeladdug.github.io/2-DAW-Dise-oInterface/proyecto-sass/sassdoc/>

## Archivos

- [`proyecto-sass/index.html`](proyecto-sass/index.html), [`centro.html`](proyecto-sass/centro.html) y [`estudios.html`](proyecto-sass/estudios.html): las tres páginas.
- [`proyecto-sass/scss/`](proyecto-sass/scss): el código Sass. `estilos.scss` importa los 15 parciales.
- [`proyecto-sass/css/`](proyecto-sass/css): el CSS generado (normal, con su mapa, y comprimido).
- [`proyecto-sass/sassdoc/`](proyecto-sass/sassdoc): la documentación generada con SassDoc.
- [`proyecto-sass/gulpfile.js`](proyecto-sass/gulpfile.js): el workflow con Gulp.
- [`proyecto-sass/README.md`](proyecto-sass/README.md): explicación de cada parcial y una tabla con todos los conceptos de Sass que he usado y dónde.

## Cómo probarlo

El CSS ya está generado, así que basta con abrir `proyecto-sass/index.html` en el navegador.

Para compilarlo otra vez, dentro de la carpeta `proyecto-sass`:

```bash
sass --silence-deprecation=import scss/estilos.scss css/estilos.css
```

O con Gulp:

```bash
npm install
npx gulp
```

## Qué se trabaja

- Variables (globales, locales, `!default` y `!global`), mapas, listas, booleanos y `null`.
- Anidamiento, `&` (con sufijo y al final del selector), propiedades anidadas e interpolación.
- Parciales con `@import`, `@media` dentro de un mixin, `@extend` con placeholders y con clases, `@at-root`, `@supports` y `@keyframes`.
- Mixins con y sin parámetros, con valores por defecto, con `@content` y con número variable de argumentos.
- `@if`, `@else if`, `@for`, `@each` y `@while`.
- Funciones propias con el prefijo `aw-` y funciones de Sass (`sass:math`, `sass:map`, `sass:list`, `sass:string` y `sass:meta`).
- `@debug`, `@warn` y `@error`.
- Documentación con SassDoc y workflow con Gulp.
