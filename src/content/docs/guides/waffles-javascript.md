---
title: "Get started with JavaScript"
description: "Make an HTML and CSS page react to clicks, typing and timers."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://waffles-guide.my.canva.site/"
topics: [Web]
languages: ["JavaScript", "HTML"]
ysws: waffles
difficulty: beginner
time: "1 hour"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-ea40-79be-98d4-de9c93c355ff/waffles-javascript.png"
---

You know HTML and CSS. HTML builds the page. CSS styles the page. JavaScript makes the page do things.

This guide teaches you JavaScript from zero. By the end you will have built a small page called Waffle Stand with a live clock, a character counter, a button that adds toppings and a button that fetches a joke.

You need three files: `index.html`, `style.css`, and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three. Sections 1 to 6 explain the ideas with short examples. Put each HTML example above the script tag. Keep the JavaScript blocks for one example together in `script.js`, then clear the file before the next example to avoid declaring the same `const` twice. Section 7 puts the ideas together.

## 1. Add JavaScript to your page

Check that the starter links your script once before the closing `</body>` tag in `index.html`.

```html
<body>
    <!-- all your HTML goes here -->

    <script src="script.js"></script>
</body>
```

Why the bottom? The browser reads your file top to bottom. A script at the end loads after your HTML exists. Your JavaScript then finds every element.

Open `script.js` and write your first line:

```js
console.log("Hello, waffles!");
```

Open your page in a browser. Right-click, choose Inspect, then open the Console tab. You will see your message. `console.log()` prints values from your code. You will use `console.log()` often.

## 2. Variables and functions

Variables and functions are the two building blocks of every program.

A variable stores a value:

```js
let score = 0;          // a number you change later
const name = "Waffle";  // a value you never change
let isOpen = true;      // true or false
```

Use `let` when the value changes. Use `const` when the value stays the same.

A function is a set of instructions you run when you want:

```js
function sayHi() {
    console.log("Hi there!");
}

sayHi(); // runs the code inside and prints "Hi there!"
```

Functions take input, called parameters, and return a result:

```js
function add(a, b) {
    return a + b;
}

let total = add(2, 3); // total is now 5
```

You now have variables and functions.

## 3. Talk to the page (the DOM)

The DOM is JavaScript's name for your HTML page. To change an element, you select the element, then change the element.

Here is your HTML:

```html
<h1 id="title">My Site</h1>
<button id="myButton">Click me</button>
```

Select elements with `document.querySelector()`. The function takes a CSS selector, the same kind you write in CSS:

```js
const title = document.querySelector("#title");
const button = document.querySelector("#myButton");
```

Now change them:

```js
// Change the text
title.textContent = "Welcome to my site!";

// Change the style (camelCase, so background-color becomes backgroundColor)
title.style.color = "chocolate";
title.style.backgroundColor = "#FFF8E7";

// Add or remove a CSS class you defined in style.css
title.classList.add("highlight");
title.classList.toggle("hidden"); // adds the class if missing, removes the class if present
```

Save and check that the heading has changed colour and text.

## 4. React to the user (event listeners)

An event is an action the user takes: a click, a key press, a form submit. An event listener waits for an event and runs a function when the event happens.

```js
const button = document.querySelector("#myButton");

button.addEventListener("click", function () {
    alert("You clicked the button!");
});
```

The pattern stays the same: `element.addEventListener("eventName", functionToRun)`.

Common events you will use:

- `"click"`: user clicks an element
- `"input"`: user types in a text box
- `"submit"`: user submits a form
- `"mouseover"`: user hovers over an element

### Live updates while typing

```html
<input id="nameBox" type="text" placeholder="Your name">
<p id="greeting">Hello, stranger!</p>
```

```js
const nameBox = document.querySelector("#nameBox");
const greeting = document.querySelector("#greeting");

nameBox.addEventListener("input", function () {
    greeting.textContent = "Hello, " + nameBox.value + "!";
});
```

Every keystroke updates the greeting. `nameBox.value` holds the text the user typed.

You now have event listeners.

## 5. Make decisions (if statements)

An if statement runs code only when a condition is true.

```js
let score = 8;

if (score >= 10) {
    console.log("You win!");
} else if (score >= 5) {
    console.log("Almost there!");
} else {
    console.log("Keep trying!");
}
```

A common use is checking a form before submit:

```html
<form id="signup">
    <input id="email" type="text" placeholder="Email">
    <button type="submit">Join</button>
    <p id="error"></p>
</form>
```

```js
const form = document.querySelector("#signup");
const email = document.querySelector("#email");
const error = document.querySelector("#error");

form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    if (email.value.includes("@")) {
        error.textContent = "Thanks for signing up!";
        error.style.color = "green";
    } else {
        error.textContent = "Please enter a real email.";
        error.style.color = "red";
    }
});
```

You now have all five core concepts.

## 6. Timers and fetching

Three more tools let a page do things on its own or bring in information from elsewhere. Each example needs an element with the matching `id` in your HTML, such as `<p id="banner"></p>`.

### `setTimeout`: run code once later

`setTimeout` waits a number of milliseconds (1000 ms = 1 second), then runs a function one time.

