---
title: "Make a snowglobe with HTML, CSS and JavaScript"
description: "Build a small winter page with a snowglobe that shakes and hands you a kind message."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://snowglobe.hackclub.com/html-css-js"
ysws: snowglobe
topics: [Web]
languages: ["HTML", "CSS", "JavaScript"]
difficulty: beginner
time: "About an hour"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-e19b-74ee-b195-45c704bf73e1/snowglobe-html-css-js.png"
---

You're going to build a small winter page with three files and no frameworks: a snowglobe that shakes when you press it and hands you a kind message picked at random. Everything here is plain HTML, CSS, and JavaScript, the three things every website is made of.

## The files

### Three files, one folder

We'll start with three files in one folder, then add the picture of the snowglobe. Keep the names below so the links in the example work.

- **`index.html`**: The page itself. Many web servers look for this name when somebody visits a folder.
- **`file extension`**: The bit after the dot. It tells the browser which language is inside: .html for structure, .css for looks, .js for behaviour.

1. make a folder called my-snowglobe
2. make an empty file in it called index.html
3. then style.css, then script.js
4. open index.html in your browser whenever you want to look at it

```
my-snowglobe/
├── index.html    the words and the structure
├── style.css     what it all looks like
└── script.js     what happens when you press the button
```

> That's the setup for now. No installing anything, no build step.

## HTML

### Every page starts like this

The skeleton of every HTML page. You'll type it so many times it stops feeling like typing.

- **`<!DOCTYPE html>`**: Tells the browser to read the page as modern HTML. One line, always first, never changes.
- **`<head> vs <body>`**: head is information about the page: its title, its stylesheet. body is everything a visitor actually sees.
- **`lang="en"`**: Says which language the page is written in, which screen readers use to pick the right pronunciation.

1. type this into index.html
2. change the title to whatever you want the browser tab to say
3. save it, then open the file in your browser

`index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>my snowglobe</title>
  </head>
  <body>
  </body>
</html>
```

> Tags come in pairs: `<body>` opens, `</body>` closes. The slash makes it a closing tag.

### A heading and a line under it

h1 is the page's title, the one big thing it's about. p is a paragraph. Put them inside body, because body is the part people see.

- **`h1 to h6`**: Six levels of heading. h1 is the page title, h2 a section, h3 a subsection. They make an outline, so go in order.
- **`nesting`**: Putting one tag inside another. The inner tag has to close before the outer one does.

1. add an h1 with the name of your globe
2. add a p under it with a line about what it does
3. save, reload, and notice they're already styled a bit

`index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>my snowglobe</title>
  </head>
  <body>
    <h1>my snowglobe</h1>
    <p>shake it for a little winter kindness</p>
  </body>
</html>
```

> Headings and paragraphs have default styles. That's the browser, not you, and you'll override it in the CSS part.

### Boxes: header, main, section, footer

These wrap other elements and draw nothing themselves. You use them to group things, so later you can style or move a whole group at once.

- **`class`**: A label you invent and reuse: class="globe-card". CSS finds it with a dot, like .globe-card.
- **`<div>`**: A box with no meaning at all. Use header, main, section, or footer when one of them fits, and div when none do.

1. wrap the h1 and the line under it in a header
2. add a main with an empty section inside it
3. add a footer at the bottom
4. give them class names, because the CSS part aims straight at these

`index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>my snowglobe</title>
  </head>
  <body>
    <header class="hero">
      <h1>my snowglobe</h1>
      <p class="tagline">shake it for a little winter kindness</p>
    </header>
    <main>
      <section class="globe-card">
      </section>
    </main>
    <footer>
      <p>made by me, in the snow</p>
    </footer>
  </body>
</html>
```

> Indentation doesn't change how the page works, but it's how you spot an unclosed tag.

### The globe itself

A snowglobe needs a picture of a snowglobe. Download ours with the button below, save it next to your three files, and point an img tag at it. The round glass look comes later, in CSS.

