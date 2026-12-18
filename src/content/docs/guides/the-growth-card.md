---
title: "The Growth card"
description: "Make something that grows, mutates or changes with time! A plant that gets taller every day, a city that builds itself, a website that slowly falls apart\u2026"
type: guide
authors:
  - { name: "Crescent" }
ysws: crescent
topics: [Web]
difficulty: intermediate
time: "1 hour"
source: "https://crescent.hackclub.com/guides/growth"
---

:::caution[Crescent has ended]
Crescent has finished, so the shipping rules in this guide no longer apply to new submissions. The build steps are still a good way to learn the topic.
:::


Make something that grows, mutates or changes with time! A plant that gets taller every day, a city that builds itself, a website that slowly falls apart…

## What counts

Anything that **visually changes as time passes**. Somebody who opens it now and comes back later should see something different, without having to do it all themselves.

“Later” can mean whatever you like! A cellular automaton that takes over the screen in a minute works, and so does a tree that needs a whole week. Games, websites, terminal apps, desktop pets and hardware are all welcome.

A short animation that loops forever is a bit of a stretch, since it always ends up right back where it started. Give it something to grow into! And if you’re not sure about your idea, ask in [#crescent-help](https://hackclub.enterprise.slack.com/archives/C0C3BHDUHT7).

## The easiest thing that counts

A web page with one plant on it. The page remembers when you planted it, works out how old it is every time you open it, and draws it that big. Let’s build exactly that!

## Getting started, step by step

You only need a browser and a text editor for this one.

**1. Make a page.** Save this as `index.html`, with an empty `plant.js` next to it:

```
<!DOCTYPE html>
<title>My plant</title>
<canvas id="plant" width="600" height="600"></canvas>
<script src="plant.js"></script>
```

**2. Remember when it was planted.** `localStorage` keeps things around after you close the tab, so the plant’s birthday goes in there:

```
let planted = Number(localStorage.getItem("planted"));
if (!planted) {
  planted = Date.now();
  localStorage.setItem("planted", planted);
}
```

This is the trick behind nearly every project on this card: **don’t save the plant, save its birthday**. You can always work out the rest from the clock, and it keeps growing while your page is closed!

**3. Turn its age into a size.** Nobody wants to wait a week to find a bug, so let’s have a fast mode for testing:

```
const fast = location.hash === "#fast";
const GROWN_AFTER = fast ? 20 : 7 * 24 * 60 * 60; // in seconds

function growth() {
  const age = (Date.now() - planted) / 1000;
  return Math.min(age / GROWN_AFTER, 1);
}
```

That’s a number from 0 (a seed) to 1 (all grown up). Open your page with `#fast` at the end of the address to get there in twenty seconds. Clear `planted` from your browser’s dev tools when you want a fresh seed.

**4. Make randomness that stays put.** If you used `Math.random()` for the branches, you’d get a brand new plant on every frame. A **seeded** random gives you the same numbers every time, so the plant stays itself:

```
function seededRandom(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
```

This little thing is called **mulberry32**. You don’t have to understand it to use it, I promise.

**5. Grow some branches.** Every branch draws itself, then starts two smaller ones. Each level only begins once the one before it has had its turn:

```
const ctx = document.getElementById("plant").getContext("2d");
const LEVELS = 8;

function branch(x, y, angle, length, level, g, random) {
  const turnLeft = 0.2 + random() * 0.4;
  const turnRight = 0.2 + random() * 0.4;
  const size = Math.max(0, Math.min(g * LEVELS - level, 1));

  const endX = x + Math.cos(angle) * length * size;
  const endY = y + Math.sin(angle) * length * size;

  if (size > 0) {
    ctx.lineWidth = LEVELS - level + 1;
    ctx.strokeStyle = level > 5 ? "seagreen" : "saddlebrown";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
  }

  if (level + 1 < LEVELS) {
    branch(endX, endY, angle - turnLeft, length * 0.75, level + 1, g, random);
    branch(endX, endY, angle + turnRight, length * 0.75, level + 1, g, random);
  }
}
```

Branches that haven’t sprouted yet still use up their random numbers. Skip that, and the whole plant would jump around every time a new twig appeared!

**6. Draw it, again and again.**

```
function frame() {
  ctx.clearRect(0, 0, 600, 600);
  branch(300, 590, -Math.PI / 2, 140, 0, growth(), seededRandom(planted));
  requestAnimationFrame(frame);
}

frame();
```

Open it with `#fast` and watch it go!

**7. Now make it yours.** You’ve got a clock, a birthday and something that grows, so swap the plant for your own thing:

- What if it needs watering, and it wilts when you forget?
- What if every visitor to the site adds a leaf?
- What if it isn’t a plant at all? A coral reef, a mould, a pile of unread mail, a very slow spaceship…
- What if it looks different in winter, or at night, or when it’s raining where you live?

## Things to grow

- **L-systems.** Tiny rules that rewrite a string over and over, which turns out to draw amazing plants. The Algorithmic Beauty of Plants is the book on them, and it’s free to read.
- **Cellular automata.** [Conway’s Game of Life](https://playgameoflife.com) is the famous one, but try inventing your own rules!
- **Reaction-diffusion.** Two pretend chemicals that end up making coral, zebra stripes and fingerprints. [Karl Sims’ tutorial](https://www.karlsims.com/rd.html) is a lovely place to start.
- **Evolution.** Creatures with genes, and the ones that find food get to have babies. Leave it running overnight and see who’s in charge by the morning.
- **Decay.** Growing backwards counts too! A page that rusts, a statue that erodes, a photo that loses a pixel every minute…
- **Something real.** A garden with a flower for every commit you make, or a creature fed by your Hackatime hours. If your pet dragon gets fat because you coded all weekend, I need to see it.

[The Nature of Code](https://natureofcode.com) is free online and covers a lot of this with examples you can play with, and the [Fractal guide](https://crescent.hackclub.com/guides/fractal) is handy if you go down the branching road.

## Going further

- **A server that keeps time.** With `localStorage`, everyone gets their own plant. Keep the birthday on a server and the whole internet can look after the same one.
- **Catching up.** If what happens depends on what happened before (like in the Game of Life), you can’t jump straight to today. Save the state now and then, and simulate what was missed when somebody comes back.
- **Show the history.** Keep a snapshot every hour and let people scrub through its whole life.

## Before you ship

There’s a few things every project needs before we can approve it:

- **It works.** It doesn’t have to be finished, but the main thing it does should actually work.
- **All of your code is public**, on GitHub or somewhere like it.
- **Anyone can try it**, even someone who doesn’t code, in under two minutes of setup.
- **Someone else could rebuild it** from your repo and README.

On top of that, **let us see it change**. We can’t stare at your project for a week! Add a speed-up button, a time slider or a test mode, and say how to use it at the top of your README. We’ll still want to see the normal speed, the fast one is just for us.

A timelapse video is an awesome way to show it off, but it can’t *be* your demo. Put videos on YouTube or Vimeo, or upload an `.mp4`, rather than Google Drive.

## Shipping one

- **Demo**: a link to the live thing, or a download people can run straight away. Please don’t put it behind a login!
- **Screenshot**: a nice moment in the middle of its life. Two or three stages next to each other are even better.
- **README**: what changes, how fast, what makes it change, and how to speed it up.

## On this page

- [What counts](#what-counts)
- [The easiest thing that counts](#the-easiest-thing-that-counts)
- [Getting started, step by step](#getting-started-step-by-step)
- [Things to grow](#things-to-grow)
- [Going further](#going-further)
- [Before you ship](#before-you-ship)
- [Shipping one](#shipping-one)

---

*First published on [crescent.hackclub.com](https://crescent.hackclub.com/guides/growth). Moved here with small layout changes.*
