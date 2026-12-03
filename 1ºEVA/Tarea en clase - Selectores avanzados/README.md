# Tarea en clase - Selectores avanzados

Práctica 1 de selectores avanzados, hecha en clase. Hay que dar estilo a la página solo con selectores avanzados, sin clases ni ids.

## Archivos

- [`Practica1_SelectoresAvanzados_Wenzel.html`](Practica1_SelectoresAvanzados_Wenzel.html): la página con las reglas CSS.
- [`Practica1_SelectoresAvanzados_Wenzel.docx`](Practica1_SelectoresAvanzados_Wenzel.docx): el enunciado con las reglas y la explicación.
- `img/`: captura del resultado.

## Reglas usadas

```css
h1 + h2 { color: blue; }
h1::first-letter { font-size: 32px; color: orangered; }
p:last-child { color: green; font-weight: bold; }
div > p { font-style: italic; }
```

## Resultado

![Resultado](img/resultado.png)
