---
title: "How to draw a leaf with Blot"
description: "Draw a leaf with veins in the Blot editor using curves and the drawing toolkit."
type: guide
authors:
  - { name: "Leo McElroy", github: "leomcelroy" }
source: "https://github.com/hackclub/blot/blob/main/guides/leaf.md"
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
thumbnail: "https://cdn.hackclub.com/01a2b487-8737-77b0-86c3-e13f58cfa874/0250635645-9ce96217-bc5e-49cc-87b2-178681188eb3.webp"
---

> You can follow along in this editor: https://blot.hackclub.com/editor?guide=leaf

---

Let's learn how to draw a leaf that looks likes this.

<img
  width="389"
  alt="leaf"
  src="https://cdn.hackclub.com/01a2b487-8737-77b0-86c3-e13f58cfa874/0250635645-9ce96217-bc5e-49cc-87b2-178681188eb3.webp"
/>

Let's break it down into parts.

## Outline

We'll start with the outline of the leaf. Keep the `// center piece` and `// draw it` sections at the very end of the program. All our changes go above them.

<img
  width="382"
  alt="The outline of a leaf with slightly wobbly edges"
  src="https://cdn.hackclub.com/01a29d45-b218-7edd-b07f-7c86ac6cde56/7027b27a-cc5f-4565-9357-2c8fd1b21e6f.png"
/>

First let's lay down a line which will become the top edge.

```js
// welcome to blot!

const width = 125;
const height = 125;

setDocDimensions(width, height);

const leafLength = 5
const leafW = 1.8

const finalLines = [];

const topEdge = [
  [
    [0, 0],
    [leafLength*0.3, leafW],
    [leafLength*0.8, leafW*.01],
    [leafLength, 0]
  ]
]

bt.join(finalLines, topEdge);

// center piece
const finalBounds = bt.bounds(finalLines);
const finalScale = width/finalBounds.width*.85;
bt.scale(finalLines, finalScale);
bt.translate(finalLines, [width / 2, height / 2], bt.bounds(finalLines).cc);

// draw it
drawLines(finalLines);
```

<img
  width="366"
  alt="A line made of three straight parts, the start of the leaf's top edge"
  src="https://cdn.hackclub.com/01a29d45-b2b7-74f9-8f48-e4fc1d2be201/c919b844-9106-488c-840f-a93bb48d0729.png"
/>

We can make this line smooth using a NURBS curve. Replace the `topEdge` definition with this one.

```js
const topEdge = [
  bt.nurbs([
    [0, 0],
    [leafLength*0.3, leafW],
    [leafLength*0.8, leafW*.01],
    [leafLength, 0]
  ])
]
```

<img
  width="374"
  alt="The same line as a smooth curve"
  src="https://cdn.hackclub.com/01a29d45-b33e-79b5-99d3-4497b39744d9/1ed396a9-41bd-42d6-bd60-95dd8eea3719.png"
/>

Let's make the bottom edge too. Here’s how the section from `const topEdge` through `bt.join(finalLines, topEdge)` should look now. The `...` lines just stand for code you already have.

```js
...

const topEdge = [
  bt.nurbs([
    [0, 0],
    [leafLength*0.3, leafW],
    [leafLength*0.8, leafW*.01],
    [leafLength, 0]
  ])
]

// add our code here
const bottomEdge = bt.copy(topEdge);
bt.scale(bottomEdge, [1, -1], [0, 0]);
bt.join(finalLines, bottomEdge);

bt.join(finalLines, topEdge);

...
```

<img
  width="378"
  alt="Two mirrored curves that form a leaf outline"
  src="https://cdn.hackclub.com/01a29d45-b3df-7194-b930-3a3da0b12251/88b1ccfb-0811-49bf-80f5-ce3cf7c93609.png"
/>

Now we can add some noise to make the leaf look a bit more organic. Replace the last `bt.join(finalLines, topEdge);` line with the following.

```js
bt.iteratePoints(topEdge, (pt, t) => {
  const [x, y] = pt;
  const freq = 2.84;
  const dy = bt.noise(t * 20.4, { octaves: 2 }) * 0.15 * (t === 0 || t === 1 ? 0 : 1)
  return [x, y + dy]
})

bt.iteratePoints(bottomEdge, (pt, t) => {
  const [x, y] = pt;
  const dy = bt.noise(t * 20.8, { octaves: 2 }) * -0.2 * (t === 0 || t === 1 ? 0 : 1)
  return [x, y + dy]
})

bt.join(finalLines, topEdge);

...
```

