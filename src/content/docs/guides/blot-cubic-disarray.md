---
title: "Cubic Disarray"
description: "Recreate Georg Nees' grid of squares that falls into disorder."
type: guide
authors:
  - { name: "Henry Bass", github: "henrybass" }
source: "https://github.com/hackclub/blot/blob/main/guides/cubic_disarray.md"
license: MIT
ysws: blot
topics: ["Software"]
tags: ["blot"]
category: "Blot drawings"
languages: ["JavaScript"]
difficulty: beginner
time: "20 minutes"
finish: false
imported: true
---

:::note
This guide uses Blot's old turtle functions, such as `drawTurtles`, which the current [Blot editor](https://blot.hackclub.com/editor) no longer includes. Paste the setup code below at the very top of your program, write the guide's code under it, and keep `drawTurtles` or `renderTurtles` as the last line.

<details>
<summary>Setup code</summary>

```js
// Old Blot turtle functions, rebuilt on the current toolkit (bt)
const rand = bt.rand;
const randInRange = bt.randInRange;
const noise = bt.noise;
const lerp = (a, b, t) => a + (b - a) * t;

class Turtle extends bt.Turtle {
  constructor(start) {
    super();
    if (start) this.jump(start);
  }
  get end() { return this.path.at(-1).at(-1); }
  get ct() { return bt.bounds(this.path).ct; }
  join(other) { this.path.push(...other.path); return this; }
  resample(step) { bt.resample(this.path, step); return this; }
  iteratePath(fn) { bt.iteratePoints(this.path, fn); return this; }
  interpolate(t) { return [...bt.getPoint(this.path, t)]; }
  getAngle(t) { return bt.getAngle(this.path, t); }
  getNormal(t) { return bt.getNormal(this.path, t); }
  rotate(angle, origin) { bt.rotate(this.path, angle, origin); return this; }
  translate(offset) { bt.translate(this.path, offset); return this; }
}
const createTurtle = (start) => new Turtle(start);

// Draws the turtles, scaled to fit Blot's 125 x 125 mm page
function drawTurtles(turtles) {
  const lines = [turtles].flat().flatMap((turtle) => turtle.lines());
  if (lines.length === 0) return;
  const { width, height, cc } = bt.bounds(lines);
  bt.scale(lines, 115 / Math.max(width, height), cc);
  bt.translate(lines, [62.5, 62.5], cc);
  setDocDimensions(125, 125);
  drawLines(lines);
}
const renderTurtles = drawTurtles;
```

</details>
:::

**_Georg Nees_** was a pioneer of digital art, responsible for interesting works like Cubic Disarray.

<img alt="cubic disarray" src="https://cdn.hackclub.com/01a2b487-7d5b-7576-a8b8-6de06348b084/0im.webp" width="512"/>

Let's try to recreate this in the Blot editor. A good first step to reverse engineering any artwork is to break it down into the obvious components. There's a grid of squares, and the squares closer to the bottom seem to be rotated more and more.

We can get started by setting up a turtle, and define some constants:

```js
const t = createTurtle()

const size = 10
const squareSize = 1

// ... other code goes here ...

drawTurtles([ t ])
```

Obviously we'll need a way to draw these rotated squares, so let's define a function for that:

```js
function draw(x, y, width, height, theta) {
  t.up()
  let startX = x - height / 2
  let startY = y - height / 2

  t.goTo(rotatePoints(x, y, startX, startY, theta))
  t.down()
  t.goTo(rotatePoints(x, y, startX + width, startY, theta))
  t.goTo(rotatePoints(x, y, startX + width, startY + height, theta))
  t.goTo(rotatePoints(x, y, startX, startY + height, theta))
  t.goTo(rotatePoints(x, y, startX, startY, theta))
  t.up()
}
```

This function takes in a `x`, `y` position, along with a `width` and `height` for the square. Lastly, we'll want a `theta` to rotate the points by. The function works by creating a square path, and rotating it around the center by a given amount. We still need to define how to do this rotation, though.

This can be done using the sine and cosine functions. They decompose a given angle into an x and y component, which we can use to perform the rotation. The function takes in:

- An origin x and y to rotate around
- The x and y to rotate
- The angle to rotate by

It then returns the rotated points as an array.

```js
function rotatePoints(ox, oy, x, y, theta) {
  let dx = x - ox
  let dy = y - oy
  let newX = dx * Math.cos(theta) - dy * Math.sin(theta)
  let newY = dx * Math.sin(theta) + dy * Math.cos(theta)
  return [newX + ox, newY + oy]
}
```

Great, we're almost done! Now it's down to simply drawing the grid. Loop over every x and y in some range, and draw a square there. We rotate them by a random amount, scaled proportional to how low the square is on the screen.

```js
for (let x = 0; x < size; x++) {
  for (let y = 0; y < size; y++) {
    draw(x, y, squareSize, squareSize, (Math.random() - 0.5) * ((10 - y) / 10))
  }
}
```

And, you're done! The final result should look something like this in the editor:

<img alt="A grid of squares that are neat at the top and more and more scattered towards the bottom" src="https://cdn.hackclub.com/01a2b487-7e19-7085-8e48-17b9c7375f35/0image.png" width="512"/>