```js
const banner = document.querySelector("#banner");

setTimeout(function () {
    banner.textContent = "Surprise!";
}, 3000); // runs after 3 seconds
```

Use `setTimeout` for:

- pop-up messages
- hiding a notification after a few seconds
- timed reveals

[Learn more about setTimeout](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout)

### `setInterval`: run code again and again

`setInterval` runs a function every X milliseconds until you stop the timer.

```js
const clock = document.querySelector("#clock");

setInterval(function () {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString();
}, 1000); // updates every second
```

Use `setInterval` for:

- live clocks
- slideshows
- countdowns
- animations

Save the timer, then call `clearInterval` to stop the timer:

```js
function tick() { console.log("Tick!"); }
const timer = setInterval(tick, 1000);
setTimeout(() => clearInterval(timer), 3500); // stop after about three ticks
```

[Learn more about setInterval](https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval)

### `fetch`: get data from another website

`fetch` asks another website for information, like a random joke, the weather, or a picture, and brings the data back to your page.

```js
const jokeBox = document.querySelector("#joke");

fetch("https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart")
    .then(function (response) {
        return response.json(); // turn the reply into usable data
    })
    .then(function (data) {
        jokeBox.textContent = data.setup + " ... " + data.delivery;
    });
```

What happens:

1. `fetch(url)` sends the request.
2. The first `.then()` unpacks the response into JSON (a data format).
3. The second `.then()` gives you the `data` to put on your page.

Fetching takes a moment, so the `.then()` blocks run after the data arrives. Add `<button id="jokeButton">Tell me a joke</button>` above `<p id="joke"></p>`. Replace the previous JavaScript with this version so the user triggers the request.

```js
const jokeBox = document.querySelector("#joke");
const button = document.querySelector("#jokeButton");

button.addEventListener("click", function () {
    fetch("https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart")
        .then((response) => response.json())
        .then((data) => {
            jokeBox.textContent = data.setup + " ... " + data.delivery;
        });
});
```

[Learn more about fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

## 7. Put the pieces together

Now build Waffle Stand. Replace everything in your three files with these.

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Waffle Stand</title>
    <link rel="stylesheet" href="style.css">
  </head>
  <body>
    <h1>Waffle Stand</h1>
    <p id="clock"></p>

    <p id="waffle">🧇</p>
    <button id="toppingButton">Add a topping</button>

    <p><input id="message" type="text" placeholder="Leave a message"></p>
    <p id="count">0 characters</p>

    <button id="jokeButton">Tell me a joke</button>
    <p id="joke"></p>

    <script src="script.js"></script>
  </body>
</html>
```

```css title="style.css"
body {
    font-family: sans-serif;
    text-align: center;
    background-color: #FFF8E7;
}

#waffle {
    font-size: 64px;
}
```

```js title="script.js"
// 1. A live clock
const clock = document.querySelector("#clock");

function showTime() {
    clock.textContent = new Date().toLocaleTimeString();
}

showTime(); // show the time straight away
setInterval(showTime, 1000); // then update it every second

// 2. Toppings
const waffle = document.querySelector("#waffle");
const toppingButton = document.querySelector("#toppingButton");
let toppings = 0;

toppingButton.addEventListener("click", function () {
    toppings = toppings + 1;

    if (toppings === 1) {
        waffle.textContent = "🧇🍓";
    } else if (toppings === 2) {
        waffle.textContent = "🧇🍓🍌";
    } else {
        waffle.textContent = "🧇";
        toppings = 0;
    }
});

// 3. A character counter
const box = document.querySelector("#message");
const counter = document.querySelector("#count");

box.addEventListener("input", function () {
    counter.textContent = box.value.length + " characters";
});

// 4. A joke from another website
const jokeButton = document.querySelector("#jokeButton");
const jokeBox = document.querySelector("#joke");

jokeButton.addEventListener("click", function () {
    jokeBox.textContent = "Thinking...";

    fetch("https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart")
        .then((response) => response.json())
        .then((data) => {
            if (data.error || !data.setup || !data.delivery) throw new Error("No joke");
            jokeBox.textContent = data.setup + " ... " + data.delivery;
        })
        .catch(() => {
            jokeBox.textContent = "Could not get a joke. Check your internet connection.";
        });
});
```

Save and try each part:

1. The clock ticks by itself. `showTime` is called once at the start so that the page is not blank for the first second.
2. Each click on **Add a topping** adds 1 to `toppings`, and the `if` statement picks what to show. The third click starts over.
3. The counter changes with every key you press.
4. The joke appears a moment after you click. `.catch()` runs if the request fails, so the visitor isn't left staring at "Thinking...".

If something does nothing, open the Console. The most common mistake is an `id` in `script.js` that doesn't match the one in `index.html`.

## 8. Make it yours

- Change the theme: a shop, a pet, a band or a game.
- Add a `"mouseover"` listener that changes the heading's colour.
- Use `setTimeout` to hide a welcome message a few seconds after the page loads.
- [Put your page online](/docs/place-to-code/#put-your-page-online) and send the link to a friend.
