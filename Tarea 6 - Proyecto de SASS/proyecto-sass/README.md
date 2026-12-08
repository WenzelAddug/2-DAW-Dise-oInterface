# Proyecto de SASS: Mi instituto con Sass

Proyecto de SASS de Diseño de Interfaces Web (2º DAW, tema 2.1 Preprocesadores). Autor: Wenzel Addug.

El enunciado recomienda usar un prototipo ya hecho, así que he usado el mío del tema 1: **Mi instituto**, la web sobre mi experiencia en el IES Tetuán de las Victorias (prototipo en Figma en la fase 1 y web con HTML5 y CSS3 en la fase 2).

En este proyecto he pasado **toda la hoja de estilos a Sass**. Las páginas se ven igual que en la fase 2 (solo he añadido Sass en la tarjeta de esta web, en Mis estudios); lo que cambia es cómo está hecho el CSS: ahora está dividido en parciales y usa variables, mapas, mixins, funciones, bucles, etc. La estructura sigue el curso de OpenWebinars *Desarrollo FrontEnd con Sass y Gulp* y la teoría del aula virtual (SASS I a SASS V).

## Cómo verlo

No hace falta instalar nada: el CSS ya está generado. Solo hay que abrir `index.html` en el navegador.

## Cómo compilarlo

Con Dart Sass, dentro de esta carpeta:

```bash
sass --silence-deprecation=import scss/estilos.scss css/estilos.css
```

`--silence-deprecation=import` quita el aviso de que `@import` está obsoleto en Dart Sass (compila bien igual).

Con Gulp (como en el curso de OpenWebinars):

```bash
npm install
npx gulp          # borra y genera el CSS normal, el comprimido y la documentación
npx gulp vigilar  # vuelve a compilar cada vez que guardo un .scss
```

En VS Code con la extensión Live Sass Compiler (como en la presentación de clase) se compila solo al guardar: la configuración está en `.vscode/settings.json` y genera `css/estilos.css` y `css/estilos.min.css`.

## Carpetas

- `index.html`, `centro.html` y `estudios.html`: las tres páginas.
- `scss/`: el código Sass. `estilos.scss` es el archivo principal y solo tiene la configuración y los `@import`.
- `css/`: el CSS generado (`estilos.css`, su mapa `estilos.css.map` y la versión comprimida `estilos.min.css`).
- `sassdoc/`: la documentación generada con SassDoc a partir de los comentarios `///`.
- `gulpfile.js` y `package.json`: el workflow con Gulp.
- `fonts/`, `img/`, `favicon/` y `fontawesome/`: lo mismo que en la fase 2.

## Los parciales

| Parcial | Qué tiene |
| --- | --- |
| `_variables.scss` | Colores (mapa), fuentes, tamaños, medidas, puntos de corte y la configuración de las animaciones |
| `_funciones.scss` | Mis funciones: `aw-color`, `aw-transparente`, `aw-rem`, `aw-nombre-archivo`, `aw-retraso` y `aw-columnas` |
| `_mixins.scss` | Mis mixins: `desde`, `con-raton`, `caja-centrada`, `en-fila`, `imagen-recortada`, `linea`, `sombra-dura`, `transformar`, `levantar`, `transicion`, `en-cascada` y `encabezados` |
| `_fuentes.scss` | Los `@font-face`, generados con `@each` |
| `_base.scss` | Variables de CSS (`:root`), estilos generales y accesibilidad |
| `_tipografia.scss` | Títulos y textos |
| `_componentes.scss` | Botones, etiquetas, insignias y tarjetas |
| `_cabecera.scss` | Cabecera, menú hamburguesa (sin JavaScript) y migas de pan |
| `_layout.scss` | Secciones y cajas que se repiten |
| `_inicio.scss`, `_centro.scss`, `_estudios.scss` | Una para cada página |
| `_pie.scss` | Pie de página |
| `_animaciones.scss` | Animaciones, transiciones y efectos al pasar el ratón |
| `_mensajes.scss` | Mensajes `@debug` y `@warn` al compilar |

Los tres primeros no generan CSS: solo tienen variables, funciones y mixins.

## Qué conceptos de Sass he usado y dónde

