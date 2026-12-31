---
title: "Make a 3D website with Three.js"
description: "Set up Three.js and Vite, then build a 3D scene for the web from scratch."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://docs.google.com/document/d/15haQAF_CrDK76eX_rkcP0wP0LHIMHzZbkuA0DTaHdJk/edit"
topics: ["Web"]
category: "Graphics and animation"
languages: ["JavaScript"]
ysws: polygon
difficulty: intermediate
time: "2 hours"
changed: improved
thumbnail: "https://cdn.hackclub.com/01a29d45-9e7e-7834-a9fd-563277512b35/image7.png"
---

In this guide you'll make a 3D website from **scratch**: a cube with your own picture on it, a donut, a sky full of stars, and text that you scroll through. It has 3 parts.

You should know basic HTML, CSS and JavaScript before you start.

## Part 1: A cube that spins

So, how in the world do you make a 3D website? The answer, my friend, is three.js, a JavaScript library that draws 3D in the browser.

### 1. Install Node.js

We need Node.js, because it installs the packages. Go to [nodejs.org/en/download](https://nodejs.org/en/download), select your system and run the installer. On Linux, pick the Standalone Binary option.

For Windows:

![The Windows Installer button on the Node.js download page](https://cdn.hackclub.com/01a29d45-9b2b-767f-bc14-8ae6dc71ecbc/image1.png)

For macOS:

![The macOS Installer button on the Node.js download page](https://cdn.hackclub.com/01a29d45-9bd2-73fa-906e-52c3a94e8d3c/image2.png)

For Linux:

![The Standalone Binary button for Linux on the Node.js download page](https://cdn.hackclub.com/01a29d45-9c3f-72c9-80dd-90791b68445d/image3.png)

### 2. Install three.js and Vite

Make a new folder for your project, open it in your code editor and open a terminal there. This command installs three.js:

```sh
npm install --save three
```

You'll see a `node_modules` folder and a `package.json` file appear. That means it worked.

Now install Vite the same way. It's the tool that runs our site while we build it:

```sh
npm install --save-dev vite
```

### 3. Make the page

Create `index.html`:

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>My 3D website</title>
  </head>
  <body>
    <script type="module" src="/main.js"></script>
  </body>
</html>
```

The `<script>` line connects the page to a file called `main.js`, which we make next. Start Vite:

```sh
npx vite
```

It prints a local address, like this:

![The terminal after starting Vite, with the local address http://localhost:5173](https://cdn.hackclub.com/01a29d45-9ccf-7b69-a674-b95b7d8a5cd4/image4.png)

Open that address in your browser. The page is still empty. Leave Vite running, because it reloads the page each time you save.

### 4. Set up the scene

Create `main.js` next to `index.html`:

```js title="main.js"
import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
```

Here's what each part does:

- The first line imports three.js, so we can use it.
- `scene` holds everything we make, and `camera` is where we look from. The camera's numbers are, in order, how wide it sees (the field of view), the shape of the window, and how near and how far away it can see things.
- `renderer` draws the picture. We make it as big as the window and add it to the page.

### 5. Add the cube

Add this to the end of `main.js`:

```js title="main.js"
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

camera.position.z = 5;

function animate() {
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);
```

A thing in three.js has a shape and a surface. `geometry` is the shape, a box that's 1 wide, 1 high and 1 deep. `material` is the surface, which is green here. `Mesh` puts the two together, and `scene.add` puts the cube in the scene.

`animate` turns the cube a tiny bit and draws the picture again. `setAnimationLoop` calls it over and over, about 60 times a second, and that's what makes the cube spin.

Save the file. You should see this, and it should move:

![A green cube on a black page](https://cdn.hackclub.com/01a29d45-9d37-73d1-9690-82906f6484ce/image5.png)

That's the first part done! Next we put a picture on the cube, and we make a DONUT :D

## Part 2: A picture, a donut and stars

### 6. Put a picture on the cube

Make a folder called `public` in your project and put a picture in it, such as `me.png`. Vite serves everything in that folder. Then replace the line that makes `material` with these two:

```js title="main.js"
const texture = new THREE.TextureLoader().load('/me.png');
const material = new THREE.MeshBasicMaterial({ map: texture });
```

The texture loader reads your picture, and `map` wraps it around the cube. It'll look something like this:

![A cube with a picture on each side](https://cdn.hackclub.com/01a29d45-9dd5-70a6-836a-e4e0897ca77d/image6.png)

Is your cube black? Then the name in the code doesn't match the file in `public`.

### 7. Add the donut

Put this under `scene.add(cube);`:

```js title="main.js"
const donutGeometry = new THREE.TorusGeometry(10, 3, 16, 100);
const donutMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
const donut = new THREE.Mesh(donutGeometry, donutMaterial);
scene.add(donut);
```

The real name of the shape is a torus. Its first number is how big the ring is, and the second is how thick the tube is. The last two are how many pieces the shape is made of, so higher numbers look smoother.

The donut is much bigger than the cube, so move the camera back, and spin the donut instead of the cube:

```js title="main.js"
camera.position.z = 18;

function animate() {
  donut.rotation.x += 0.01;
  donut.rotation.y += 0.01;

  renderer.render(scene, camera);
}
```

Now a white donut turns around your cube. The cube stands still, because we'll turn it later when someone scrolls. You can give the donut a picture too, the same way as the cube.

### 8. Add stars

Because why not? Put this above the line with `camera.position.z`:

```js title="main.js"
function addStar() {
  const starGeometry = new THREE.SphereGeometry(0.25, 24, 24);
  const starMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const star = new THREE.Mesh(starGeometry, starMaterial);

  const [x, y, z] = Array(3)
    .fill()
    .map(() => THREE.MathUtils.randFloatSpread(200));

  star.position.set(x, y, z);
  scene.add(star);
}

Array(200).fill().forEach(addStar);
```

`addStar` makes one small white ball and puts it in a random place. `randFloatSpread(200)` picks a number between -100 and 100, and we need three of them: x, y and z. The last line does that 200 times.

### 9. Move the camera when you scroll

So far, three.js adds its own picture to the page. To put text on top of it, we give it a fixed place instead. Add a canvas to `index.html`, above the `<script>` line:

```html title="index.html"
<canvas id="bg"></canvas>
```

Create `style.css`:

```css title="style.css"
body {
  margin: 0;
}

canvas {
  position: fixed;
  top: 0;
  left: 0;
}
```

Then change the top of `main.js`, so it loads the styles and draws on that canvas. The `appendChild` line is gone, because the canvas is already on the page:

```js title="main.js"
import './style.css';
import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),
});
renderer.setSize(window.innerWidth, window.innerHeight);
```

Now take out the line `camera.position.z = 18;` and add this at the very end of the file:

```js title="main.js"
function moveCamera() {
  const t = document.body.getBoundingClientRect().top;

  cube.rotation.y += 0.01;
  cube.rotation.z += 0.01;

  camera.position.z = 18 + t * -0.01;
}

document.body.onscroll = moveCamera;
moveCamera();
```

`t` is how far the page has been scrolled. It starts at 0 and goes below zero as you scroll down, so the camera slowly moves back. Each scroll turns the cube a bit too.

You can't try it yet, because the page has nothing to scroll. That's what the last part is for.

## Part 3: Text and style

### 10. Add your text

In `index.html`, put this between the canvas and the script. Write about yourself, what you make, or anything you like:

```html title="index.html"
<main>
  <header>
    <h1>Your name</h1>
    <p>One line about you</p>
  </header>

  <section class="left">
    <h2>About me</h2>
    <p>Write a few sentences here.</p>
  </section>

  <section class="right">
    <h2>What I make</h2>
    <p>Write a few sentences here.</p>
  </section>

  <section class="left">
    <h2>Find me</h2>
    <p>Write a few sentences here.</p>
  </section>
</main>
```

The more sections you add, the longer people can scroll.

### 11. Style it

Add this to `style.css`:

```css title="style.css"
* {
  font-family: sans-serif;
}

main {
  color: white;
  position: absolute;
  width: 100%;
  box-sizing: border-box;
  padding: 120px 0;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
}

header {
  background: rgba(15, 15, 15, 0.95);
  grid-column: 2 / span 5;
  font-size: 40px;
  padding: 32px;
  margin-bottom: 350px;
}

section {
  padding: 16px;
  background: rgba(15, 15, 15, 0.95);
  font-size: 20px;
  line-height: 1.5;
  margin-bottom: 350px;
}

.left {
  grid-column: 2 / 8;
}

.right {
  grid-column: 6 / 12;
}
```

What does it do?

- `main` lies on top of the canvas and splits the page into 12 columns.
- `header` and `section` get a dark background, so you can read the text in front of the stars. The big margin at the bottom leaves room to see the 3D between them.
- `.left` and `.right` say which columns a section uses.

Save and scroll. It should look something like this:

![The finished website: a cube with pictures on its sides, stars behind it and text in front](https://cdn.hackclub.com/01a29d45-9e7e-7834-a9fd-563277512b35/image7.png)

## Test it

- **The page is black:** open the browser's console with F12. A red line there names the file and line to fix.
- **Nothing scrolls:** add more sections, or check that `main` has `position: absolute`.
- **The picture has white bars after you resize the window:** refresh the page. The size is only set when it loads.

## What's next

- [The three.js docs](https://threejs.org/docs/) list every shape and material.
- [The three.js manual](https://threejs.org/manual/) explains lights, shadows and loading your own models.

This guide was inspired by [Fireship's scroll animation demo](https://github.com/fireship-io/threejs-scroll-animation-demo).
