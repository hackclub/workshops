---
title: "p5.js Basics: Draw a Snowman"
description: "Learn p5.js drawing, input and images by animating a snowman who is scared of the dark."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://keyframe.hackclub.com/docs/p5js/"
topics: ["Web"]
category: "Graphics and animation"
languages: ["JavaScript"]
ysws: keyframe
difficulty: beginner
time: "1 hour"
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-daed-761c-84bf-517ef867e744/p5js-snowman.png"
---

Welcome to the p5.js tutorial page! In this guide, you'll learn the basics of p5.js and make a snowman who's scared of the dark.

![A snowman with a pink party hat and bowtie sitting on a blue sky with a grassy field, smiling but frowning when the sky turns dark](https://cdn.hackclub.com/01a2b494-f9f5-7966-a3c2-77ec32b917df/final.gif)

## What is p5.js?

[p5.js](https://p5js.org) is a beginner-friendly and free-to-use art tool that extends [JavaScript](https://www.javascript.com/), a programming language that websites use. In technical terms, p5.js is a JavaScript *library*, which means it contains a bunch of code, and bunch of blocks of code (functions) that specialize in making web graphics.

p5.js can be used to make art, animations, and even games! Their website, [p5js.org](https://p5js.org), has many tutorials, guides, and a large, active community.

## Environment setup

There are two ways to code with p5js:

1. [p5.js web editor](https://editor.p5js.org/) (online text editor)
2. p5.js with [VSCode](https://code.visualstudio.com) (local text editor)

The [p5.js tutorial page](https://p5js.org/tutorials/setting-up-your-environment/) has a good guide for setting up both these environments. For beginners, I recommend using the [p5js web editor](https://editor.p5js.org/).

This sketch uses p5.js 2. In the editor’s file list, open `index.html` and find the script that loads `p5.js` or `p5.min.js`. Replace **that line** with this one, keeping the script for `sketch.js` below it.

```html
<script src="https://cdn.jsdelivr.net/npm/p5@2.4.0/lib/p5.min.js"></script>
```

## Basic commands

A p5.js project is a website containing 3 files:

- *index.html* structures the content that gets displayed in the browser.
- *style.css* styles and decorates the HTML page.
- Finally, *sketch.js* provides interactive content in your HTML page.

*sketch.js* is where we'll be coding our p5.js animation. By default, *sketch.js* contains the following code:

```js
function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}
```

There are two functions in *sketch.js*:

- `setup()` runs its code once at the beginning of the program.
- `draw()` tries to run its code 60 times a second after `setup()`.

Inside these functions are two lines of code:

- `createCanvas(400, 400)` creates a 400 pixel wide by 400 pixel tall `<canvas>` element in the HTML page that p5.js can display animations in.
- `background(220)` paints the canvas a grayscale value of 220 (on a scale of 0-255).

Make the background blue by changing the number in `background(220)` to a 3-value rgb color:

`background(56, 161, 206); // or any blue you want` 

Code runs from top to bottom. To make the grass for our snowman, we'll run the `rect()` function after `background()` to make a green block of grass:

```js
function draw() {
  background(56, 161, 206); // or any blue you want

  // grass
  fill(123, 201, 97); // or any green you want
  rect(
    0, // x-position
    300, // y-position
    400, // width
    100 // height
  );
}
```
![A blue sky with a grassy field](https://cdn.hackclub.com/01a2b495-0408-7e31-8670-a093c77975fd/grass.png)

### Documentation

There isn't much you can do with only 2 lines of code, but if you don't already know p5.js, how do you code with p5.js? The solution is to read the **documentation**.

Documentation is text that explains how software works or how to use it. In our case, the p5.js documentation contains a list of all its functions with examples; it can be found at [p5.js.org/reference](https://p5js.org/reference).

Place 3 [circle()](https://p5js.org/reference/p5/circle/) functions after the grassy field (`rect()`) to create the body.

**Solution:**
```js
// snowman
fill(255);
//   x   y   diameter
circle(200, 300, 100); // bottom snowball
circle(200, 250, 100); // middle snowball
circle(200, 200, 100); // top
```

Now give the snowman a carrot nose with the [triangle()](https://p5js.org/reference/p5/triangle/) function.

**Solution:**
```js
// nose
fill(255, 153, 51); // or any orange you want
triangle(
  200, 200, // point 1
  200, 225, // point 2
  275, 212 // point 3
);
```

Finally, add a smiley face using the [arc()](https://p5js.org/reference/p5/arc/) function!

The `arc()` function has 6 input values (parameters):

- **x**: How far from the left the center of the arc is
- **y**: How far from the top the center of the arc is
- **width**: How wide the arc is
- **height**: How tall the arc is
- **start**: Where the arc begins, measured in radians (ie. `PI/2`)
- **stop**: Where the arc ends, measured in radians (ie. `TWO_PI`)

Here's an example of an `arc()` function:

`arc(20, 30, 80, 50, PI, TWO_PI);`
![Visual explainer on how to use the arc() function in p5.js](https://cdn.hackclub.com/01a2b495-16df-73b9-9eed-c7db423d84eb/arc.png)
![Unit circle marked with radians](https://cdn.hackclub.com/01a2b495-1ec9-7cbe-829f-a3c64a564cce/unitcircle.png)

**Solution:**
```js
// mouth
fill(255);
arc(200, 225, 50, 25, 0, PI);
```
![A white snowman with a nose and mouth sitting on a blue sky with a grassy field](https://cdn.hackclub.com/01a2b495-28dc-7c17-bc8f-f43d16f1e968/base.png)

### Getting mouse input

Let's code the snowman's eyes to follow our mouse pointer and blink when we click the screen! We'll need two 'drawings' for the eyes: one open, and one closed.

Start with open eyes using the [circle()](https://p5js.org/reference/p5/circle/) function:

**Solution:**
```js
// open eyes
fill(0);
circle(180, 180, 5);
circle(220, 180, 5);
```

Then make the closed eyes with the [line()](https://p5js.org/reference/p5/line/) function.

**Solution:**
```js
// closed eyes
//   x1  y1  x2  y2
line(168, 180, 176, 180);
line(208, 180, 216, 180);
```

To get the location of our mouse, we can pass the [mouseX](https://p5js.org/reference/p5/mouseX/) and [mouseY](https://p5js.org/reference/p5/mouseY/) variables (data values) as *parameters* (function input values) for `circle()`. Dividing these numbers keeps the eyes near their original position.

```js
// open eyes
circle(172+mouseX/40, 180+mouseY/40, 5);
circle(212+mouseX/40, 180+mouseY/40, 5);
```

Try making the closed eyes follow the mouse position the same way!

**Solution:**
```js
// closed eyes
//   x1        y1        x2        y2
line(168+mouseX/40, 180+mouseY/40, 176+mouseX/40, 180+mouseY/40);
line(208+mouseX/40, 180+mouseY/40, 216+mouseX/40, 180+mouseY/40);
```
![A white snowman looking around sitting on a blue sky with a grassy field](https://cdn.hackclub.com/01a2b495-33a8-7ae7-8dc4-c4201e25fa00/eyes.gif)

To check if the mouse is clicked, we need to use an *if statement*. An *if statement* executes different lines of code depending if a statement is `true` or `false`. Here's what an if statement looks like:

```js
if ( x ) {
  // this code runs if x is true
} else if ( y ) {
  // this code runs if x is false, but y is true
} else {
  // this code runs if both x and y are false
}
```

Use [`mouseIsPressed`](https://p5js.org/reference/p5/mouseIsPressed/) to tell whether a mouse button is down. Replace the eye drawings with this conditional, leaving `fill(0)` above it.

**Solution:**
```js
if (mouseIsPressed) {
  // closed eyes
  //   x1        y1        x2        y2
  line(168+mouseX/40, 180+mouseY/40, 176+mouseX/40, 180+mouseY/40);
  line(208+mouseX/40, 180+mouseY/40, 216+mouseX/40, 180+mouseY/40);
} else {
  // open eyes
  circle(172+mouseX/40, 180+mouseY/40, 5);
  circle(212+mouseX/40, 180+mouseY/40, 5);
}
```

You now have a blinking snowman! Great job!

![A white snowman blinking and looking around sitting on a blue sky with a grassy field](https://cdn.hackclub.com/01a2b495-3e4c-7185-a30a-749b8af27e50/blink.gif)

### Loading images

Pick up your pencil and draw a hat and bow for your snowman! I like to draw using [Krita](https://krita.org), but you can use any drawing program you'd like.

If you're not in the mood to draw, download the example [hat.png](https://keyframe.hackclub.com/public/img/docs/p5js/hat.png) and [bow.png](https://keyframe.hackclub.com/public/img/docs/p5js/bow.png) files.

To upload your hat and bowtie pictures in the p5.js web editor, click the arrow under the play button to expand the left menu. Then click the plus button next to 'Sketch Files' and click 'Upload File'.

![Uploading an image into p5.js's web editor](https://cdn.hackclub.com/01a2b495-4a1f-78f1-9af1-74c19b91e4e1/image.gif)

On Visual Studio Code, open the Explorer panel, then right-click on the empty space and click "Open Containing Folder". Upload your images into the folder and re-open VS Code.

![Right-click menu next to the VS Code explorer panel](https://cdn.hackclub.com/01a2b495-55da-7dda-b756-a68fd30edc59/vsc.png)

---

Before drawing images onto the canvas, you need to load them into p5.js with [loadImage()](https://p5js.org/reference/p5/loadImage/).

Replace your existing `setup` with this block. Loading each image once keeps the browser from requesting it again every frame.

```js
let hat, bow;

async function setup() {
  createCanvas(400, 400);
  hat = await loadImage("hat.png");
  bow = await loadImage("bow.png");
}
```

`loadImage()` needs time to fetch an image. Marking `setup` as `async` lets us use `await` to pause that function until each image is ready. The browser can still respond to other events while it waits. We declare `hat` and `bow` outside the function so `draw` can use them too.

Now that your images are loaded, you can call the [image()](https://p5js.org/reference/p5/image/) function in the [draw()](#basic-commands) function to insert the pictures into the canvas.

```js
// hat and bow
image(hat, 165, 75);
image(bow, 175, 245);
```

To scale the image down, divide the [width](https://p5js.org/reference/p5.Image/width/) and [height](https://p5js.org/reference/p5.Image/height/) properties:

`image(hat, 165, 75, hat.width/4, hat.height/4);`

Add the bow using another [image()](https://p5js.org/reference/p5/image/) function.

**Solution:**
`image(bow,175,245, bow.width/4, bow.height/4);`

Your snowman now has a fire fit!

![A snowman with a pink party hat and bowtie sitting on a blue sky with a grassy field](https://cdn.hackclub.com/01a2b495-5f99-7686-b580-6ea6b8e36836/accessories.png)

### Getting keyboard input

We'll have the space key turn the background to night and make the snowman sad. Check if the space key is pressed by passing "Space" in the [keyIsDown()](https://p5js.org/reference/p5/keyIsDown/) function.

Make an [if statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else) that checks if `keyIsDown("Space")` is true. If the space key is pressed, [color the background](https://p5js.org/reference/p5/background/) black. Otherwise, color it blue.

**Solution:**
```js
if (keyIsDown("Space")) {
  background(0);
} else {
  background(56, 161, 206); // or any blue you want

}
```

(Want to use a different key? Take a look at the [KeyboardEvent.code](https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_code_values) list!)

For the smiley face, turn that smiley face into a frown by setting its start and stop values to `PI` and `TWO_PI` for the upper half of the ellipse.

**Solution:**
```js
if (keyIsDown("Space")) {
  arc(200,230,50,25,PI,TWO_PI);
} else {
  arc(200,225,50,25,0,PI);
}
```
![A snowman with a pink party hat and bowtie sitting on a blue sky with a grassy field, smiling but frowning when the sky turns dark](https://cdn.hackclub.com/01a2b494-f9f5-7966-a3c2-77ec32b917df/final.gif)

## Put it all together

Here’s the complete `sketch.js`. Put `hat.png` and `bow.png` beside it and press Play. Click the preview so it receives keyboard input. Hold the mouse button to blink, then hold Space to see the frown.

```js
let hat, bow;

async function setup() {
  createCanvas(400, 400);
  hat = await loadImage("hat.png");
  bow = await loadImage("bow.png");
}

function draw() {
  const night = keyIsDown("Space");
  if (night) background(0);
  else background(56, 161, 206);

  fill(123, 201, 97);
  rect(0, 300, 400, 100);
  fill(255);
  circle(200, 300, 100);
  circle(200, 250, 100);
  circle(200, 200, 100);
  fill(255, 153, 51);
  triangle(200, 200, 200, 225, 275, 212);

  fill(255);
  if (night) arc(200, 230, 50, 25, PI, TWO_PI);
  else arc(200, 225, 50, 25, 0, PI);

  const dx = mouseX / 40;
  const y = 180 + mouseY / 40;
  fill(0);
  if (mouseIsPressed) {
    line(168 + dx, y, 176 + dx, y);
    line(208 + dx, y, 216 + dx, y);
  } else {
    circle(172 + dx, y, 5);
    circle(212 + dx, y, 5);
  }
  image(hat, 165, 75, hat.width / 4, hat.height / 4);
  image(bow, 175, 245, bow.width / 4, bow.height / 4);
}
```

You've finished the tutorial! Congrats on making it this far! Now it's time to make your own animation.

If you need inspiration, check out [OpenProcessing](https://openprocessing.org/discover/) for lots of great examples. Good luck and have fun!

![White rabbit with a bowtie and bucket hat grins in front of the camera, saying 'Thanks for following the tutorial!'. Bottom text contains a signature.](https://cdn.hackclub.com/01a2b495-6a62-78dd-b88c-3181c24e873a/thanks.png)
