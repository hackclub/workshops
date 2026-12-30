---
title: "Sound Galaxy"
description: "Visualize sound by making particles move in a galaxy."
type: workshop
authors:
  - { name: "MatthewStanciu", github: "MatthewStanciu" }
source: "https://workshops.hackclub.com/sound_galaxy/"
license: "CC BY-SA 4.0"
topics: ["Web"]
category: "Graphics and animation"
languages: ["JavaScript", "HTML"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a29d49-ff5e-7f1d-be18-544a56df9a5c/0demo-4.png"
imported: true
last_checked: 2026-12-30
changed: improved
---
Sound visualization is one of the coolest things that modern-day web development tools have made accessible. There’s something surreal and indescribably satisfying about _seeing_ the sounds around you on your screen and somehow understanding what you’re seeing.

![Colorful particles traveling vertically down the screen](https://cdn.hackclub.com/01a29d4a-0003-7b81-9ad4-07b445a0c179/2final-demo.gif)

In this workshop, you’re going to create a galaxy out of shimmering particles that expand and move based on microphone input, in less than 50 lines of code.

## Getting started

We’re going to be using [p5.js](https://p5js.org), a JavaScript library for creative coding, to make this project. This project requires two separate p5.js libraries: `p5.js` and `p5.sound.js`.

You need four files: `index.html`, `style.css`, `script.js` and `galaxyManager.js`. [Set up a web page](/docs/place-to-code/#a-web-page) has the steps, in your browser or on your own computer. Leave `script.js` empty for now, and copy these into the others:

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Sound galaxy</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <script src="galaxyManager.js"></script>
    <script src="script.js"></script>
  </body>
</html>
```

```css title="style.css"
body {
  margin: 0;
  overflow: hidden;
}
```

```js title="galaxyManager.js"
let particles = []

// Make 1024 particles, each at a random place on the screen
function positionParticles() {
  for (let i = 0; i < 1024; i++) {
    let position = createVector(random(width), random(height))
    particles.push(new Particle(position))
  }
}

// Draw every particle
function drawParticles() {
  for (let particle of particles) {
    particle.draw()
  }
}

// Update every particle with its own part of the sound, then draw it
function updateParticles(spectrum) {
  for (let i = 0; i < particles.length; i++) {
    let energy = spectrum[i] / 255 // from 0 (silent) to 1 (loud)
    particles[i].update(energy)
    particles[i].draw()
  }
}
```

Then, just before the end of your `<head>` tag in `index.html`, import the two p5.js libraries:

```html
<script src="https://cdn.jsdelivr.net/npm/p5@1.11.10/lib/p5.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/p5@1.11.10/lib/addons/p5.sound.min.js"></script>
```

Great! Now that we’ve imported p5, we’re ready to start writing JavaScript.

## About the Fourier Transform

At the center of everything we’re building in this workshop is something called a Fourier Transform: a mathematical operation that takes a sound (e.g. the one picked up by your computer’s microphone) and splits it into the single frequencies that make it up, from deep to high. You don’t need to understand how the Fourier Transform works—it’s built into p5 and super easy to use—but if you’re interested, 3Blue1Brown made [a great video](https://youtu.be/spUNpyF58BY) explaining it.

## Setting up p5

p5.js is primarily composed of two functions: `setup()` and `draw()`. The `setup()` function runs only once when the project first starts up, and the `draw()` function runs continuously afterwards. Let’s start by creating these two functions in your `script.js` file:

```js
function setup() {}

function draw() {}
```

Everything in p5.js happens on a p5 canvas. Let’s create a canvas that fills our window in the `setup()` function:

```js
function setup() {
  createCanvas(windowWidth, windowHeight)
  noStroke()
}
```

By default, p5 adds an outline around objects in a canvas. `noStroke()` removes this outline.

Now, let’s tell p5 to listen for microphone input. Open the page in its own tab using HTTPS or `localhost` and allow microphone access. An editor’s embedded preview may block the microphone.

```js
function setup() {
  createCanvas(windowWidth, windowHeight)
  noStroke()

  let mic = new p5.AudioIn()
  mic.start()
}
```

Next, let’s initialize p5’s Fast Fourier Transform algorithm. We’ll be using this throughout the project, so we want to declare it globally and initialize it in the `setup()` function:

```js
let fft

function setup() {
  createCanvas(windowWidth, windowHeight)
  noStroke()

  let mic = new p5.AudioIn()
  mic.start()

  fft = new p5.FFT()
  fft.setInput(mic)
}

function draw() {}
```

## Creating a Particle

We’re almost ready to start drawing—but as of now, we don’t have anything to draw! Let’s create a Particle object and give it some basic properties. Above the `setup()` function, add:

```js
let Particle = function (position) {}
```

This is how [objects](https://www.w3schools.com/js/js_objects.asp) are created in JavaScript. If we want to create a new Particle, we would use `let particle = new Particle()`.

We want to give the Particle object a standard set of properties that can be changed for each instance of a Particle. For now, let’s start with `position`, `speed`, `diameter`, and `color`—but think of some other properties that your particles can have!

```js
let Particle = function (position) {
  this.position = position
  this.speed = createVector(0, 1)
  this.diameter = 6
  this.color = [random(0, 255), random(0, 255), random(0, 255)]
}
```

Here, we’re setting:

- `position` to a position given to the Particle when it’s created
- `speed` to 0 in the x direction and 1 in the y direction
- `diameter` to 6 pixels
- `color` to a random [RGB](https://www.w3schools.com/colors/colors_rgb.asp) color.

Now that we've created our Particle object, let’s create a bunch of particles and randomly distribute them across our screen. The `galaxyManager.js` file you copied gives you a few functions to easily manage your galaxy with. The `positionParticles()` function creates an array of 1024 particles at random places on your screen. Let's add this function to the bottom of `setup()`.

```js
function setup() {
  createCanvas(windowWidth, windowHeight)
  noStroke()

  let mic = new p5.AudioIn()
  mic.start()

  fft = new p5.FFT()
  fft.setInput(mic)

  positionParticles()
}
```

## Drawing particles

Before we can draw our particles, we need to think about what “drawing” a particle even means. As of now, a “particle” is just an abstract idea that we made up. We've given it certain properties, but we haven't used these properties anywhere.

Let’s go back to our `Particle` object and write a [method](https://www.w3schools.com/js/js_object_methods.asp) that gives instructions for drawing a particle.

```js
let Particle = function (position) {
  this.position = position
  this.speed = createVector(0, 1)
  this.diameter = 6
  this.color = [random(0, 255), random(0, 255), random(0, 255)]

  this.draw = function () {
    fill(this.color)
    circle(this.position.x, this.position.y, this.diameter)
  }
}
```

The `draw` method that we just added picks the color assigned to the particle, and creates a circle in it at the particle's `x` and `y` coordinates. Now, instead of being an abstract idea, a Particle is a randomly-colored circle.

Now, if we wanted to draw a Particle called `awesomeParticle` at the top left corner of the screen, we could do it with `awesomeParticle.draw()`.

Now that our particles are real objects, we can finally draw them on our canvas! In the p5 `draw()` function (the function under `setup()`, not the method you just created), add:

```js
function draw() {
  drawParticles()
}
```

`drawParticles()` is another function offered by the galaxy manager that calls the `draw` method on every instantiated particle.

If you open your page now, you should see this:

![Colorful particles randomly scattered on a white canvas](https://cdn.hackclub.com/01a29d4a-116e-7812-b975-0c6ff8bd1121/1draw.png)

Nice! We've just given life to our particles! If you want to make your canvas look more like space, you can add

```js
background(0, 0, 0)
```

to your `draw()` function to make the background black.

```js
function draw() {
  background(0, 0, 0)
  drawParticles()
}
```

## Updating particles

We have one more problem: the particles don’t move or change at all! Currently, they’re just being drawn according to the properties we gave them earlier. Let’s put the Fast Fourier Transform to use and make our particles update according to the microphone input.

Just like for drawing particles, we need to set instructions for what “updating” a particle means via a method. Under the `draw` method in the `Particle` object, add

```js
this.update = function (energy) {}
```

We’re passing in an `energy`, which is the intensity of sound at each part of the FFT spectrum. In our case, this means the intensity of each particle.

There are endless ways to update a particle based on intensity of sound, but here’s what I personally came up with:

```js
this.update = function (energy) {
  this.diameter = random(5, 7) + energy * 100
  this.position.y += this.speed.y * energy * 10
  if (this.position.y > height) {
    this.position.y = 0
  }
}
```

This makes the particles shimmer (like stars in a galaxy), updates the diameter and speed based on sound intensity, and resets each particle to the top of the screen once they reach the bottom of the screen to make it look like a continuous stream of particles.

This is where you shine! Play around with these numbers, think of other ways to update the particles, and make this block your own!

Now that we’ve given instructions for updating a particle, we can finally put the Fast Fourier Transform to use and continuously draw updated particles! In the `draw()` function, remove `drawParticles()` and replace it with these two lines:

```js
let spectrum = fft.analyze()
updateParticles(spectrum)
```

This runs p5’s Fast Fourier Transform algorithm and updates each particle accordingly using another handy function from the galaxy manager.

One last thing. Browsers only let a page use sound after somebody clicks on it. Add this function to the bottom of `script.js`, which p5 runs on every click:

```js
function mousePressed() {
  userStartAudio()
}
```

Congratulations! You did it! Here’s what your entire `script.js` file should now look like:

```js
let fft

let Particle = function (position) {
  this.position = position
  this.speed = createVector(0, 1)
  this.diameter = 6
  this.color = [random(0, 255), random(0, 255), random(0, 255)]
  this.draw = function () {
    fill(this.color)
    circle(this.position.x, this.position.y, this.diameter)
  }
  this.update = function (energy) {
    this.position.y += this.speed.y * energy * 10
    if (this.position.y > height) {
      this.position.y = 0
    }
    this.diameter = random(5, 7) + energy * 100
  }
}

function setup() {
  createCanvas(windowWidth, windowHeight)
  noStroke()

  let mic = new p5.AudioIn()
  mic.start()

  fft = new p5.FFT()
  fft.setInput(mic)

  positionParticles()
}

function draw() {
  background(0, 0, 0)
  let spectrum = fft.analyze()
  updateParticles(spectrum)
}

function mousePressed() {
  userStartAudio()
}
```

Refresh your page. Make sure the page has access to your microphone, then click once on the screen. You should start seeing a shimmering galaxy that you can control with your voice!

## Hacking

There are endless ways to make this project completely your own! Go back through your code and look for anything that can be played with. Try changing the default values of your Particles, playing with the numbers in the `update` method, and think of ways you can add to this to make it even better!

Here are some ideas that take it even further:

- **Raining particles**: make every particle a thin, tall line that falls faster when it's loud.
- **An mp3 as input**: load a song with `loadSound()` in a `preload()` function, and pass it to `fft.setInput()` in place of the microphone.
