---
title: "Tunes on JS"
description: "Make a piano for your web browser with Tone.js."
type: workshop
authors:
  - { name: "sampoder", github: "sampoder" }
source: "https://workshops.hackclub.com/tunes/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML", "CSS"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28ff2-436f-770b-9cd2-244c77857461/0screenshot_2020-10-10_at_6.17.58_am.png"
imported: true
changed: improved
---

We've all mashed our fingers on a piano, thinking we're creating something amazing (of course you are!). Ok, maybe that's just me. Today, I thought it'd be cool if we created a piano using HTML & JS all with the help of a great library called [Tone.js](https://tonejs.github.io/)!

## Getting started

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

During this workshop, I want to focus on the JavaScript that runs the project, so I've prepared the page and its styles for you to paste in. `script.js` stays empty for now.

Let me quickly explain them. To make styling super easy, I've added [GitHub’s Markdown CSS file](https://github.com/sindresorhus/github-markdown-css). Put this line in the `<head>` of `index.html`, above the one for `style.css`:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/github-markdown-css@5/github-markdown.css" />
```

Then replace the whole `<body>` with this one. It should end up looking like this:

<img src="https://cdn.hackclub.com/01a28ff2-3c1d-722a-bca5-0ddde57a41fd/screenshot_2020-09-17_at_7.06.42_pm.png" alt="Our starter site">

```html
<body class="markdown-body">
  <div>
    <h1>Piano on the Web</h1>
    <p>
      Hey there! This site allows you to make music like you would on any piano!
      Let's make some noise!
    </p>
    <p>
      Press the <kbd>S</kbd> key to make a middle C (or C4), then
      <kbd>D</kbd> to make D4 and so on up until B4 with the <kbd>K</kbd> key.
    </p>
  </div>
  <div id="piano">
    <span class="key" id="C"><strong>C</strong></span>
    <span class="key" id="D"><strong>D</strong></span>
    <span class="key" id="E"><strong>E</strong></span>
    <span class="key" id="F"><strong>F</strong></span>
    <span class="key" id="G"><strong>G</strong></span>
    <span class="key" id="A"><strong>A</strong></span>
    <span class="key" id="B"><strong>B</strong></span>
  </div>
  <script src="https://cdn.jsdelivr.net/npm/tone@15.1.22/build/Tone.js"></script>
  <script src="script.js"></script>
</body>
```

I'll quickly break this down. The class applied to the `<body>` tag ensures that the Github Markdown styles are applied. Then in the first `<div>` tag we provide a basic introduction to the site. Then in the second `div` there is a `span` element for each key we will be using. Then at the end, we add all of our JavaScript scripts: first Tone.js, then our own `script.js`, which uses it. This goes in `style.css`:

```css
body {
  width: 75vw;
  margin: auto;
}

#piano {
  height: 400px;
}

.key {
  box-sizing: border-box;
  color: black;
  height: 400px;
  width: 14.2857142857%;
  float: left;
  border: 5px solid black;
  border-right: none;
  background: white;
  text-align: center;
  padding-top: 300px;
}

#B {
  border-right: 5px solid black;
}
```

First, the `body` tag is set to have a width and centered using `margin: auto;`. Secondly, we set the `#piano` div to have a height of 400px. As there is very little content in the keys, this will make sure they are big and look realistic. Next we make each key have the correct height, have a width of one seventh of the div, it has a border and a background of white. `box-sizing: border-box` counts the border and padding as part of that width and height, so all seven keys fit on one row. Lastly, the B key will have a right border as it comes at the end.

I hope you understand the starter, now you may be getting bored so let's get making!

# Detecting a key press

From here on out, we'll be writing our code in the `script.js` file so load that up in the editor.

To play a note in our project we will have the user press a key on their keyboard. JavaScript has an event for this: `document.onkeydown`. This is fired whenever a key is pressed down.

For example, in the below snippet:

```javascript
document.onkeydown = function (e) {
  console.log('Key pressed!')
}
```

Whenever a key is pressed it will log 'Key pressed!'. You can try it too! Just type this into your `script.js` file, save, click on your page and press a key. You should see the logs in the console.

The next step is knowing what key we pressed, we want to get a bit more info to do that. The browser passes our function an event (`e`) that describes what happened, and `e.code` tells us which physical key was pressed:

```javascript
document.onkeydown = function (e) {
  console.log(e.code)
}
```

Save, click on your page, press some keys and watch the console. Each key has its own name: the `S` key is `KeyS`, the `D` key is `KeyD`, the space bar is `Space`. `e.code` names the key by where it sits on the keyboard, so our piano keys stay next to each other even on keyboards with a different layout. ([MDN has the full story](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code).)

Now that we know how to identify the key, let's only log the event if it is the `S` key. We'll use an if statement for this.

