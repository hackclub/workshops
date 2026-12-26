---
title: "Draw a triangle mesh"
description: "Build a jittered grid of points and connect it into triangles."
type: guide
authors:
  - { name: "Henry Bass", github: "henrybass" }
source: "https://github.com/hackclub/blot/blob/main/guides/mesh.md"
license: "MIT"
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

### This guide is based on a tutorial on _[generativeartistry](https://generativeartistry.com/tutorials/triangular-mesh/)_ by [maxwellito](https://maxwellito.com/)

---

<img alt="triangle mesh" src="https://cdn.hackclub.com/01a2b487-b536-7ba4-927e-8fdf95da87ea/00image__1_.webp" width="512"/>

We'll build the above mesh like this:

- First, generate a grid of points, where every other line is slightly offset
- Next, offset each point according to some noise
- Then, we iterate through that grid, drawing triangles at every 3 points

### Let's start with some code

First, create a turtle:
`const t = new Turtle();`

Next, let's define a scale for the whole image:
`const size = 80`

Then, we can create a grid. This is identical to a typical rectangular grid, except we offset every other line by a bit, making it triangular.

```js
var line, dot,
    odd = false,
    lines = [],
    gap = 1;

for(var y = gap / 2; y <= size; y+= gap) {
  odd = !odd;
  line = [];
  for(var x = gap / 4; x <= size; x+= gap) {
    dot = {x: x + (odd ? gap/2 : 0), y: y};
```

Then, use the built-in blot noise function to offset the points again, this time randomly. Also, add an offset on the x axis if we're drawing an odd-numbered line.

```js
    let n = noise([x * 0.1, y * 0.1])
    line.push({
      x: x + (n*4.1 - .4) * gap  + (odd ? gap/2 : 0),
      y: y + (n*6.9 - .4) * gap
    });
  }
  lines.push(line);
}
```

Now, we need a way to draw this. We can define a simple function to render a triangle, where we simply go through every point of the triangle with the turtle `goTo` function.

```js
function drawTriangle(pointA, pointB, pointC) {
  t.goTo([pointA.x, pointA.y]);
  t.down()
  t.goTo([pointB.x, pointB.y]);
  t.goTo([pointC.x, pointC.y]);
  t.goTo([pointA.x, pointA.y]);
  t.up()
}
```

Now, to draw the whole mesh, we can iterate through the points, drawing triangles at every 3 points next to each other in 2D.

```js
var dotLine;
odd = true;

for(var y = 0; y < lines.length - 1; y++) {
  odd = !odd;
  dotLine = [];
  for(var i = 0; i < lines[y].length; i++) {
    dotLine.push(odd ? lines[y][i]   : lines[y+1][i]);
    dotLine.push(odd ? lines[y+1][i] : lines[y][i]);
  }
  for(var i = 0; i < dotLine.length - 2; i++) {
    drawTriangle(dotLine[i], dotLine[i+1], dotLine[i+2]);
  }
}

drawTurtles([ t ])
```

And, that's it! If all went well, you should have an image resembling the one at the start of the guide.
