---
title: "The Big Red Button card"
description: "Make any project you like, as long as it has a big red button. What happens when somebody presses it? That\u2019s up to you!"
type: guide
authors:
  - { name: "Crescent" }
ysws: crescent
topics: [Games]
difficulty: intermediate
time: "1 hour"
source: "https://crescent.hackclub.com/guides/big-red-button"
---

:::caution[Crescent has ended]
Crescent has finished, so the shipping rules in this guide no longer apply to new submissions. The build steps are still a good way to learn the topic.
:::


Make any project you like, as long as it has a **big red button**. What happens when somebody presses it? That’s up to you!

## What counts

There’s a button. It’s big. It’s red. Pressing it does something!

That’s the whole rule, so this works for nearly anything: a website, a game, a desktop app, a browser extension, a Discord bot with a red button under its messages… A real, physical button is great too, so hardware is more than welcome.

Give the button a proper job. It should be the thing people look at and can’t help but press, and your project should be worth pressing it for.

## The easiest thing that counts

A page with one button on it that does something surprising. Let’s make the button together, and then you’ll have to come up with the surprise.

## Getting started, step by step

A flat red circle works, but a button that really squishes is so much better. You only need a browser and a text editor.

**1. Make a page.** Save this as `index.html`:

```
<!DOCTYPE html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Do not press</title>
<link rel="stylesheet" href="style.css">

<button id="button">PRESS</button>
<p id="message">Please don't press the button.</p>

<script src="button.js"></script>
</html>
```

Use a real `<button>`, not a `<div>`! Then it works with a keyboard and a screen reader for free.

**2. Make it big and red.** In `style.css`:

```
body {
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 48px;
  min-height: 100vh;
  margin: 0;
  background: #f4efe6;
  font: 20px system-ui;
}

#button {
  width: 280px;
  height: 280px;
  border: 0;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #ff6b5e, #d80f0f 60%);
  box-shadow: 0 28px 0 #8a0707, 0 44px 40px rgb(0 0 0 / 35%);
  color: white;
  font: 800 40px system-ui;
  cursor: pointer;
  transition: transform 80ms, box-shadow 80ms;
}
```

The first shadow has no blur at all, so it looks like the side of the button. The second is the soft one on the table.

**3. Make it squish.** When it’s pressed, move the button down and shrink its side by the same amount:

```
#button:active {
  transform: translateY(22px);
  box-shadow: 0 6px 0 #8a0707, 0 12px 16px rgb(0 0 0 / 35%);
}

#button:focus-visible {
  outline: 6px solid #1c4fd8;
  outline-offset: 10px;
}
```

Go on, press it a few times.

**4. Make it do something.** In `button.js`:

```
const button = document.getElementById("button");
const message = document.getElementById("message");
let presses = Number(localStorage.getItem("presses"));

const replies = [
  "I said don't.",
  "You're still doing it.",
  "Something behind the wall just started humming.",
  "The humming stopped. That's worse.",
];

button.addEventListener("click", () => {
  presses++;
  localStorage.setItem("presses", presses);
  message.textContent = replies[Math.min(presses, replies.length) - 1];
});
```

**5. Give it a clunk.** A tiny sound makes a huge difference, and you don’t even need a sound file. Add this, and call `clunk()` inside of the click:

```
let audio;

function clunk() {
  audio ??= new AudioContext();
  const now = audio.currentTime;
  const osc = audio.createOscillator();
  const gain = audio.createGain();

  osc.frequency.setValueAtTime(160, now);
  osc.frequency.exponentialRampToValueAtTime(40, now + 0.12);
  gain.gain.setValueAtTime(0.4, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

  osc.connect(gain).connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}
```

Browsers won’t play sound until somebody clicks, and luckily you’ve made something to click.

**6. Now it’s your turn.** You have a very nice button and nothing worth pressing it for! Please don’t ship this one as it is. What’s on the other end of it?

## What could it do?

- **Something everyone shares.** One button for the whole internet, with a counter that resets if nobody presses it for a minute. Reddit did this in 2015, and people got *very* into it.
- **Something useful.** It deploys your site, mutes your microphone, or orders your laptop to go to sleep.
- **A game.** One button is all you need! Flappy Bird is a one-button game. The [Arcade guide](https://crescent.hackclub.com/guides/arcade) can help you with the rest.
- **A story.** Every press moves it along, and you slowly realise you shouldn’t have started.
- **Something pointless, done really well.** A huge machine of gears, marbles and dominoes that ends with a tiny flag saying “nice”.
- **A button that doesn’t want to be pressed.** It runs, it hides, it begs, it calls a lawyer.
- **A real one.** Arcade buttons are cheap, and any board that can act as a USB keyboard (like a Raspberry Pi Pico or an Arduino Pro Micro) can make one do anything your computer can. If yours has a flip-up safety cover, I need to see it.

## Going further

- **Make it feel amazing.** Screen shake, confetti, a rumble on phones with `navigator.vibrate(50)` (on the phones that support it). [Juice it or lose it](https://www.youtube.com/watch?v=Fy0aCDmgnxg) is a fun talk about exactly this.
- **Go multiplayer.** With WebSockets, everybody can see everybody else pressing it. The [Multiplayer guide](https://crescent.hackclub.com/guides/multiplayer) explains how.
- **Make it reachable.** Try it with only a keyboard, and keep things calm for people with `prefers-reduced-motion` turned on.

## Before you ship

There’s a few things every project needs before we can approve it:

- **It works.** It doesn’t have to be finished, but the main thing it does should actually work.
- **All of your code is public**, on GitHub or somewhere like it.
- **Anyone can try it**, even someone who doesn’t code, in under two minutes of setup.
- **Someone else could rebuild it** from your repo and README.

What that looks like depends on where your button lives:

- **On the web**: a public link that stays up, with no login in front of it. GitHub Pages, Vercel and Nest are all great, but please don’t use Streamlit.
- **As a desktop app**: a GitHub release with something people can download and run (an `.exe`, a `.dmg`, an `.AppImage`…). The source code on its own isn’t enough.
- **As a bot**: an invite link to somewhere we can press it, and keep it running while we review it.
- **As hardware**: a README with a list of parts, how it’s wired up, your firmware, and a video of somebody pressing it. Your demo link can be the same as your repo link.

If your button does something big, like deleting files or posting somewhere, give us a safe way to try it!

## Shipping one

- **Demo**: a link where we can press the button ourselves.
- **Screenshot**: make sure we can see it. It’s big and it’s red, so this should be the easy part!
- **README**: what the button does, how you built it, and why anybody would press it. If it’s a surprise, put a spoiler warning on that bit.

## On this page

- [What counts](#what-counts)
- [The easiest thing that counts](#the-easiest-thing-that-counts)
- [Getting started, step by step](#getting-started-step-by-step)
- [What could it do?](#what-could-it-do)
- [Going further](#going-further)
- [Before you ship](#before-you-ship)
- [Shipping one](#shipping-one)

---

*First published on [crescent.hackclub.com](https://crescent.hackclub.com/guides/big-red-button). Moved here with small layout changes.*
