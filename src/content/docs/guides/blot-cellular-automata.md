---
title: "Elementary Cellular Automata"
description: "Turn one-line rules into patterns with elementary cellular automata."
type: guide
authors:
  - { name: "Henry Bass", github: "henrybass" }
source: "https://github.com/hackclub/blot/blob/main/guides/eca.md"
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
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2b487-7476-7526-8d74-ae27e0566902/00image-3.webp"
---

[Elementary Cellular Automata](https://en.wikipedia.org/wiki/Elementary_cellular_automaton) is one of the simplest classes of [Cellular Automata](https://en.wikipedia.org/wiki/Cellular_automaton).

Through extremely simple rules, complex patterns can be created.

<img alt="elementary cellular automata" src="https://cdn.hackclub.com/01a2b487-6fe4-79da-86a7-a370353b5e20/00image-2-2.webp" width="512"/>
<img alt="elementary cellular automata" src="https://cdn.hackclub.com/01a2b487-7476-7526-8d74-ae27e0566902/00image-3.webp" width="512"/>

The rules behind Elementary Cellular Automata, or ECA, are very simple.

First, set up a strip of cells, with each one having a state of either one or zero. This is the first generation. Then, start iterating through the next generation. Depending on the 3 cells above, we either set this new cell as alive or dead. This is best explained in the gif below:

<img alt="One row of a cellular automaton, rule 30, and how it sets the cells of the next row" src="https://cdn.hackclub.com/01a2b487-75b1-7cc4-9470-4ed341bce8f7/One-d-cellular-automate-rule-30.gif" width="512"/>

The rules for when to set the new cell as a one or a zero are specified by a rule code. For example, here's how to interpret rule 30:

First, convert 30 into binary digits:
**00011110**

Each of these digits correspond to some possible state that the 3 above cells can be in. For example:

**digit: 0** Since this digit is a 0, whenever the above 3 digits are [0, 0, 0] (_zero in binary_), the below cell in the next generation should be a 0

**digit: 4** Since this digit is a 1, whenever the above 3 digits are [1, 0, 0] (_four in binary_), the below cell in the next generation should be 1

**digit: 7** Since this digit is a 0, whenever the above 3 digits are [1, 1, 1] (_seven in binary_), the below cell in the next generation should be 0

Count from the right, starting at zero. The rightmost bit tells us what to do with `000`, the leftmost with `111`.

### Starting the code

Open a blank [Blot editor](https://blot.hackclub.com/editor). Add the next three blocks in order. We'll start with a row of 51 cells so there's a cell right in the middle.

```js
setDocDimensions(125, 125)
const width = 51
const genStart = Array.from({ length: width }, () => Math.round(bt.rand()))
const rule = (30).toString(2).padStart(8, "0").split("").map(Number)
```

`toString(2)` turns 30 into `"11110"`. Padding on the left gives us all eight digits. The last two calls turn the string into an array of numbers.

### Make the next generation

The left, center and right cells are the fours, twos and ones of a three-bit number. For example, `[1, 0, 0]` gives us 4. Since arrays count from the left, we look up `rule[7 - 4]` to get digit 4. Beyond either end of the row we'll pretend the cells are dead.

```js
function nextGen(prev) {
  return prev.map((center, i) => {
    const left = prev[i - 1] ?? 0
    const right = prev[i + 1] ?? 0
    const state = 4 * left + 2 * center + right
    return rule[7 - state]
  })
}
```

We build a fresh row so changing one cell can't affect its neighbor in the same generation. Try `console.log(nextGen([0, 0, 1, 0, 0]))`. Rule 30 gives `[0, 1, 1, 1, 0]`.

### Draw the generations

Since Blot can't directly render pixels, we'll have to be a _bit_ more creative. For each live cell, draw a line to each live neighbor in the row above and to the live cell immediately to its left.

<img alt="A drawing of connected diagonal and straight lines made by the automaton" src="https://cdn.hackclub.com/01a2b487-780f-7bad-8613-0dfbe5a3b271/0image.png" width="512"/>

Each line is a pair of points. We leave a margin, space the cells 2 mm apart and subtract from y as we work down the page.

```js
const lines = []
function drawGen(row, prev, gen) {
  const y = 112 - 2 * gen
  for (let i = 0; i < row.length; i++) {
    if (!row[i]) continue
    const x = 12 + 2 * i
    for (const offset of [-1, 0, 1]) {
      if (prev[i + offset]) lines.push([[x, y], [x + 2 * offset, y + 2]])
    }
    if (row[i - 1]) lines.push([[x, y], [x - 2, y]])
  }
}

let prev = genStart
for (let gen = 1; gen < width; gen++) {
  const row = nextGen(prev)
  drawGen(row, prev, gen)
  prev = row
}
drawLines(lines)
```

Run it! You should see a square of connected lines. Now replace just the `const genStart` line with these two lines to start with one live cell.

```js
const genStart = Array(width).fill(0)
genStart[Math.floor(width / 2)] = 1
```

Try changing `30` to `90` in the rule. Can you see triangles inside triangles? Try `54` next and compare the gaps.

<img alt="A Sierpinski-like triangle pattern made by an elementary cellular automaton" src="https://cdn.hackclub.com/01a2b487-7901-7a02-8664-1338f2dd2d3a/0image.png" width="512"/>
<img alt="A dense dark triangle pattern made by an elementary cellular automaton" src="https://cdn.hackclub.com/01a2b487-7a79-747b-a8e9-b6bc395c0381/0image.png" width="512"/>
<img alt="A tree-like triangle pattern made by an elementary cellular automaton" src="https://cdn.hackclub.com/01a2b487-7ba4-77ca-a8f4-4e45114a52aa/0image.png" width="512"/>