| Concepto | Dónde |
| --- | --- |
| Comentarios `//`, `/* */` y `/*! */` | En todos los parciales. El `/*! */` de `estilos.scss` se queda incluso en el CSS comprimido |
| Variables globales y locales | `_variables.scss`. Locales en `.hero` (`_inicio.scss`) |
| `!default` | `$animaciones` y `$modo-pruebas`: se cambian desde `estilos.scss` sin tocar `_variables.scss` |
| `!global` | Mixin `en-cascada`: suma los retrasos que crea en `$total-retrasos` |
| Tipos de datos | Números con unidades (px, rem, %, s, deg), strings, colores, listas, mapas, booleanos y `null` (en `aw-color` y `caja-centrada`: con `null` Sass no escribe la propiedad) |
| Anidamiento | En todos los parciales, como mucho 4 niveles (una de las recomendaciones de uso) |
| Selector padre `&` | `&:hover`, `&:active`, `&:focus`, `&:first-child`... |
| `&` con sufijo | `.ficha { &-cabecera {} }`, `.modulo { &--destacado {} }` |
| `&` al final | `.nivel-actual &` y `.menu-check:checked ~ &` |
| Propiedades anidadas | `font: { size; weight; }` en etiquetas y ficha, `animation: { timeline; range; }` en las animaciones al hacer scroll |
| Interpolación `#{}` | Selectores (`.etiqueta-#{$nombre}`), nombres de propiedades (`border-#{$lado}`), variables de CSS (`--color-#{$nombre}`), rutas de las fuentes, listas de selectores y el comentario del principio |
| Parciales e `@import` | `estilos.scss` importa los 15 parciales |
| `@media` anidado | Con el mixin `desde("tablet")`, `desde("portatil")`... dentro de cada componente |
| `@extend` con placeholders | `%fuente-titulos`, `%mayusculas`, `%texto-pequeno`, `%columna`, `%columna-grande`, `%fila-flexible`, `%fila-dato` y `%entra-rebotando` |
| `@extend` de una clase | `.aprendizaje` hereda de `.razon` y `.modulo--destacado` de `.familia-mia` |
| `@debug`, `@warn` y `@error` | `@debug` en `_mensajes.scss`; `@warn` en `aw-rem` y en `_mensajes.scss` si se quitan las animaciones; `@error` en `aw-color` y `desde` si el color o el punto de corte no existen |
| `@at-root` | Los `@keyframes` de la ficha y de la onda, escritos dentro de su selector (`_animaciones.scss`) |
| `@supports`, `@keyframes`, `@font-face` | `_animaciones.scss` y `_fuentes.scss` |
| Mixins | Sin parámetros (`con-raton`), con parámetros (`linea`), con valores por defecto (`sombra-dura($x, $y: $x)`), con `@content` (`desde`), un mixin dentro de otro (`levantar`) y con número variable de argumentos (`transicion`) |
| Mixins de clase | `transformar` y `encabezados` (SASS III) y `caja-centrada` (presentación del tema) |
| `@if`, `@else if` y `@else` | `aw-color`, `desde`, `aw-columnas`, las etiquetas y `$animaciones` |
| `@for` | `en-cascada` y la aparición en cascada al hacer scroll |
| `@each` | Con listas (proyectos del grid), con asignación múltiple (botones y etiquetas) y con mapas (colores, insignias, fuentes y columnas de los módulos) |
| `@while` | `aw-nombre-archivo`: cambia los espacios por guiones |
| Funciones propias | Con prefijo `aw-` (Addug Wenzel), como recomienda la teoría |
| Argumentos con nombre | `caja-centrada($display: inline-flex)`, `sombra-dura(12px, $color: "naranja")` |
| Funciones de Sass | Opacidad (`rgba`), números (`math.div`, `math.unit`), strings (`string.to-lower-case`, `string.index`, `string.slice`), listas (`list.nth`, `list.append`, `list.length`), mapas (`map.get`, `map.has-key`, `map.keys`, `map.values`) e introspección (`meta.type-of`) |
| Compilación | Expandida y comprimida, con mapa `.map`, `--watch`, `--no-source-map` y `--silence-deprecation` (scripts de `package.json`) |
| SassDoc | Comentarios `///` con `@group`, `@parameter`, `@return`, `@content`, `@throw`, `@require`, `@example` y `@type`. Documentación en `sassdoc/` |
| Gulp | `gulpfile.js`: `borrar` y después, en paralelo, `build_css`, `build_min` y `build_docs`. También `vigilar` |

## Créditos

- Fuentes: Big Shoulders Display y Atkinson Hyperlegible (Google Fonts, licencia SIL Open Font License).
- Iconos: Font Awesome Free (CC BY 4.0).
- Favicono: diseño propio.
- Fotos del centro y logotipo del IES Tetuán de las Victorias. Mapa: Google Maps.
