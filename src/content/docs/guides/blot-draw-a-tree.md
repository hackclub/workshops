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
time: "45 minutes"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a29f7d-e601-748b-a862-6a639a4f4d96/8d00c3b5-8d93-4e98-9b24-75ee00a85a87.png"
---

Open a blank [Blot editor](https://blot.hackclub.com/editor). Run each example as you go. There’s a complete tree at the end.

We're going to use abstract scribbles to make a tree that looks like this.

<img alt="A tree drawn with abstract scribbles" src="https://cdn.hackclub.com/01a29f7d-d719-790b-8b0b-3f02e5d77527/b2b3b319-1b0f-4c0e-bf78-d8323ab577d4.png" height="512"/>

## the trunk

<img alt="The trunk of the tree, drawn with short scribbled marks" src="https://cdn.hackclub.com/01a29f7d-d80c-79d5-be04-7a3b1a535897/4b0b06ea-4f71-4468-8f92-ed147507aa0e.png" height="512"/>

Let's look at that a bit closer.

<img alt="A closer look at the scribbled trunk" src="https://cdn.hackclub.com/01a29f7d-d946-7c7e-8840-b52ab01ab317/5f3fac4c-7b52-4cdb-9230-5f9c85fa0070.png" height="512"/>

To start the trunk let's draw some lines. `show` fits the drawing to the page. Keep this helper at the top of the editor as we go.

```js
setDocDimensions(125, 125)
function show(lines) {
  const { cc, width, height } = bt.bounds(lines)
  bt.scale(lines, 115 / Math.max(width, height), cc)
  bt.translate(lines, [62.5, 62.5], cc)
  drawLines(lines)
}

const trunk = []
const count = 3
for (let i = 0; i < count; i++) {
  const t = i / (count - 1)
  const x = t * 0.6
  const line = [[[x, 0], [x, 2.8]]]
  trunk.push(...line)
}
show(trunk)
```

<img alt="Three straight vertical lines" src="https://cdn.hackclub.com/01a29f7d-d9eb-7cc7-8a74-c1962836ba52/5a6e291a-177f-44b5-913d-e7a2f92c77ff.png" height="512"/>

Now let's reach for the secret ingredient, Perlin noise. Insert this just before `trunk.push(...line)`. Resampling gives us points to move along the line. Points at the same height get the same sideways nudge, so the lines bend together.

```js
bt.resample(line, 0.02)
bt.iteratePoints(line, (pt, height) => {
  const y = pt[1]
  pt[0] += Math.sin(y * 0.05) - bt.noise(y * 1.8) * 0.3
})
```

<img alt="Three wavy vertical lines, bent by Perlin noise" src="https://cdn.hackclub.com/01a29f7d-daaa-7c16-ac3e-04a7169bac06/8c7fd1fa-3572-4348-8a94-65710bdff7ef.png" height="512"/>

Change `count` to 15. Inside the callback, after changing `pt[0]`, add `if (bt.rand() < t * 0.44) return "BREAK"`. The farther right we go, the larger `t` gets and the more likely we are to leave a gap.

<img alt="A trunk of wavy lines, solid on the left and more and more broken towards the right" src="https://cdn.hackclub.com/01a29f7d-db3e-733f-b4ab-4bd01c733f8f/17dee286-c4a2-4bf3-9103-158060bc17c2.png" height="512"/>

Keep the first and last line solid by putting `if (t === 0 || t === 1) return` just before that test.

<img alt="The same trunk with a solid line on both edges" src="https://cdn.hackclub.com/01a29f7d-dc05-78e9-91e8-c0e7d96b6a2a/05b38a49-9fe4-4fb7-9d11-d0c1ce484924.png" height="512"/>

Fade the trunk out towards the leaves. Between the two tests, add `if (bt.rand() < 0.54 * height ** 2) return "BREAK"`. The callback's second argument goes from 0 at the bottom to 1 at the top. Change the push line to `trunk.push(...line.filter(path => path.length > 1))` so we skip any isolated points.

<img alt="The trunk with its lines fading out towards the top" src="https://cdn.hackclub.com/01a29f7d-dce5-7077-9362-a43fd8a66b6f/bdaaa4c4-07c3-42bc-bfca-dad7bd1f218d.png" height="512"/>

Then a little y-displacement so the bottom isn't unnaturally flat. Replace the `const line` declaration with these two lines.

```js
const base = bt.noise(i) * 0.3
const line = [[[x, base], [x, base + 2.8]]]
```

<img alt="The trunk with an uneven bottom edge" src="https://cdn.hackclub.com/01a29f7d-dda9-7a1f-88af-bfa5f5ca32ce/e2575e9c-61c3-473e-bbb2-ab46d4f740da.png" height="512"/>

Bump up `count` to 45 and that's our trunk!

<img alt="The finished trunk, drawn with many more lines" src="https://cdn.hackclub.com/01a29f7d-de86-75dd-a0b3-33dc35c7a1dc/8ae5e540-f33c-4bdd-939e-7be79484411d.png" height="512"/>

## The leaves

Now let's draw those leaves. Save the trunk code, then replace everything after the `show` function with this random walk.

<img alt="The leaves of the tree: a dense, scribbled round shape" src="https://cdn.hackclub.com/01a29f7d-df86-7cfd-af72-c6e4d63fa606/549bbf17-3681-446d-8e78-664805379a84.png" height="512"/>

```js
const walk = new bt.Turtle()
for (let i = 0; i < 1000; i++) {
  walk.right(bt.randInRange(-17, 17)).forward(0.05)
}
show(walk.lines())
```

<img alt="A single wandering line, made by a random walk" src="https://cdn.hackclub.com/01a29f7d-e06f-79fd-b391-356272498a57/f98e2f48-3785-4449-b936-dc5e637bdff5.png" height="512"/>

We want this walk to stay in a circle though. The distance from the center minus the radius tells us which side of the edge we're on. That's a signed distance function. When it becomes positive, turn back towards the center, with a little randomness. `Math.atan2` gives the angle in radians, so we convert it to degrees for the turtle.

Replace everything after `show` again.

```js
const walk = new bt.Turtle()
const step = 0.05
function distance(x, y) {
  return Math.hypot(x, y) - 2
}

for (let i = 0; i < 1000; i++) {
  walk.right(bt.randInRange(-17, 17)).forward(step)
  const [x, y] = walk.pos
  if (distance(x, y) > 0) {
    const inward = Math.atan2(-y, -x) * 180 / Math.PI
    walk.setAngle(inward + bt.randInRange(-75, 75))
  }
}
show(walk.lines())
```

<img alt="A random walk that fills a circle with looping lines" src="https://cdn.hackclub.com/01a29f7d-e1a2-7727-abe7-70d4e659bb2f/d05973d5-b50a-496e-a72f-5bf7fd80351b.png" height="512"/>

Break up the lines to make them look like abstract scribbles. Increase the loop count to 10000 and add this at the end of the loop, just after the closing brace of the distance test.

```js
if (bt.rand() < 0.59) walk.up()
else walk.down()
```

<img alt="The circle of lines broken into short scribbles" src="https://cdn.hackclub.com/01a29f7d-e26c-7912-99fd-a8951a2b66f5/a36c8e40-0db8-4059-94ac-94c40b8e1e54.png" height="512"/>

Now we can shape the circle by scaling it and adding noise. Replace the `distance` function with this one.

```js
function distance(x, y) {
  return Math.hypot(0.57 * x, 0.48 * y) - 1.5 +
    bt.noise([x + 5, y + 5], { octaves: 1 }) * 1.1
}
```

<img alt="The scribbled circle with a rough, noisy edge" src="https://cdn.hackclub.com/01a29f7d-e371-7432-9735-65280a01c358/2f976eca-3987-4477-a187-4ef9c24591c4.png" height="512"/>

Let's add a little noise to the shading too. Replace `0.59` with `0.45 + bt.noise([x * 18.7, y * 1.34]) / 2`. In the lighter patches the turtle spends more time with its pen up.

<img alt="The scribbles with lighter and darker areas" src="https://cdn.hackclub.com/01a29f7d-e40c-7d21-962e-f59639c601a5/df03817e-4fd7-4188-ab0c-0e555b9b64db.png" height="512"/>

Bump down the step to 0.03 and increase the loop count to 40000 for finer marks.

<img alt="Dense leaves made of thousands of tiny scribbles" src="https://cdn.hackclub.com/01a29f7d-e4c1-7f28-8cdb-3cae4ce9f8ca/5285d821-7c04-4e25-aca1-f9c210f08498.png" height="512"/>

## Put it together

Here's the whole drawing. We move the leaves so their center sits just above the top of the trunk, then fit both parts to the page together. Calling `show` separately would give them different scales.

```js
setDocDimensions(125, 125)
function show(lines) {
  const { cc, width, height } = bt.bounds(lines)
  bt.scale(lines, 115 / Math.max(width, height), cc)
  bt.translate(lines, [62.5, 62.5], cc)
  drawLines(lines)
}

const trunk = []
const count = 45
for (let i = 0; i < count; i++) {
  const t = i / (count - 1)
  const x = t * 0.6
  const base = bt.noise(i) * 0.3
  const line = [[[x, base], [x, base + 2.8]]]
  bt.resample(line, 0.02)
  bt.iteratePoints(line, (pt, height) => {
    const y = pt[1]
    pt[0] += Math.sin(y * 0.05) - bt.noise(y * 1.8) * 0.3
    if (t === 0 || t === 1) return
    if (bt.rand() < 0.54 * height ** 2) return "BREAK"
    if (bt.rand() < t * 0.44) return "BREAK"
  })
  trunk.push(...line.filter(path => path.length > 1))
}

const walk = new bt.Turtle()
const step = 0.03
function distance(x, y) {
  return Math.hypot(0.57 * x, 0.48 * y) - 1.5 +
    bt.noise([x + 5, y + 5], { octaves: 1 }) * 1.1
}

for (let i = 0; i < 40000; i++) {
  walk.right(bt.randInRange(-17, 17)).forward(step)
  const [x, y] = walk.pos
  if (distance(x, y) > 0) {
    const inward = Math.atan2(-y, -x) * 180 / Math.PI
    walk.setAngle(inward + bt.randInRange(-75, 75))
  }
  if (bt.rand() < 0.45 + bt.noise([x * 18.7, y * 1.34]) / 2) {
    walk.up()
  } else {
    walk.down()
  }
}

const leaves = walk.lines()
bt.rotate(leaves, bt.randInRange(-5, 5))
bt.translate(leaves, [0.3, 3.6], bt.bounds(leaves).cc)
show([...trunk, ...leaves])
```

<img alt="The leaves placed on top of the trunk to form a tree" src="https://cdn.hackclub.com/01a29f7d-e542-73ce-886c-3f22bd97669e/114d17dc-b5a3-43ab-baf6-0e1dfee2d959.png" height="512"/>

And that's our tree! Try changing 1.5 in `distance` to grow a bigger crown, or reduce the step to get finer strokes.

<img alt="A more realistic scribbled tree seen up close" src="https://cdn.hackclub.com/01a29f7d-e601-748b-a862-6a639a4f4d96/8d00c3b5-8d93-4e98-9b24-75ee00a85a87.png" height="512"/>
