---
title: "JavaScript Typing Test"
description: "A Typing Test website built with HTML, CSS, and JavaScript."
type: workshop
authors:
  - { name: "GurshanBrar", github: "GurshanBrar" }
source: "https://workshops.hackclub.com/javascript_typing_test/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML", "CSS"]
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/019e0318-622d-7769-92fd-4895761ee556/unknown-6__1_.png"
imported: true
last_checked: 2026-12-30
changed: improved
---
In this workshop, you're going to build a typing test website with HTML, CSS, and JavaScript! Here's what it'll look like:

![Screenshot of the final site for the test portion](https://cdn.hackclub.com/01a29d47-e424-73fc-8f51-fe3af4507635/0javascript_typing_test_final_image_1.png)

### Prerequisites
This project will be more fun to code if you have a general understanding of HTML, CSS, and JavaScript. However, don't worry if you don't because you can definitely complete this workshop without any prerequisites.

# Let's start!

## Step 0: The starter

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer. Then paste these in:

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Typing Test</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.5.3/dist/css/bootstrap.min.css" />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <div id="main" class="container box">
      <h1>Typing Test</h1>
      <p>Start typing. The clock starts with your first key.</p>
      <p id="text-container"></p>
    </div>
    <div id="results" class="container box">
      <h1>Your results</h1>
      <p>Speed: <span id="wpm"></span></p>
      <p>Accuracy: <span id="accuracy"></span></p>
      <p>Time: <span id="time"></span></p>
    </div>
    <script src="script.js"></script>
  </body>
</html>
```

```css title="style.css"
.box {
  margin-top: 40px;
  padding: 30px;
  border-radius: 10px;
  background-color: #f1f3f5;
}

#text-container {
  color: black;
  font-family: monospace;
  font-size: 1.5rem;
}

/* hidden until you finish typing */
#results {
  display: none;
}
```

```js title="script.js"
'use strict';
let main = document.getElementById('main');
let textContainer = document.getElementById('text-container');
let resultsContainer = document.getElementById('results');
let wpmText = document.getElementById('wpm');
let accuracyText = document.getElementById('accuracy');
let timeText = document.getElementById('time');
```

## Step 1: Explaining the starter template

Let's quickly go over the code you just pasted in:

In the `index.html` file, we're:

- Setting some metadata
- Importing [Bootstrap](https://getbootstrap.com), which will help us style our website
- Linking the `style.css` file to the `index.html` file
- Setting up the content on the website (the purpose of each line will become clear as we go along)
- Importing our `script.js` file

In the `style.css` file, we're just setting up some initial styles.

In the `script.js` file, we're selecting some elements from our HTML file so that we can easily modify them in the workshop.

Save and look at your page: you should see a gray box with a title and one line of text.

Don't worry about understanding every single line. It gets clearer as we go along.

## Step 2: Coding our JavaScript

Let's start writing some JavaScript! Our program will be split up into three blocks that provide functionality: ```handleKey(key)```, ```handleEnd()```, and the event listener. We'll also have variables defined at the beginning to assist these three blocks. Let me explain how our program will flow:

1. First we'll declare variables for our text, time, position, etc.
2. Then we'll start our event listener. Everytime a key is pressed it will check if the key is a valid symbol or letter. It'll forward the key to ```handleKey(key)``` if it is, otherwise ignore it.
3. Every time ```handleKey(key)``` gets a character, it checks it against the text. If it's correct it increments the position in the text and changes the letter's color to green. Otherwise it changes it to red and sets a ```backspaceNeeded``` variable.
4. When the user is done typing, the ```handleEnd()``` function computes the results, changes the CSS ```display``` property, and modifies the HTML content.

We'll code our program section by section!

#### Section 1:
All the variables we declare on the top will be available to our functions! So we don't have to worry about variable accessibility. 

Lets start off by creating an ```invalidKeys``` array and a text string. Navigate to the `script.js` file (if you aren't there already) and add this at the end of the file:
```javascript
const invalidKeys = 'F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Escape Tab CapsLock Shift Control Alt Meta ArrowLeft ArrowRight ArrowDown ArrowUp Enter'.split(
    ' ',
);
const text =
    'Hello there! I hope your day is going well. Thanks for trying out my typing test. Did you know that this project was actually made for Hack Club? Hack Club is a worldwide, student led coding club for teens that strives to provide a comfortable and educational place to collaborate with others!';
