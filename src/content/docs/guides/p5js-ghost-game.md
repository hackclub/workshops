---
title: "Make a Ghost Catching Game with p5.js"
description: "Draw a creature, make it move and turn it into a timed clicking game."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://ghostship.hackclub.com/tutorial/"
topics: [Games]
languages: ["JavaScript"]
ysws: ghostship
difficulty: beginner
time: "2 hours"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-da60-781c-bd32-58d66c2a0305/p5js-ghost-game.png"
---

## Set up

1. Go to [editor.p5js.org](https://editor.p5js.org/). ![The p5.js web editor, with an arrow pointing at Sign up in the top-right corner](https://cdn.hackclub.com/01a2b494-f2e3-7e61-a28d-3d7aab585c6d/accountmake.png) Click **Sign up** in the top-right corner to make an account.
2. Fill in a user name, email, and password, or log in with GitHub or Google. ![The p5.js Sign Up form](https://cdn.hackclub.com/01a2b494-fc36-7708-bc89-8cba82a6a87a/account.png) It only asks for the minimum (a user name, an email, and a password), and only your user name shows up next to your sketches, so a nickname is fine.
3. Click the pencil next to the made-up sketch name at the top and type your own. ![The p5.js editor, with an arrow pointing at the sketch name and its pencil icon](https://cdn.hackclub.com/01a2b495-07bd-747f-9873-26d78576739d/name.png) Name your project!
4. Here's how the editor works: ![The p5.js editor with five numbered parts](https://cdn.hackclub.com/01a2b495-13da-7eac-a7f4-3bac06de90f8/1234.png)
   1. **Run:** runs your code.
   2. **Stop:** stops it.
   3. **Code:** where you write your sketch.
   4. **Preview:** shows what your game looks like.
   5. **Console:** shows errors, so look here when something breaks.

## What is p5.js?

p5.js is a JavaScript library that can be used for drawing and animating in the browser. You get a canvas, a rectangle of pixels, and simple functions like `ellipse()` and `rect()` to draw on it.

Every p5.js sketch has two special functions:

- `setup()` runs once when the sketch starts, so it's where you make the canvas.
- `draw()` runs again and again, about 60 times a second, and each run is one frame, like a page one of those flipbook animations.

The p5.js web editor starts you with this code, and in VS Code you can paste it into `sketch.js`:

```
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}
```

Click **Run**. The preview should show a light gray square.

Here's what each line does:

- `createCanvas(400, 400)` makes a drawing area 400 pixels wide and 400 pixels tall, and it's in `setup()` because you only need one canvas.
- `background(220)` paints the whole canvas one color, and with a single number that color is a shade of gray from `0` (black) to `255` (white), so `220` is light gray. It's in `draw()` so every frame starts from a clean canvas.

### How positions work

Every point on the canvas is an **(x, y)** pair, starting from `(0, 0)` in the **top-left** corner, with **x** growing to the right and **y** growing **downward**. On a 400 × 400 canvas the middle is `(200, 200)`, and inside your sketch `width` and `height` hold those sizes for you.

## Draw shapes

First, set up the screen that will display your game. Change the canvas to `createCanvas(480, 360)` (wider so it has a better aspect ratio) and the background to `background(15, 10, 25)` (dark purple), since the rest of the guide uses these values.

Drawing in p5.js works kinda like a painting! You pick a color, then draw a shape with it, and shapes drawn later go on top.

- `background(r, g, b)` fills the whole canvas, so calling it at the start of `draw()` wipes the last frame.
- `fill(r, g, b)` sets the color for the next shapes, with each number from 0-255 for red, green, and blue.
- `noStroke()` turns off outlines.
- `ellipse(x, y, w, h)` draws a circle or oval centered at (x, y).
- `rect(x, y, w, h)` draws a rectangle from its top-left corner.

In setup(), make the canvas game-sized:

```
function setup() {
  createCanvas(480, 360);
}
```

In draw(), paint the night sky and turn off outlines:

```
background(15, 10, 25);
noStroke();
```

Below that, draw a pale yellow moon, where the four numbers are its x, y, width, and height:

```
fill(255, 240, 200);
ellipse(400, 60, 50, 50);
```

Then dark purple ground along the bottom:

```
fill(40, 30, 50);
rect(0, 300, 480, 60);
```

You should see the moon near the top right and a strip of ground along the bottom.

Try moving the moon by changing `400, 60`, or make it blood red by changing the fill numbers.

## Draw your creature

Now make a drawing of your own and put it inside a **function** with `x` and `y` parameters, so you can draw it anywhere, as many times as you want, with one line.

Every shape inside uses `x` and `y` as its starting point, so the eyes move with the body.

Add this function at the bottom of your sketch to draw a minty body with two dark eyes:

```
function drawGhost(x, y) {
  noStroke();
  fill(220, 255, 230);
  ellipse(x, y, 60, 60);

  fill(20);
  ellipse(x - 12, y - 5, 10);
  ellipse(x + 12, y - 5, 10);
}
```

Then call it in draw(), where each call draws one ghost, so this draws two:

```
function draw() {
  background(15, 10, 25);
  drawGhost(240, 180);
  drawGhost(100, 80);
}
```

You should see two ghosts, one in the middle and one near the top left.

Now make it yours: add a mouth with another `ellipse()`, a hat with `rect()`, or a new color. Just keep the body about 60 pixels wide so clicks still work later.

## Make it move randomly

`random(a, b)` gives you a different number between `a` and `b` every time you call it, which is the key to anything unpredictable.

First, store the ghost's position in a variable so it can change between frames. `{ x: 240, y: 180 }` is an object, which lets one variable hold both numbers.

### Option A: Drifting

Nudge the ghost a random amount every frame so it shivers and wanders around like it's possessed.

At the top of your sketch, store where the ghost is:

```
let ghost = { x: 240, y: 180 };
```

In draw(), nudge it a little every frame, then draw it:

```
function draw() {
  background(15, 10, 25);
  ghost.x += random(-3, 3);
  ghost.y += random(-3, 3);
  drawGhost(ghost.x, ghost.y);
}
```

Run the sketch and watch the ghost drift around.

### Option B: Teleport

Use this version for the scoring and timer steps. If you tried Option A, replace its `let ghost` line and its `draw()` function. Keep `drawGhost()`.

This is what Ghost Hunt does: every 60 frames (about one second), the ghost jumps to a random spot. `frameCount` counts frames since the start, and `%` gives the remainder of a division, so `frameCount % 60 === 0` is true once every 60 frames.

At the top, make the ghost and set how many frames to wait between jumps:

```
let ghost;
let spawnEvery = 60;
```

Add a function that moves the ghost to a random spot:

```
function spawnGhost() {
  ghost = { x: random(40, width - 40), y: random(40, height - 40) };
}
```

Call it once in setup() so the ghost has a starting spot:

```
function setup() {
  createCanvas(480, 360);
  spawnGhost();
}
```

In draw(), jump every 60th frame, then draw the ghost:

```
function draw() {
  background(15, 10, 25);
  if (frameCount % spawnEvery === 0) spawnGhost();
  drawGhost(ghost.x, ghost.y);
}
```

Run the sketch. The ghost should jump to a new spot about once a second.

The `40` and `width - 40` keep the ghost from spawning half off the edge, and `drawGhost()` from [Draw your creature](#draw-your-creature) stays at the bottom of your file.

## Click to score

p5.js calls `mousePressed()` every time you click, and `mouseX` and `mouseY` hold where the click happened.

`dist()` measures the distance between two points. Since the ghost is 60 pixels wide, its radius is 30, so any click closer than 30 pixels to its center is a hit, and an `if` statement runs code only when that's true.

At the top, start the score at zero:

```
let score = 0;
```

Add mousePressed(), so a hit adds a point and moves the ghost somewhere new:

```
function mousePressed() {
  if (dist(mouseX, mouseY, ghost.x, ghost.y) < 30) {
    score++;
    spawnGhost();
  }
}
```

At the end of draw(), show the score:

```
fill(255);
textSize(16);
textAlign(LEFT, TOP);
text('Score: ' + score, 12, 10);
```

Click the ghost a few times, and the score goes up as it jumps somewhere new.

## Add a timer

`millis()` is how many milliseconds have passed since the sketch started (1000 ms = 1 second), so you can save it when the round begins and subtract to see how long the round has lasted.

At the top, set how many seconds a round lasts:

```
let duration = 30;
let startTime;
```

In setup(), save when the round started:

```
startTime = millis();
```

In draw(), before drawing the ghost, work out how much time is left:

```
let elapsed = (millis() - startTime) / 1000;
let timeLeft = max(0, duration - elapsed);
```

Then show it in the top-right corner:

```
textAlign(RIGHT, TOP);
text('Time: ' + ceil(timeLeft), width - 12, 10);
```

Run the sketch and click the ghost. You should see the score increase while the timer counts down.

## Put it together

A `state` variable decides what the screen shows: `'start'` shows a title, `'play'` runs the game, and `'over'` shows your score, with a click moving between them.

Here's the complete game, piece by piece. Clear the editor, then copy each piece in, top to bottom:

Start with the variables, where state is always one of start, play, or over:

```
let ghost;
let score = 0;
let duration = 30;
let startTime;
let state = 'start';
let spawnEvery = 60;
```

setup() makes the canvas and the first ghost:

```
function setup() {
  createCanvas(480, 360);
  spawnGhost();
}
```

draw() begins with the start and game-over screens, and return stops draw() early so nothing below it runs:

```
function draw() {
  background(15, 10, 25);

  if (state === 'start') {
    textAlign(CENTER, CENTER);
    fill(255);
    textSize(22);
    text('Click to start', width / 2, height / 2);
    return;
  }

  if (state === 'over') {
    textAlign(CENTER, CENTER);
    fill(255);
    textSize(22);
    text('Game over\nScore: ' + score + '\nClick to retry', width / 2, height / 2);
    return;
  }
```

Still in draw(): end the round when the time runs out:

```
  let elapsed = (millis() - startTime) / 1000;
  let timeLeft = max(0, duration - elapsed);
  if (timeLeft <= 0) {
    state = 'over';
    return;
  }
```

Then move and draw the ghost, show the score and time, and close draw():

```
  if (frameCount % spawnEvery === 0) spawnGhost();
  drawGhost(ghost.x, ghost.y);

  textAlign(LEFT, TOP);
  fill(255);
  textSize(16);
  text('Score: ' + score, 12, 10);
  textAlign(RIGHT, TOP);
  text('Time: ' + ceil(timeLeft), width - 12, 10);
}
```

mousePressed() starts a new round from the start or game-over screen, and scores hits during play:

```
function mousePressed() {
  if (state === 'start' || state === 'over') {
    state = 'play';
    score = 0;
    startTime = millis();
    spawnGhost();
    return;
  }
  if (dist(mouseX, mouseY, ghost.x, ghost.y) < 30) {
    score++;
    spawnGhost();
  }
}
```

Last, the two helper functions from earlier:

```
function spawnGhost() {
  ghost = { x: random(40, width - 40), y: random(40, height - 40) };
}

function drawGhost(x, y) {
  noStroke();
  fill(220, 255, 230);
  ellipse(x, y, 60, 60);
  fill(20);
  ellipse(x - 12, y - 5, 10);
  ellipse(x + 12, y - 5, 10);
}
```

Click to start, play until time runs out, then click again to check that the score resets.

And that's Ghost Hunt! Just like the [demo game here](https://ghostship.hackclub.com/play/).

## Make it unique

Now it's time to **do your own thing**! We want you to learn and try new things on your own, and it's no fun if you only copy the guide. Here are some ideas to get you started:

### Your own enemies

Swap the ghost for another spooky creature! A bat, skeleton, eyeball, anything that's scary works.

### Your own colors

Pick your own unique color scheme! Whether that's an icy cold wasteland or a blood-red moon, use `background()` for the sky, `fill()` for the inside of shapes and text, and `stroke()` for outlines.

### Your own font

The base game uses p5's default font. Search up another one from this [list of web-safe fonts](https://www.w3schools.com/cssref/css_websafe_fonts.php) and change it with `textFont()`, like `textFont('Georgia')`.

### Your own scene

Draw a graveyard with tombstones, a haunted house, a full moon, stars, or fog instead of a plain background. Build it out of simple shapes in `draw()`, right after `background()`: a big `ellipse()` for the moon, a `rect()` with an `arc()` on top for each tombstone, tiny ellipses for stars. Draw your scene before the ghost so the ghost stays on top.

### Your own story

Give it a name and a reason to click, like catching bats before sunrise, feeding candy to a monster, or zapping zombies off your lawn, and put it on the start screen. Then try to tie your creatures, colors, and scene into that story.

### Your own rules

Change the timer, the ghost size, how fast it jumps, or what counts as a point, or add a creature that loses you points if you click it.

### Features to add

Here are some example features you can add! There's no code to copy from here, you'll be given a link to the relevant p5js documentation and an example you can open, play with, and figure out for your own game. Check out this [expanded demo](https://ghostship.hackclub.com/demo/) or [Circle Clicker](https://p5js.org/examples/Games-Circle-Clicker/) for how you might implement it yourself.

### Small wobble

Make your creature shiver in place by nudging its position a tiny random amount every frame.

Docs: [`random()`](https://p5js.org/reference/p5/random/)

Example: [Random](https://p5js.org/examples/Calculating-Values-Random/)

### Floating movement

Give your creature a speed in x and y so it drifts around and bounces off the edges of the canvas.

Docs: [`constrain()`](https://p5js.org/reference/p5/constrain/)

Example: [Bouncing ball](https://p5js.org/examples/Classes-And-Objects-Shake-Ball-Bounce/)

### Another creature

Draw something new, like a pumpkin or a bat, out of arcs, triangles, and custom shapes, then use it as a bonus target or something to avoid.

Docs: [`arc()`](https://p5js.org/reference/p5/arc/)[`triangle()`](https://p5js.org/reference/p5/triangle/)[`beginShape()`](https://p5js.org/reference/p5/beginShape/)

Example: [Shape primitives](https://p5js.org/examples/Shapes-And-Color-Shape-Primitives/)

### Transparent ghosts

Add a fourth number to fill() for transparency, then use sin() and map() to make your creature fade in and out.

Docs: [`fill()`](https://p5js.org/reference/p5/fill/)[`sin()`](https://p5js.org/reference/p5/sin/)[`map()`](https://p5js.org/reference/p5/map/)

Example: [Sine and cosine](https://p5js.org/examples/Angles-And-Motion-Sine-Cosine/)

### Get harder over time

Use lerp() to shrink the time between jumps as the round goes on, so the game keeps speeding up.

Docs: [`lerp()`](https://p5js.org/reference/p5/lerp/)[`constrain()`](https://p5js.org/reference/p5/constrain/)[`frameCount()`](https://p5js.org/reference/p5/frameCount/)

Example: [Interpolate](https://p5js.org/examples/Calculating-Values-Interpolate/)

### Particle burst

Keep a list of tiny dots that fly out when you catch something, fade away, and get removed from the list.

Docs: [`random()`](https://p5js.org/reference/p5/random/)[`Array splice()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice)

Example: [Smoke particle system](https://p5js.org/examples/Math-And-Physics-Smoke-Particle-System/)

### Explore the p5.js docs

The [p5.js reference](https://p5js.org/reference/) lists every function with examples you can try, so look up these 5 and use 1-2 of them in your game:

- [`loadImage()`](https://p5js.org/reference/p5/loadImage/) and [`image()`](https://p5js.org/reference/p5/image/): draw your own picture instead of shapes.
- [`rotate()`](https://p5js.org/reference/p5/rotate/): spin or tilt your creature.
- [`noise()`](https://p5js.org/reference/p5/noise/): smooth, floaty movement that's less jittery than `random()`.
- [`lerpColor()`](https://p5js.org/reference/p5/lerpColor/): fade between two colors, like a sky turning blood red.
- [`keyIsDown()`](https://p5js.org/reference/p5/keyIsDown/): add keyboard controls.
