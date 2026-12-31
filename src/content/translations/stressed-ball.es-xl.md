---
title: "Taller invertido: Bola estresada"
description: "aprender a programar como los verdaderos programadores, buscando todo"
lang: "es-419"
source: "https://workshops.hackclub.com/stressed_ball/es-xl/"
authors:
  - { name: "leomcelroy", github: "leomcelroy" }
---

Hoy vamos a intentar hacer esta bolita estresada.

<video 
       src="https://user-images.githubusercontent.com/27078897/140573691-491e7111-41e6-4c84-a0f9-d5eb405478ce.mov"
       width="80%" controls>
</video>

Es un pequeño círculo de colores que se mueve por la pantalla.

Lo que va a ser un poco diferente es que yo **no** voy a decirte cómo hacerlo. Lo vas a descubrir por ti mismo. Este taller será quizás un poco desafiante, si terminas haciendo algo diferente a la bola, está totalmente bien. Sólo trata de desafiarte a ti mismo haciendo que tu dibujo se mueva, crezca, rebote, etc. La pelota es sólo un ejemplo para conseguir nuestro objetivo.

Si tienes problemas para resolver algo, pregunta también a la gente que te rodea. Intenta resolver las cosas juntos.

## Plantilla

Pega este bloque en el [editor en vivo](https://hackclub.github.io/live-editor/) o guárdalo como `index.html` y ábrelo en tu navegador. Deberías ver un lienzo en blanco.

```html
<style>
  body {
    margin: 0px;
  }

  #root {
    display: grid;
    place-content: center;
    background: coral;
    height: 100vh;
    width: 100vw;
    overflow: hidden;
  }
</style>

<div id="root">
  <canvas width="300" height="300"></canvas>
</div>

<script type="module">
  function resize() {
    const container = document.querySelector("#root");
    const c = document.querySelector("canvas");
    c.width = container.clientWidth;
    c.height = container.clientHeight;
  }

  resize();

  const canvas = document.querySelector("canvas");
  const ctx = canvas.getContext("2d");

  const w = canvas.width;
  const h = canvas.height;
	
  // COMIENZA TU CÓDIGO

  // VARIABLES AQUÍ

  function draw() {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, w, h);

    // DIBUJA EL CIRCULO AQUÍ (3 lineas)

    // COLOR DEL CIRCULO AQUÍ (2 lineas)

    // CAMBIA LAS VARIABLES AQUÍ

  }

  // FINAL DE TU CÓDIGO

  setInterval(draw, 10);
</script>
```

Para ayudarte a avanzar te daré algunos objetivos que desglosan el proyecto, y mencionaré algunas cosas que te serán útiles en tus búsquedas. Google (y StackOverflow.com) serán tus mejores amigos durante este taller.

**Tips:**

- **Busca fragmentos de código cortos.** Es mejor encontrar algo que se pueda copiar, ejecutar y luego entender en lugar de leer sobre sus especificaciones.
- **Explica tu idea en voz alta.** ¿Qué tendría que hacer el círculo en cada cuadro?
- **Usa las herramientas del navegador.** Haz clic derecho en la página, selecciona **Inspeccionar** y abre la pestaña **Consola** para ver los errores.
- **Juega con el código.** Cambia un número a la vez y observa el resultado.
- **Pregunta en internet** A continuación, encontrarás una serie de sugerencias para las preguntas. Estas sugerencias están `escritas así`, prueba a buscarlas en Google.

## Puntos de referencia

### Dibuja un círculo

![Contorno del círculo](https://cdn.hackclub.com/019c5ac0-07ad-79af-b6a3-6c96b487681c/screen_shot_2021-11-02_at_12.21.50_pm.png)

Cuando tengas tu círculo en la pantalla, intenta descifrar qué hace el código para crearlo. En JavaScript, llamar una función tiene el siguiente aspecto: `nombreDeLaFunción(argumento0, argumento1)`. Puede haber cualquier cantidad de argumentos. Cuando dibujes el círculo, intenta averiguar qué significan los diferentes argumentos.

**Preguntas**

- `¿Cómo puedo dibujar un círculo con el Canvas en javascript?`
- `Ejemplos de beginPath() y stroke() en el Canvas`

### Colorea tu círculo

![Círculo coloreado](https://cdn.hackclub.com/019c5ac4-1eba-7f22-987e-df01707e97fc/screen_shot_2021-11-02_at_12.23.35_pm.png)

Hay muchas formas de representar colores en código, como: 

- hex (`#ff4455`)
- rgb (`rgb(100, 200, 30)`)
- hsl (`hsl(34, 23%, 43%)`)
- algunas palabras (`orange`,`green`,`blue`)

Su color probablemente estará en una [cadena de texto](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String), escrita como:

- `"red"`

**Preguntas**

- `¿Cómo rellenar una forma en el Canvas usando JavaScript?`
- `¿Cómo establecer un estilo de relleno en el canvas usando JavaScript?`
- `¿Cómo colorear una figura en el Canvas usando JavaScript?`

### Mueve tu círculo

<video 
       src="https://user-images.githubusercontent.com/27078897/140573485-cab505f7-cd00-4076-8322-152b70285170.mov"
       width="80%" controls>
</video>

Querrás usar variables, como esta:

- `let y = 10;`

**Preguntas**

- `¿Cómo puedo incrementar el valor de una variable en JavaScript?`
- `¿Cuál es la diferencia entre declarar y asignar una variable en JavaScript?`

### Haz que la pelota rebote

¿Cómo harías para que el círculo vuelva a la pantalla? Compara este movimiento…

<video 
       src="https://user-images.githubusercontent.com/27078897/140573529-2d6162e7-d1ad-44e4-8e7b-768d92282258.mov"
       width="80%" controls>
</video>

…con este…

<video 
       src="https://user-images.githubusercontent.com/27078897/140573601-f42c7904-df40-4733-9b95-c7b38d3ca5c2.mov"
       width="80%" controls>
</video>

…o con este otro.

<video 
       src="https://user-images.githubusercontent.com/27078897/140573643-b69d0b8f-4bfd-455d-9289-1bbe74cb3f9d.mov"
       width="80%" controls>
</video>

**Preguntas**

- `¿Qué valores corresponden a la izquierda, derecha, arriba y abajo de la pantalla?`
- `¿Cómo controlamos la dirección del movimiento?`
- `¿Cómo utilizar los condicionales en JavaScript?`
- `¿Cómo utilizar el operador de resto (%) en JavaScript?`

### Arréglalo

<video 
       src="https://user-images.githubusercontent.com/27078897/140573691-491e7111-41e6-4c84-a0f9-d5eb405478ce.mov"
       width="80%" controls>
</video>

Añade algo de aleatoriedad a las coordenadas `x` e `y`

- `¿Cómo puedo generar un número aleatorio en JavaScript?`

Para cambiar el color según la posición, prueba usar `x` como el tono de un color HSL. ¿Qué pasa si multiplicas `x` por dos?

<details>
<summary>Una pista si te trabaste o si diriges el taller</summary>

Reemplaza el bloque entre los comentarios `COMIENZA TU CÓDIGO` y `FINAL DE TU CÓDIGO`. Conserva la llamada a `setInterval` que viene después.

```js
const radio = 20
let x = w / 2, y = h / 2
let dx = 3, dy = 2

function draw() {
  ctx.fillStyle = "white"
  ctx.fillRect(0, 0, w, h)
  ctx.beginPath()
  ctx.arc(x, y, radio, 0, 2 * Math.PI)
  ctx.fillStyle = `hsl(${x}, 80%, 55%)`
  ctx.fill()

  if (x + dx < radio || x + dx > w - radio) dx = -dx
  if (y + dy < radio || y + dy > h - radio) dy = -dy
  x += dx
  y += dy
}
```

Las variables están fuera de `draw` para que conserven su valor entre cuadros. Antes de mover la pelota, comprobamos si el siguiente paso la sacaría del lienzo. Al invertir el signo de la velocidad, la pelota rebota. ¿Por qué hay que tener en cuenta el radio?

</details>

## Compartir

Reserva los últimos 15 minutos para mostrar las creaciones. Pídele a cada pareja que cambie una variable en vivo y deje que el grupo adivine qué pasará. Pueden compartir el archivo `index.html` para seguir jugando con el código.
