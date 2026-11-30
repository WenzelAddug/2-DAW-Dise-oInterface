# Tarea 4 - Instalar Sass

Tarea opcional del tema 2.1 (Preprocesadores) de Diseño de Interfaces Web: instalar Sass por línea de comandos en una máquina virtual Linux, hacer una prueba y exportar la máquina a OVA.

## Archivos

- [`prueba-sass/`](prueba-sass): la página de prueba. El código Sass está en `SASS/` y los parciales en `SASS/componentes/`.
- [`prueba-sass.zip`](prueba-sass.zip): la misma carpeta comprimida, para descargarla en la máquina virtual con `wget`.

## Cómo probarlo

Con Sass instalado (`sass --version`), dentro de la carpeta `prueba-sass`:

```bash
sass SASS/estilos.scss CSS/estilos.css
```

Después se abre `index.html` en el navegador.

## Qué se trabaja

- Variables, anidación, `&` y propiedades anidadas.
- Parciales con `@use`, `@media`, `@extend` y `@debug`.
- Mixins con y sin parámetros.
- `@if`, `@each` y `@for`.
- Una función propia con `@function`.
