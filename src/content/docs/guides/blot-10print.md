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
time: "30 minutes"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2b487-617e-7e9e-a4e1-8e32c300bcf9/0image.png"
---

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

The artwork seems to be a grid of slashes. Some slashes point to the top-right, others point to the bottom-right. Overall, the distribution seems to be about 50/50. If you look closely, you might notice that the slashes are just plain text: "/" or "\\". In fact, the Commodore program just prints a random sequence of characters to the screen, left to right. In the Blot editor, we'll draw those slashes as lines.

On a high level, here's our strategy:

- Like a typewriter, move horizontally, drawing a forwards or backwards slash at each square randomly. Once we hit the end of a row, return to the start.

This looks like:

<img alt="A grid that is drawn row by row: at each cell, flip a coin to draw a forward slash or a backslash" src="https://cdn.hackclub.com/01a2b487-674e-7d71-a7e3-55a1588e65d8/0image.png" width="512"/>

So, let's start making something! Boot up the editor at [blot.hackclub.com/editor](https://blot.hackclub.com/editor). Clear the starter code. As you go, run your code to see a preview of what you're building.

Let's start by defining a constant `t`: this will represent our turtle. The turtle is basically our pen - we can send it instructions like `t.up()` or `t.goTo([x,y])` to move it around. For example, calling `t.down()` places the pen on the paper, and `t.goTo([0, 0])` moves the pen to the position `0, 0`.

```
setDocDimensions(120, 120);
const t = new bt.Turtle();
```

Directly below that, write `drawLines(t.lines());`. This function draws the turtle's path in the preview window, so keep it as the last line and write the rest of your code above it.

Now, we can declare two more constants, to represent the size and spacing of our grid. It'll be useful to have these things as constants, because then we can easily change them later in the code to tweak the final image. The `gridSpacing` constant just dictates how far apart each slash of our drawing should be. A lower `gridSpacing` value means the pattern is more detailed, but you can change this value to whatever you want. The `gridSize` represents how large the final image should be.

```
const gridSize = 100;
const gridSpacing = 5;
```

Now, we can get to building up the artwork. To be able to draw each line, we can create a `draw` function. This is a block of code that takes in 4 parameters: The x and y position to draw to, along with the width and height of the slash we're going to draw.

```
function draw(x, y, width, height) {
```

First, randomly choose whether to draw a forwards or backwards slash. This can be done in code by calling `Math.random()` - a function that returns a random number between 0 and 1. If it's at least 0.5 (about half the time), we draw a forward slash.

```
  if(Math.random() >= 0.5) {
```

To actually draw the slash, we need to give the turtle a few instructions. Start by raising the pen with `t.up()`, then go to our start position at `x, y`. Lower the pen, and move to the top-right a little bit, by adding `width` and `height` to the turtle position.

```
    t.up();
    t.goTo([x, y]);
    t.down();
    t.goTo([x + width, y + height]);
```

If the random number was instead below 0.5, then we can draw a backslash. This is done in an `else` statement:

```
  } else {
```

Raise the pen, but this time, start out a bit to the right of `x, y`. Lower the pen, then move up and to the left to draw the backslash!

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

We'll want to loop through every row in the grid. Start at `y = 0` and add `gridSpacing` after each row. Stop when `y` reaches `gridSize`.

```
for (let y = 0; y < gridSize; y += gridSpacing) {
```

Each time we're at a new row, start moving horizontally by increasing `x`. At every `x` position draw a slash there by calling our `draw` function at that point. Add 10 to both coordinates so our 100 mm grid has a 10 mm margin all around it.

```
  for (let x = 0; x < gridSize; x += gridSpacing) {
    draw(x + 10, y + 10, gridSpacing, gridSpacing);
  }
}
```

And, lastly, make sure `drawLines(t.lines());` is still at the very end, after both loops. Run the code!

And, you're done! If all went well, you should be seeing something like the below art:

<img alt="The finished 10 PRINT drawing, a maze of diagonal lines" src="https://cdn.hackclub.com/01a2b487-6d32-7ee7-87c5-b630e8fcaa9b/0image.png" width="512"/>

Not quite? Compare your code with this.

<details>
<summary>The whole program</summary>

```js
setDocDimensions(120, 120);
const t = new bt.Turtle();

const gridSize = 100;
const gridSpacing = 5;

function draw(x, y, width, height) {
  if(Math.random() >= 0.5) {
    t.up();
    t.goTo([x, y]);
    t.down();
    t.goTo([x + width, y + height]);
  } else {
    t.up();
    t.goTo([x + width, y]);
    t.down();
    t.goTo([x, y + height]);
  }
}

for (let y = 0; y < gridSize; y += gridSpacing) {
  for (let x = 0; x < gridSize; x += gridSpacing) {
    draw(x + 10, y + 10, gridSpacing, gridSpacing);
  }
}

drawLines(t.lines());
```

</details>

Great job! You can still go farther with this, if you want.

- See what happens if you change the probability in our `draw` function from `0.5` to something else
- Try changing how detailed the artwork is, by tweaking `gridSpacing`
- See what other patterns emerge when you draw things other than slashes

Also - if you have a Blot on hand, go through [this guide](https://github.com/hackclub/blot/blob/main/docs/assembly/ASSEMBLY.md) for instructions on how to set it up. After that, connect your Blot and watch it draw the art you created!
