---
title: "Creating Your Own 3D Club Lofi Animation"
description: "Make a lofi animation of your club out of voxels."
type: jam
authors:
  - { name: "GalaxyGamingBoy" }
source: "https://jams.hackclub.com/jam/voxel-animation"
topics: [Web]
languages: ["JavaScript", "HTML"]
difficulty: intermediate
time: "2 hours"
thumbnail: "https://cdn.hackclub.com/01a28ff3-0379-752d-b1b5-bfab643b8421/0lofi.gif"
imported: true
slides: "https://www.figma.com/proto/ImHTihOiCSxpcpS2AC7zYy/Voxel-Animation---Slides"
slides_source: "https://www.figma.com/file/ImHTihOiCSxpcpS2AC7zYy/Voxel-Animation---Slides"
slides_pdf: "https://cdn.hackclub.com/01a2b69c-a720-7f6c-b577-8dd32de85a40/voxel_animation_-_slides__1.pdf"
notes: "https://cdn.hackclub.com/01a2b69c-a8e9-74d3-9242-18533714fdbb/three.js_ultimate_geometry_guide__1.pdf"
last_checked: "2026-12-27"
changed: rewritten
---

You need basic JavaScript and HTML knowledge.

![demo_dot_webm](https://cdn.hackclub.com/01a29d4d-ef0c-7dd7-aa6a-a51449459972/0demo.gif)

We'll start with one moving cube and learn to record it as a video. Once you've got the hang of that, build your own club scene with more cubes, textures or a voxel model.

## Setting up the Template

This is the first part of your wonderful journey to Three.js!
The template gives you the controls for the animated cube. Pictures, audio and models are optional. Use assets you've made or have permission to use.

1. Make a folder for your animation, with a folder called `assets` in it. All your pictures, music and 3D models go in there.
2. Create `index.html` and `script.js` with the code below. If you don't have a code editor yet, [set up a web page](/docs/place-to-code/#a-web-page) helps you choose.

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>Lofi Animation</title>
  </head>
  <body>
    <div>
      <button id="run">Run!</button>
      <button id="rec-start" disabled>Start Recording</button>
      <button id="rec-stop">Stop Recording</button>
      <span id="rec-status"></span>
    </div>

    <!-- Import Three.js -->
    <script type="importmap">
      {
        "imports": {
          "three": "https://unpkg.com/three@0.188.0/build/three.module.js",
          "three/addons/": "https://unpkg.com/three@0.188.0/examples/jsm/"
        }
      }
    </script>

    <!-- Your script -->
    <script src="script.js" type="module"></script>
  </body>
</html>
```

```js title="script.js"
const runButton = document.getElementById("run");
const startRec = document.getElementById("rec-start");
const stopRec = document.getElementById("rec-stop");
const statusRec = document.getElementById("rec-status");
stopRec.disabled = true; // We haven't started a recording yet

// Animate Scene
let tick = 0;
function animate() {
    requestAnimationFrame(animate);
    // ANIMATE STUFF HERE
    renderer.render(scene, camera);
    tick++;
}

runButton.addEventListener("click", () => {
    runButton.disabled = true;
    startRec.disabled = false;
    // Executed on run

    animate();
});

startRec.addEventListener("click", () => {
    startRec.disabled = true; // Disables the start recording button
    stopRec.disabled = false; // Enables the stop recording button
    // Executed on start rec
});

stopRec.addEventListener("click", () => {
    startRec.disabled = false; // Enables the start recording button
    stopRec.disabled = true; // Disables the stop recording button
    // Executed on stop rec
});
```

Browsers don't let a page load models and textures from a folder on your computer, so you need a small local server. Install [Node.js](https://nodejs.org), open a terminal in your folder and run:

```sh
npx serve
```

Then open the address it prints. You'll see the buttons, and nothing else yet. Refresh the page every time you change your code.

Shall we take a look at the template?

## Quick explanation of the provided template

Let's start with a quick explanation of what the template provides us with. This section is purely informative: the code is already in your files.

In `index.html`:

-   Three buttons, to run the animation and to start and stop a recording, and a `span` for showing the recording status.
-   An **import map**, which tells the browser where to download Three.js from when your script asks for `"three"`.
-   Your `script.js`, loaded with `type="module"` so that it can use `import`.

In `script.js`:

-   The first lines get the buttons and the status text, so we can use them. The recording buttons start off disabled. Run enables the first one.
-   `animate` draws one frame and then asks the browser to call it again, over and over.
-   Each button has an event listener, an **arrow function** (`() => {}`) that runs when it is clicked. The comments `// Executed on run`, `// Executed on start rec` and `// Executed on stop rec` mark where your code will go.

Don't click **Run!** just yet: there is no renderer, scene or camera until you add them.

Now let's get to the **main part of this workshop!** If you lose track of where a line goes, the whole finished script is near the end, under [The finished script](#the-finished-script).

## Three.js Basics

### Importing Three.js

An `import` lets us use code from another JavaScript file. We’ll need Three.js itself, the camera controls and a loader for the optional 3D model.

![A box that says I want things, with import statements here above it](https://cdn.hackclub.com/01a29d4d-ecda-7b6d-a845-fcd9db22095a/0image.png)

Let's add these 3 lines to the very start of `script.js`.

```js
import * as THREE from "three"; // Imports everything from Three.js
import { OrbitControls } from "three/addons/controls/OrbitControls.js"; // Imports the orbit controller
import { OBJLoader } from "three/addons/loaders/OBJLoader.js"; // Imports the 3D model loader
```

### Creating a simple Three.js renderer

The renderer draws the scene as seen by the camera. We’ll give it a canvas as big as the browser window.

In `script.js`, paste the following lines just below `stopRec.disabled = true;`:

```js
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
```

The last line puts the canvas on the page.

### The coordinate system

Three.js uses Cartesian coordinates. Picture three axes meeting at the center of your scene.

![cartesian_system_illustration](https://cdn.hackclub.com/01a29d4d-ef0a-7a70-a012-d9986d3cb2c3/0image.png)

The X axis runs left to right, Y runs up and down, and Z gives us depth. The camera we’ll use starts on the positive Z side.

## Adding a camera, a cube and animation

### Adding a camera

Copy this line just above `const renderer`, in order to initialize a new scene:

```js
const scene = new THREE.Scene(); // Init Scene
```

Then we need to create the camera! Put these lines just below `document.body.appendChild(renderer.domElement);`:

```js
const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
); // Init Camera

// Change camera position
camera.position.z = 16;
camera.position.y = 16 / 4;
```

The [perspective camera](https://threejs.org/docs/#PerspectiveCamera) has a vertical field of view of 50 degrees and the same aspect ratio as the window. The last two numbers set the near and far clipping planes. Things closer than 0.1 units or farther than 1,000 units along the viewing direction disappear.

### Now let's add a cube

Add these lines just below the camera position.

```js
// Materials
const cubeMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 }); // We need to add a material. Its settings go inside an object, here the color, written in HEX.

// Add the objects
const cube = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), cubeMaterial); // We create a new cube, by default it DOES not exist in the scene
```

#### Geometry and material

`BoxGeometry` gives the cube its width, height and depth. Try changing the first `1` to `3` to stretch it into a block.

`MeshBasicMaterial` gives the cube a color that shows up even without lights. The pairs of digits in `0xff0000` set red, green and blue. JavaScript writes hexadecimal numbers with `0x`. You might recognize that red as `#ff0000` in CSS.

You can reuse a material for several cubes. If you want to change the color of just one cube, give it a material of its own.

#### Adding it to our scene
Creating a mesh puts it in memory. To see it, we need to add it to our scene.

In the **run arrow function**, below `// Executed on run` and above `animate();`, add this line:

```js
scene.add(cube);
```

Now reload the page and click the **Run!** button. Do you see the cube?

Try changing the THREE.BoxGeometry and the color of the material, do you see the cube size changing?

### Changing the position and rotation

Now let's try to change the cube position and rotation.
The cube has `position` and `rotation` fields. Both have `x`, `y` and `z` values.

Still in the run function, copy this code just below `scene.add(cube);`. It runs once, to set where the cube starts. (Don't put it inside `animate`, or it would reset the cube on every frame and stop it moving.)

```js
cube.position.x = 1;
cube.position.y = -1;
cube.rotation.x = 1;
```

#### The Rotation Unit

Three.js, like some other 3D modelling tools, uses **radians** for rotation.
To convert degrees to radians, Three.js gives us a handy function.

```js
THREE.MathUtils.degToRad(deg)
```

This is an example expression. Replace `deg` with a number, such as `180`, before trying it.

Try replacing the `cube.rotation.x` line in the run function with these two lines.
```js
cube.rotation.x = THREE.MathUtils.degToRad(90) // Rotate the X axis by 90 degrees
cube.rotation.z = THREE.MathUtils.degToRad(45) // Rotate the Z axis by 45 degrees
```

<details>
<summary>Optional Task</summary>

Do you see the cube? Try changing its position and rotation.
After completion feel free to delete the lines if needed.

</details>

### Animating the cube

Find this function in the template. It already has a place for the code that moves the cube.

```js
// Animate Scene
let tick = 0;
function animate() {
    requestAnimationFrame(animate);
    // ANIMATE STUFF HERE
    renderer.render(scene, camera);
    tick++;
}
```

`tick` counts frames. The rate depends on how often the browser draws, so the same number of frames can take different amounts of time on different screens.
`requestAnimationFrame` asks the browser to call `animate` again when it is ready to draw the next frame, and `renderer.render` draws the current one.

Because `animate` keeps scheduling itself, it never stops, so a **smart** place to **call** it is at the end of the run function. The template already does that!

Let's make the cube rotate constantly!
Inside `animate`, below the `// ANIMATE STUFF HERE` comment, copy this code:

```js
cube.rotation.x += 0.1;
```

This code increases the cube's X axis rotation by 0.1 radians every frame.

Now copy this code below it:

```js
if (tick % 64 > 31) {
    cube.position.x += 0.1;
} else {
    cube.position.x -= 0.1;
}
```

This code moves the cube left for a while and then right again, over and over. But why?

#### Explaining the formula
The remainder operator `%` makes a short loop out of an ever-growing frame count. `tick % 64` goes from 0 to 63 and starts again. For frames 0 to 31 we subtract 0.1 from X. For frames 32 to 63 we add it back. After 64 frames we’re back where we started!

<details>
<summary>Task</summary>

Try changing the speed and adding some rotation. Can you make the cube turn exactly once on each trip across the scene?

</details>

<details>
<summary>Task</summary>

Add 2 of your own cubes into the scene!

</details>

## Optional textures and audio

Yes you heard that right! Forget the boring colors, let's add real textures!
First put your picture in the `assets/` folder.
I will name mine `cube.jpg`. If you have no picture yet, keep the original colored material and skip the texture steps.

First we need to create a loader to **load** the image.
Copy this code just above the `// Materials` comment.

```js
const loader = new THREE.TextureLoader();
```

This just creates a loader, now we need to _load_ the image.

Replace your `const cubeMaterial` line with these:

```js
const cubeTexture = loader.load("assets/cube.jpg");
cubeTexture.colorSpace = THREE.SRGBColorSpace; // Without this, the colors look washed out
const cubeMaterial = new THREE.MeshBasicMaterial({ map: cubeTexture });
```


You can skip to [camera rotations](#camera-rotations) if you prefer a solid background.

### Background image

We'll use a flat picture behind the scene. Find one, and save it as `assets/skybox.jpg`. A place I have been using for a while now for skyboxes is [Unsplash](https://unsplash.com), check it out!

Now, just below `const loader`, copy this code:

```js
const skyTexture = loader.load("assets/skybox.jpg");
skyTexture.colorSpace = THREE.SRGBColorSpace;
scene.background = skyTexture;
```

This will set the background to `assets/skybox.jpg`, isn't that **handy**!

### Background Audio

If you want sound in the live preview, save your own audio as `assets/bg.mp3`. The video recorder below captures the canvas only.
The audio goes at the end of the run arrow function, just **above** `animate();`. (Browsers only let a page play sound after you click something, and clicking **Run!** counts.)
Copy this code into there:

```js
const listener = new THREE.AudioListener(); // We create the listener
const soundSettings = new THREE.Audio(listener); // >> >> the audio settings
const audioLoader = new THREE.AudioLoader(); // >> >> the audio loader, so we can load the bg
camera.add(listener); // We attach it to the camera

audioLoader.load("assets/bg.mp3", function (buffer) {
    soundSettings.setBuffer(buffer);
    soundSettings.setLoop(true); // Set the audio to loop
    soundSettings.setVolume(0.5); // Audio volume
    soundSettings.play(); // Play Audio
});
```

Well that is it!
It will play the `bg.mp3` that is located in the `assets` folder!

<details>
<summary>Optional Task</summary>

Try recording sounds from your club room and using that clip as your background audio.

</details>

### Camera rotations

Let’s make it possible to drag the camera around our cube. Add these lines just below the `camera.position` lines.

```js
// Controls
const controls = new OrbitControls(camera, renderer.domElement); // Create control
controls.target.set(0, 0.5, 0); // The point the camera looks at and circles around
controls.enablePan = false; // Disable pan
controls.enableDamping = true; // Keep gliding a little after you let go
controls.update(); // Apply the settings
```

Damping only works if the controls are updated on every frame. Inside `animate`, copy this line just above `renderer.render`:

```js
controls.update();
```

Congrats! Now you can drag to rotate the camera! Isn't that fun!

## The recording

The browser has a built-in [MediaRecorder](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder). We'll use [`captureStream`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/captureStream) to give it a video stream from the canvas. Use a desktop browser that supports WebM recording, such as Chrome. Nothing needs to change inside `animate`.

Just below `document.body.appendChild(renderer.domElement);` add these lines.

```js
let recorder;
const chunks = [];
```

Replace the whole `startRec.addEventListener` and `stopRec.addEventListener` blocks at the bottom of the template with these.

```js
startRec.addEventListener("click", () => {
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported("video/webm")) {
        statusRec.textContent = "Try a browser with WebM recording support.";
        return;
    }
    const stream = renderer.domElement.captureStream(30);
    recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
    chunks.length = 0;
    recorder.ondataavailable = (event) => chunks.push(event.data);
    recorder.onstop = () => {
        const video = new Blob(chunks, { type: "video/webm" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(video);
        link.download = "club.webm";
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 10000);
        stream.getTracks().forEach(track => track.stop());
        startRec.disabled = false;
        statusRec.textContent = "Recording saved";
    };
    recorder.start();
    startRec.disabled = true;
    stopRec.disabled = false;
    statusRec.textContent = "Recording in progress";
});

stopRec.addEventListener("click", () => {
    stopRec.disabled = true;
    recorder.stop();
});
```

The recorder delivers chunks of video in `dataavailable` events. The last one arrives after you call `stop()`, before the `stop` event. That's why we wait for that event before making the download.

Reload and click **Run!**, then **Start Recording**. Let the cube move for a few seconds, click **Stop Recording** and open `club.webm`. You should see the animation without the buttons or the preview audio.

## The finished script

<details>
<summary>Here is the whole script.js</summary>

This version runs with just the HTML template and this script. Add your own textures, audio or model once you've checked that the cube moves.

```js title="script.js"
import * as THREE from "three"; // Imports everything from Three.js
import { OrbitControls } from "three/addons/controls/OrbitControls.js"; // Imports the orbit controller
import { OBJLoader } from "three/addons/loaders/OBJLoader.js"; // Imports the 3D model loader

let recorder;
const chunks = [];

const runButton = document.getElementById("run");
const startRec = document.getElementById("rec-start");
const stopRec = document.getElementById("rec-stop");
const statusRec = document.getElementById("rec-status");
stopRec.disabled = true; // We haven't started a recording yet

const scene = new THREE.Scene(); // Init Scene

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
); // Init Camera
camera.position.z = 16;
camera.position.y = 16 / 4;

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.5, 0);
controls.enablePan = false;
controls.enableDamping = true;
controls.update();

// Materials
const cubeMaterial = new THREE.MeshBasicMaterial({ color: 0xff0000 });

// Add the objects
const cube = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), cubeMaterial);

// Animate Scene
let tick = 0;
function animate() {
    requestAnimationFrame(animate);
    // ANIMATE STUFF HERE
    cube.rotation.x += 0.1;
    if (tick % 64 > 31) {
        cube.position.x += 0.1;
    } else {
        cube.position.x -= 0.1;
    }
    controls.update();
    renderer.render(scene, camera);
    tick++;
}

runButton.addEventListener("click", () => {
    runButton.disabled = true;
    startRec.disabled = false;

    // Executed on run
    scene.add(cube);
    cube.position.x = 1;
    cube.position.y = -1;
    cube.rotation.x = 1;

    animate();
});

startRec.addEventListener("click", () => {
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported("video/webm")) {
        statusRec.textContent = "Try a browser with WebM recording support.";
        return;
    }
    const stream = renderer.domElement.captureStream(30);
    recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
    chunks.length = 0;
    recorder.ondataavailable = (event) => chunks.push(event.data);
    recorder.onstop = () => {
        const video = new Blob(chunks, { type: "video/webm" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(video);
        link.download = "club.webm";
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 10000);
        stream.getTracks().forEach(track => track.stop());
        startRec.disabled = false;
        statusRec.textContent = "Recording saved";
    };
    recorder.start();
    startRec.disabled = true;
    stopRec.disabled = false;
    statusRec.textContent = "Recording in progress";
});

stopRec.addEventListener("click", () => {
    stopRec.disabled = true;
    recorder.stop();
});
```

</details>

## Build a club room

Think of something in your meeting space that you can build out of boxes. Here’s a desk for the cube to hover over. Add this inside the run function just before `animate();`. The desk only needs to be built once.

```js
function block(x, y, z, w, h, d, color) {
    const shape = new THREE.BoxGeometry(w, h, d);
    const material = new THREE.MeshBasicMaterial({ color });
    const part = new THREE.Mesh(shape, material);
    part.position.set(x, y, z);
    scene.add(part);
}

block(0, -2, 0, 7, 0.3, 3, 0xd38a56);
for (const x of [-3, 3]) {
    for (const z of [-1, 1]) {
        block(x, -3.15, z, 0.3, 2, 0.3, 0x804525);
    }
}
block(0, -4.25, 0, 12, 0.2, 8, 0x315558);
```

The tabletop is centered at Y = −2. Its bottom is at −2.15, exactly where the four legs start. Drag to look underneath. Can you use the same helper to add a chair or a laptop? Record another clip, open the downloaded file and check that the cube moves above your desk.

For more shapes, see the [geometry notes](https://cdn.hackclub.com/019c5a65-1510-7186-9914-9764967bb047/three.js_ultimate_geometry_guide.pdf) or the [Three.js manual](https://threejs.org/manual/).

## Optional 3D models

### Creating your own 3D model

I suggest using [Goxel](https://goxel.xyz), a free tool, for creating a 3D voxel model, because it is easy to use.
After creating a model follow this guide:
![export](https://cdn.hackclub.com/01a29d4d-f1e1-7d71-9e72-67afbc9f997c/0image.png)
Instructions as shown above:

1. Click the image button, it is known as **export**
2. Click the `export as` dropdown
3. Click `Wavefront (.obj)`

After clicking export, save the `.obj` in the `assets/` folder.

### Loading the model

Now add the model loader. Copy this line above `// Materials`. The `OBJLoader` import is already at the top of the finished script.

```js
const modelLoader = new OBJLoader();
```

Then, in the run function, below your `scene.add` lines, load the model like this, changing `name.obj` to your file's name.

```js
modelLoader.load(
    "assets/name.obj",
    (obj) => {
        console.log("Model: NAME, loaded");
        // Change position, rotation, scale here
        obj.position.x = -1;
        scene.add(obj);
    },
    undefined,
    undefined
);
```

## Object lighting and scaling

### Scaling

The model might be much larger than the rest of your scene. If so, scale it down inside the loader callback.

To scale you will use the `.scale.set(x, y, z)` method.
i.e.

```js
obj.scale.set(0.1, 0.1, 0.1); // Sets the object's xyz scale to 0.1
```

Replace the previous `modelLoader.load` block with this version.

```js
modelLoader.load(
    "assets/name.obj",
    (obj) => {
        console.log("Model: NAME, loaded");
        // Change position, rotation, scale here
        obj.position.x = -1;
        obj.scale.set(0.1, 0.1, 0.1);
        scene.add(obj);
    },
    undefined,
    undefined
);
```

### Lighting

If the model looks black, it may need a light. An ambient light illuminates everything evenly. Our cube didn’t need one because `MeshBasicMaterial` ignores light.

Copy this code below your `scene.add` lines in the run function:

```js
scene.add(new THREE.AmbientLight(0xFFFFFF, 1)); // Add light so we can see the models
```

Reload, click **Run!** and orbit around your model to check the scale. Once it fits the room, make a recording and play it back. You’ve got your very own club animation!