This term `(t===0 || t === 1 ? 0 : 1)` makes sure that the endpoints stay the same on the curve.
Try playing with the multiplication terms.

<img
  width="358"
  alt="The leaf outline with some noise added to its edges"
  src="https://cdn.hackclub.com/01a29d45-b479-7e3f-af17-ef7de6a860e2/d547cd78-ec67-4fbe-8c72-78363c611946.png"
/>

Now we have an outline let's do the veins of the leaf.

## Veins

After adding the veins our leaf will look like this.

<img
  width="347"
  alt="A leaf with broken, curved veins inside its outline"
  src="https://cdn.hackclub.com/01a29d45-b54d-7c99-9083-497355f7fb9e/ad810112-ca58-48f4-8961-311cb7d44ec7.png"
/>

We'll start with the top side by drawing some lines the follow the distribution of the edge.
Let's make a veins function which will return some lines we can add to our main drawing.

```js

function makeVeins() {
  const veins = [];

  let littleLinesMax = 61
  for (let i = 4; i < littleLinesMax - 5; i++) {
    const t = i / (littleLinesMax - 1); // this line to get t values 0 to 1 while iterating is very common
    const x0 = t * leafLength;
    const y0 = 0;
  
    const y = bt.getPoint(topEdge, t + 0.1)[1]
  
    const angle = (-70 + t * 37 + bt.randInRange(-4, 4)) / 180 * Math.PI;
    let r = y * 0.8;
  
    const line = [
      bt.nurbs([
        [x0, y0],
        [
          x0 + Math.cos(angle) * r / 2 - y / 4,
          -(y0 + Math.sin(angle) * r / 2)
        ],
        [
          x0 + Math.cos(angle) * r,
          -(y0 + Math.sin(angle) * r)
        ]
      ])
    ];
  
    if (r < 0.01) continue;
  
    bt.join(veins, line);
  }

  return veins;
}
```

Which we can add to the drawing like such:

```js
bt.join(finalLines, makeVeins());
```

<img
  width="363"
  alt="The leaf with evenly spaced curved veins on its top half"
  src="https://cdn.hackclub.com/01a29d45-b5d7-7a6e-b7d0-e9d2dd238cf7/03698576-c5ec-4aaf-9168-7bcaa90274bf.png"
/>

Let's randomly trim each vein, with every fifth one a bit longer. Inside the loop in `makeVeins`, replace the `if (r < 0.01) continue;` line with this block.

```js
if (r < 0.01) continue;

// the ternary makes evey fifth line trimmed up to 0.7 to 0.9 and all the others between 0.1 and 0.7
const trimTo = (i % 5 === 0) ?
  bt.randInRange(0.7, 0.9) :
  bt.randInRange(0.1, 0.7);

bt.trim(line, 0, trimTo);

```

<img
  width="350"
  alt="The top veins cut to different lengths, with every fifth one longer"
  src="https://cdn.hackclub.com/01a29d45-b6ac-7320-8233-9198bcb4efd9/46cfb081-9b3c-4e1f-bca6-336be48e1828.png"
/>

And let's randomly break up these lines. Add this right after `bt.trim`, before `bt.join(veins, line);`.

```js
bt.resample(line, .03);

bt.iteratePoints(line, pt => {
  return Math.random() < (i % 5 === 0 ? 0.28 : 0.40) ? 'BREAK' : pt;
});
```

<img
  width="346"
  alt="The top veins broken into small dashes"
  src="https://cdn.hackclub.com/01a29d45-b745-7630-beeb-23e0c7a08be3/98c82e8e-aa3c-4d5a-a24e-74d13cd5d4a6.png"
/>

Then call veins again and flip it over for the bottom side.

```js
const bottomVeins = makeVeins();
bt.scale(bottomVeins, [1, -1], [0, 0]);
bt.join(finalLines, bottomVeins);
```

<img
  width="352"
  alt="Broken veins on both halves of the leaf"
  src="https://cdn.hackclub.com/01a29d45-b7cc-7dd8-a0b1-fdb6572f4dda/b7a4bf33-5598-4ee3-9787-6b57de6cdae4.png"
/>

## The Stem

The stem is the easiest part.

We just need to draw a line.

```js
const stem = [
  [
    [-leafLength*.2, 0],
    [leafLength, 0]
  ]
];
bt.resample(stem, 0.01);
bt.join(finalLines, stem);
```

