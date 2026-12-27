---
title: "Let's draw a tree"
description: "Turn abstract scribbles into a tree in the Blot editor."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/blot/blob/main/guides/tree.md"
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

> You can follow along in this editor: [https://blot.hackclub.com/editor](https://blot.hackclub.com/editor?guide=tree)

We're going to use abstract scribbles to make a tree that looks like this.

<img alt="A tree drawn with abstract scribbles" src="https://cdn.hackclub.com/01a29f7d-d719-790b-8b0b-3f02e5d77527/b2b3b319-1b0f-4c0e-bf78-d8323ab577d4.png" height="512"/>

## the trunk

<img alt="The trunk of the tree, drawn with short scribbled marks" src="https://cdn.hackclub.com/01a29f7d-d80c-79d5-be04-7a3b1a535897/4b0b06ea-4f71-4468-8f92-ed147507aa0e.png" height="512"/>

Let's look at that a bit closer.

<img alt="A closer look at the scribbled trunk" src="https://cdn.hackclub.com/01a29f7d-d946-7c7e-8840-b52ab01ab317/5f3fac4c-7b52-4cdb-9230-5f9c85fa0070.png" height="512"/>

To start the trunk let's draw some lines.

```js
let trunk = createTurtle();

// notice this pattern of using t which is 0 to 1
let iMax = 3; // the number of lines
for (let i = 0; i < iMax; i++) {
  const t = i / (iMax - 1);
  const x = t * 0.6; // this factor sets the spacing
  const trunkLine = createTurtle([x, 0]);
  trunkLine.left(90);

  trunkLine.forward(2.8);

  trunk.join(trunkLine);
}

// ...

renderTurtles(trunk);
```

<img alt="Three straight vertical lines" src="https://cdn.hackclub.com/01a29f7d-d9eb-7cc7-8a74-c1962836ba52/5a6e291a-177f-44b5-913d-e7a2f92c77ff.png" height="512"/>

Now let's reach for the secret ingredient, perlin noise.

```js
trunkLine
  .forward(2.8)
  .resample(0.02) // we resample so we have points to move
  .iteratePath((pt, tValue) => {
    const [x, y] = pt;
    pt[0] += noise(y * 1.8) * -0.3; // shake them up a little
    pt[0] += Math.sin(y * 0.05); // give a little curve
  });
```

<img alt="Three wavy vertical lines, bent by Perlin noise" src="https://cdn.hackclub.com/01a29f7d-daaa-7c16-ac3e-04a7169bac06/8c7fd1fa-3572-4348-8a94-65710bdff7ef.png" height="512"/>

We add a few more lines and make a gradient by filtering more out to the right.

```js
.iteratePath((pt, tValue) => {
  const [ x, y ] = pt;
  pt[0] += noise(y*1.8)*-0.3; // shake them up a little
  pt[0] += Math.sin(y*0.05);  // give a little curve

  if (rand() < t*0.44) return "BREAK"; // filter out points
})
```

<img alt="A trunk of wavy lines, solid on the left and more and more broken towards the right" src="https://cdn.hackclub.com/01a29f7d-db3e-733f-b4ab-4bd01c733f8f/17dee286-c4a2-4bf3-9103-158060bc17c2.png" height="512"/>

Keep the first and last line solid.

```js
.iteratePath((pt, tValue) => {
  const [ x, y ] = pt;
  pt[0] += noise(y*1.8)*-0.3; // shake them up a little
  pt[0] += Math.sin(y*0.05);  // give a little curve

  if (t === 0 || t === 1) return pt; // keep the first and last lines solid
  if (rand() < t*0.44) return "BREAK"; // filter out points
})
```

<img alt="The same trunk with a solid line on both edges" src="https://cdn.hackclub.com/01a29f7d-dc05-78e9-91e8-c0e7d96b6a2a/05b38a49-9fe4-4fb7-9d11-d0c1ce484924.png" height="512"/>

Fade the trunk out towards the leaves.

```js
.iteratePath((pt, tValue) => {
  const [ x, y ] = pt;
  pt[0] += noise(y*1.8)*-0.3; // shake them up a little
  pt[0] += Math.sin(y*0.05);  // give a little curve

  if (t === 0 || t === 1) return pt; // keep the first and last lines solid
  if (rand() < lerp(0, 1, 0.54*tValue**2)) return "BREAK"; // fade the trunk out towards the leaves
  if (rand() < t*0.44) return "BREAK"; // filter out points
})
```

<img alt="The trunk with its lines fading out towards the top" src="https://cdn.hackclub.com/01a29f7d-dce5-7077-9362-a43fd8a66b6f/bdaaa4c4-07c3-42bc-bfca-dad7bd1f218d.png" height="512"/>

Then a little y-displacement so the bottom isn't unnatural looking

```js
const trunkLine = createTurtle([x, 0 + noise(i) * 0.3]);
```

<img alt="The trunk with an uneven bottom edge" src="https://cdn.hackclub.com/01a29f7d-dda9-7a1f-88af-bfa5f5ca32ce/e2575e9c-61c3-473e-bbb2-ab46d4f740da.png" height="512"/>

Bump up the number of lines and that's our trunk!

<img alt="The finished trunk, drawn with many more lines" src="https://cdn.hackclub.com/01a29f7d-de86-75dd-a0b3-33dc35c7a1dc/8ae5e540-f33c-4bdd-939e-7be79484411d.png" height="512"/>

## the leaves

Now let's draw those leaves. This is going to be a random walk through a perturbed signed distance field for a circle.

<img alt="The leaves of the tree: a dense, scribbled round shape" src="https://cdn.hackclub.com/01a29f7d-df86-7cfd-af72-c6e4d63fa606/549bbf17-3681-446d-8e78-664805379a84.png" height="512"/>

We'll start with a random walk.

```js
const randomWalk = createTurtle();

const step = 0.05;
for (let i = 0; i < 1000; i++) {
  let angle = randInRange(-1, 1) * 17;
  randomWalk.right(angle);
  randomWalk.forward(step);

  const [endX, endY] = randomWalk.end;
}

drawTurtles([ randomWalk ]);
```

<img alt="A single wandering line, made by a random walk" src="https://cdn.hackclub.com/01a29f7d-e06f-79fd-b391-356272498a57/f98e2f48-3785-4449-b936-dc5e637bdff5.png" height="512"/>

We want this walk to stay in a circle though. What we'll do is define an equation for the distance from some circle. If we step outside (the distance becomes positive) then take a step back towards the circle. Signed distance fields are very powerful tools, which are rewardingly worth exploring.

```js
let startPt = [0, 0];

const r = 2;
const sdf = (x, y) => circleSDF([x, y], startPt, r); // using our circle SDF as a helper function

const randomWalk = createTurtle(startPt);

const step = 0.05;
for (let i = 0; i < 1000; i++) {
  let angle = randInRange(-1, 1) * 17;
  randomWalk.right(angle);
  randomWalk.forward(step);

  const [endX, endY] = randomWalk.end;
  const distance = sdf(endX, endY); // how far are we from the circle
  if (distance > 0) {
    // are we outside
    const up = sdf(endX, endY + step);
    const down = sdf(endX, endY - step);
    const right = sdf(endX + step, endY);
    const left = sdf(endX - step, endY);
    const gradX = (right - left) / (2 * step);
    const gradY = (up - down) / (2 * step);

    let a = (Math.atan2(gradY, gradX) / Math.PI) * 180;
    a += randInRange(-1, 1) * 102;
    a += 180;
    randomWalk.setAngle(a);
    randomWalk.forward(step);
  }
}

function circleSDF([x, y], start, r) {
  let dx = x;
  let dy = y;

  dx -= start[0];
  dy -= start[1];

  return Math.sqrt(dx * dx + dy * dy) - r;
}
```

<img alt="A random walk that fills a circle with looping lines" src="https://cdn.hackclub.com/01a29f7d-e1a2-7727-abe7-70d4e659bb2f/d05973d5-b50a-496e-a72f-5bf7fd80351b.png" height="512"/>

Break up the lines to make them look like abstract scribbles.

```js
const step = 0.05;
for (let i = 0; i < 10000; i++) {
  let angle = randInRange(-1, 1) * 17;
  randomWalk.right(angle);
  randomWalk.forward(step);

  const [endX, endY] = randomWalk.end;
  const distance = sdf(endX, endY); // how far are we from the circle
  if (distance > 0) {
    // are we outside
    const up = sdf(endX, endY + step);
    const down = sdf(endX, endY - step);
    const right = sdf(endX + step, endY);
    const left = sdf(endX - step, endY);
    const gradX = (right - left) / (2 * step);
    const gradY = (up - down) / (2 * step);

    let a = (Math.atan2(gradY, gradX) / Math.PI) * 180;
    a += randInRange(-1, 1) * 101; // try adjusting this direction scale
    a += 180;
    randomWalk.setAngle(a);
    randomWalk.forward(step);
  }

  if (rand() < 0.59) {
    randomWalk.up();
  } else {
    randomWalk.down();
  }
}
```

<img alt="The circle of lines broken into short scribbles" src="https://cdn.hackclub.com/01a29f7d-e26c-7912-99fd-a8951a2b66f5/a36c8e40-0db8-4059-94ac-94c40b8e1e54.png" height="512"/>

Now we can shape the circle by scaling it and adding noise.

```js
function circleSDF([x, y], start, r) {
  let dx = 0.57 * x;
  let dy = 0.48 * y;

  dx -= start[0];
  dy -= start[1];

  return (
    Math.sqrt(dx * dx + dy * dy) -
    r +
    noise([x, y], { octaves: 1 }) * 1.1 +
    noise([x * 0.01, y * 0.01], { octaves: 1 }) * 0.53
  );
}
```

<img alt="The scribbled circle with a rough, noisy edge" src="https://cdn.hackclub.com/01a29f7d-e371-7432-9735-65280a01c358/2f976eca-3987-4477-a187-4ef9c24591c4.png" height="512"/>

Let's add a little noise to the shading too.

```js
if (rand() < +0.6 + noise([endX * 18.7, endY * 1.34]) / 1.8) {
  randomWalk.up();
} else {
  randomWalk.down();
}
```

<img alt="The scribbles with lighter and darker areas" src="https://cdn.hackclub.com/01a29f7d-e40c-7d21-962e-f59639c601a5/df03817e-4fd7-4188-ab0c-0e555b9b64db.png" height="512"/>

Now let's bump down the step and up the iteration count and we get something like this. Here are a few parameters and approximately what they were adjusted to.

```js
let step = 0.03;

i < 100000;

const r = randInRange(0.4, 2.1);
```

<img alt="Dense leaves made of thousands of tiny scribbles" src="https://cdn.hackclub.com/01a29f7d-e4c1-7f28-8cdb-3cae4ce9f8ca/5285d821-7c04-4e25-aca1-f9c210f08498.png" height="512"/>

We can put this together with the trunk with some minor adjustments.

```js
let startPt = trunk.ct;

randomWalk.rotate(randInRange(-5, 5)).translate([-0.1, -0.6]);

drawTurtles([ randomWalk, trunk ]);
```

<img alt="The leaves placed on top of the trunk to form a tree" src="https://cdn.hackclub.com/01a29f7d-e542-73ce-886c-3f22bd97669e/114d17dc-b5a3-43ab-baf6-0e1dfee2d959.png" height="512"/>

And that's our tree!

There is much to discover playing around in the parameter space. Some come out looking quite realistic.

<img alt="A more realistic scribbled tree seen up close" src="https://cdn.hackclub.com/01a29f7d-e601-748b-a862-6a639a4f4d96/8d00c3b5-8d93-4e98-9b24-75ee00a85a87.png" height="512"/>