```
`invalidKeys` lists the keys that don't count as mistakes, like Shift. [`split(' ')`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split) cuts the long string at every space and puts the pieces into an [array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array), which is a list. You get one thing out of a list with its number, and counting starts at 0:

![Image that explains index](https://cdn.hackclub.com/01a2b488-d21e-70e6-b362-ee7512fcf648/3index_demo.png)

`text` is what people have to type. Now cut it into single letters. Add this at the end:
```javascript
const textArr = text.split('');
const htmlArr = textArr.map((item, index, array) => {
    if (item === ' ') {
        return `<span class="space" id="span${index}">${item}</span>`;
    }
    return `<span class="char" id="span${index}">${item}</span>`;
});
```
`textArr` holds every letter. `map()` goes through that list and turns each letter into a `<span>` with its own id, so we can color letters one by one later. The back-ticks let you put a variable into a string with `${}`.

Now add the last variables:
```javascript
let errors = [];
textContainer.innerHTML = htmlArr.join('');
let firstTime = true;
let currentPos = 0;
let backspaceNeeded = false;
let currentTime = 0;
let repeat;
```
- `errors` collects the letters people got wrong.
- `textContainer.innerHTML = htmlArr.join('')` glues all the spans together and shows them on the page.
- `firstTime` is `true` until the first key is pressed, because that's when the clock starts.
- `currentPos` is the number of the letter you're at.
- `backspaceNeeded` turns `true` after a mistake. Then only Backspace works.
- `currentTime` counts the seconds, and `repeat` lets us stop the clock later.

Reload. The text is there, but typing does nothing yet.

#### Section 2: 
Now that we've declared all of our variables, we need to start our event listener. The event listener simply consists of a function that runs when a key is pressed. The event listener will call the ```handleKey(key)``` function that takes care of the key that was pressed. Add this code at the end of your file:
```javascript
document.addEventListener('keydown', event => {
    if (currentPos === textArr.length) return;
    if (event.key === ' ') {
        event.preventDefault();
    }
    if (firstTime) {
        firstTime = false;
        repeat = setInterval(() => currentTime++, 1000);
    }
    if (event.location === 0 && !invalidKeys.includes(event.key)) {
        handleKey(event.key);
    }
});
```
`document.addEventListener('keydown', ...)` runs our function every time a key goes down, anywhere on the page. `event` tells us which key it was.

![Image explaining ```document```](https://cdn.hackclub.com/01a2b489-0aa9-72b4-9c1a-05a079611131/2document_demo.png)

- If you're at the end of the text, we stop right away.
- The space bar normally scrolls the page. `event.preventDefault()` turns that off.
- On the first key, `setInterval` starts the clock: every 1000 milliseconds it adds 1 to `currentTime`. `() => currentTime++` is a short way to write a function.
- The last `if` only lets normal keys through. `!` means "not" and `&&` means "and", so it reads: the key is in the normal part of the keyboard and not in our `invalidKeys` list. Then it goes to `handleKey`, which we write next.

Want to see what a key is called? Press it on [keycode.info](https://keycode.info).

#### Check In

<details>

<summary>At this point, your JavaScript file should look like this:</summary>

```javascript
'use strict';
let main = document.getElementById('main');
let textContainer = document.getElementById('text-container');
let resultsContainer = document.getElementById('results');
let wpmText = document.getElementById('wpm');
let accuracyText = document.getElementById('accuracy');
let timeText = document.getElementById('time');

