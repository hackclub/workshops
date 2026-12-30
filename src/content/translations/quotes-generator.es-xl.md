---
title: "Generador de frases"
description: "Construye un generador de frases aleatorias con React"
lang: "es-419"
source: "https://workshops.hackclub.com/quotes_generator/es-xl/"
authors:
  - { name: "faisalsayed10", github: "faisalsayed10" }
  - { name: "davidballezaa", github: "davidballezaa" }
---

En este taller, construiremos un generador de frases aleatorias usando una API en React. Al terminar, habrás aprendido cómo manejar APIs en React, al igual que conceptos interesantes como los Hooks de React.

![Generador de frases](https://cdn.hackclub.com/019c5a99-5461-7f48-809c-6cfb496c3db7/ej0.png)

## Parte 1: Prerrequisitos 

Te servirán los conceptos básicos de [React](https://es.react.dev/learn), como componentes y props.

## Parte 2: Setup

Abre la [plantilla de React en Vite](https://vite.new/react). En `src/main.jsx` elimina la importación de `./index.css`. Crea `src/styles.css` con estos estilos.

```css title="src/styles.css"
body { margin: 0; font-family: system-ui, sans-serif; background: #f4f5f8; }
.App { max-width: 34rem; margin: 10vh auto; padding: 2rem; text-align: center; }
.App p { font-size: 1.4rem; }
button { background: #b52344; color: white; border: 0; padding: 1rem; cursor: pointer; }
```

## Parte 3: Construyendo el proyecto 

### 1) Inspeccionando la plantilla de inicio

`src/main.jsx` muestra el componente `App` en la página. Reemplaza el contenido de `src/App.jsx` con este ejemplo.

```jsx
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <p>Hola Mundo</p>
    </div>
  );
}
```

Este código renderiza `Hola Mundo` en tu navegador.

Ahora que conocemos nuestro código, ¡llegó el momento de empezar!

### 2) La Interfaz de Usuario (UI)

Conserva la importación de los estilos y sustituye la función `App` por esta versión.

```jsx
export default function App() {
  return (
    <div className="App">
      <h1 className="title">Generador de Frases</h1>
      <p className="quotes">Esto es una frase</p>
      <p className="author">- nombre de autor</p>
      <button className="button">Nueva Frase</button>
    </div>
  );
}
```

Construimos una UI para nuestro proyecto y todo se explica por sí mismo. El `button` no funciona aún y tampoco hemos hecho ninguna `API call`. Así que empecemos a añadir las funcionalidades principales.

Así se debe ver la vista previa:

![Pestaña de vista previa](https://cdn.hackclub.com/019c5a99-2a9e-763f-ba1f-379450033b23/ej1.png)

### 3) Cómo obtener las frases

Abre [la API de DummyJSON](https://dummyjson.com/quotes). La propiedad `quotes` contiene una lista. Cada objeto tiene dos campos que nos interesan, `quote` para la frase y `author` para el nombre de quien la dijo.

Reemplaza las importaciones de `src/App.jsx` por estas y define la dirección de la API arriba de `App`.

```jsx
import { useEffect, useState } from "react";
import "./styles.css";

const url = "https://dummyjson.com/quotes";
```

¿Cómo elegimos una frase al azar? `Math.random()` devuelve un número entre 0 y 1, sin incluir el 1. Lo multiplicamos por el largo de la lista y redondeamos hacia abajo con `Math.floor`. Así, si hay cinco frases, solo podemos obtener los índices del 0 al 4.

Agrega estas dos funciones antes de `App`. Al pasar la lista como argumento, `elegir` puede consultar su longitud. Si la lista está vacía o la solicitud falla, lanzamos un error.

```jsx
function elegir(lista) {
  if (!lista.length) throw new Error("Lista vacía");
  const i = Math.floor(Math.random() * lista.length);
  return lista[i];
}

async function obtenerFrase() {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const datos = await res.json();
  return elegir(datos.quotes);
}
```

El primer `await` espera la respuesta de `fetch` y el segundo convierte el cuerpo JSON en un objeto de JavaScript. Para ver qué llegó, agrega `console.log(datos.quotes)` justo antes de `return elegir(datos.quotes)` y abre la consola al terminar el siguiente paso.

### 4) Cómo actualizar la pantalla

Dentro de `App`, antes de `return`, agrega el estado y la función que lo actualiza. Con `try` y `catch` podemos mostrar un mensaje si la descarga falla. [`useEffect`](https://es.react.dev/reference/react/useEffect) pide la primera frase cuando aparece el componente. El arreglo vacío evita repetir la consulta después de cada actualización.

```jsx
  const [frase, setFrase] = useState({ quote: "Cargando…" });

  async function actualizar() {
    try {
      setFrase(await obtenerFrase());
    } catch {
      setFrase({ quote: "No se pudieron cargar las frases. Intenta de nuevo." });
    }
  }

  useEffect(() => {
    actualizar();
  }, []);
```

Reemplaza el `return` de `App` por el siguiente bloque. El texto cambia cuando llamamos a `setFrase`. Si falta el nombre, `||` nos permite mostrar “Anónimo”. El botón recibe `actualizar` sin paréntesis para que React la llame al hacer clic.

```jsx
  return (
    <div className="App">
      <h1 className="title">Generador de frases</h1>
      <p className="quotes">{frase.quote}</p>
      <p className="author">{frase.author || "Anónimo"}</p>
      <button className="button" onClick={actualizar}>Nueva frase</button>
    </div>
  );
```

<details>
<summary>Código completo de src/App.jsx</summary>

```jsx
import { useEffect, useState } from "react";
import "./styles.css";

const url = "https://dummyjson.com/quotes";

function elegir(lista) {
  if (!lista.length) throw new Error("Lista vacía");
  const i = Math.floor(Math.random() * lista.length);
  return lista[i];
}

async function obtenerFrase() {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const datos = await res.json();
  return elegir(datos.quotes);
}

export default function App() {
  const [frase, setFrase] = useState({ quote: "Cargando…" });

  async function actualizar() {
    try {
      setFrase(await obtenerFrase());
    } catch {
      setFrase({ quote: "No se pudieron cargar las frases. Intenta de nuevo." });
    }
  }

  useEffect(() => {
    actualizar();
  }, []);

  return (
    <div className="App">
      <h1 className="title">Generador de frases</h1>
      <p className="quotes">{frase.quote}</p>
      <p className="author">{frase.author || "Anónimo"}</p>
      <button className="button" onClick={actualizar}>Nueva frase</button>
    </div>
  );
}
```

</details>

Así es como se ve nuestro proyecto:
![Producto final](https://cdn.hackclub.com/019c258d-7ad1-78b5-a06d-c3fe5cd4370f/0final_preview.gif)

¡Acabamos! Aprendimos cómo manejar APIs en React y construimos un simple pero increíble generador de frases aleatorias.

![Celebración](https://cdn.hackclub.com/01a2b48f-dc36-72ca-92b9-4c2fc7342573/giphy.gif)

## Parte 4: El Final 

Recarga la página y pulsa **Nueva frase** varias veces. Una frase puede repetirse, ¡es un sorteo! Como prueba, cambia un momento la ruta `/quotes` por `/ruta-inexistente`. ¿Aparece el mensaje de error? Restablece la dirección antes de seguir.

1. Muestra tres frases a la vez.
2. Agrega un botón para volver a la frase anterior.
3. Prueba con una lista de frases que escriba tu club.
