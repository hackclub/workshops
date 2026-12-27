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

### (Henry Bass, Beginner/Intermediate, 20min)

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

Remember, we start counting from zero in this case, not one.

### Starting the code

Create a turtle:
`const t = new Turtle()`

Define the first generation, and fill it randomly:

```
const width = 50
let genStart = Array(width).fill(0)
genStart = genStart.map(() => (Math.round(Math.random())))
```

You might have noticed that there are several conversions between binary and decimal in the ECA algorithm we defined. It'll help to create a function that can do this for us:

```
function toBits(num, overhead) {
  let bits = num.toString(2)
  return (("0".repeat(overhead - (bits.length))) + bits).split("").map((s) => {return parseInt(s)})
}
```

The function first converts the integer into a binary string with `toString(2)`. We then add an overhead, and convert this into an integer array.

Here's what overhead does:

- Without overhead: `toBits(1) -> 1`
- With overhead: `toBits(1, 8) -> 00000001`

This helps because we often care about the full bit sequence, not just the direct binary conversion.

Next, let's define a rule string, and convert it to an 8 bit sequence:
`let rule = toBits(54, 8)` (Rule 54)

Then, we can create an array for the generation history, starting with `genStart`:
`let allGens = [genStart]`

Great! Now, it's time to define how new generations are created.

```
function nextGen(prev) {
  let nextGen = []
```

Iterate through the previous generation:

```
  for (let i = 0; i < prev.length; i++) {
```

Check what state it's in:

```
    for (let state = 0; state < 8; state++) {
      const bits = toBits(state, 3)
```

We then check if the state matches, and if it does, follow the rule defined:

```
      let left = (i <= 1) ? 0 : prev[i - 1]
      let center = prev[i]
      let right = (i >= (prev.length - 1)) ? 0 : prev[i + 1]
      if (left == bits[0] && center == bits[1] && right == bits[2]) {
        nextGen.push(rule[8 - state - 1])
        break
      }
    }
  }
  return nextGen
}
```

Now, how should we draw this?
Since the Blot can't directly render pixels, we'll have to be a _bit_ more creative with how we do this.

By using the following rendering method, we can get some visually interesting results:

- For each pixel rendered, check the 3 pixels above
- Draw a line to any above pixel if it's filled

<img alt="A drawing of connected diagonal and straight lines made by the automaton" src="https://cdn.hackclub.com/01a2b487-780f-7bad-8613-0dfbe5a3b271/0image.png" width="512"/>

Here's that in code:

```
function drawGen(arr, gen) {
  const prevGen = allGens[gen]
```

`y` is negative because we're drawing top to bottom:

```
  let y = -gen
  for (let x = 0; x < arr.length; x++) {
```

If there's a 1 at this position, do the drawing procedure:

```
    if (arr[x]) {
      t.up()
      t.goTo([x, y])
      t.down()
```

Check the 3 above cells, and if they're in the 1 state, draw a line to them:

```
      if (prevGen[x] == 1) t.goTo([x, y + 1])
      t.goTo([x, y])
      if (prevGen[x - 1] == 1) t.goTo([x - 1, y + 1])
      t.goTo([x, y])
      if (prevGen[x + 1] == 1) t.goTo([x + 1, y + 1])
      t.goTo([x, y])
      if (arr[x - 1] == 1) t.goTo([x - 1, y])
      t.goTo([x, y])
    }

  }
  t.up()
  t.goTo([width, -y - 1])
}
```

Finally, iterate through the generations, and draw:

```
for (let gen = 0; gen < width; gen++) {
  allGens.push(nextGen(allGens[gen]))
  drawGen(allGens[gen + 1], gen)
}

drawTurtles([ t ])
```

Great job! There are plenty of variations on ECAs that you can explore. Here's a few more drawings done with the code, by setting only the center pixel as a one:

<img alt="A Sierpinski-like triangle pattern made by an elementary cellular automaton" src="https://cdn.hackclub.com/01a2b487-7901-7a02-8664-1338f2dd2d3a/0image.png" width="512"/>
<img alt="A dense dark triangle pattern made by an elementary cellular automaton" src="https://cdn.hackclub.com/01a2b487-7a79-747b-a8e9-b6bc395c0381/0image.png" width="512"/>
<img alt="A tree-like triangle pattern made by an elementary cellular automaton" src="https://cdn.hackclub.com/01a2b487-7ba4-77ca-a8f4-4e45114a52aa/0image.png" width="512"/>
