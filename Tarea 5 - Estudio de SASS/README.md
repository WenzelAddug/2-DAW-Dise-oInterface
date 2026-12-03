# Tarea 5 - Estudio de SASS

Tarea opcional del tema 2.1 (Preprocesadores) de Diseño de Interfaces Web: hacer un proyecto con Sass, o retocar uno ya hecho, probando los conceptos vistos en la teoría.

He retocado el proyecto de clase siguiendo la estructura del curso de OpenWebinars *Desarrollo FrontEnd con Sass y Gulp*: cada parte de la página está en su propio parcial y todo se importa en `scss/styles.scss`. Los parciales están documentados con comentarios `///` para SassDoc.

## Archivos

- [`estudio-sass/index.html`](estudio-sass/index.html) y [`variables.html`](estudio-sass/variables.html): las páginas.
- [`estudio-sass/scss/`](estudio-sass/scss): el código Sass (`_variables`, `_funciones`, `_mixins`, `_base`, `_menu`, `_layout`, `_tarjetas`, `_botones`, `_tablas`, `_utilidades` y `_mensajes`).
- [`estudio-sass/css/`](estudio-sass/css): el CSS generado.
- [`estudio-sass/sassdoc/`](estudio-sass/sassdoc): la documentación generada con SassDoc.
- [`estudio-sass/gulpfile.js`](estudio-sass/gulpfile.js): el workflow con Gulp (borrar, compilar el Sass y generar la documentación).
- `estudio-sass/vendors/normalize.css`: para quitar los estilos que ponen los navegadores.

## Cómo probarlo

El CSS ya está generado, así que basta con abrir `estudio-sass/index.html` en el navegador.

Para compilarlo otra vez, dentro de la carpeta `estudio-sass`:

```bash
sass scss/styles.scss css/styles.css
```

Sale un aviso de que `@import` está obsoleto en Dart Sass, pero compila bien.

O con Gulp:

```bash
npm install
npx gulp
```

## Qué se trabaja

- Variables, tipos de datos y mapas.
- Interpolación en selectores, cadenas y comentarios.
- Anidamiento, `&`, `&__sufijo` y propiedades anidadas.
- `@if`, `@for`, `@each` y `@while`.
- Funciones propias con `@function`.
- Parciales con `@import`, `@extend` con un placeholder (`%btn`), `@at-root`, `@media`, `@debug` y `@warn`.
- Mixins con y sin parámetros.
- Documentación con SassDoc y workflow con Gulp.
