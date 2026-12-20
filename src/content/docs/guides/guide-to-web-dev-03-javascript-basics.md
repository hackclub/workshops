---
title: "JavaScript Basics"
description: "Add JavaScript to a page with variables, functions, events, DOM updates and fetch."
topics: [Web]
languages: [JavaScript]
difficulty: beginner
time: "1 hour"
source: https://github.com/hackclub/guide-to-web-dev/blob/main/guide/03-javascript-basics.md
license: "No license in the source repo"
---
JavaScript makes a page interactive. It can respond to clicks, change content, fetch data, and more. HTML and CSS show the page. JavaScript makes the page do things.

## What you will build

A page with a button that counts clicks. Each click changes the button's text. You will also print values to the browser console.

## What you need

- The same kind of folder and code editor you used in [CSS Basics](#02-css-basics.md).
- A web browser.
- A page with a button that has the id `my-button`. Step 1 shows how to make it.

## Steps

### Step 1: Add a script and open the console

Create `index.html` and paste this in:

```html
<!DOCTYPE html>
<html>
  <body>
    <h1>Click counter</h1>
    <button id="my-button">Click me</button>

    <script src="app.js"></script>
  </body>
</html>
```

A **script** is a file of JavaScript code. The `<script src="app.js">` tag loads a file named `app.js`. Put it near the end of `<body>` so the page's HTML loads first.

Create `app.js` in the same folder and add this line:

```js
console.log("Hello from app.js");
```

`console.log` prints a message to the **console**. The console is a panel in your browser where code can print messages. To open it:

- Press **F12**, or press **Ctrl+Shift+I** (Windows).
- Click the **Console** tab.

**You should see:** the text `Hello from app.js` in the console. The page itself does not change yet.

### Step 2: Store values in variables

A **variable** is a name that holds a value. Replace the line in `app.js` with this:

```js
let count = 0;            // can change later
const userName = "Ava";   // never reassigned

console.log(count, userName);
```

- `let` makes a variable you can change later.
- `const` makes a variable that cannot be given a new value.
- Text after `//` is a **comment**. The browser ignores it. Comments are notes for people.

**You should see:** `0 Ava` in the console. If you add a line `userName = "Sam";`, the console shows an error. A `const` cannot change, so remove that line before you go on.

### Step 3: Write a function

A **function** is a named set of steps you can run again and again. Add this to `app.js`:

```js
function greet(name) {
  return `Hello, ${name}!`;
}
```

- `greet` is the function name.
- `name` is a **parameter**. It is a value the function receives when you call it.
- `return` sends a value back to whoever called the function.
- The backticks make a **template string**. `${name}` puts the value of `name` into the text.

To run the function, type this in the console and press Enter:

```js
greet("world")
```

**You should see:** `"Hello, world!"` as the result in the console.

### Step 4: React to a click with an event

An **event** is something that happens on the page, such as a click. An **event listener** is code that runs when an event happens. Add this to `app.js`:

```js
const button = document.querySelector("#my-button");

button.addEventListener("click", () => {
  count += 1;
  button.textContent = `Clicked ${count} times`;
});
```

- `document.querySelector("#my-button")` finds the element with that id. The `#` is the same id selector you used in CSS.
- `button.addEventListener("click", ...)` runs the code inside the `{ }` each time the button is clicked.
- `count += 1` adds 1 to `count`.
- `textContent` is the text inside the element.

Reload the page and click the button.

**You should see:** the button text changes to `Clicked 1 times`, then `Clicked 2 times`, and so on.

### Step 5: Change the page with the DOM

The **DOM** (Document Object Model) is JavaScript's live view of the page's HTML. When your code changes an element in the DOM, the page changes right away. Add this line to `app.js`:

```js
document.querySelector("h1").textContent = "New title";
```

`querySelector("h1")` finds the first `<h1>` on the page. Setting `textContent` replaces its text.

**You should see:** the heading changes from "Click counter" to "New title" as soon as the page loads.

### Step 6: Fetch data

`fetch` asks for a file or data and gets the answer later. Add this to `app.js`:

```js
fetch("guide/manifest.json")
  .then((res) => res.json())
  .then((data) => console.log(data));
```

- `fetch("guide/manifest.json")` asks for that file.
- `.then(...)` runs code once the answer arrives.
- `res.json()` turns the answer into JavaScript data.

This needs a file called `guide/manifest.json` in your site. If the file is missing, the console shows an error. Some browsers also block `fetch` when you open the page straight from your computer. If you see a network or CORS error, run the site on a local server or in a hosted editor.

**You should see:** the contents of `manifest.json` printed in the console as an object.

## Worked example

This is the full counter page.

`index.html`:

```html
<!DOCTYPE html>
<html>
  <body>
    <h1>Click counter</h1>
    <button id="my-button">Click me</button>

    <script src="app.js"></script>
  </body>
</html>
```

`app.js`:

```js
let count = 0;

function greet(name) {
  return `Hello, ${name}!`;
}

console.log(greet("world")); // prints: Hello, world!

const button = document.querySelector("#my-button");

button.addEventListener("click", () => {
  count += 1;
  button.textContent = `Clicked ${count} times`;
});
```

**You should see:** `Hello, world!` in the console when the page loads. Each click on the button adds one to the count and updates the button text.

## Where to go next

- Add a second button and its own counter. Give it a new id.
- Change the text in `greet` and call it again from the console.
- Next, learn [Git & GitHub](#04-git-and-github.md) to save and share your code.