const invalidKeys = 'F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Escape Tab CapsLock Shift Control Alt Meta ArrowLeft ArrowRight ArrowDown ArrowUp Enter'.split(
    ' ',
);
const text = 'Hello there! I hope your day is going well. Thanks for trying out my typing test. Did you know that this project was actually made for Hack Club? Hack Club is a worldwide, student led coding club for teens that strives to provide a comfortable and educational place to collaborate with others!';
const textArr = text.split('');
const htmlArr = textArr.map((item, index, array) => {
    if (item === ' ') {
        return `<span class="space" id="span${index}">${item}</span>`;
    }
    return `<span class="char" id="span${index}">${item}</span>`;
});
let errors = [];
textContainer.innerHTML = htmlArr.join('');
let firstTime = true;
let currentPos = 0;
let backspaceNeeded = false;
let currentTime = 0;
let repeat;

document.addEventListener('keydown', event => {
    if (currentPos === textArr.length) return;
    if (event.key === ' ') {
        event.preventDefault();
    }
    if (firstTime) {
        firstTime = false;
        repeat = setInterval(() => currentTime++, 1000);
    }
    if (event.location === 0 && !invalidKeys.includes(event.key)) {
        handleKey(event.key);
    }
});
```

</details>

#### Section 3:
In this section we make our ```handleKey(key)``` function! This function changes the color of the key, changes the position of the key in the array, and forces backspaces. To start, add this at the end of the `script.js` file:
```javascript
function handleKey(key) {
    let span = document.getElementById(`span${currentPos}`).style;
    if (!backspaceNeeded) {
        if (key === textArr[currentPos]) {
            span.color = 'green';
            currentPos++;
        } else {
            if (textArr[currentPos] === ' ') {
                span.backgroundColor = 'red';
            } else {
                span.color = 'red';
            }
            backspaceNeeded = true;
            errors.push(textArr[currentPos]);
        }
    } else {
        if (key === 'Backspace') {
            if (textArr[currentPos] === ' ') {
                span.backgroundColor = 'transparent';
            } else {
                span.color = 'black';
            }
            backspaceNeeded = false;
        }
    }
    if (currentPos === textArr.length) {
        clearInterval(repeat);
        handleEnd();
    }
}
```
`span` is the style of the letter you're at, so we can change its color.

- **Right key:** the letter turns green and `currentPos++` moves on to the next one.
- **Wrong key:** the letter turns red. A space has no color, so we color its background instead. Then we remember the letter in `errors` with `push()` and wait for a Backspace.
- **Backspace after a mistake:** the letter goes back to normal and you can try again.
- **End of the text:** `clearInterval(repeat)` stops the clock and `handleEnd()` shows the results.

Reload and type a few letters. They should turn green or red.

#### Section 4:
Now we need to add the final segement of our code: the ```handleEnd()``` function. This function calculates the results, modifies the HTML, and changes the display properties that hide the results. Add this at the end:
```javascript
function handleEnd() {
    let wpm = Math.floor(textArr.length / 5 / (currentTime / 60));
    let accuracy = Math.floor(
        (textArr.length / (textArr.length + errors.length)) * 100,
    );
    let multiples = Math.floor(currentTime / 60);
    let seconds = currentTime - multiples * 60;
    wpmText.innerHTML = `${wpm} wpm`;
    accuracyText.innerHTML = `${accuracy}%`;
    timeText.innerHTML = `${multiples} m ${seconds} s`;
    main.style.display = 'none';
    resultsContainer.style.display = 'block';
}
```
- **Speed:** five letters count as one word, so we divide the letters by 5 and then by the minutes. `Math.floor()` rounds down.
- **Accuracy:** the right letters divided by all tries, as a percentage.
- **Time:** we take out the full minutes, and what's left are the seconds.

`innerHTML` puts the numbers on the page:

![Image describing ```innerHTML```, ```outerHTML```, and ```innerText```](https://cdn.hackclub.com/01a2b489-274e-738b-880a-332dbd600558/1inner_html_demo.png)

At the end we hide the test with `display = 'none'` and show the results with `display = 'block'`.

Type the whole text once. For a quicker check, make `text` shorter, but keep it long enough to take more than a second. The clock counts whole seconds, so at 0 seconds your speed would be `Infinity`.

<details>
<summary>The whole script.js</summary>

```javascript
'use strict';
let main = document.getElementById('main');
let textContainer = document.getElementById('text-container');
let resultsContainer = document.getElementById('results');
let wpmText = document.getElementById('wpm');
let accuracyText = document.getElementById('accuracy');
let timeText = document.getElementById('time');