```javascript
document.onkeydown = function (e) {
  if (e.code === 'KeyS') {
    console.log('S has been pressed')
  }
}
```

We've done it!

## Playing a sound

Now it's time to play a sound with Tone.js! First let's create a synth, add the following to the top of the JavaScript file:

```javascript
const synth = new Tone.Synth().toDestination()
```

This creates a synth for us to play a note. Browsers don't let a page make sound until you've clicked or pressed something on it, so we also have to start Tone.js when a key is pressed. Replace the key handler with this `async` version. `await Tone.start()` waits for the audio system to be ready before we play anything.

```javascript
document.onkeydown = async function (e) {
  if (e.repeat) return
  await Tone.start()
  if (e.code === 'KeyS') {
    console.log('S has been pressed')
  }
}
```

We're going to play the note from a JavaScript function, to make our code clean. Put it above the key function:

```javascript
function playNote(note) {
  synth.triggerAttackRelease('C4', '8n')
}
```

Here's how we create a function. The name of our function will be `playNote` and it will need a variable called `note` to be provided when the function is called. Then inside of that function, it plays a C4 for the length of an eighth note (`'8n'`).

However, we aren't using our `note` variable. Let's use this. We're going to add it in using template strings (or template literals). Template strings allow us to add variables into our strings. To do this we use the <code>`</code> character instead of <code>'</code>.

Then whenever we want to use a variable like note, we can do: `${note}`

Putting this together, we can make:

```javascript
function playNote(note) {
  synth.triggerAttackRelease(`${note}4`, '8n')
}
```

The 4 is kept as it defines the section of the keyboard (the octave). At the moment, we'll keep that the same.

Now let's go back to our keyboard pressing event. Let's have it trigger this new function we've made.

We can do this by replacing `console.log('S has been pressed')` with `playNote('C')`.

Test it out! When you press the <kbd>S</kbd> key you should hear the Middle C note!!

Now can you replicate this?

- <kbd>D</kbd> should play the D note.
- <kbd>F</kbd> should play the E note.
- <kbd>G</kbd> should play the F note.
- <kbd>H</kbd> should play the G note.
- <kbd>J</kbd> should play the A note.
- <kbd>K</kbd> should play the B note.

Remember, you can log `e.code` to find the name of any key. Add each new one with an `else if`.

## Making the UI interactive

How will the person know the key they clicked? Let's give them some visual confirmation! We've got each key in a separate element so let's change the background of the key when it's hit. We can do this by adding this line to our `playNote` function:

```javascript
document.getElementById(note).style.background = '#33d6a6'
```

What this does, is it gets the element with the ID of the note variable. If you see above, I set the ID of each `<span>` to be the same as their corresponding note. It then sets the background to be Hack Club Green, or `#33d6a6`.

Run it! What happens?

The key turns green, but it stays green!!!! NOOOOOO..... We've got to change this, let's add these lines of code under the last one:

```javascript
setTimeout(() => {
  document.getElementById(note).style.background = 'white'
}, 200)
```

This will return the background to white after 200 milliseconds.

<img src="https://cdn.hackclub.com/01a28ff2-4105-792f-940e-54205b41af62/ezgif-6-d255a4b6f60b.gif" alt="Colour changing keys">

AND we've done it! Well done my friend.

<details>
<summary>Here's the finished script.js:</summary>

```javascript
const synth = new Tone.Synth().toDestination()

function playNote(note) {
  synth.triggerAttackRelease(`${note}4`, '8n')
  document.getElementById(note).style.background = '#33d6a6'
  setTimeout(() => {
    document.getElementById(note).style.background = 'white'
  }, 200)
}

document.onkeydown = async function (e) {
  if (e.repeat) return
  await Tone.start()
  if (e.code === 'KeyS') {
    playNote('C')
  } else if (e.code === 'KeyD') {
    playNote('D')
  } else if (e.code === 'KeyF') {
    playNote('E')
  } else if (e.code === 'KeyG') {
    playNote('F')
  } else if (e.code === 'KeyH') {
    playNote('G')
  } else if (e.code === 'KeyJ') {
    playNote('A')
  } else if (e.code === 'KeyK') {
    playNote('B')
  }
}
```

</details>

## Going beyond!

We've built a basic project, now let's make it EPIC! I'm handing over control to you, but I'd like to give you some inspiration:

- [A piano that gives the user more control.](https://hopeful-mclean-c9c978.netlify.app/) This version of the piano allows you to use the <kbd>SHIFT</kbd> key to type a black key and <kbd>⬅︎</kbd> or <kbd>⮕</kbd> to move down the keyboard.
- [A piano that goes crazy.](https://optimistic-bhaskara-1870c3.netlify.app) This piano doesn't care, whatever you click it won't care about! Plays random sounds with random colours and some very kind messages!

Try pressing each key once. Does the matching note light up and fade back to white? Show a friend how to play your piano!
