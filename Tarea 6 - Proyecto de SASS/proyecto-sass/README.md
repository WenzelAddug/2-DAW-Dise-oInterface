# Proyecto de SASS: Mi instituto con Sass

Proyecto de SASS de Diseño de Interfaces Web (2º DAW). Autor: Wenzel Addug.

He usado mi prototipo del tema 1, **Mi instituto** (el prototipo en Figma y la web con HTML5 y CSS3), y he pasado su hoja de estilos a Sass. Las páginas son las mismas; solo he quitado las animaciones para que el código sea más sencillo.

## Cómo verlo

Abrir `index.html` en el navegador. El CSS ya está generado en `css/estilos.css`.

Para compilarlo otra vez:

```bash
sass --silence-deprecation=import scss/estilos.scss css/estilos.css
```

El `--silence-deprecation=import` quita el aviso de que `@import` está obsoleto en Dart Sass. También se puede compilar con la extensión Live Sass Compiler de VS Code, como en clase.

## Parciales

- `_variables.scss`: colores, fuentes, medidas y puntos de corte.
- `_mixins.scss`: la función `rem()` y los mixins.
- `_base.scss`: fuentes, estilos generales, textos y secciones.
- `_componentes.scss`: botones, etiquetas, insignias y tarjetas.
- `_cabecera-pie.scss`: cabecera, menú, migas de pan y pie.
- `_inicio.scss`, `_centro.scss` y `_estudios.scss`: uno para cada página.
- `_responsive.scss`: las media queries.

## Qué he usado de Sass

- Variables, comentarios y anidamiento, con `&` (`&:hover`, `&-nombre` y `.nivel-actual &`) y propiedades anidadas (`font: { ... }`).
- Parciales con `@import`.
- Mixins con parámetros, valores por defecto y `@content`: `pantalla`, `caja-centrada`, `sombra`, `transformar`, `boton-borde` y `linea`.
- Una función propia, `rem()`, con `math.div`.
- `@extend` con placeholders (`%columna`, `%fila`, `%texto-pequeno`...) y con clases (`.aprendizaje` hereda de `.razon`).
- `@if`, `@else if` y `@else` en el mixin `pantalla`.
- `@each` con una lista, con un mapa y con varias variables a la vez, `@for` para las columnas de los módulos y `@while` para las fuentes.
- Interpolación `#{}` en selectores, propiedades y rutas.
- Mapas y listas (`list.nth`), `rgba()` con variables, `@debug` y `@warn`.