const invalidKeys = 'F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Escape Tab CapsLock Shift Control Alt Meta ArrowLeft ArrowRight ArrowDown ArrowUp Enter'.split(
    ' ',
);
const text = 'Hello there! I hope your day is going well. Thanks for trying out my typing test. Did you know that this project was actually made for Hack Club? Hack Club is a worldwide, student led coding club for teens that strives to provide a comfortable and educational place to collaborate with others!';
const textArr = text.split('');
const htmlArr = textArr.map((item, index, array) => {
    if (item === ' ') {
        return `<span class="space" id="span${index}">${item}</span>`;
    }
    return `<span class="char" id="span${index}">${item}</span>`;
});
let errors = [];
textContainer.innerHTML = htmlArr.join('');
let firstTime = true;
let currentPos = 0;
let backspaceNeeded = false;
let currentTime = 0;
let repeat;

document.addEventListener('keydown', event => {
    if (currentPos === textArr.length) return;
    if (event.key === ' ') {
        event.preventDefault();
    }
    if (firstTime) {
        firstTime = false;
        repeat = setInterval(() => currentTime++, 1000);
    }
    if (event.location === 0 && !invalidKeys.includes(event.key)) {
        handleKey(event.key);
    }
});

function handleKey(key) {
    let span = document.getElementById(`span${currentPos}`).style;
    if (!backspaceNeeded) {
        if (key === textArr[currentPos]) {
            span.color = 'green';
            currentPos++;
        } else {
            if (textArr[currentPos] === ' ') {
                span.backgroundColor = 'red';
            } else {
                span.color = 'red';
            }
            backspaceNeeded = true;
            errors.push(textArr[currentPos]);
        }
    } else {
        if (key === 'Backspace') {
            if (textArr[currentPos] === ' ') {
                span.backgroundColor = 'transparent';
            } else {
                span.color = 'black';
            }
            backspaceNeeded = false;
        }
    }
    if (currentPos === textArr.length) {
        clearInterval(repeat);
        handleEnd();
    }
}

function handleEnd() {
    let wpm = Math.floor(textArr.length / 5 / (currentTime / 60));
    let accuracy = Math.floor(
        (textArr.length / (textArr.length + errors.length)) * 100,
    );
    let multiples = Math.floor(currentTime / 60);
    let seconds = currentTime - multiples * 60;
    wpmText.innerHTML = `${wpm} wpm`;
    accuracyText.innerHTML = `${accuracy}%`;
    timeText.innerHTML = `${multiples} m ${seconds} s`;
    main.style.display = 'none';
    resultsContainer.style.display = 'block';
}
```

</details>

## Step 3: Hacking

![Image resembling finishing a race](https://cdn.hackclub.com/01a29d47-e520-75d4-aee9-5618fc98cba2/0finished.jpeg)

Thats it! We've finished coding the typing test workshop. You should feel proud of yourself because you learned many new skills such as functions, backticks, operators, ```if``` statements, and more! This workshop is pretty hackable, though. Here are some examples of extending it:

- A try again button! We can add a try again button to our workshop.
- Save our results in ```localStorage```. ```localStorage``` is a place on a user's browser to store data. We can store the results there, and fetch them every time we complete the typing test!
- Add a nice little navbar. We can add a navbar that links to your github and has a link to Hack Club.

A version with all of these features is [here](https://javascript-typing-test.netlify.app)

If you have any questions, you can message me on [Slack](https://hackclub.slack.com/team/U0198EM6ZA7) or [visit my GitHub](https://github.com/gurshanbrar). 
