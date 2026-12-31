---
title: "Salpicaduras de pintura"
description: "Salpicaduras de pintura locas y coloridas en tu navegador con Paper.js"
lang: "es-419"
source: "https://workshops.hackclub.com/splatter_paint/es-xl/"
authors:
  - { name: "MatthewStanciu", github: "MatthewStanciu" }
  - { name: "J-cordz", github: "J-cordz" }
---

**Advertencia: el siguiente taller incluye colores destellantes y no se recomienda para personas con antecedentes de epilepsia.**

Uno de los mitos más comunes sobre la codificación entre las personas que están aprendiendo a programar por primera vez es que consiste principalmente en sentarse en una habitación oscura todo el día escribiendo ~Algoritmos~ en una ventana de terminal negra con texto verde, resolviendo ecuaciones matemáticas complejas y en general, ser un genio. Vas a aplastar este mito en este taller haciendo  salpicaduras de pintura locas y coloridas directamente en tu navegador web, en solo 20 minutos.

![Patrones de colores de puntos y líneas en un lienzo](https://cdn.hackclub.com/019c5ac3-fa87-7edc-a0e5-93df14920e14/final-demo.png)

## Empezando

Sigue las instrucciones para [preparar una página web](/docs/place-to-code/#a-web-page) y usa la plantilla con `index.html`, `style.css` y `script.js`. Si trabajas en tu computadora, abre la página con **Live Server**. Al abrir `index.html` con doble clic, el navegador puede impedir que Paper.js cargue `script.js`.

Vamos a utilizar una biblioteca llamada [Paper.js](https://paperjs.org), lo que facilita la creación de efectos visuales geniales en un [canvas HTML](https://www.w3schools.com/html/html5_canvas.asp).

Para importar una biblioteca de JavaScript en HTML, usamos la etiqueta `<script>`  e incluir un enlace a la biblioteca que queremos importar. Para Paper.js, esto se ve así:

```html
<script src="https://unpkg.com/paper@0.11.5/dist/paper-full.min.js"></script>
```

Agrega una etiqueta de script que importe Paper.js en algún lugar del `<head>`. Luego, directamente debajo, agrega lo siguiente:

```html
<script
  type="text/paperscript"
  canvas="splatterPaint"
  src="script.js"
></script>
```

Repasemos lo que hace cada atributo de esta etiqueta:

1. `type="text/paperscript"` le dice a Paper.js que el código en el script es código de Paper.js
2. `canvas="splatterPaint"` hace referencia al ID del lienzo HTML en el que operará Paper.js (aún no hemos creado este lienzo, pero lo haremos en un segundo)
3. `src="script.js"` significa que el contenido de este script se encuentra en tu archivo `script.js`

En el `<body>`, reemplaza la etiqueta que carga `script.js` por el lienzo. Así solo Paper.js ejecutará el archivo. Revisa que el identificador del lienzo coincida con el atributo `canvas` y que `style.css` siga conectado.

```html title="index.html"
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Salpicaduras de pintura</title>
    <link rel="stylesheet" href="style.css" />
    <script src="https://unpkg.com/paper@0.11.5/dist/paper-full.min.js"></script>
    <script
      type="text/paperscript"
      canvas="splatterPaint"
      src="script.js"
    ></script>
  </head>
  <body>
    <canvas id="splatterPaint"></canvas>
  </body>
</html>
```

## Dibujando algunos círculos

Ahora que importamos Paper.js con éxito y creamos un lienzo en el que trabajar, es hora de escribir el código JavaScript que creará nuestra salpicadura de pintura.

Escribamos una función que dibuje un círculo en la posición del cursor cada vez que se mueve el mouse.

Navega hasta tu archivo `script.js` y crea una función llamada `onMouseMove`:

```js
function onMouseMove(event) {}
```

Paper.js llama a `onMouseMove` cuando mueves el mouse sobre el lienzo. El parámetro `event` es un [ToolEvent](https://paperjs.org/reference/toolevent/). Su propiedad `middlePoint` es el punto medio entre la posición anterior y la actual del cursor.

¡Es hora de dibujar nuestro círculo! Dentro de la función que acabas de crear, agrega este fragmento de código, que crea un círculo en el cursor del mouse con un radio de 10px:

```js
var path = new Path.Circle({
  center: event.middlePoint,
  radius: 10
})
```

Si actualizas la página ahora y mueves el mouse, verás... nada. De hecho, estás dibujando círculos, pero los círculos son actualmente transparentes. Entonces, démosles un poco de color. Debajo del fragmento de código anterior, aún en la función `onMouseMove`, añade:

```js
path.fillColor = {
  hue: 0,
  saturation: 1,
  brightness: 1
}
```

Ahora mismo, todo tu archivo `script.js`  debería verse así:

```js
function onMouseMove(event) {
  var path = new Path.Circle({
    center: event.middlePoint,
    radius: 10
  })
  path.fillColor = {
    hue: 0,
    saturation: 1,
    brightness: 1
  }
}
```

Paper.js acepta varios formatos de color. Aquí usamos HSB. El tono se mide en grados sobre una rueda de colores. Tanto 0° como 360° representan el rojo.

![Rueda de color en la que a cada color se le asigna un valor de grado](https://cdn.hackclub.com/01a28ff1-54f4-74a1-9baf-1ef6fff59783/0hsb-color-wheel.png)

(Si estás interesado en obtener más información sobre el sistema de color HSB, consulta [esta fantástica explicación](https://learnui.design/blog/the-hsb-color-system-practicioners-primer.html))

Con esto en mente, intenta actualizar la página ahora. Porque pusiste el `hue` en 0, ¡ahora estás dibujando círculos rojos! Pero tus círculos solo aparecen en la esquina superior izquierda de la pantalla. Esto se debe a que el ancho y la altura de su lienzo están configurados actualmente en los valores predeterminados del navegador. (300px por 150px).

Hagamos que tu lienzo ocupe toda la pantalla. En tu archivo `style.css`, agrega lo siguiente:

```css
canvas {
  display: block;
  width: 100%;
  height: 100%;
}
```

Actualiza la página.

Casi llegamos. El CSS que acabas de escribir establece el ancho y la altura del lienzo al 100% del elemento principal. En tu archivo `index.html` , `<body>` es el elemento padre del `<canvas>` porque creaste el lienzo entre las etiquetas `<body>`.
`<body>` es actualmente tan grande como su propio elemento padre, `<html>`, que no ocupa la pantalla del todo. Con esto en mente, agrega lo siguiente a tu archivo CSS:

```css
html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
}
```

Esto establece el ancho y alto del cuerpo al ancho y alto de tu pantalla y elimina cualquier espacio adicional entre el borde de la pantalla y el cuerpo.

Solo para recapitular: todo tu archivo CSS ahora debería verse así:

```css
html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
}
canvas {
  display: block;
  width: 100%;
  height: 100%;
}
```

Si actualizas la página, deberías notar que tus círculos rojos ahora están llenando toda la pantalla. Woohoo!

![Patrón aleatorio formado por círculos rojos](https://cdn.hackclub.com/019c5ac3-f88b-7045-b926-e2da30aa32bd/red-circles.jpg)

## Haciendo salpicaduras

Estamos llegando a alguna parte, pero esto todavía no se ve muy salpicado.

![Pintura colorida salpicada al azar sobre un lienzo](https://cdn.hackclub.com/019c5ac3-f885-7b34-8076-3a8b3e01c654/real-splatter-paint.jpg)

Parte de lo que hace que la salpicadura de pintura sea tan divertida de crear y mirar es la caótica aleatoriedad de todo en el lienzo. Por lo tanto, si deseas que tu sitio web esté lo más cerca posible de la salpicadura de pintura, la mejor manera de hacerlo es introducir algo de aleatoriedad.

Cambia el radio de tus círculos de `10` a `Math.round(Math.random() * 25) + 5`. Esto hace que el radio sea un número aleatorio entre 5 y 30. Luego actualiza la página.

![Círculos con radios grandes que forman un patrón aleatorio sobre un lienzo.](https://cdn.hackclub.com/019c5ac3-f84a-796c-9abf-7d25fc959915/random-radius.jpg)

No está mal, pero se siente un poco aplastado, ¿no? Tal vez podamos hacer que cada círculo sea único haciéndolo de un color diferente al anterior. Intenta cambiar el tono de `0` a `event.count * 3`. Actualiza la página y mira lo que sucede.

![Surtido arcoiris de círculos de varios tamaños sobre un lienzo](https://cdn.hackclub.com/019c5ac3-f858-73b2-92b3-d7407247ff79/rainbow-colors.jpg)

Cada vez que se ejecuta `onMouseMove`, `event.count` aumenta en uno. Al multiplicarlo por 3, el tono avanza 3° en cada paso. Así queda `script.js`.

```js
function onMouseMove(event) {
  var path = new Path.Circle({
    center: event.middlePoint,
    radius: Math.round(Math.random() * 25) + 5
  })
  path.fillColor = {
    hue: event.count * 3,
    saturation: 1,
    brightness: 1
  }
}
```

Enhorabuena, ahora puedes esparcir círculos de colores por toda la pantalla. Si usas un editor en línea, abre la vista previa en una nueva pestaña y disfruta de un lienzo más grande en el que volverse loco.

## Hacking

Tu viaje está lejos de terminar. Hay un sinfín de direcciones en las que puedes llevar este proyecto. Aquí hay algunas sugerencias.

1. Si deseas aumentar la distancia entre cada círculo, puedes agregar `tool.fixedDistance = SOME_NUMBER` al principio de tu archivo `script.js` . Esto activará el evento después de que el cursor se haya movido en cada `SOME_NUMBER`px en lugar de cada vez que se mueva el mouse. Puedes configurarlo en un número fijo, ¡o puedes hacerlo aleatorio!
2. Si encuentras que el arcoíris es demasiado predecible, puede establecer el tono en un número aleatorio entre 0 y 360 (recuerde, esto cubre todos los colores en el sistema HSB).
3. ¿Quién dice que tu lienzo tiene que ser blanco? Intenta configurar el color de fondo de tu sitio web en algo personalizado: tu color favorito, una imagen o incluso un [gradiente](https://developer.mozilla.org/en-US/docs/Web/CSS/linear-gradient)—y/o cámbialo cada vez que se crea un nuevo círculo.
4. ¿Quién dice que tienes que dibujar círculos? Intenta dibujar una mezcla aleatoria de círculos, óvalos de longitudes y anchos aleatorios y otras formas.
5. La aleatoriedad es divertida, pero la aleatoriedad controlada es aún más divertida. Echa un vistazo a los [documentos de Paper.js sobre eventos de mouse](https://paperjs.org/reference/toolevent/). ¿Cómo se pueden utilizar las propiedades de ToolEvent para jugar con el radio? (esto es lo que se me ocurrió: intenta establecer el radio a `event.delta.length` y ve qué sucede)
6. Si deseas lastimarte los ojos y los oídos, intenta usar la librería [Tone.js](https://tonejs.github.io) para reproducir un sonido de sintetizador de una frecuencia aleatoria cada vez que se crea un nuevo círculo.

Ahora, tu tarea es pasar el resto de la reunión haciendo que este proyecto sea increíblemente genial y totalmente único.
