---
title: "Whackamole!"
description: "Build your own whack-a-mole game for the browser."
type: workshop
authors:
  - { name: "sohamb117", github: "sohamb117" }
source: "https://workshops.hackclub.com/whackamole/"
license: "CC BY-SA 4.0"
topics: [Games]
languages: ["JavaScript", "HTML", "CSS"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a29d4e-2270-7a90-b390-224421d629a2/0whackamole_.png"
imported: true
last_checked: 2026-12-30
changed: improved
---
We'll be building the game Whackamole today! It's an extremely popular game where you click the "mole" before the timer runs out. It's a fun game, and pretty easy to build on your own. So today, you'll be doing exactly that: building Whackamole all by yourself.

[Play the demo!](/demos/whackamole/)
![whackamole demo](https://cdn.hackclub.com/01a29d4e-20ad-743e-9992-e9a75a294fda/0image.png)

### How to Build It

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer. Copy this starter code into them. You'll be writing most of this on your own!

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Whackamole!</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <h1>Whackamole!</h1>
    <p>Score: <span id="score">0</span> · Time left: <span id="time">30</span></p>

    <!-- The mole moves around inside this box -->
    <div id="game">
      <button id="mole">🐹</button>
    </div>

    <!-- Task: link your JS file here -->
  </body>
</html>
```

```css title="style.css"
body {
  font-family: system-ui, sans-serif;
  text-align: center;
}

#game {
  /* The mole is placed relative to this box */
  position: relative;
  width: 320px;
  height: 320px;
  margin: 0 auto;
  background: #7ab55c;
  border-radius: 16px;
}

#mole {
  /* Change left and top in your JS to move the mole */
  position: absolute;
  left: 128px;
  top: 128px;
  width: 64px;
  height: 64px;
  border: 0;
  background: none;
  font-size: 48px;
  line-height: 1;
  cursor: pointer;
}

/* Task: make it look like your own game */
```

```js title="script.js"
// Task 1: get the elements you need, with document.getElementById()

// Task 2: make variables for the score and the time that's left

// Task 3: write a relocate function. It runs when the mole is clicked:
// add 1 to the score, show it, and move the mole to a random place.
// Hint: Math.random() * 256 is a random number from 0 to 256

// Task 4: write a timer function that takes 1 off the time every second.
// Hint: look up setInterval() and clearInterval()

// Task 5: end the game when the time is 0. Clicking shouldn't count anymore!
```

Here's a rough guide for how to start.

- Start by going through all the [demos](https://hackclub.github.io/clicker-game-examples/) and clearly understanding them. Think about how you could use them in your own code.
- Go through your HTML, JS, and CSS files. Read any comments and complete any immediate tasks you notice. **Hint:** One task is to link your JS file in your HTML code. *Check the comments.*
- Start your JS by adding constants that refer to HTML elements that you'll be using
- Write the relocate function - it handles what happens when a mole is clicked. Also, remember to add a `click` event listener in your JS.
- Write the timer function. In the demo, the first click starts a single interval. Save its ID so later clicks don't start extra timers. Clear the interval when the clock reaches zero.
- Write the game state management. This can work however you want, just make sure that it ends the game when the timer hits 0.
- Test and customize! Add new functionality, animations, features, and maybe even gameplay mechanics! Or, just change how it looks! Have fun!


### Resources

Here's all the resources you'll need to make this work, but remember, the internet is always a resource we can use. So if you need help, feel free to Google it! 

*   The starter code above
*   [Code Demos](https://hackclub.github.io/clicker-game-examples/): small pieces to look things up in
*   [Example Project](/demos/whackamole/): play a finished one


### One possible solution

Try it on your own first! If you're stuck, or if you're done and want to compare, here's one way to do it. In `index.html`, the task is to add `<script src="script.js"></script>` before `</body>`.

<details>
<summary>The whole script.js</summary>

```js
const mole = document.getElementById('mole')
const scoreText = document.getElementById('score')
const timeText = document.getElementById('time')

let score = 0
let timeLeft = 30
let timer

function relocate() {
  // The game starts with the first click
  if (!timer) timer = setInterval(tick, 1000)

  score++
  scoreText.textContent = score

  // The box is 320 pixels wide and the mole is 64, so it fits from 0 to 256
  mole.style.left = Math.random() * 256 + 'px'
  mole.style.top = Math.random() * 256 + 'px'
}

function tick() {
  timeLeft--
  timeText.textContent = timeLeft

  if (timeLeft === 0) {
    clearInterval(timer)
    mole.disabled = true
  }
}

mole.addEventListener('click', relocate)
```

</details>

### After Building

**Congratulations!**
You've built Whackamole *on your own!* Now, put your own spin on it! Make it look nicer, add some animations, maybe even add new mechanics. Here's a few fun things you can do to start.

- Add a reset button
- Add bombs that end the game when clicked
- Add an option to change the time

But there's so many things you can do to expand this. You can even make whole other games! 
So go forth, and good luck!
