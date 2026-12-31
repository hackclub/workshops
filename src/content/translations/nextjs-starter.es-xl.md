---
title: "Comenzando con Next.js"
description: "Introducción a React & Next.js con un sitio de lista de compras"
lang: "es-419"
source: "https://workshops.hackclub.com/nextjs_starter/es-xl/"
authors:
  - { name: "lachlanjc", github: "lachlanjc" }
  - { name: "davidballezaa", github: "davidballezaa" }
---

¡Hola! Este taller es una introducción a [React.js](https://es.react.dev) usando [Next.js](https://nextjs.org). Asumimos que ya tienes familiaridad con HTML y JavaScript, al igual que con conceptos de programación como funciones, objetos, arrays y clases, pero deberías ser capaz de avanzar aunque no sea así. Si estás teniendo problemas, ¡siéntete con la libertad de preguntar en el [Slack de Hack Club](https://hackclub.com/community)!

Usaremos [funciones flecha](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/Arrow_functions) y [`const`](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/const). Si no las conoces, prueba los ejemplos y vuelve a esas referencias cuando tengas dudas.

## Introducción a React

HTML, como ya bien sabrás, es la manera en la que declaramos qué contenido habrá en tu página web. Hoy estamos dejando atrás a las páginas web y nos adentramos a la construcción de aplicaciones interactivas. Las páginas web tradicionales tienen HTML regular y luego usan JavaScript para modificar manualmente el HTML cada que los datos cambian. Imagina recibir un mensaje en Facebook: cuando hay un nuevo mensaje, el sitio lo inserta automáticamente en la feed sin la necesidad de recargar la página.

React es una biblioteca de JavaScript para crear interfaces. Antes de empezar, hay cuatro conceptos que nos van a servir.

- **JSX.** Algunos ingenieros idearon la manera de escribir HTML dentro de JavaScript. Suena loco, pero usa casi la misma sintaxis que el HTML regular (en el fondo es sintaxis elegante para funciones de JavaScript que crean elementos HTML). El JSX más simple: `<p>¡Hola!</p>`. También puedes usar JavaScript dentro de JSX. Por ejemplo, si tienes `const name = 'Zach Latta'` en tu archivo JS, puedes escribir `<h1>Bienvenido, {name}</h1>` y en tu página se mostrará `Bienvenido, Zach Latta` en un encabezado.
- **Componentes.** Son piezas reutilizables de la interfaz. Por ejemplo, puedes escribir una función `Articulo` que devuelva el título y el autor de una publicación en JSX.
- **Props.** Son los datos que le pasas a un componente para personalizarlo, como el título de un artículo.
- **Estado.** Es la información que recuerda un componente entre renderizados. Por ejemplo, una lista de compras puede recordar qué productos agregaste.

### Componentes

Ahora hagamos un componente más complejo, con varias props. Imagina que estás construyendo un sitio de noticias o un blog, por lo que necesitarás mostrar una serie de artículos con estilo consistente.

```jsx
const Articulo = ({ title, author }) => (
  <div>
    <h3>{title}</h3>
    <p>Por {author}</p>
  </div>
)
```

Ahora puedes usarlo así:

```jsx
<Articulo title="¡Hola Hack Club!" author="@lachlanjc" />
```

(En lugar de usar componentes uno a la vez como aquí, imagina descargar una lista de artículos y renderizar el componente Articulo por cada uno de ellos. Bueno, ¡así es como funcionan los sitios de noticias!)

Tip de JSX: cuando estás pasando un valor string (texto) como prop, puedes usar comillas como en HTML, pero si estás pasando JavaScript, usa llaves. Si nuestro artículo tuviera varios autores, pasaríamos un array:

```jsx
<Articulo title="¡Hola Hack Club!" author={['@lachlanjc', '@zachlatta'].join(', ')} />
```

[Aprende más sobre JSX en la documentación de React](https://es.react.dev/learn/writing-markup-with-jsx).

## Next.js

Hasta ahora, solo hemos estado hablando de React. [Next.js](https://nextjs.org) es un framework para hacer más fácil la construcción de sitios web basados en React. Se encarga de la configuración necesaria para el uso de múltiples páginas, empezar un servidor y de varias otras cuestiones complejas. [Un montón](https://nextjs.org/showcase/) de grandes compañías lo usan—incluso está presente en partes de GitHub.

Instala la versión LTS de [Node.js](https://nodejs.org/) y ejecuta estos comandos en una terminal.

```sh
npx create-next-app@latest lista-de-compras --js --app --no-src-dir --no-tailwind --use-npm --yes
cd lista-de-compras
npm run dev
```

Abre la dirección que aparece en la terminal. Deja el servidor en marcha y abre la carpeta `lista-de-compras` en tu editor. Le pedimos a [create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app) que use JavaScript y el App Router.

- `app/page.js` define la página de inicio, en `/`.
- `app/layout.js` contiene el documento HTML que comparten las páginas. Déjalo como está.
- `package.json` enumera los paquetes y comandos del proyecto.

### Creando tu primera página con Next.js

Reemplaza el contenido de `app/page.js` con este código. El componente que exportamos con `export default` es el que Next.js mostrará al abrir esta página.

```jsx
const Articulo = ({ title, author }) => (
  <div>
    <h3>{title}</h3>
    <p>Por {author}</p>
  </div>
)

export default function Inicio() {
  return (
  <main>
    <h1>Artículos</h1>
    <Articulo title="¡Hola Hack Club!" author="@zachlatta" />
    <Articulo title="Los talleres son cool" author="@lachlanjc" />
  </main>
  )
}
```

Oye, ¡mira eso! Prueba añadiendo los tuyos. Tu sitio se debería actualizar inmediatamente.

### Poner un link hacia una nueva página

Creemos una segunda página y agreguemos un link a ella.

En `app/page.js`, importa `Link` y coloca el enlace dentro de `<main>`. Así queda el archivo completo.

```js
import Link from 'next/link'

const Articulo = ({ title, author }) => (
  <div>
    <h3>{title}</h3>
    <p>Por {author}</p>
  </div>
)

export default function Inicio() {
  return (
  <main>
    <h1>Artículos</h1>
    <Articulo title="¡Hola Hack Club!" author="@zachlatta" />
    <Articulo title="Adiós Hack Club :(" author="@lachlanjc" />
    {/*¡Prueba añadiendo otro artículo!*/}
    <Link href="/shopping">Vamos de compras</Link>
  </main>
  )
}
```

`Link` genera el enlace y permite navegar a la ruta indicada en `href`.

### Construyendo un sitio de lista de compras

Crea una carpeta `shopping` dentro de `app` y, dentro de ella, el archivo `page.js`. Esa carpeta define la ruta `/shopping`.

En tu mente, imagina cómo se verá el HTML: (`ul` crea una lista con viñetas, por si no lo habías usado antes)

```html
<h1>Lista de Compras</h1>
<ul>
  <li>Manzanas</li>
  <li>Naranjas</li>
  <li>Peras</li>
  <li>Fresas</li>
</ul>
```

Podríamos escribir estos mismos elementos dentro del componente de la página.

Para evitar repetir `<li>`, guarda los productos en un arreglo y usa `map` para generar un elemento por producto. Escribe esto en `app/shopping/page.js`.

```js
const items = ['Manzanas', 'Naranjas', 'Peras', 'Fresas']

export default function Compras() {
  return (
  <main>
    <h1>Lista de Compras</h1>
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </main>
  )
}
```

Espera un momento. Acabas de hacer un gran cambio en la forma en que programas: pasaste de escribir directamente el código del sitio web, a _escribir el código para que el sitio web se genere por sí mismo_. Definiste los datos (en casi todas las apps “reales” obtendrías los datos de un servidor) y _cómo_ se deberían ver en tu sitio, pero tu sitio hizo todo el trabajo para el producto final.

Esto abre la puerta a sitios web drásticamente más poderosos e interesantes. Puedes obtener la temperatura actual desde un servicio de clima y hacer un componente para mostrarla. Puedes obtener titulares de noticias y mostrar una lista de artículos con imágenes. ¡Síííí!

### Añadiendo interactividad a la lista

¡Ahora vamos a agregar productos a la lista! Usaremos el estado de React para recordar lo que escribimos y responder cuando hagamos clic en el botón.

Las páginas del App Router empiezan como componentes de servidor. Para responder al teclado y a los clics en el navegador, escribe `'use client'` en la primera línea de `app/shopping/page.js` e importa `useState` justo debajo.

```js
'use client'

import { useState } from 'react'
```

Conserva esas líneas al principio del archivo y sustituye el resto con este ejemplo. Agregaremos un campo de texto y un botón.

```js
const items = ['Manzanas', 'Naranjas', 'Peras', 'Fresas']

export default function Compras() {
  return (
    <main>
      <h1>Lista de Compras</h1>
      <div>
        <input placeholder="Nuevo artículo" />
        <button>Agregar artículo</button>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  )
}
```

Conserva `'use client'` y la importación. Sustituye todo lo que sigue por este componente. Los dos estados guardan la lista y el texto que estás escribiendo.

```js
export default function Compras() {
  const [items, setItems] = useState(['Manzanas', 'Fresas'])
  const [newItem, setNewItem] = useState('')
  return (
    <main>
      <h1>Lista de Compras</h1>
      <div>
        <input placeholder="Nuevo artículo" />
        <button>Agregar artículo</button>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  )
}
```

Ahora conecta el campo y el botón al estado. Este es el contenido completo de `app/shopping/page.js`.

```js
'use client'

import { useState } from 'react'

export default function Compras() {
  const [items, setItems] = useState(['Manzanas', 'Fresas'])
  const [newItem, setNewItem] = useState('')
  const changeNewItem = (e) => setNewItem(e.target.value)
  const addItem = () => {
    const item = newItem.trim()
    if (!item || items.includes(item)) return
    setItems(list => [...list, item])
    setNewItem('')
  }
  return (
    <main>
      <h1>Lista de Compras</h1>
      <div>
        <input
          placeholder="Nuevo artículo"
          onChange={changeNewItem}
          value={newItem}
        />
        <button onClick={addItem}>Agregar artículo</button>
      </div>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  )
}
```

Veamos qué hace cada parte.

1. `items` es nuestro array de elementos en nuestra lista (que `items.map` muestra más abajo)
   - Lo que pasamos a `useState` es el valor que tiene nuestra variable antes que el usuario haga algo (estado inicial).
   - `setItems` le pide a React que muestre la lista actualizada en el siguiente renderizado.
2. `newItem` & `setNewItem` funcionan de manera similar, hacen seguimiento de lo que el usuario teclea en el input en otro pedazo de estado de React.
3. React llama a `changeNewItem` cada vez que cambia el contenido del campo. En el evento `e`, `e.target` es el campo de texto y `e.target.value` es su valor actual. Con `setNewItem` guardamos ese valor.
4. `addItem` quita los espacios de los extremos e ignora los productos vacíos o repetidos. Así cada `key` sigue siendo única. Si el producto es nuevo, lo agrega a la lista y vacía el campo.

Prueba agregar “Peras” dos veces y luego recarga la página. El estado solo se conserva mientras el componente sigue en pantalla, así que volverás a la lista inicial.

## Bonus: ¡estilos!

Para darle color al título de la página de inicio sin cambiar el de la lista, crea un módulo de CSS.

```css title="app/inicio.module.css"
.titulo {
  color: magenta;
}
```

Al principio de `app/page.js`, junto a la importación de `Link`, agrega esta línea.

```js
import estilos from './inicio.module.css'
```

Luego reemplaza el título de esa página.

```jsx
<h1 className={estilos.titulo}>Artículos</h1>
```

Navega entre las dos páginas. ¿Ves que solo el primer título cambió de color? Prueba hacer algo parecido para los artículos de la lista.

## Conclusión

¡Ya tienes una aplicación de dos páginas! Como reto, agrega un botón que quite un producto de la lista. Pista: usa `filter` para crear un arreglo sin ese producto.