<img
  width="426"
  alt="The leaf with a straight stem through its middle"
  src="https://cdn.hackclub.com/01a29d45-b88a-79d6-99cb-f88765d9056e/7cf0afbc-af28-439b-a672-17e60080b8bb.png"
/>

## Finishing Up

To Finish our leaf let's go through all the points and add a little noise and a bend upwards.

```js
bt.iteratePoints(finalLines, pt => {
  let [x, y] = pt
  y += x * x * 0.02
  y += bt.noise([x * 0.2]) * 0.3
  return [x, y]
});
```

And now we have a leaf!

<img
  width="416"
  alt="The finished leaf, bent slightly upwards"
  src="https://cdn.hackclub.com/01a29d45-b935-7e1c-bb68-c77ae95ac137/ced13771-b8e6-4eb0-a035-5528c9e38cde.png"
/>

Does yours look different? Compare your code with this.

<details>
<summary>The whole program</summary>

```js
// welcome to blot!

const width = 125;
const height = 125;

setDocDimensions(width, height);

const leafLength = 5
const leafW = 1.8

const finalLines = [];

const topEdge = [
  bt.nurbs([
    [0, 0],
    [leafLength*0.3, leafW],
    [leafLength*0.8, leafW*.01],
    [leafLength, 0]
  ])
]

const bottomEdge = bt.copy(topEdge);
bt.scale(bottomEdge, [1, -1], [0, 0]);
bt.join(finalLines, bottomEdge);

// wobble the edges
bt.iteratePoints(topEdge, (pt, t) => {
  const [x, y] = pt;
  const dy = bt.noise(t * 20.4, { octaves: 2 }) * 0.15 * (t === 0 || t === 1 ? 0 : 1)
  return [x, y + dy]
})

bt.iteratePoints(bottomEdge, (pt, t) => {
  const [x, y] = pt;
  const dy = bt.noise(t * 20.8, { octaves: 2 }) * -0.2 * (t === 0 || t === 1 ? 0 : 1)
  return [x, y + dy]
})

bt.join(finalLines, topEdge);

function makeVeins() {
  const veins = [];

  let littleLinesMax = 61
  for (let i = 4; i < littleLinesMax - 5; i++) {
    const t = i / (littleLinesMax - 1);
    const x0 = t * leafLength;
    const y0 = 0;

    const y = bt.getPoint(topEdge, t + 0.1)[1]

    const angle = (-70 + t * 37 + bt.randInRange(-4, 4)) / 180 * Math.PI;
    let r = y * 0.8;

    const line = [
      bt.nurbs([
        [x0, y0],
        [
          x0 + Math.cos(angle) * r / 2 - y / 4,
          -(y0 + Math.sin(angle) * r / 2)
        ],
        [
          x0 + Math.cos(angle) * r,
          -(y0 + Math.sin(angle) * r)
        ]
      ])
    ];

    if (r < 0.01) continue;

    // every fifth vein is longer
    const trimTo = (i % 5 === 0) ?
      bt.randInRange(0.7, 0.9) :
      bt.randInRange(0.1, 0.7);

    bt.trim(line, 0, trimTo);

    // break the veins into dashes
    bt.resample(line, .03);

    bt.iteratePoints(line, pt => {
      return Math.random() < (i % 5 === 0 ? 0.28 : 0.40) ? 'BREAK' : pt;
    });

    bt.join(veins, line);
  }

  return veins;
}

bt.join(finalLines, makeVeins());

const bottomVeins = makeVeins();
bt.scale(bottomVeins, [1, -1], [0, 0]);
bt.join(finalLines, bottomVeins);

const stem = [
  [
    [-leafLength*.2, 0],
    [leafLength, 0]
  ]
];
bt.resample(stem, 0.01);
bt.join(finalLines, stem);

// bend everything upwards
bt.iteratePoints(finalLines, pt => {
  let [x, y] = pt
  y += x * x * 0.02
  y += bt.noise([x * 0.2]) * 0.3
  return [x, y]
});

// center piece
const finalBounds = bt.bounds(finalLines);
const finalScale = width/finalBounds.width*.85;
bt.scale(finalLines, finalScale);
bt.translate(finalLines, [width / 2, height / 2], bt.bounds(finalLines).cc);

// draw it
drawLines(finalLines);
```

</details>

## Acknowledgements

Thanks to [Lingdong](https://github.com/LingDong-) for drawing the first draft of the leaf with me.
