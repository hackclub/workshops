---
title: "10PRINT"
description: "Recreate the classic 10PRINT maze pattern with random diagonal lines."
type: guide
authors:
  - { name: "Henry Bass", github: "henrybass" }
source: "https://github.com/hackclub/blot/blob/main/guides/10PRINT.md"
license: MIT
ysws: blot
topics: ["Software"]
tags: ["blot"]
category: "Blot drawings"
languages: ["JavaScript"]
difficulty: beginner
time: "25 minutes"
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

## Beginner, 25min

_This tutorial is aimed at beginners, but it works best if you have a little prior programming experience._

"10PRINT" is one of the oldest and most well-known examples of generative art. It was originally created for the Commodore 64 in BASIC, and the code looked like this:
`10 PRINT CHR$(205.5+RND(1)); : GOTO 10`
From just that one line, the following intricate pattern is created:

<img alt="10print" src="https://cdn.hackclub.com/01a2b487-5fad-7521-b278-ecce6bc265ab/0the_ppg256_article_image.webp" width="512"/>

There's even a book named after this program: [10print.org](https://10print.org/)! For this guide, let's try to replicate this artwork for **_Blot_**. (This tutorial works fine if you don't have one!)

A Blot is a small drawing robot that can be programed from a browser. You send it instructions through code, and it follows those instructions to create a drawing. By the end of this guide, you will have created some art that can be drawn by the machine!



<img alt="The Blot machine drawing a pattern on lined paper" src="https://cdn.hackclub.com/01a2b487-617e-7e9e-a4e1-8e32c300bcf9/0image.png" width="512"/>

Here are some examples of art people have made with Blot:

<img alt="Blot art: layered mountains made of wavy lines with tiny trees" src="https://cdn.hackclub.com/01a2b487-641c-7762-bd40-16b6d67f48d0/landscape.png" width="512"/>

<img alt="Blot art: branching roots that hang downwards" src="https://cdn.hackclub.com/01a2b487-722f-789b-80f2-a5b732e47fe4/roots.png" width="512"/>



Now, let's take another look at the original 10PRINT artwork that we'll try to replicate.

<img alt="10print" src="https://cdn.hackclub.com/01a2b487-5fad-7521-b278-ecce6bc265ab/0the_ppg256_article_image.webp" width="512"/>

The artwork seems to be a grid of slashes. Some slashes point to the top-right, others point to the bottom-right. Overall, the distribution seems to be about 50/50. If you look closely, you might notice that the slashes are just plain text: "/" or "\\". In fact, the Commodore program just prints a random sequence of characters to the screen, left to right. The challenge is, in the Haxidraw editor, you can't write symbols directly to the screen - we'll have to draw the slashes as lines.

On a high level, here's our strategy:

- Like a typewriter, move horizontally, drawing a forwards or backwards slash at each square randomly. Once we hit the end of a row, return to the start.

This looks like:

<img alt="A grid that is drawn row by row: at each cell, flip a coin to draw a forward slash or a backslash" src="https://cdn.hackclub.com/01a2b487-674e-7d71-a7e3-55a1588e65d8/0image.png" width="512"/>

So, let's start making something! Boot up the editor at [blot.hackclub.com/editor](https://blot.hackclub.com/editor). On the left side of the screen, you write code. On the other side, you can see a preview of what you're building. At any point, press "**Run Code**" at the top to see what you've made so far.

Let's start by defining a constant `t`: this will represent our turtle. The turtle is basically our pen - we can send it instructions like `t.up()` or `t.goTo([x,y])` to move it around. For example, calling `t.down()` places the pen on the paper, and `t.goTo([0, 0])` moves the pen to the position `0, 0`.

```
const t = new Turtle();
```

Directly below that, write `drawTurtles(t);`. This function draws the turtle's path in the preview window, so keep it as the last line and write the rest of your code above it.

Now, we can declare two more constants, to represent the size and spacing of our grid. It'll be useful to have these things as constants, because then we can easily change them later in the code to tweak the final image. The `gridSpacing` constant just dictates how far apart each slash of our drawing should be. A lower `gridSpacing` value means the pattern is more detailed, but you can change this value to whatever you want. The `gridSize` represents how large the final image should be.

```
const gridSize = 10;
const gridSpacing = 0.5;
```

Now, we can get to building up the artwork. To be able to draw each line, we can create a `draw` function. This is a block of code that takes in 4 parameters: The x and y position to draw to, along with the width and height of the slash we're going to draw.

```
function draw(x, y, width, height) {
```

First, randomly choose whether to draw a forwards or backwards slash. This can be done in code by calling `rand()` - a function that returns a random number between 0 and 1. If it's greater than 0.5, (this will be true 50% of the time), we draw a backslash.

```
  if(Math.random() >= 0.5) {
```

To actually draw the slash, we need to give the turtle a few instructions. Start by raising the pen with `t.up()`, then go to our start position at `x, y`. Lower the pen, and move to the bottom-right a little bit, by adding `width` and `height` to the turtle position.

```
    t.up();
    t.goTo([x, y]);
    t.down();
    t.goTo([x + width, y + height]);
```

If the random number was instead below 0.5, then we can draw a forward slash. This is done in an `else` statement:

```
  } else {
```

Raise the pen, but this time, start out a bit to the right of `x, y`. Lower the pen, and then move down by `height` from `x, y`. That's a forward slash!

```
    t.up();
    t.goTo([x + width, y]);
    t.down();
    t.goTo([x, y + height]);
  }
}
```

Visually, this looks like:

<img alt="An arrow from [x, y] to [x + width, y + height]" src="https://cdn.hackclub.com/01a2b487-6981-7d4a-a0a1-6129c20e1bb4/0image.png" width="512"/>

We've finished the drawing function, but we still need to call it. To run some code repeatedly, we use a `for` loop. We move across each row, left to right. At each grid cell, we call the `draw` function to draw the random slash. Once we hit the end of a row, we return to the start.

If you need a refresher on how for loops work, the syntax is like this:

```
for (code to run at the start of the loop;
	keep looping as long as this code is true;
	do this every loop) {
	run this code every loop;
}
```

We'll want to loop through every row in the grid. By setting `y` to negative `gridSize`, we effectively shift the whole image down the screen. We do this to ensure that it's within range for the Haxidraw to draw. To move to the next row, we add `gridSpacing` to `y` every time we loop. We only break once `y` reaches zero, because that means it's traveled a total distance of `gridSize`, and we've drawn the image.

```
for (let y = -gridSize; y < 0; y += gridSpacing) {
```

Each time we're at a new row, start moving horizontally by increasing `x`. At every `x` position draw a slash there by calling our `draw` function at that point.

```
  for (let x = 0; x < gridSize; x += gridSpacing) {
    draw(x, y, gridSpacing, gridSpacing);
  }
}
```

And, lastly, let's draw this to the screen! This is done simply by calling the function `drawTurtles` with the turtle we defined at the start.

`drawTurtles([ t ]);`

And, you're done! If all went well, you should be seeing something like the below art:

<img alt="The finished 10 PRINT drawing, a maze of diagonal lines" src="https://cdn.hackclub.com/01a2b487-6d32-7ee7-87c5-b630e8fcaa9b/0image.png" width="512"/>

Great job! You can still go farther with this, if you want.

- See what happens if you change the probability in our `draw` function from `0.5` to something else
- Try changing how detailed the artwork is, by tweaking `gridSpacing`
- See what other patterns emerge when you draw things other than slashes

Also - if you have a Haxidraw on hand, go through [this guide](https://github.com/hackclub/blot/blob/main/docs/assembly/ASSEMBLY.md) for instructions on how to set it up. After that, press "run machine", and watch the Haxidraw draw the art you created!