[download snowglobe.png](https://snowglobe.hackclub.com/imgs/snowglobe2.png) and save it as `snowglobe.png`.

- **`id`**: A name for one single element. Classes can repeat, ids can't. JavaScript uses ids to find things.
- **`<img>`**: Puts a picture on the page. src is the file, alt is the description. It has no closing tag.
- **`alt`**: What screen readers read out, and what shows if the picture fails to load. Write it for every image that means something.

1. download the image and put it in your my-snowglobe folder
2. add a div with class="globe" and id="globe" inside your section
3. put an img inside it pointing at snowglobe.png
4. write an alt: a sentence describing the picture for anyone who can't see it

`index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>my snowglobe</title>
  </head>
  <body>
    <header class="hero">
      <h1>my snowglobe</h1>
      <p class="tagline">shake it for a little winter kindness</p>
    </header>
    <main>
      <section class="globe-card">
        <div class="globe" id="globe">
          <img class="scene" src="snowglobe.png" alt="a snowglobe" />
        </div>
      </section>
    </main>
    <footer>
      <p>made by me, in the snow</p>
    </footer>
  </body>
</html>
```

> `src="snowglobe.png"` with no slashes means the file sits right next to index.html.

### A button, and somewhere to put the message

Two more elements and the HTML is done. The button won't do anything yet; the paragraph is where the kind message will land in the JavaScript part.

- **`<button>`**: A real button: keyboard-focusable and announced as a button. Don't fake one out of a div.
- **`placeholder text`**: Writing something in the message paragraph now means you can see where it will appear.

1. add a button with id="shake"
2. add a p with class="message" and id="message" under it
3. press the button. Nothing happens, and that's correct for now

`index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>my snowglobe</title>
  </head>
  <body>
    <header class="hero">
      <h1>my snowglobe</h1>
      <p class="tagline">shake it for a little winter kindness</p>
    </header>
    <main>
      <section class="globe-card">
        <div class="globe" id="globe">
          <img class="scene" src="snowglobe.png" alt="a snowglobe" />
        </div>
        <button id="shake">shake the globe</button>
        <p class="message" id="message">press the button and see what settles</p>
      </section>
    </main>
    <footer>
      <p>made by me, in the snow</p>
    </footer>
  </body>
</html>
```

> That's the structure finished. Everything from here is looks and behaviour.

## CSS

### Plug in the stylesheet

CSS lives in its own file, and the page has to be told about it. One line in the head does that.

- **`<link>`**: Pulls another file into the page. rel says what kind of thing it is, href says where to find it.
- **`href`**: The path to the file. "style.css" with no slashes means "next to index.html, in the same folder".

1. add the link tag inside head, under the title
2. check the href matches your file name exactly
3. save. Nothing looks different yet, because style.css is still empty

`index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>my snowglobe</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <header class="hero">
      <h1>my snowglobe</h1>
      <p class="tagline">shake it for a little winter kindness</p>
    </header>
    <main>
      <section class="globe-card">
        <div class="globe" id="globe">
          <img class="scene" src="snowglobe.png" alt="a snowglobe" />
        </div>
        <button id="shake">shake the globe</button>
        <p class="message" id="message">press the button and see what settles</p>
      </section>
    </main>
    <footer>
      <p>made by me, in the snow</p>
    </footer>
  </body>
</html>
```

> If your styles never show up, this line and its spelling are the first thing to check.

### Three ways to point at something

Every CSS rule starts with a selector, the part that says what to style. There are three you'll use constantly.

- **`body { }`**: A tag selector. It styles every element of that kind on the page.
- **`.globe-card`**: A class selector. The dot means class. Styles everything carrying that class.
- **`#message`**: An id selector. The hash means id. Styles the one element with that id.
- **`property: value;`**: The shape of every line inside the braces. The semicolon ends it.

1. type these three rules into style.css
2. save and reload: the card gets a blue border, the message goes italic
3. try changing 2px to 6px to prove the file is really connected

`style.css`:

```css
body {
  margin: 0;
}

.globe-card {
  border: 2px solid #235fd4;
}

#message {
  font-style: italic;
}
```

> margin: 0 on body kills the small gap browsers put around every page.

### Colour and background

color is the text. background is what sits behind it. Those two get mixed up forever, so it's worth saying out loud once.

- **`#162d4f`**: A hex colour: two digits each of red, green, and blue. #ffffff is white, #000000 is black.
- **`linear-gradient`**: A background that fades between colours. Give it two and it fades top to bottom.

1. give body a navy text colour and a pale blue-to-white gradient
2. make the h1 cobalt and the tagline coral
3. give the card a warm cream background so it lifts off the page

`style.css`:

```css
body {
  margin: 0;
  color: #162d4f;
  background: linear-gradient(#e6f4ff, #ffffff);
}

h1 {
  color: #235fd4;
}

.tagline {
  color: #df5034;
}

.globe-card {
  background: #fdf7e8;
  border: 2px solid #235fd4;
}

#message {
  font-style: italic;
}
```

> Pick a small palette and reuse it. Two or three colours plus white goes a long way.

### Type: serif for a snowy page

Serifs are the little feet on the ends of letters. That's the whole difference between a serif and a sans-serif, and it changes how the page feels.

- **`font stack`**: The comma-separated list. The browser tries each in turn and uses the first one it has.
- **`rem`**: A size relative to the page's base font size. 1rem is normal text, 2.5rem is two and a half times that.
- **`inherit`**: Some properties, font-family among them, pass down to children automatically. Set it once on body.

1. set a font-family on body so everything inherits it
2. list a backup or two after your first choice
3. bump the h1 up to 2.5rem so it reads as the title

`style.css`:

```css
body {
  margin: 0;
  color: #162d4f;
  background: linear-gradient(#e6f4ff, #ffffff);
  font-family: "Libre Caslon Text", Georgia, serif;
}

h1 {
  color: #235fd4;
  font-size: 2.5rem;
}

.tagline {
  color: #df5034;
}

.globe-card {
  background: #fdf7e8;
  border: 2px solid #235fd4;
}

#message {
  font-style: italic;
}
```

> Quote font names that contain spaces. Generic names like serif stay unquoted.

### The box model

Every element is a rectangle. padding is space inside its border, margin is space outside. Once that lands, a lot of confusing CSS stops being confusing.

- **`padding vs margin`**: Padding pushes the border away from the content. Margin pushes other elements away from the border.
- **`margin: 0 auto`**: No margin top and bottom, equal margin left and right, which is how you centre a fixed-width block.
- **`max-width`**: A ceiling, not a fixed size. The element can be narrower on a small screen, never wider than this.

1. give the hero some padding and centre its text
2. cap main at 32rem wide and use margin: 0 auto to centre it
3. pad the card so its border isn't tight against the globe

`style.css`:

```css
body {
  margin: 0;
  color: #162d4f;
  background: linear-gradient(#e6f4ff, #ffffff);
  font-family: "Libre Caslon Text", Georgia, serif;
}

h1 {
  color: #235fd4;
  font-size: 2.5rem;
}

.tagline {
  color: #df5034;
}

.hero {
  padding: 3rem 1rem 1rem;
  text-align: center;
}

main {
  max-width: 32rem;
  margin: 0 auto;
  padding: 0 1rem 4rem;
}

.globe-card {
  background: #fdf7e8;
  border: 2px solid #235fd4;
  padding: 2rem;
}

#message {
  font-style: italic;
}
```

> Four values on padding go clockwise from the top: top, right, bottom, left.

### Flexbox: stack it and centre it

display: flex makes an element arrange its children for you. Turn the direction to column and they stack; align them to the centre and they line up down the middle.

- **`flex container`**: The element you put display: flex on. Its direct children become flex items it can arrange.
- **`align-items`**: Positions items across the container. In a column that's left-to-right, so center means horizontally centred.
- **`gap`**: Even space between flex items. Much easier than giving every child its own margin.

1. add display: flex to the card, with flex-direction: column
2. add align-items: center to centre the globe, button, and message
3. use gap to space them instead of margins on each one

`style.css`:

```css
body {
  margin: 0;
  color: #162d4f;
  background: linear-gradient(#e6f4ff, #ffffff);
  font-family: "Libre Caslon Text", Georgia, serif;
}

h1 {
  color: #235fd4;
  font-size: 2.5rem;
}

.tagline {
  color: #df5034;
}

.hero {
  padding: 3rem 1rem 1rem;
  text-align: center;
}

main {
  max-width: 32rem;
  margin: 0 auto;
  padding: 0 1rem 4rem;
}

.globe-card {
  background: #fdf7e8;
  border: 2px solid #235fd4;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
}

#message {
  font-style: italic;
}
```

> Swap column for row and the same three lines lay things out side by side.

### Make it round, make it glass

A square with a 50% corner radius is a circle. Give the globe a radial gradient too and you get a lit, glassy disc for the picture to sit on.

- **`border-radius`**: Rounds corners. Half of a square element's width rounds it into a perfect circle.
- **`radial-gradient`**: A gradient that spreads out from a point instead of running in a straight line. Good for anything meant to look round or lit.

1. give .globe a matching width and height
2. add border-radius: 50% and watch the square become a circle
3. add the radial-gradient, then flex-centre the picture inside it
4. move the light source by editing the 30% 25% and watch the shine slide around

`style.css`:

```css
body {
  margin: 0;
  color: #162d4f;
  background: linear-gradient(#e6f4ff, #ffffff);
  font-family: "Libre Caslon Text", Georgia, serif;
}

h1 {
  color: #235fd4;
  font-size: 2.5rem;
}

.tagline {
  color: #df5034;
}

.hero {
  padding: 3rem 1rem 1rem;
  text-align: center;
}

main {
  max-width: 32rem;
  margin: 0 auto;
  padding: 0 1rem 4rem;
}

.globe-card {
  background: #fdf7e8;
  border: 2px solid #235fd4;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
}

#message {
  font-style: italic;
}

.globe {
  width: 12rem;
  height: 12rem;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, #ffffff, #cfe6ff 65%, #9dc4ef);
  display: flex;
  align-items: center;
  justify-content: center;
}

.scene {
  width: 78%;
}
```

> Same width and same height is the bit people forget. Without it you get an oval.

### Make it react to the mouse

:hover styles an element only while the pointer is on it. Add a transition and the change slides in instead of snapping.

- **`:hover`**: A pseudo-class: a state rather than an element. Only applies while the pointer is over it.
- **`transition`**: Says which properties should animate, and how long they take. Lives on the normal rule so it works going in and coming out.
- **`cursor: pointer`**: Turns the arrow into the little hand, which is how people know something is clickable.
- **`font: inherit`**: Buttons don't inherit your page font by default. This line makes them behave.

1. style the button: your coral, white text, no border, some padding
2. add a :hover rule that darkens it and nudges the scale up
3. add a transition to the button itself, not to the hover rule

`style.css`:

```css
body {
  margin: 0;
  color: #162d4f;
  background: linear-gradient(#e6f4ff, #ffffff);
  font-family: "Libre Caslon Text", Georgia, serif;
}

h1 {
  color: #235fd4;
  font-size: 2.5rem;
}

.tagline {
  color: #df5034;
}

.hero {
  padding: 3rem 1rem 1rem;
  text-align: center;
}

main {
  max-width: 32rem;
  margin: 0 auto;
  padding: 0 1rem 4rem;
}

.globe-card {
  background: #fdf7e8;
  border: 2px solid #235fd4;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
}

#message {
  font-style: italic;
}

.globe {
  width: 12rem;
  height: 12rem;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, #ffffff, #cfe6ff 65%, #9dc4ef);
  display: flex;
  align-items: center;
  justify-content: center;
}

.scene {
  width: 78%;
}

button {
  font: inherit;
  color: #ffffff;
  background: #df5034;
  border: none;
  padding: 0.75rem 1.5rem;
  cursor: pointer;
  transition: background 150ms ease, transform 150ms ease;
}

button:hover {
  background: #a43835;
  transform: scale(1.05);
}
```

> Hover doesn't exist on a touchscreen, so never hide anything important behind it.

### Teach it to shake

@keyframes describes an animation as a set of waypoints. This one nudges the globe left and right a few times and settles back. The shake is pure CSS, and JavaScript will just switch it on.

- **`@keyframes`**: Names an animation and lists what things look like at points along it. 0% is the start, 100% the end.
- **`transform`**: Moves, rotates, or scales an element without disturbing anything around it.
- **`.globe.shaking`**: Two classes with no space means the same element has both. It's how you animate only while a class is present.

1. write the @keyframes block with the percentages as waypoints
2. add a .globe.shaking rule that runs it once
3. to test it, add class="globe shaking" in your HTML for a second, then take it out

`style.css`:

```css
body {
  margin: 0;
  color: #162d4f;
  background: linear-gradient(#e6f4ff, #ffffff);
  font-family: "Libre Caslon Text", Georgia, serif;
}

h1 {
  color: #235fd4;
  font-size: 2.5rem;
}

.tagline {
  color: #df5034;
}

.hero {
  padding: 3rem 1rem 1rem;
  text-align: center;
}

main {
  max-width: 32rem;
  margin: 0 auto;
  padding: 0 1rem 4rem;
}

.globe-card {
  background: #fdf7e8;
  border: 2px solid #235fd4;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
}

#message {
  font-style: italic;
}

.globe {
  width: 12rem;
  height: 12rem;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, #ffffff, #cfe6ff 65%, #9dc4ef);
  display: flex;
  align-items: center;
  justify-content: center;
}

.scene {
  width: 78%;
}

button {
  font: inherit;
  color: #ffffff;
  background: #df5034;
  border: none;
  padding: 0.75rem 1.5rem;
  cursor: pointer;
  transition: background 150ms ease, transform 150ms ease;
}

button:hover {
  background: #a43835;
  transform: scale(1.05);
}

@keyframes shake {
  0%, 100% { transform: translateX(0) rotate(0deg); }
  20% { transform: translateX(-0.6rem) rotate(-4deg); }
  40% { transform: translateX(0.6rem) rotate(4deg); }
  60% { transform: translateX(-0.4rem) rotate(-2deg); }
  80% { transform: translateX(0.4rem) rotate(2deg); }
}

.globe.shaking {
  animation: shake 600ms ease;
}
```

> Animating transform (rather than, say, margin) is the smooth kind of animation.

## JavaScript

### Plug in the script

Same idea as the stylesheet, different tag, and it goes at the bottom of body, so the HTML already exists by the time the script goes looking for it.

- **`<script src>`**: Loads a JavaScript file. src points at it, the same way href points at your stylesheet.
- **`why the bottom`**: The browser reads top to bottom. A script at the top would run before the button exists and find nothing.

1. add the script tag as the last thing inside body
2. save and reload: still nothing, because script.js is empty

`index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>my snowglobe</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <header class="hero">
      <h1>my snowglobe</h1>
      <p class="tagline">shake it for a little winter kindness</p>
    </header>
    <main>
      <section class="globe-card">
        <div class="globe" id="globe">
          <img class="scene" src="snowglobe.png" alt="a snowglobe" />
        </div>
        <button id="shake">shake the globe</button>
        <p class="message" id="message">press the button and see what settles</p>
      </section>
    </main>
    <footer>
      <p>made by me, in the snow</p>
    </footer>
    <script src="script.js"></script>
  </body>
</html>
```

> That's index.html finished: structure at the top, styles linked, script at the end.

### Grab the three things you need

Most of what JavaScript does on a page is find something, then change it. querySelector does the finding, using the same selectors you already learned for CSS.

- **`querySelector`**: Finds the first element matching a CSS selector and hands it to you. querySelectorAll gets every match.
- **`const`**: Makes a name for a value that won't be reassigned. Use it by default; reach for let only when you must.
- **`the console`**: Your browser's built-in log. Right-click the page, choose Inspect, and open the Console tab.

1. grab the globe, the button, and the message paragraph
2. note the selectors are the CSS ones: # for an id
3. add console.log(button) and open your browser's console to see it

`script.js`:

```js
const globe = document.querySelector("#globe");
const button = document.querySelector("#shake");
const message = document.querySelector("#message");
```

> If one of these comes back null, the id in your HTML and the selector here don't match.

### Listen for a click

addEventListener says: when this happens, run this. It's behind every button on every site you use. Here it adds the shaking class, then takes it off once the animation has finished.

- **`addEventListener`**: Takes the name of an event ("click") and a function to run when it happens.
- **`classList`**: An element's classes, with .add(), .remove(), and .toggle(). This is how JavaScript reaches into CSS.
- **`setTimeout`**: Runs a function once, after a delay in milliseconds. 600 here because the animation is 600ms.
- **`() => { }`**: An arrow function: a small function written inline, so it can be handed to something else to run later.

1. add a click listener to the button
2. add the shaking class inside it
3. remove it after 600ms, matching the animation length in your CSS
4. press the button. The globe shakes, and shakes again every time

`script.js`:

```js
const globe = document.querySelector("#globe");
const button = document.querySelector("#shake");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  globe.classList.add("shaking");
  setTimeout(() => globe.classList.remove("shaking"), 600);
});
```

> Removing the class is what lets it shake twice. An animation won't replay while the class is still on.

### A kind message, picked at random

The last piece. Keep the messages in an array, pick one at random each time, and write it into the paragraph. Two lines of maths and one line of changing the page.

- **`array`**: An ordered list, written in square brackets. messages[0] is the first, and .length is how many there are.
- **`Math.random()`**: A decimal from 0 up to (but never) 1. Multiply by the length to spread it across the list.
- **`Math.floor()`**: Rounds down to a whole number, because there's no such thing as message number 2.7.
- **`textContent`**: The text inside an element. Reading it tells you what's there; assigning to it replaces it.

1. make an array of messages, writing your own, as many as you like
2. pick a random position with Math.random and Math.floor
3. set message.textContent to the one you picked
4. press the button a few times and watch it change

`script.js`:

```js
const globe = document.querySelector("#globe");
const button = document.querySelector("#shake");
const message = document.querySelector("#message");

const messages = [
  "you are someone's favourite person to sit next to.",
  "the thing you are building counts, even half finished.",
  "you are allowed to be a beginner for as long as you need.",
  "someone is going to love what you make with this.",
  "hot chocolate tastes better after a hard day. you've earned one.",
  "you ask good questions. that is the whole skill.",
];

button.addEventListener("click", () => {
  globe.classList.add("shaking");
  setTimeout(() => globe.classList.remove("shaking"), 600);

  const pick = Math.floor(Math.random() * messages.length);
  message.textContent = messages[pick];
});
```

> Math.floor(Math.random() * list.length) is the random-item-from-a-list line. You'll use it forever.

## It's yours now

That's a finished thing: structure, style, and behaviour, in three files you wrote yourself and a picture. Everything below is a way to make it less like the example and more like you.

1. write your own messages, the ones you'd want to read on a bad day
2. swap in your own picture, or draw one and export it as a png
3. add falling snow: more divs, or one more @keyframes
4. change the palette completely, because it doesn't have to be winter
5. add a second button that gives you a fortune instead of a kindness

## Put it online

Nothing here needs a server, so a free page on GitHub is enough:

1. Make a new public repository on [GitHub](https://github.com/new).
2. Upload your three files and the picture. They all go in the same place, not in a folder.
3. Open **Settings**, then **Pages**. Under **Branch**, choose `main` and save.

After a minute or two, the same page shows your link. Send it to someone who's having a bad day.
