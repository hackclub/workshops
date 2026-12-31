---
title: "Clicker Game"
description: "¡Construye tu propio clicker game usando React!"
lang: "es-419"
source: "https://workshops.hackclub.com/clicker_game/es-xl/"
authors:
  - { name: "jasonappah", github: "jasonappah" }
  - { name: "davidballezaa", github: "davidballezaa" }
---

En este taller, ¡construiremos un clicker game! Al finalizar, tendrás un juego como este y aprenderás React en el camino.

![Captura de pantalla de una página con fondo rojo y un número en el centro](https://cdn.hackclub.com/019c258d-94a1-7cff-bd6a-a2ffb8345271/0clicker.gif)

## Empezando

Abre la [plantilla de React en Vite](https://vite.new/react) en tu navegador. En `src/main.jsx` quita la importación de `./index.css`. Reemplaza el contenido de `src/App.css` por estos estilos.

```css
body { margin: 0; }
.App {
  min-height: 100vh;
  display: grid;
  place-content: center;
  text-align: center;
  color: white;
  background: #ec3750;
  user-select: none;
}
```

En `src/App.jsx`, reemplaza el ejemplo de Vite por este componente.

```jsx
import './App.css'

export default function App() {
  return <div className="App"><h4>¡Da clic en donde sea!</h4></div>
}
```

Si ves una pantalla roja con texto blanco en el centro, ¡estás listo para continuar! Por ahora, nuestro juego no hace demasiado - si le damos clic a la pantalla o presionamos cualquier tecla, no pasa nada.

## ¡Continuando!

`src/main.jsx` se encarga de mostrar nuestro componente en la página. En `src/App.jsx`, conserva la importación de `App.css` y reemplaza la función `App` por esta versión. Vamos a contar los clics con una variable llamada `count`.

```jsx
export default function App() {
    // variable para contar clics
    let count = 0;
    return (
        <div onClick={() => {
            count++ // usa el operador de incremento para aumentar uno a nuestra variable count
            console.log(count) // imprime la cuenta actual a la consola del navegador
        }} className="App">
            <h4>¡Da clic en donde sea! Presiona cualquier tecla para resetear.</h4>
        </div>
    );
}
```

Probemos lo que hemos hecho hasta ahora. Abre tu aplicación en una nueva pestaña, da clic derecho en la pantalla, selecciona "Inspeccionar" y luego ve a la consola. Ahora, ¡deberías ver que la variable `count` se imprime cada que damos clic en la pantalla!

Estamos progresando, pero ahora necesitamos averiguar cómo hacer que nuestra variable se vea en nuestra página. Agreguemos un elemento `<h1>` para mostrar nuestra cuenta. Inserta esta línea encima de la etiqueta `<h4>`:

```jsx
<h1>Cuenta va aquí</h1>
```

Ya tenemos nuestra etiqueta `<h1>`, así que lo único que tenemos que hacer es colocar la variable `count` dentro de ella, así:

```jsx
<h1>{count}</h1>
```

Ahora todo debería de funcionar... ¿o no? Intenta y mira lo que pasa.

![Un video mostrando números siendo impresos en la consola del navegador cada que damos clic, sin que se actualice la página](https://cdn.hackclub.com/019c258b-41a6-70b0-a471-9d85a024b13f/0screen_recording_2020-11-20_at_10.04.52_pm.gif)

El contador cambia en la consola, pero React no vuelve a dibujar la página al cambiar una variable local. Para eso usamos [`useState`](https://es.react.dev/reference/react/useState). Este hook devuelve el valor que vemos en el renderizado actual y una función para pedirle a React que lo cambie en el siguiente.

Prueba este ejemplo en `src/App.jsx`. ¿Qué color aparece en la consola al hacer clic por primera vez? Después, deshaz los cambios para volver al contador.

<details>

<summary>Otro ejemplo del Hook de React</summary>

```jsx
import { useState } from 'react';
import './App.css';

// Aquí estamos creando un componente. 
function App() {
    // Aquí definimos una variable de estado llamada bgColor y le establecemos el valor de green.
    // También establecemos la función setColor, que podemos usar para editar a la variable bgColor.
    const [bgColor, setColor] = useState("green")

    console.log(bgColor) // Primero "green". Al volver a renderizar, "blue".

    return (
        <div className="App">
            {/* Esto es un elemento <h1> que usa nuestra variable de estado, bgColor, para establecer su color de fondo. */}
            <h1 style={{ backgroundColor: bgColor }}>Texto cualquiera.</h1>


            <button onClick={() => {
                setColor("blue")
                console.log(bgColor) // En el primer clic todavía dice "green".
            }}>¡Cambia el color a azul!</button>
        </div>
    )

}

export default App;
```

</details>

Volvamos al contador. Agrega esta importación al principio de `src/App.jsx`.

```jsx
import { useEffect, useState } from 'react'
```

Al inicio de nuestro componente `App()`, antes del `return`, reemplaza esto...

```jsx
let count = 0;
```

con esto:

```jsx
const [count, setCount] = useState(0)
```

Ahora `count` guarda la cuenta del renderizado actual. Cuando llamamos a `setCount`, React prepara el siguiente. Reemplaza el `div` completo dentro del `return` por este bloque. Al pasarle una función a `setCount`, sumamos uno al último valor de la cuenta en cada clic.

```jsx
<div onClick={() => setCount(actual => actual + 1)} className="App">
    <h1>{count}</h1>
    <h4>¡Haz clic en cualquier parte! Presiona una tecla para volver a cero.</h4>
</div>
```

¡Ahora veamos si todo funciona!

![Un video mostrando una página con un número siendo incrementado por cada clic](https://cdn.hackclub.com/019c258b-42e1-767f-9107-122bf95bf9dc/0screen_recording_2020-11-24_at_5.40.24_pm.gif)

¿Y si queremos reiniciar el contador? Agrega este efecto justo después de `useState` y antes del `return`.

```jsx
useEffect(() => {
    const reiniciar = () => setCount(0)
    document.addEventListener("keydown", reiniciar)
    return () => document.removeEventListener("keydown", reiniciar)
}, [])
```

El efecto escucha el teclado mientras se muestra el componente. La función que devuelve quita el manejador cuando deja de mostrarse. Con `[]` evitamos agregar otro manejador en cada clic.

Haz clic varias veces en el juego y presiona una tecla sin salir de la vista previa. ¡La cuenta debería volver a cero!

## Yyyyy... ¡Acabamos!

¡Hurra! ¡Todo funciona! Aquí hay algunas ideas que puedes usar para cambiar tu juego:

- Cambia el color de fondo cada que des clic o cuando llegues a cierto puntaje (pista: ¡mira el ejemplo de arriba!)
- Agrega sonidos cada que des clic (checa el [hook `use-sound` aquí](https://github.com/joshwcomeau/use-sound))
- Crea una [calculadora de clics por segundo (CPS)](https://cpstest.org/)
- Edita `App.css` para cambiar completamente el estilo y darle a tu juego una temática, como [este juego de cookie clicker](https://orteil.dashnet.org/cookieclicker/)
