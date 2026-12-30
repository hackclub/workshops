---
title: "Obtén un Hack Clubber"
description: "Aprende a obtener datos con Next.js y ¡conoce a alguien nuevo!"
lang: "es-419"
source: "https://workshops.hackclub.com/fetch_a_hack_clubber/es-xl/"
authors:
  - { name: "sampoder", github: "sampoder" }
  - { name: "davidballezaa", github: "davidballezaa" }
---

Hack Club es una comunidad global llena de personas maravillosas, pero ¿cómo puedes conocerlas? ~Como en todo, ¡la solución es programar!~ Vamos a construir un sitio que te presenta un Hack Clubber aleatorio cada vez que lo visites. Usaremos [Next.js](https://nextjs.org) y la [Hack Club Scrapbook API](https://scrapbook.hackclub.com/about/).

### Nuestra fuente de datos 

La [API de Scrapbook](https://scrapbook.hackclub.com/api/users) nos devuelve una lista de perfiles públicos. Ábrela en el navegador para ver los datos disponibles.

La respuesta es un arreglo de objetos. Este es un ejemplo de uno de esos objetos.

```json
{
  "id": "cldn0zy950000ll1kwgvhnqlm",
  "username": "sampoder",
  "slackID": "USNPNJXNX",
  "avatar": "https://scrapbook.hackclub.com/api/cachet/users/USNPNJXNX.png",
  "streakCount": 0,
  "maxStreaks": 6,
  "website": "https://sampoder.com/",
  "github": "https://github.com/sampoder",
  "webring": [],
  "pronouns": "he/him/his"
}
```

De este objeto, podemos obtener su nombre de usuario en Scrapbook (que podemos usar para identificarlos), su ID de usuario en Slack, su GitHub y su sitio web. ¡También hay mucha más información con la que puedes experimentar más tarde!

### Empezando

Instala la versión LTS de [Node.js](https://nodejs.org/). Abre una terminal en una carpeta vacía y ejecuta estos comandos.

```sh
npm init -y
npm install next react react-dom
npm pkg set scripts.dev="next dev"
```

En este taller usamos el [Pages Router de Next.js](https://nextjs.org/docs/pages/api-reference/functions/get-server-side-props) para cargar un perfil en el servidor en cada visita. Crea las carpetas `pages` y `styles` y guarda estos dos archivos.

```jsx title="pages/index.js"
import Head from 'next/head'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Conoce a un Hack Clubber</title>
      </Head>
      <main className={styles.main}>
        <img
          src="https://scrapbook.hackclub.com/api/cachet/users/USNPNJXNX.png"
          alt="" className={styles.avatar}
        />
        <h1 className={styles.title}>
          Conoce a <span className={styles.accent}>@sampoder</span>
        </h1>
        <div className={styles.grid}>
          <a
            href={"https://hackclub.slack.com/team/USNPNJXNX"}
            className={styles.card}
          >
            <h3>Ver su perfil en Slack &rarr;</h3>
            <p>Necesitas una cuenta en el Slack de Hack Club.</p>
          </a>

          <a
            href={"https://scrapbook.hackclub.com/sampoder"}
            className={styles.card}
          >
            <h3>Visita su Scrapbook &rarr;</h3>
            <p>¡Aquí compartimos nuestros proyectos!</p>
          </a>
        </div>
      </main>
      <footer className={styles.footer}>Hecho por @yourname</footer>
    </div>
  )
}
```

```css title="styles/Home.module.css"
.container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  font-family: system-ui, sans-serif;
  text-align: center;
}

.avatar {
  width: 128px;
  height: 128px;
  border-radius: 50%;
}

.title {
  font-size: 48px;
  margin: 24px 0;
  overflow-wrap: anywhere;
}

.accent {
  color: #ec3750;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  max-width: 800px;
  text-align: left;
}

.card {
  padding: 24px;
  border: 1px solid #ddd;
  border-radius: 12px;
  color: inherit;
  text-decoration: none;
}

.card:hover {
  color: #ec3750;
  border-color: #ec3750;
}

.footer {
  margin-top: 48px;
}
```

Ejecuta `npm run dev` y abre la dirección que aparezca en la terminal, normalmente `http://localhost:3000`. Por ahora verás siempre el perfil de [@sampoder](https://github.com/sampoder).

<img src="https://cdn.hackclub.com/019c258b-768f-7e34-a81a-1d5ba8907cf5/screenshot_2020-09-24_at_10.49.25_pm.png" width="450" alt="Proyecto inicial">

Abre `pages/index.js`. Ahí escribiremos el resto del código.

Veamos cómo funciona.

* `next/head` nos permite agregar el título a la cabecera de la página. Importamos los estilos de `../styles/Home.module.css`.

* La función `Home` devuelve el contenido de la página en JSX. Con `className={styles.card}` le aplicamos a cada tarjeta los estilos de la clase `.card`.

### Cómo obtener los datos

¡Vamos a conocer a más Hack Clubbers! Cada vez que alguien visite el sitio, Next.js ejecutará `getServerSideProps` en el servidor. Ahí le pediremos los datos a Scrapbook.

Agreguemos una función `getServerSideProps()` en la parte de abajo de `pages/index.js`:

```javascript
export async function getServerSideProps() {
  return {
    props: { 'number': 1 },
  };
}
```

Por ahora la página se ve igual. La función devuelve un objeto con una propiedad llamada `props`. Podemos usar sus datos en el componente `Home`.

Reemplaza la función anterior por esta versión. Pediremos la lista de perfiles y comprobaremos cuántos llegaron. Cada ejemplo de `getServerSideProps` sustituye al anterior.

```javascript
export async function getServerSideProps() {
  const users = await fetch(
    "https://scrapbook.hackclub.com/api/users"
  ).then((r) => r.json());
  console.log(users.length)
  return {
    props: { 'number': 1 },
  };
}
```

Recarga la página y revisa la terminal donde ejecutaste `npm run dev`. Como el código se ejecuta en el servidor, ahí verás el número de perfiles que recibimos.

Ahora elegiremos un perfil al azar. Los índices empiezan en cero. Si hay 200 perfiles, `Math.floor(Math.random() * users.length)` nos da un número del 0 al 199.

Agreguemos un poco de código a nuestra función `getServerSideProps()`:

```javascript
export async function getServerSideProps() {
  let users = await fetch(
    "https://scrapbook.hackclub.com/api/users"
  ).then((r) => r.json());
  let user = users[Math.floor(Math.random() * users.length)];
  console.log(user?.username)
  return {
    props: { 'number': 1 },
  };
}
```

Recarga la página y mira la terminal. Cada vez verás el nombre elegido. Como la selección es al azar, puede repetirse.

Pasemos el perfil a la página como una prop. Si falla la conexión o la lista llega vacía, enviaremos `null` para poder mostrar un aviso.

```javascript
export async function getServerSideProps() {
  try {
    const respuesta = await fetch("https://scrapbook.hackclub.com/api/users")
    if (!respuesta.ok) throw new Error("Scrapbook no respondió correctamente")
    const datos = await respuesta.json()
    const users = datos.filter(u => u.username && u.slackID)
    const user = users[Math.floor(Math.random() * users.length)] ?? null
    return { props: { user } }
  } catch {
    return { props: { user: null } }
  }
}
```
Cambia la primera línea de `Home`, que dice `export default function Home() {`, por estas dos líneas. Ahora la función recibe `props` y muestra un aviso si no hay un perfil disponible.

```jsx
export default function Home(props) {
  if (!props.user) return <p>No hay perfiles disponibles. Intenta de nuevo más tarde.</p>
```

Ya tenemos los datos, ¡ahora necesitamos mostrarlos en el sitio!

### Mostrando nuestros datos

En JSX podemos insertar valores de JavaScript entre llaves. Por ejemplo, `{props.user.username}` muestra el nombre de usuario del perfil que elegimos.

Cambia `sampoder` por `{props.user.username}` dentro del `h1`. Sustituye también la imagen fija por la primera línea del ejemplo de abajo. Con `&&` solo mostramos la foto cuando el perfil tiene un avatar.

Ahora necesitamos cambiar los links para que usen nuestras variables. Esto es un poco más retador, necesitamos reemplazar `{"https://hackclub.slack.com/team/USNPNJXNX"}` con `{"https://hackclub.slack.com/team/" + props.user.slackID}` para que el link de Slack funcione. Sabiendo que el nombre de usuario de Scrapbook es `props.user.username`, ¿puedes hacer lo mismo para el link de Scrapbook?

Hasta este momento, tu código dentro de `main` se debería ver así:

```jsx
{props.user.avatar && <img src={props.user.avatar} alt="" className={styles.avatar} />}
<h1 className={styles.title}>
  Conoce a <span className={styles.accent}>@{props.user.username}</span>
</h1>
<div className={styles.grid}>
  <a
    href={"https://hackclub.slack.com/team/" + props.user.slackID}
    className={styles.card}
  >
    <h3>Ver su perfil en Slack &rarr;</h3>
    <p>Necesitas una cuenta en el Slack de Hack Club.</p>
  </a>

  <a
    href={"https://scrapbook.hackclub.com/" + props.user.username}
    className={styles.card}
  >
    <h3>Visita su Scrapbook &rarr;</h3>
    <p>¡Aquí compartimos nuestros proyectos!</p>
  </a>
</div>
```

Algunas personas también comparten su perfil de GitHub y su página web. Dentro del `div` con `className={styles.grid}`, después del enlace a Scrapbook, muestra otra tarjeta solo cuando haya una dirección HTTPS.

```jsx
{props.user.github?.startsWith('https://') && (
  <a
    href={props.user.github}
    className={styles.card}
  >
    <h3>Visita su GitHub &rarr;</h3>
    <p>Estoy seguro que está lleno de proyectos y tiene mucho verde.</p>
  </a>
)}
```

¡Reto! ¿Puedes hacer lo mismo para el link de su sitio web? La variable es: `{props.user.website}`.

No vale mirar, la solución es:

```jsx
{props.user.website?.startsWith('https://') && (
  <a
    href={props.user.website}
    className={styles.card}
  >
    <h3>Visita su sitio web &rarr;</h3>
    <p>Su pequeño rincón en Internet, ¡quién sabe qué encontrarás!</p>
  </a>
)}
```

<img src="https://cdn.hackclub.com/019c258b-6e1d-7d70-b9f8-13bdab8b86d4/ezgif-7-3455d319b9c1.gif" width="450" alt="¡Funciona!">

### Mejoremos nuestro sitio✨

¿Qué pasa si queremos ver solo perfiles de personas que hayan publicado algo? El campo `maxStreaks` refleja la racha más larga de días con publicaciones. Un valor positivo indica que hubo actividad en algún momento.

En `getServerSideProps`, modifica la línea que define `users`. El método `filter` devuelve un nuevo arreglo con los perfiles que cumplen las tres condiciones.

```javascript
const users = datos.filter(u => u.username && u.slackID && u.maxStreaks > 0)
```

Recarga la página. Si ningún perfil cumple las condiciones, deberías ver el aviso que agregaste en `Home`.

¡Nuestro sitio está finalizado! Esperamos te sientas orgulloso porque ahora es momento de que tomes crédito de tu creación :D

Al pie de la página encontrarás `@yourname`. ¡Reemplázalo con tu nombre!

### ¡Tiempo de Hackear!

Un gran dato conlleva una gran oportunidad. Hay mucho que podemos hacer con estos datos, ¡así que experimenta con ellos!

Si no sabes qué hacer, aquí hay algunos ejemplos de siguientes pasos:

* ¿Puedes mostrar también la racha más larga de cada persona?
* ¿Qué tal si agregas un botón para cargar otro perfil?
* Prueba cambiar el filtro para que no acepte ningún perfil y comprueba cómo se ve el aviso.
