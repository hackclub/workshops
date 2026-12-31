---
title: "Joy Division"
description: "Draw the stacked wave lines from the Unknown Pleasures album cover."
type: guide
authors:
  - { name: "Henry Bass", github: "henrybass" }
source: "https://github.com/hackclub/blot/blob/main/guides/joydivision.md"
license: MIT
ysws: blot
topics: ["Software"]
tags: ["blot"]
category: "Blot drawings"
languages: ["JavaScript"]
difficulty: intermediate
time: "30 minutes"
finish: false
imported: true
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2c8a2-083b-7246-939d-37c7e59c3093/blot-joy-division-waves.png"
---

The cover of Joy Division's first album shows white waves stacked on black. It's based on [real data](https://www.scientificamerican.com/blog/sa-visual/pop-culture-pulsar-origin-story-of-joy-division-s-unknown-pleasures-album-cover-video/), but we'll try to make a simpler version.

![Seven colored wave lines above each other, nearly flat on the left and right, with tall peaks in the middle that hide the lines behind them](https://cdn.hackclub.com/01a2c8a2-083b-7246-939d-37c7e59c3093/blot-joy-division-waves.png)

*Not the cover, but a drawing of the idea behind it.*

Let's look at how such a picture works. It seems to be composed of several horizontal lines, each vertically distorted randomly. More specifically, the distortion closer to the center is more extreme, while it's flattened farther out. There's also another, smaller amount of random distortion evenly distributed across each line.

## Draw straight lines

Open a blank [Blot editor](https://blot.hackclub.com/editor). Let's draw several horizontal lines. We'll keep track of our position with a column number so we can compare points directly above one another later on.

```js
setDocDimensions(125, 125)
const columns = 500
const lines = []
for (let row = 0; row < 65; row++) {
  const line = []
  for (let i = 0; i <= columns; i++) {
    const x = 10 * i / columns - 5
    const height = row * 0.2
    line.push([62.5 + 8 * x, 6 + 8 * height])
  }
  lines.push(line)
}
drawLines(lines)
```

Run it. You should see 65 straight lines. The x coordinate runs from −5 to 5 so the middle is zero. We multiply both coordinates by 8 and shift them onto the page.

## Make waves

Try changing the height line to `const height = row * 0.2 + Math.random()`. You'll quickly notice that the offset is _too_ random. A good compromise is smooth noise. It's random on large scales, but smooth when looked at close up.

Change the height line again to `const height = row * 0.2 + sampleNoise(x, row)`. Add this function below `drawLines(lines)`.

```js
function sampleNoise(x, row) {
  const weight = (5 - Math.abs(x)) ** 2
  const peak = bt.noise([x * 1.5 + 14, row * 2], { octaves: 2 })
  const ripple = bt.noise([x * 3.2 - 17, row * 0.2], { octaves: 2 })
  return 0.1 * weight * peak + 0.2 * ripple
}
```

Run it again. See how the lines cross in the middle? The weight is 25 at the center and zero at either end, so that's where the peaks are tallest. The smaller ripples continue all the way across. Try increasing `octaves` to add finer detail.

## Hide the lines behind the peaks

We need _occlusion_. Imagine looking at a row of mountains. Each peak hides part of the next ridge. Working from bottom to top, we'll remember the highest point we've drawn in each column. If the next point is lower, we end the visible stretch there. Otherwise we'd draw a straight line across the hidden part!

Here's the whole program. Replace the editor contents and run it.

```js
setDocDimensions(125, 125)
const columns = 500
const lines = []
const maxHeights = Array(columns + 1).fill(-Infinity)

function sampleNoise(x, row) {
  const weight = (5 - Math.abs(x)) ** 2
  const peak = bt.noise([x * 1.5 + 14, row * 2], { octaves: 2 })
  const ripple = bt.noise([x * 3.2 - 17, row * 0.2], { octaves: 2 })
  return 0.1 * weight * peak + 0.2 * ripple
}

for (let row = 0; row < 65; row++) {
  let line = []
  for (let i = 0; i <= columns; i++) {
    const x = 10 * i / columns - 5
    const height = row * 0.2 + sampleNoise(x, row)
    if (height > maxHeights[i]) {
      line.push([62.5 + 8 * x, 6 + 8 * height])
      maxHeights[i] = height
    } else {
      if (line.length > 1) lines.push(line)
      line = []
    }
  }
  if (line.length > 1) lines.push(line)
}
drawLines(lines)
```

The last check saves the stretch that reaches the right edge. The lines should now disappear behind one another as they approach the middle.

<img alt="The finished drawing: stacked lines with peaks in the middle" src="https://cdn.hackclub.com/01a2b487-8adc-74f0-b373-89c2a0477528/0image.png" width="512"/>
