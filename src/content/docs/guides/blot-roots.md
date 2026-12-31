---
title: "How to draw roots with Blot"
description: "Grow a branching root drawing step by step."
type: guide
authors:
  - { name: "profsucrose", github: "profsucrose" }
source: "https://github.com/hackclub/blot/blob/main/guides/roots.md"
license: MIT
ysws: blot
topics: ["Software"]
tags: ["blot"]
category: "Blot drawings"
languages: ["JavaScript"]
difficulty: intermediate
time: "45 minutes"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-c59b-7e54-9a0f-68fc093e7234/blot-roots.png"
---

Let's walk through the process of how the following image was generated:

<img
  alt="roots"
  src="https://cdn.hackclub.com/01a2b487-a96e-71bb-8ac4-a2df133bf3e3/00roots.webp"
  width="200"
/>

## The first branch

We can first start by drawing a simple random walk, where during each step we (randomly) turn the turtle by a few degrees and then inch it forward. We'll later make this recursive, so let's put the logic in its own function `makeBranch`. Open a blank [Blot editor](https://blot.hackclub.com/editor). We'll point the turtle down and fit the finished drawing to the page. Keep the last six lines at the bottom of the editor as we go.

```js
const t = new bt.Turtle()
t.right(90)
const lines = []

function makeBranch(turtle, length = 0.1, startingT = 0) {
  const n = 185
  for (let i = 0; i < n; i++) {
    const curl = bt.randInRange(-5, 5)
    turtle.left(curl)
    turtle.forward(length)
  }
  lines.push(...turtle.lines())
}

makeBranch(t)
const { width, height, cc } = bt.bounds(lines)
bt.scale(lines, 115 / Math.max(width, height), cc)
bt.translate(lines, [62.5, 62.5], cc)
setDocDimensions(125, 125)
drawLines(lines)
```

You should get something like the screenshot below.

<img alt="A single root as one line that runs down the page"
  src="https://cdn.hackclub.com/01a2b487-ab49-7750-ab24-d82dc5192c8c/0random_walk.png"
  width="300"
/>

Let's give that skinny branch some width. Imagine standing on each point, facing along the path. Step sideways to the left and right and you'll have a point on each edge. The width of that step is the branch's half-width.

Replace `lines.push(...turtle.lines())` with `thicken(turtle, startingT)`. Add these helpers above `makeBranch(t)`.

```js
function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function thicknessAt(t, startingT) {
  const progress = startingT + (1 - startingT) * t
  return 0.4 * (1 - smoothstep(0, 1, progress))
}

function thicken(turtle, startingT) {
  const path = turtle.lines()
  const left = []
  const right = []
  bt.iteratePoints(path, ([x, y], t) => {
    const angle = bt.getAngle(path, t) * Math.PI / 180
    const thickness = thicknessAt(t, startingT)
    const dx = thickness * Math.sin(angle)
    const dy = thickness * Math.cos(angle)
    left.push([x - dx, y + dy])
    right.push([x + dx, y - dy])
  })
  lines.push(left, right)
}
```

`bt.getAngle` returns degrees, so we convert to radians for sine and cosine. Swapping the components and flipping one sign gives us a perpendicular direction. `t` travels from 0 to 1 along this branch. `startingT` tells us where the branch began in the whole root. It's zero for now.

For the easing function, we use a function called `smoothstep` (documented [here](https://registry.khronos.org/OpenGL-Refpages/gl4/html/smoothstep.xhtml)). If you're familiar with Bezier curves or easing functions, `smoothstep` is pretty similar: it takes in an `x` value (in this case time), left and right edges as x-values (`edge0`, `edge1`) and interpolates between the two through a smooth curve. This allows us to, in `thicknessAt`, have the half-width vary from `0.4` to `0` smoothly as `t` increases. `smoothstep` does not give you quite as much control as something like a Bezier curve, but for most easing tasks it works well enough and is easy to intuitively tweak via `edge0` and `edge1`.

If you're interested, here's a [visualization of smoothstep in Desmos](https://www.desmos.com/calculator/fyxbylpswj).

The above edits should produce something like:

<img alt="The root with two edges that narrow towards the tip"
  src="https://cdn.hackclub.com/01a2b487-ad0b-7ec9-bb31-600f8cceed4c/0thickness.png"
  width="400"
/>

## Reshaping the branch

Before we make more branches, let's change the random walk to make the "growth" behavior face down more (in a way crudely accounting for "gravity"). We can do this by, in each step, randomly sampling a target angle that the branch will try to curl towards to face. We'll then also need some logic for determining if the branch should turn clockwise or counterclockwise to get closer to the angle (a slightly harder problem than you may initially think).

Replace the `const curl` line inside `makeBranch` with these three lines. We wrap the difference into the range −180° to 180° so the turtle takes the shorter turn. From 179° to −179°, for example, it should only turn 2°. We take a twentieth of that turn each step to keep the curve smooth.

```js
const target = gaussianRandom(-90, 50)
const difference = ((target - turtle.angle + 180) % 360 + 360) % 360 - 180
const curl = difference / 20
```

To randomly sample an angle that is on average close to some "target" but can sometimes be far away, we can use the [normal/Gaussian distribution](https://en.wikipedia.org/wiki/Normal_distribution). We can then control how far each random angle can be from the target by changing the standard deviation (`stdev`) of the distribution. Two uniform random numbers and a little math (the Box-Muller transform) do the trick. Add this helper above `makeBranch(t)`.

```js
function gaussianRandom(mean = 0, stdev = 1) {
  const u = 1 - Math.random() // Converting [0,1) to (0,1]
  const v = Math.random()
  const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v)
  // Transform to the desired mean and standard deviation:
  return z * stdev + mean
}
```

The shape of the branch should now be (subtly) different:

<img alt="The root with a slightly more natural width"
  src="https://cdn.hackclub.com/01a2b487-ae12-7923-bbb1-f5e3ce6812d2/0normal_dist.png"
  width="300"
/>

## Branches

We can add branches by starting more turtles along the first turtle's path. Only long branches get to do this, otherwise we'd grow twigs forever. Insert this block inside `makeBranch`, after the loop and just before `thicken(turtle, startingT)`.

```js
if (length > 0.05) {
  const path = turtle.lines()
  const count = bt.randIntInRange(1, 3)
  for (let i = 0; i < count; i++) {
    const t = bt.randInRange(0.1, 0.8)
    const [x, y] = bt.getPoint(path, t)
    const angle = bt.getAngle(path, t) + (bt.rand() < 0.5 ? -90 : 90)
    const radians = angle * Math.PI / 180
    const offset = thicknessAt(t, startingT)
    const child = new bt.Turtle()
    child.jump([x + offset * Math.cos(radians), y + offset * Math.sin(radians)])
    child.setAngle(angle)
    const childStart = startingT + (1 - startingT) * t
    makeBranch(child, length * (1 - t) * 0.9, childStart)
  }
}
```

The offset puts the new turtle on an edge of the root. If it branches halfway along a branch that already started halfway down the root, its starting progress is 0.75. Its length shrinks too. That's what eventually stops the recursion.

<img alt="The root splitting into two branches"
  src="https://cdn.hackclub.com/01a2b487-af6c-70af-9568-a6de6847342e/0branches.png"
  width="300"
/>

## Texturing

Finally, let's draw rings across the root. Add this block **inside** the `bt.iteratePoints` callback in `thicken`, immediately after `right.push(...)`. We already know the points on either side, so we can just draw between them.

```js
if (thickness > 0.01) {
  const ring = []
  for (let i = 0; i <= 20; i++) {
    const u = i / 20
    const across = 2 * u - 1
    const fade = smoothstep(0, 0.5, Math.min(u, 1 - u))
    const bend = (bt.noise([2 * u, t * 10]) - 0.5) * thickness * fade
    ring.push([
      x + across * dx + bend * Math.cos(angle),
      y - across * dy + bend * Math.sin(angle)
    ])
  }
  lines.push(ring)
}
```

`across` goes from −1 to 1, tracing from the left point to the right point. We add noise in the direction of growth. See how `fade` drops to zero at both edges? The ends of the rings stay attached, even as we wiggle the middle. Run the code again and look for the rings getting narrower near the tip.

<img alt="Finished roots with shading and several branches"
  src="https://cdn.hackclub.com/01a2b487-b1c2-7c9b-821f-fb58b11ffb82/0final_roots.png"
  width="400"
/>

Got lost somewhere? Compare your code with this.

<details>
<summary>The whole program</summary>

```js
const t = new bt.Turtle()
t.right(90)
const lines = []

function makeBranch(turtle, length = 0.1, startingT = 0) {
  const n = 185
  for (let i = 0; i < n; i++) {
    const target = gaussianRandom(-90, 50)
    const difference = ((target - turtle.angle + 180) % 360 + 360) % 360 - 180
    const curl = difference / 20
    turtle.left(curl)
    turtle.forward(length)
  }

  if (length > 0.05) {
    const path = turtle.lines()
    const count = bt.randIntInRange(1, 3)
    for (let i = 0; i < count; i++) {
      const t = bt.randInRange(0.1, 0.8)
      const [x, y] = bt.getPoint(path, t)
      const angle = bt.getAngle(path, t) + (bt.rand() < 0.5 ? -90 : 90)
      const radians = angle * Math.PI / 180
      const offset = thicknessAt(t, startingT)
      const child = new bt.Turtle()
      child.jump([x + offset * Math.cos(radians), y + offset * Math.sin(radians)])
      child.setAngle(angle)
      const childStart = startingT + (1 - startingT) * t
      makeBranch(child, length * (1 - t) * 0.9, childStart)
    }
  }

  thicken(turtle, startingT)
}

function gaussianRandom(mean = 0, stdev = 1) {
  const u = 1 - Math.random() // Converting [0,1) to (0,1]
  const v = Math.random()
  const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v)
  // Transform to the desired mean and standard deviation:
  return z * stdev + mean
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function thicknessAt(t, startingT) {
  const progress = startingT + (1 - startingT) * t
  return 0.4 * (1 - smoothstep(0, 1, progress))
}

function thicken(turtle, startingT) {
  const path = turtle.lines()
  const left = []
  const right = []
  bt.iteratePoints(path, ([x, y], t) => {
    const angle = bt.getAngle(path, t) * Math.PI / 180
    const thickness = thicknessAt(t, startingT)
    const dx = thickness * Math.sin(angle)
    const dy = thickness * Math.cos(angle)
    left.push([x - dx, y + dy])
    right.push([x + dx, y - dy])

    if (thickness > 0.01) {
      const ring = []
      for (let i = 0; i <= 20; i++) {
        const u = i / 20
        const across = 2 * u - 1
        const fade = smoothstep(0, 0.5, Math.min(u, 1 - u))
        const bend = (bt.noise([2 * u, t * 10]) - 0.5) * thickness * fade
        ring.push([
          x + across * dx + bend * Math.cos(angle),
          y - across * dy + bend * Math.sin(angle)
        ])
      }
      lines.push(ring)
    }
  })
  lines.push(left, right)
}

makeBranch(t)
const { width, height, cc } = bt.bounds(lines)
bt.scale(lines, 115 / Math.max(width, height), cc)
bt.translate(lines, [62.5, 62.5], cc)
setDocDimensions(125, 125)
drawLines(lines)
```

</details>

That's it! But you can still add a lot of features from here, if you're up to it:

- For instance, one thing to add would be occlusion, so each branch can be assigned a z-index and cover other ones, so many more branches can be rendered without being too busy
- Or, you could make the texturing more interesting by varying the second coordinate of `bt.noise` for different branches or different regions
- You could render multiple initial branches/roots at the start, and generate random parameters for each one in an interesting pattern
- Generate a texture for the background
