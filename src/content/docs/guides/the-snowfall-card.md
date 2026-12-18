---
title: "The Snowfall card"
description: "Make something wintry or festive. Snow, ice, cold dark evenings, or whichever holidays you celebrate!"
type: guide
authors:
  - { name: "Crescent" }
ysws: crescent
topics: [Web]
difficulty: intermediate
time: "1 hour"
source: "https://crescent.hackclub.com/guides/snowfall"
---

:::caution[Crescent has ended]
Crescent has finished, so the shipping rules in this guide no longer apply to new submissions. The build steps are still a good way to learn the topic.
:::


Make something **wintry or festive**. Snow, ice, cold dark evenings, or whichever holidays you celebrate!

## What counts

Winter or the holidays have to be at the heart of your project, not a hat on top. A weather app with a snowflake icon doesn’t count… but a weather app that tells you whether tomorrow is a snow day does!

If it lives where there’s no winter in December (hi, southern hemisphere!), a project about the holidays you celebrate counts just as much.

## The easiest thing that counts

Snow falling on a web page. Let’s make it together, and then you’ll make it yours. Save this as `index.html` and open it:

```
<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8">
<title>Snowfall</title>
<style>
  body { margin: 0; background: #0b1630; overflow: hidden; }
  canvas { display: block; }
</style>
<canvas id="sky"></canvas>
<script>
  const canvas = document.getElementById("sky");
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
  }
  addEventListener("resize", resize);
  resize();

  const flakes = Array.from({ length: 300 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: 1 + Math.random() * 3,
    sway: Math.random() * Math.PI * 2,
  }));

  function frame(time) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    for (const f of flakes) {
      f.y += f.r * 0.6;
      f.x += Math.sin(time / 1000 + f.sway) * 0.4;
      if (f.y > canvas.height) {
        f.y = -5;
        f.x = Math.random() * canvas.width;
      }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
</script>
</html>
```

Bigger flakes fall faster here, and that one line is what makes it look like the snow has depth!

Please don’t ship this on its own. It’s a starting point: what’s the snow falling *on*?

## Ideas

- **An advent calendar** with one little door to open every day, each with something you made behind it.
- **A snowball fight** for two people (the [Multiplayer guide](https://crescent.hackclub.com/guides/multiplayer) can help).
- **A sledding game.** One button, one hill, and a lot of trees. The [Arcade guide](https://crescent.hackclub.com/guides/arcade) has the rest.
- **A gift exchange picker** for your friends or family, that emails or DMs everyone who they’re buying for without anyone seeing the whole list.
- **A snowflake generator** where no two flakes are ever the same. Real snowflakes have six-fold symmetry, so draw one arm and rotate it.
- **A menorah** that lights one more candle each night, a **countdown to New Year** that goes off at midnight in every time zone, a **lantern** for Lunar New Year…
- **Snow that piles up** on top of the things on your page, and slides off when you scroll.

## Going further

- **Make it react.** Wind that follows the mouse, snow that melts where you click, a snowman you can knock over.
- **Make it sound cosy.** A crackling fire made with the Web Audio API, no sound files needed.
- **Be gentle.** If someone has `prefers-reduced-motion` turned on, slow the snow right down or let it stay still.

## Before you ship

There’s a few things every project needs before we can approve it:

- **It works.** It doesn’t have to be finished, but the main thing it does should actually work.
- **All of your code is public**, on GitHub or somewhere like it.
- **Anyone can try it**, even someone who doesn’t code, in under two minutes of setup.
- **Someone else could rebuild it** from your repo and README.

## Shipping one

- **Demo**: a link where we can see it. GitHub Pages, Vercel and Nest are all great.
- **Screenshot**: the snowiest moment you can catch!
- **README**: what it is, how you built it, and how winter or the holidays fit in.

## On this page

- [What counts](#what-counts)
- [The easiest thing that counts](#the-easiest-thing-that-counts)
- [Ideas](#ideas)
- [Going further](#going-further)
- [Before you ship](#before-you-ship)
- [Shipping one](#shipping-one)

---

*First published on [crescent.hackclub.com](https://crescent.hackclub.com/guides/snowfall). Moved here with small layout changes.*
