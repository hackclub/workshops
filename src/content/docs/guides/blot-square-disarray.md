---
title: "Square Disarray with Blot"
description: "Make a generative art grid of squares that grows more chaotic, in the Blot editor."
type: guide
authors:
  - { name: "Leo McElroy", github: "leomcelroy" }
source: "https://github.com/hackclub/blot/blob/main/guides/square-disarray.md"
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
thumbnail: "https://cdn.hackclub.com/01a2b487-b7d7-7ba7-a81c-cedbba1f0b49/0260524306-bcaf04e7-a00e-4f98-aaed-01eeebf2c79c.webp"
---

> You can follow along in [this editor](https://blot.hackclub.com/editor?guide=square-disarray).

Let's draw something like this!

<img alt="square disarray" src="https://cdn.hackclub.com/01a2b487-b7d7-7ba7-a81c-cedbba1f0b49/0260524306-bcaf04e7-a00e-4f98-aaed-01eeebf2c79c.webp" width="50%"/>

Georg Nees, a pioneer of digital art, made a famous picture like this called *Schotter*, or *Cubic Disarray*, in the 1960s. A computer worked out where every square goes: the rows start out neat, and then the squares tumble more and more. In his picture the mess grows towards the bottom. In ours it grows towards the right.

# Setting Up Workarea

Let's start by centering the drawing we'll make in the document. Put all the drawing code you'll add below `const finalLines = [];` and above the call to `bt.bounds`. Keep the centering and `drawLines` code at the end.

```js
/*
there are three built in names

setDocDimensions
drawLines
blotToolkit (also called bt)

the toolkit has lots of useful functions we can access
*/

const width = 120;
const height = 120;

setDocDimensions(width, height);

const finalLines = []; // we will put our shapes here

// let's get the bounds of our final lines
const finalLinesBounds = bt.bounds(finalLines);

// this moves the center of our drawing to the center of our doc
bt.translate(
  finalLines,
  [ width / 2, height / 2 ], 
  finalLinesBounds.cc
); 

drawLines(finalLines);
```

# Draw a Square

This function draws rectangles.

```js
function rect(w, h) {

  // notice how this is an array of arrays
  return [
    [
      [-w/2, h/2],
      [w/2, h/2],
      [w/2, -h/2],
      [-w/2, -h/2],
      [-w/2, h/2],
    ]
  ]
}
```

Let's use it to add a square to our drawing.

<img alt="One small square in the middle of the document" src="https://cdn.hackclub.com/01a29d45-b9cd-7ae5-9d58-4ab6415cbc5f/6a9b273c-391e-4ee7-9036-114524589d09.png" width="50%"/>

<details>
<summary>Hint</summary>
  
```js
// ...

const finalLines = []; // we will put our shapes here

bt.join(finalLines, rect(10, 10)); // here is the new line

// ...
```

</details>

# Make a Grid

First we'll make a row. Replace `bt.join(finalLines, rect(10, 10));` with the code below. Each new loop in this section replaces the previous one.

```js
const gridWidth = 10

for (let i = 0; i < gridWidth; i++) {
  const square = rect(10, 10);
  bt.join(finalLines, square);
}
```

<img alt="Many squares drawn on top of each other, which look like one square" src="https://cdn.hackclub.com/01a29d45-ba92-7054-90ef-d05cb3f309f4/df700565-f80b-434b-ae92-1b6a4ecbc36b.png" width="50%"/>

We can't see any change because they are on top of each other! Space them out.

<img alt="Three squares in a row with space between them" src="https://cdn.hackclub.com/01a29d45-bb25-7d52-8b66-189151f64bd8/367f376f-a903-44ec-8e31-db7e8090782b.png" width="50%"/>

<details>
<summary>Hint</summary>

```js
for (let i = 0; i < 3; i++) {
  const square = rect(10, 10);
  bt.translate(square, [23 * i, 0]);
  bt.join(finalLines, square);
}
```

</details>

If we want the spacing to be perfect, each square should move by the width of a square.

<img alt="Three squares in a row that touch each other" src="https://cdn.hackclub.com/01a29d45-bbcf-7f24-99c3-ed31f237d709/4e9e02da-20e3-4b83-ba27-5e384163148f.png" width="50%"/>

<details>
<summary>Hint</summary>

```js
const squareWidth = 10
for (let i = 0; i < 3; i++) {
  const square = rect(squareWidth, 10);
  bt.translate(square, [squareWidth * i, 0]);
  bt.join(finalLines, square);
}
```

</details>

To make it a grid add another loop. Replace the section starting at `const squareWidth` with the following.

<img alt="A grid of three by three squares" src="https://cdn.hackclub.com/01a29d45-bc7a-747f-af18-7f93683fa07c/9b0fea0d-2b04-492b-9c3e-018bde669099.png" width="50%"/>

<details>
<summary>Hint</summary>

```js
const squareWidth = 10
const squareHeight = 10
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    const square = rect(squareWidth, squareHeight)
    bt.translate(square, [squareWidth * i, squareHeight * j])
    bt.join(finalLines, square);
  }
}
```

</details>

Increase the loop range for a bigger grid.

<img alt="A grid of ten by ten squares" src="https://cdn.hackclub.com/01a29d45-bd2f-7b92-8a0c-6b8bb4e600f0/5408832c-2125-47af-9e84-0dd88c2fab67.png" width="50%"/>

# Add Some Disarray

We can randomly translate each square.

<img alt="The grid with every square moved a little at random" src="https://cdn.hackclub.com/01a29d45-bdb8-7865-ab09-b05a1bdd1ee2/8f64548c-08dc-4709-85a8-cd941baf8438.png" width="50%"/>

<details>
<summary>Hint</summary>
  
```js
for (let i = 0; i < 10; i++) {
  for (let j = 0; j < 10; j++) {
    const square = rect(squareWidth, squareHeight);
    bt.translate(
      square, 
      [
        squareWidth * i, 
        squareHeight * j
      ]
    );

    // randomness added here
    bt.translate(
      square, 
      [
        bt.randInRange(-1, 1), 
        bt.randInRange(-1, 1)
      ]
    );

    bt.join(finalLines, square);
  }
}
```

</details>

Scale the randomness with the x location. Replace just the second `bt.translate` call, the one under `// randomness added here`.

<img alt="The grid with squares that move more the further right they are" src="https://cdn.hackclub.com/01a29d45-be46-7ec7-a02f-b0fa3db2a405/fb392a9b-4ec8-4eec-9f1f-035d67c4ea50.png" width="50%"/>

<details>
<summary>Hint</summary>
  
```js
bt.translate(square, [(bt.randInRange(-1, 1) * i) / 6, (bt.randInRange(-1, 1) * i) / 6])
```

</details>

Now rotate each square in a similar manner. Add this line just before `bt.join(finalLines, square);`.

<img alt="The grid with squares that also rotate more towards the right" src="https://cdn.hackclub.com/01a29d45-bebd-7b8a-b3a2-6bae25a39e63/1a0902f1-084d-4651-a188-c1dbe6995289.png" width="50%"/>

<details>
<summary>Hint</summary>

```js
bt.rotate(square, bt.randInRange(-1, 1) * 2 * i)
```

</details>

And that's our piece! Here's the whole program, to compare with yours.

<details>
<summary>The whole program</summary>

```js
const width = 120;
const height = 120;

setDocDimensions(width, height);

const finalLines = []; // we will put our shapes here

function rect(w, h) {
  return [
    [
      [-w/2, h/2],
      [w/2, h/2],
      [w/2, -h/2],
      [-w/2, -h/2],
      [-w/2, h/2],
    ]
  ]
}

const squareWidth = 10
const squareHeight = 10

for (let i = 0; i < 10; i++) {
  for (let j = 0; j < 10; j++) {
    const square = rect(squareWidth, squareHeight);
    bt.translate(square, [squareWidth * i, squareHeight * j]);

    // the further right, the messier
    bt.translate(square, [(bt.randInRange(-1, 1) * i) / 6, (bt.randInRange(-1, 1) * i) / 6])
    bt.rotate(square, bt.randInRange(-1, 1) * 2 * i)

    bt.join(finalLines, square);
  }
}

// move the drawing to the center of the document
const finalLinesBounds = bt.bounds(finalLines);
bt.translate(
  finalLines,
  [ width / 2, height / 2 ],
  finalLinesBounds.cc
);

drawLines(finalLines);
```

</details>

# Extensions

- Can you make the mess grow towards the bottom, like Georg Nees did?
- Can you adjust transformations based on x and y?
- Can you add scale to the transformations?
- Can you change the rectangle sizes?
