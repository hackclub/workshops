---
title: "JavaScript Basics"
description: "Add JavaScript to a page with variables, functions, events, DOM updates and fetch."
topics: [Web]
category: "Start here"
order: 3
languages: [JavaScript]
difficulty: beginner
time: "45 minutes"
source: https://github.com/hackclub/guide-to-web-dev/blob/main/guide/03-javascript-basics.md
license: none
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d073-7881-8eea-90de617e7514/guide-to-web-dev-03-javascript-basics.png"
---
JavaScript makes a page interactive. It can respond to clicks, change content, fetch data, and more. HTML and CSS show the page. JavaScript makes the page do things.

## What you will build

A page with a button that counts clicks. Each click changes the button's text. You will also print values to the browser console.

## What you need

- The same kind of folder and code editor you used in [CSS Basics](/guides/guide-to-web-dev-02-css-basics/).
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

- On Windows or Linux, press **F12** or **Ctrl+Shift+I**. On a Mac, press **Cmd+Option+J** in Chrome or **Cmd+Option+C** in Safari. Safari needs **Show features for web developers** turned on first, under **Settings > Advanced**.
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

`const` prevents assigning a new value to the variable; it does not freeze an object or array stored in that variable. Use `const` by default, and use `let` when the variable itself needs to be reassigned, as `count` will be. JavaScript values include strings (text), numbers, booleans (`true` or `false`), and `null` (an intentional empty value).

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

The code inside a function runs when you call it. For example, `greet("Ava")` passes the string `"Ava"` into the `name` parameter and returns `"Hello, Ava!"`. A function can also do something without returning a value, such as updating the page in the next step.

### Step 3.5: Make a choice with a condition

An `if` statement runs code only when its condition is true. Add this after `greet`:

```js
function messageForCount(count) {
  if (count === 0) {
    return "No clicks yet";
  }
  return `Clicks: ${count}`;
}

console.log(messageForCount(0)); // No clicks yet
console.log(messageForCount(3)); // Clicks: 3
```

The `===` operator checks whether two values are equal without converting their types. Here, any count that is not zero reaches the final `return`.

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

`querySelector` returns the first matching element, or `null` if it finds none. If you see an error that `addEventListener` cannot be read from `null`, check that the HTML id is spelled `my-button` and that the script runs after the button exists. Placing the script just before `</body>`, as above, ensures the button has been read first.

### Step 5: Change the page with the DOM

The **DOM** (Document Object Model) is JavaScript's live view of the page's HTML. When your code changes an element in the DOM, the page changes right away. Add this line to `app.js`:

```js
document.querySelector("h1").textContent = "New title";
```

`querySelector("h1")` finds the first `<h1>` on the page. Setting `textContent` replaces its text.

**You should see:** the heading changes from "Click counter" to "New title" as soon as the page loads.

### Step 6: Fetch data from the web

`fetch` makes a web request and gets the answer later. Your counter stays in `app.js`, because you need it in the next guide. Make a second file called `fetch.js` next to it and put this in:

```js
async function loadTodo() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    const todo = await response.json();
    console.log(todo.title);
  } catch (error) {
    console.error("Could not load the example data:", error);
  }
}

loadTodo();
```

Then add a line for it in `index.html`, right under the one for `app.js`:

```html
<script src="fetch.js"></script>
```

- `async` lets a function use `await` to pause until a request finishes.
- `response.ok` is false for an HTTP error such as a missing page; `fetch` does not throw for those by itself.
- `response.json()` reads the response body and turns JSON text into JavaScript values.
- `try` and `catch` let the code show a useful error if the network request fails.

This example needs an internet connection and the sample service to be available. Some browsers restrict requests when a page is opened directly from your computer. If you see a network or CORS error, run the site on a local server or in a hosted editor.

**You should see:** the example task title printed in the console. Open the **Network** tab in browser developer tools to see the request and response. The service returns sample data, so it is safe to experiment with.

## Worked example

This is the full counter page. You can take the line for `fetch.js` out again, because the counter doesn't need it.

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
- Add a paragraph with `id="status"`, then update it with `document.querySelector("#status").textContent` when the button is clicked.
- Next, learn [Git and GitHub](/guides/guide-to-web-dev-04-git-and-github/) to save and share your code, then [Deploying a Site](/guides/guide-to-web-dev-05-deploying-a-site/) to publish it.
