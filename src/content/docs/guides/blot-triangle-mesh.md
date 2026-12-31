---
title: "Draw a triangle mesh"
description: "Build a jittered grid of points and connect it into triangles."
type: guide
authors:
  - { name: "Henry Bass", github: "henrybass" }
source: "https://github.com/hackclub/blot/blob/main/guides/mesh.md"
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
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd3c-c632-7b0d-94ec-36c8f6ccc2bf/blot-triangle-mesh.png"
---

This guide is based on a tutorial on _[generativeartistry](https://generativeartistry.com/tutorials/triangular-mesh/)_ by [maxwellito](https://maxwellito.com/)


<img alt="triangle mesh" src="https://cdn.hackclub.com/01a2b487-b536-7ba4-927e-8fdf95da87ea/00image__1_.webp" width="512"/>

We'll build the above mesh like this:

- First, generate a grid of points, where every other line is slightly offset
- Next, offset each point according to some noise
- Then, we iterate through that grid, drawing triangles at every 3 points

## Make a staggered grid

Start with a blank [Blot editor](https://blot.hackclub.com/editor) and paste in the next two blocks in order. We'll store each row as an array of `[x, y]` points.

```js
setDocDimensions(125, 125)
const size = 12
const gap = 110 / size
const jitter = 0
const rows = []

for (let y = 0; y < size; y++) {
  const row = []
  for (let x = 0; x < size; x++) {
    const offset = (y % 2) * gap / 2
    const n = bt.noise([x * 0.25, y * 0.25]) - 0.5
    row.push([7 + x * gap + offset + jitter * n * gap,
              7 + y * gap + jitter * n * gap])
  }
  rows.push(row)
}
```

`y % 2` alternates between 0 and 1. On odd rows each point lands halfway between two points in the row below. Leave `jitter` at zero for now so we can see how the triangles fit.

## Join two rows

Imagine the bottom row is A, B, C and the slightly shifted row above it is D, E, F. Zigzag between them and you get A, D, B, E, C, F. The first three points make triangle ADB. Move one point along and DBE shares the DB edge!

```js
const lines = [...rows]
for (let y = 0; y < rows.length - 1; y++) {
  const left = rows[y + (y % 2)]
  const right = rows[y + 1 - (y % 2)]
  const zigzag = []
  for (let i = 0; i < size; i++) {
    zigzag.push(left[i], right[i])
  }
  lines.push(zigzag)
}
drawLines(lines)
```

Run it. The original rows give us the horizontal edges, so we only need to draw each zigzag once. We always start on the row farther left, which swaps every time we move up a row.

## Shake it up

Change `jitter` to `1` and run again. Nearby points get similar values from `bt.noise`, so whole patches of the grid drift together. Subtracting 0.5 lets points move in either direction. Try `size = 80` for a fine mesh like the one at the start. What happens to the triangles if you double the jitter?
