---
title: "Make a personal site in React that looks like yours"
description: "Build a React personal site with your own colors, fonts, story, motion and sound."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://snowglobe.hackclub.com/react-web-design"
ysws: snowglobe
topics: [Web]
languages: ["JavaScript", "React", "CSS"]
difficulty: intermediate
time: "3 to 4 hours"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2b495-49f3-7ba4-a81d-eebea5139e87/react-web-design.jpg"
---

In this guide, you'll build a personal website in React that actually looks like someone made it, not like every other template on the internet. You'll learn the React basics (components, props, and state) while making real design choices: your colors, your sizes, your fonts, the story your site tells, and how it moves and sounds. By the end (about 3-4 hours), you'll have a site that is very much yours, live on the internet, with a README that explains how you built it.

![four example color palettes from the website design guide](https://cdn.hackclub.com/01a2b495-49f3-7ba4-a81d-eebea5139e87/react-web-design.jpg)

Keep these open in another tab, you'll be flipping back to them a lot:

- [website-design-guide.vercel.app](https://website-design-guide.vercel.app): the design guide this is based on, click through it first!
- [react.dev/learn](https://react.dev/learn): React's own docs, they're really good
- [fonts.google.com](https://fonts.google.com): free fonts

## Before You Write Any Code

### Throw Away What You Know About Modern Webdev

Most sites today look the same: white background, gray text, a blue button, a hero image, three cards in a row. You don't have to do that. You can have custom fonts, custom sounds, custom art, custom everything. This guide gives you the skeleton, but every single design choice in it is a placeholder waiting for you to replace it.

1. Click through [website-design-guide.vercel.app](https://website-design-guide.vercel.app) from start to end. It's quick, and it has examples you can refer back to.
2. Think of 3-5 websites you love, a game's site, a band's site, a friend's portfolio. Don't copy them, just notice what they have in common.
3. Write down 3 words for how you want your site to feel. Cozy? Chaotic? Spooky? Dreamy? Like a zine? Those 3 words will decide everything else.

> Big rule for this whole guide: if your finished site looks like the code blocks here, you're not done. Make the colors, words and layout your own.

### Start Your Own Design Guide

Designers keep a little document of every decision they make, so the site stays consistent. You're going to do the same thing. Make a file called DESIGN.md and fill it in as you go through this guide. It'll live in your repo, and it'll make your README way easier to write later.

`DESIGN.md`:

```text
# my design guide

## colors
- main:          #2B4162   (headings, buttons)
- secondary:     #68D8F4   (accents, little details)
- light neutral: #F8FAFC   (background)
- dark neutral:  #282934   (text, borders)

## sizes
- heading:     4vh
- subheading:  3.25vh
- body:        2.5vh

## fonts
- headings: something wild (I picked ____ because ____)
- body:     something calm and readable

## story
landing -> about me -> things I made -> say hi -> the end

## motion + sound
- sections fade up as they appear
- one soft click on the "keep going" button, with a mute toggle
```

> Every blank and every value in this example is meant to be changed. Your colors, your fonts, your story order.

## Set Up React

### Install Node

Vite uses Node to run the development server and build your site.

1. Go to nodejs.org and download the LTS version, then install it like any app.
2. Open a terminal and run node -v. If you see a version number, you're good.

### Create Your App

Vite is a tool that sets up a React project for you in a few seconds. Open your terminal in the folder where you keep your projects, and run these one at a time.

1. Run the commands below. If it asks you questions, pick React, then JavaScript.
2. Open the link it prints, something like localhost:5173, in your browser.
3. Open the my-site folder in VS Code.

```bash
npm create vite@latest my-site -- --template react
cd my-site
npm install
npm run dev
```

> Leave npm run dev running the whole time you work. Every time you save a file, the page in your browser updates by itself.

### Look Around (Then Clear It Out)

Vite gave you a demo page with a spinning logo and a counter. Three files matter: main.jsx starts everything up, App.jsx is your whole page, and index.css is where your styles go. Everything else you can mostly ignore for now.

1. Open src/App.jsx and delete everything inside the return ( ... ) except one empty `<main></main>`.
2. Delete the imports and any demo state that you're no longer using. Keep the `App` function and its default export.
3. Open src/index.css and delete everything in it. Yes, everything, we're starting from zero on purpose.
4. Make a new folder inside src called components. Your pieces of the site will live there.

> A blank page is the point. Starting from Vite's demo styles is how sites end up looking like Vite's demo.

### Get It on GitHub

Go to github.com, make a new public repository called something like my-site, and don't add a README yet (you'll write a much better one later). Then, in your terminal, inside the my-site folder:

1. Copy your repo's link from GitHub.
2. Stop the dev server with ctrl+c, run the commands below, then start it again with npm run dev.
3. From now on, every time you finish something, run git add, git commit, and git push.

```bash
git init
git branch -M main
git remote add origin <your-link>
git add .
git commit -m "started my react site"
git push -u origin main
```

### Commit Often

These three commands save your progress to GitHub. Do it every time something new works, even small things.

```bash
git add .
git commit -m "what-you-changed"
git push
```

> Make your messages actually describe the change, like "picked my palette" or "added the sound toggle". Future you will thank you.

## Pick Your Colors

### Four Ways to Build a Palette

A full palette needs four colors: a main color (your primary, for headings and buttons), a secondary color (accents and little details), a light neutral (your background), and a dark neutral (text and borders). There are a few ways to pick them:

1. Same color, different shades: one color from light to dark. Calm and cohesive.
2. Two opposites on the color wheel, plus two neutrals. Purple and yellow, blue and orange. High energy.
3. Buddies on the color wheel (colors next to each other), plus two neutrals. Soft and harmonious.
4. Four contrasting colors. Loud and playful, but harder to pull off.

> Pick yours based on the 3 words from the start. Write them in DESIGN.md before moving on!

- [coolors.co](https://coolors.co): press space to generate palettes
- [color.adobe.com](https://color.adobe.com): a color wheel that shows you opposites and buddies

### What Not to Do

Two mistakes make almost every palette look worse.

1. No absolutes. Pure #000000 black and pure #FFFFFF white are harsh on the eyes. Pull them a little toward your main color instead, like a dark navy or a warm cream.
2. No mid-colors. A medium gray or a dusty middle tone looks meh with both white and black text on it, and you'll struggle to use it anywhere.
3. Check your contrast. If you have to squint to read text on your background, so will everyone else.

- [WebAIM contrast checker](https://webaim.org/resources/contrastchecker): tells you if two colors are readable

### What a Full Palette Needs

Every palette needs a job for each color, otherwise you end up with four colors and no idea where any of them go. Here's one worked out: purple and yellow are opposites on the color wheel, then a light and a dark neutral hold everything together.

1. Main color: the star. Headings, buttons, anything you want people to notice.
2. Secondary color: accents and little details. Underlines, icons, hover states.
3. Light neutral: your background. Almost white, but not quite.
4. Dark neutral: your text and borders. Almost black, but not quite.

> Now do yours! Give each of your four colors a job and write it down in DESIGN.md.

### Put Them in CSS Variables

CSS variables let you name your colors once and use them everywhere. If you change your mind later, you change one line instead of fifty. Put this in your empty index.css, and replace every hex code with yours.

`src/index.css`:

```css
:root {
  /* swap every one of these for your own palette! */
  --main: #2b4162;
  --secondary: #68d8f4;
  --light: #f8fafc;
  --dark: #282934;
}

body {
  margin: 0;
  background: var(--light);
  color: var(--dark);
}

h1,
h2 {
  color: var(--main);
}

button {
  background: var(--main);
  color: var(--light);
  border: 2px solid var(--dark);
}
```

> The colors in this block are the design guide's example palette. Please don't keep them! Use the ones you picked.

## Sizes, Spacing & Fonts

### Three Sizes, No More

Your site usually needs only three text sizes: one for headings, one for subheadings, and one for body text. More than that starts to look messy. Using vh (a percentage of the screen's height) means your text grows and shrinks with the screen. Use `max()` with a minimum in `rem` so it stays legible on short screens.

1. Pick a body size first, something easy to read, around 2-2.5vh.
2. Make your heading noticeably bigger, around 1.5-2x your body size.
3. Put your subheading somewhere in between.
4. Write all three into DESIGN.md.

### Spacing Sets the Vibe

Padding and spacing create the whole vibe of a page. With no padding, everything looks cluttered and the lack of space is hard on the eyes. Letter spacing and line spacing play a big role too. Same words, same colors, totally different feeling.

1. Lots of padding and tall line spacing feels calm, fancy, a little dreamy.
2. Tight spacing feels intense and busy. Sometimes that's what you want, like a zine or a loud poster!
3. Play with padding, line-height, and letter-spacing until it matches your 3 words.

### Pick One or Two Fonts

You need one or two fonts, but never more than two. One for headings, which can be as wild as you want, and one for body text, which has to be simple and readable. Some quick font vibes:

1. Sans serif (like Nunito, Inter): modern, clean, minimal. Most sites use this.
2. Serif (like Lora, Playfair): trustworthy, aged, elegant.
3. Monospace (like Space Mono): every letter is the same width. Feels techy, like a code editor.
4. Display and handwritten fonts: perfect for headings, terrible for paragraphs.

> Making a font out of your own handwriting is honestly one of the best ways to make your site feel like you. It takes about 20 minutes.

- [fonts.google.com](https://fonts.google.com): the easiest to use on the web
- [calligraphr.com](https://www.calligraphr.com/en/): turn your own handwriting into a font!

### Add Sizes and Fonts to Your CSS

On Google Fonts, pick your fonts, click Get font, then Get embed code, and copy the @import line. It goes at the very top of `index.css`, above the colors you already added. Merge the new variables and styles below into the existing rules, keeping your own palette and button styles.

`src/index.css`:

```css
/* these lines have to stay at the very top of the file */
/* one @import per font keeps the lines short */
@import url("https://fonts.googleapis.com/css2?family=Gochi+Hand&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Nunito:wght@400;700&display=swap");

:root {
  --main: #2b4162;
  --secondary: #68d8f4;
  --light: #f8fafc;
  --dark: #282934;

  --heading: max(2rem, 4vh);
  --subheading: max(1.4rem, 3.25vh);
  --body: max(1rem, 2.5vh);

  --heading-font: "Gochi Hand", cursive;
  --body-font: "Nunito", sans-serif;
}

body {
  margin: 0;
  background: var(--light);
  color: var(--dark);
  font-family: var(--body-font);
  font-size: var(--body);
  line-height: 1.6;
}

h1 {
  font-family: var(--heading-font);
  font-size: var(--heading);
  color: var(--main);
}

h2 {
  font-family: var(--heading-font);
  font-size: var(--subheading);
  color: var(--main);
}

section {
  max-width: 40rem;
  margin: 0 auto;
  padding: 8vh 6vw;
}
```

> Gochi Hand and Nunito are just examples. Swap in your own @import line and font names!

## Build Your Site Like a Story

### Your Site Should Flow

This one is hard to explain, but your website should read like a book. The sites that feel the best usually have just ONE action, one way for you to unfold the story. Lots of buttons and menus means clutter and brainpower. One flow means people actually see all of it, instead of wandering around like it's a maze.

1. Decide your story's chapters. For example: landing, about me, things I made, say hi, the end.
2. Decide your ONE action. A keep going button? Scrolling? Clicking a character? Opening an envelope?
3. Write both into DESIGN.md.

> Your chapters don't have to be about you! A site about your cat, your favorite band, a made-up planet, a recipe, a mystery to solve. As long as it tells a story in order, it works.

### Your First Component

In React, a component is a function that returns some HTML-looking code (called JSX). Each chapter of your story will be its own component. Make a file called Hero.jsx inside src/components.

1. Fill in the blanks with your own words.
2. Make About.jsx and SayHi.jsx the same way, with their own headings and text.

`src/components/Hero.jsx`:

```jsx
export default function Hero() {
  return (
    <section className="hero">
      <h1>hi, I'm ____</h1>
      <p>I like building small, slightly weird things on the internet.</p>
    </section>
  );
}
```

> In JSX you write className instead of class. That's the main thing that trips people up at first.

### Reuse Pieces With Props

Props are how you hand information to a component, like arguments to a function. Instead of writing the same card three times, you make one ProjectCard and give it different props each time.

1. Make ProjectCard.jsx with the code below.
2. Use a card that fits your story. If your site isn't about projects, make it a SongCard, a PlanetCard, a RecipeStep, anything.

`src/components/ProjectCard.jsx`:

```jsx
export default function ProjectCard({ name, blurb, link }) {
  return (
    <article className="card">
      <h2>{name}</h2>
      <p>{blurb}</p>
      <a href={link}>take a look</a>
    </article>
  );
}
```

### Make a List With .map()

Keep your data in an array, then use .map() to turn each item into a card. Want a fourth card? Add one line to the array, no new HTML needed.

`src/components/ThingsIMade.jsx`:

```jsx
import ProjectCard from "./ProjectCard";

// your real projects go here, not these!
const projects = [
  { name: "snowglobe", blurb: "shake it for a kind message", link: "#" },
  { name: "tiny game", blurb: "a platformer with one level", link: "#" },
  { name: "this site", blurb: "you're looking at it :)", link: "#" },
];

export default function ThingsIMade() {
  return (
    <section>
      <h2>things I made</h2>
      {projects.map((project) => (
        <ProjectCard key={project.name} {...project} />
      ))}
    </section>
  );
}
```

> React wants a unique key on every item in a list, so it can tell them apart. The name works fine here.

### One Action With useState

Here's where React really shines. useState lets your page remember something, here, which chapter of the story you're on. Every time you click keep going, step goes up by one, and React shows the next chapter. That's your ONE action.

1. Replace App.jsx with this, and make sure the imports match your file names.
2. Click through it in your browser. Does it feel like a story?
3. Not using a button? Swap it for whatever your ONE action is. Clicking a picture, pressing a key, anything!

`src/App.jsx`:

```jsx
import { useState } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import ThingsIMade from "./components/ThingsIMade";
import SayHi from "./components/SayHi";

// the order here IS the story
const chapters = [Hero, About, ThingsIMade, SayHi];

export default function App() {
  const [step, setStep] = useState(0);
  const finished = step === chapters.length - 1;

  return (
    <main>
      {chapters.slice(0, step + 1).map((Chapter, i) => (
        <Chapter key={i} />
      ))}

      {!finished && (
        <button onClick={() => setStep(step + 1)}>keep going →</button>
      )}
    </main>
  );
}
```

> Commit now, you just built the whole skeleton of your site.

## Motion & Sound

### Animations Are Movement, Not Decoration

Good animation helps people follow what's happening, like a new chapter fading in so you notice it arrived. Here are four building blocks: fade (opacity), slide (moving on x or y), scale (growing or shrinking), and rotate. Stagger (things arriving one after another) and delay make them feel alive.

1. Try the CSS below. Click **keep going** to see the new section fade and slide into place. Then try changing `translateY(24px)` to `scale(0.9)` and `translateY(0)` to `scale(1)`. Reload and click again to compare.
2. Pick one or two that match your 3 words. Dreamy? Slow fades. Playful? Bouncy scales. Chaotic? Spin everything (please don't actually).
3. Write your choice in DESIGN.md.

### Add Motion to Your CSS

CSS keyframes describe where an animation starts and ends, and the browser fills in everything between. This fades each section up as it appears, staggers the cards, and tilts them when you hover.

`src/index.css`:

```css
/* add to the bottom of index.css */
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

section {
  animation: fade-up 0.8s ease-out backwards;
}

/* stagger: each card waits a little longer than the one before */
.card {
  animation: fade-up 0.6s ease-out backwards;
  animation-delay: calc(var(--i) * 0.15s);
  transition: transform 0.2s;
}

.card:hover {
  transform: rotate(-2deg) scale(1.03);
}

/* some people get sick from motion, so let them opt out */
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
```

> The prefers-reduced-motion block at the bottom is not optional. Some people feel sick from movement on screens, and this respects their settings.

### Stagger Your Cards

The CSS above uses a variable called `--i` to delay each card a little more than the last. Hand it to each card from your .map(), using its position in the list.

1. Pass `style={{ "--i": i }}` to each card.
2. Change the parameter in `ProjectCard` to `{ name, blurb, link, style }` and put `style={style}` on the `<article>`.
3. Try hover, tap, and tilt effects too. What feels right for your 3 words? Bouncy? Slow and dreamy? Snappy?

`src/components/ThingsIMade.jsx`:

```jsx
{projects.map((project, i) => (
  <ProjectCard
    key={project.name}
    {...project}
    style={{ "--i": i }}
  />
))}

// and in ProjectCard.jsx, pass it on:
// <article className="card" style={style}>
```

### Sound, When It's Used Well

Sound changes everything when it's done right, and people notice bad sound immediately. Sound belongs on things that give feedback: button clicks, something important happening, success and error moments, games. Never autoplay audio, never make it loud, and never pile on lots of effects at once.

1. Find a short sound, 0.1 to 0.5 seconds. A click should feel like a click, not an interruption.
2. Save it as click.mp3 in src/assets.
3. Make a SoundButton component with the code below.

`src/components/SoundButton.jsx`:

```jsx
import { useRef } from "react";
import click from "../assets/click.mp3";

export default function SoundButton({ soundOn, onClick, children }) {
  const audio = useRef(null);

  function handleClick() {
    if (soundOn) {
      audio.current ??= new Audio(click);
      audio.current.volume = 0.3;
      audio.current.currentTime = 0;
      audio.current.play().catch(() => console.warn("Could not play the click"));
    }
    onClick();
  }

  return <button onClick={handleClick}>{children}</button>;
}
```

> Always check the license before using a sound. Or record your own! A pen click, a mug on a table, your own voice going boop.

- [mixkit.co](https://mixkit.co/free-sound-effects/): free UI sounds
- [freesound.org](https://freesound.org): a huge library
- [zapsplat.com](https://www.zapsplat.com): good quality

### Let People Turn It Off

Final rule of sound: less is usually better, and make it optional. If people can't turn it off, they will hate it eventually. Keep the setting in state, start with it off, and give people a little toggle.

Replace `src/App.jsx` with this version. The toggle sits above the chapters. `SoundButton` takes the place of the old **keep going** button inside the same `!finished` check.

```jsx
import { useState } from "react";
import SoundButton from "./components/SoundButton";
import Hero from "./components/Hero";
import About from "./components/About";
import ThingsIMade from "./components/ThingsIMade";
import SayHi from "./components/SayHi";

// the order here IS the story
const chapters = [Hero, About, ThingsIMade, SayHi];

export default function App() {
  const [step, setStep] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const finished = step === chapters.length - 1;

  return (
    <main>
      <button className="mute" aria-pressed={soundOn} onClick={() => setSoundOn(!soundOn)}>
        {soundOn ? "sound on" : "sound off"}
      </button>
      {chapters.slice(0, step + 1).map((Chapter, i) => (
        <Chapter key={i} />
      ))}

      {!finished && (
        <SoundButton soundOn={soundOn} onClick={() => setStep(step + 1)}>
          keep going →
        </SoundButton>
      )}
    </main>
  );
}
```

Reload the page and open the first chapter in silence. Turn sound on and click **keep going** again. You should hear one click. Turn it off again and check that the final chapter still opens and the button disappears.

## Make It Yours

### Give the page your own voice

Go back to the three words in `DESIGN.md`. Do your colors, fonts, words and sound fit? Replace the example projects and `#` links with your own. Try changing the way you reveal a chapter, too.

### Ideas to Steal (and Twist)

Here are a bunch of ways to push it further. Pick the ones that fit your story, mix them, or ignore all of them and do something nobody's thought of.

1. Draw your own art. Doodle on paper, take a photo, and use it as a background, a border, or a little character that follows the story.
2. A custom cursor. `cursor: url("star.png"), auto;` in your CSS turns the mouse into anything.
3. A theme toggle. Store dark or light in useState and swap your CSS variables. Or go further: a day and night version, or seasons.
4. A loading screen that sets the mood before the story starts.
5. An easter egg. A secret key combo, a hidden button, a character that reacts if you click it 10 times.
6. Page transitions. Make each chapter slide, flip, or unfold instead of just fading.
7. Background music with a play button (never autoplay!).
8. Make it work on phones. Open it on yours and fix whatever looks broken. Use @media (max-width: 768px) in your CSS.
9. Pull in real data. Your GitHub repos, the weather, a random quote from a free API with fetch and useEffect.

> Every idea you add here is something you can brag about in your README. Write down what you added as you go!

## Share It

### Deploy It

Run `npm run build` to catch any missing imports, then commit and push your changes. Here's how to get a live link with Vercel.

1. Go to vercel.com and sign up with your GitHub account.
2. Click Add New, then Project, and import your my-site repository.
3. Vercel figures out it's a Vite app on its own. Just click Deploy.
4. In a minute you'll get a link like my-site.vercel.app. That's your demo link!

> Every time you git push, Vercel rebuilds your site by itself. For GitHub Pages, see [Vite’s deployment guide](https://vite.dev/guide/static-deploy.html#github-pages).

### Write a Good README

You need a good README. It should show what your project is (add pictures!), how you made it (languages, tools, and that you followed this guide), and what you learned or struggled with.

1. Take a screenshot of your site, put it in your repo, and show it at the top.
2. Paste your live demo link near the top, so it's easy to find.
3. Be honest that you started from this guide, then be specific about everything you changed and added. That part is what makes your project yours.
4. Write about what you learned and what was hard. It doesn't have to be long, it just has to be real.

`README.md`:

```text
# ____'s little corner of the internet

![a screenshot of my site](screenshot.png)

**live demo:** https://your-site.vercel.app

## what it is
A personal site that tells my story one click at a time,
with a palette I picked from ____ and a font I ____.

## how I made it
- React + Vite, plain CSS (no UI libraries)
- started from the Snowglobe React + Better Web Design guide,
  then changed: ____, ____, and ____
- my own design guide is in DESIGN.md

## what I learned / struggled with
- useState finally clicked when ____
- getting the sound to not play twice took me ____ tries

## run it yourself
npm install
npm run dev
```

> A README that just says my react site is not enough. Write it like you're showing a friend.

## Congrats, you made a site that's actually yours!

You went from an empty folder to a React site with your own colors, fonts, story, motion, and sound, and you learned components, props, and state along the way. More importantly, you made real design decisions, and that's the part most people skip. Keep adding to it, or start your next one with a brand new design guide.
