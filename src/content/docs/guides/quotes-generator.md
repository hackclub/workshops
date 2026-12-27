---
title: "Quotes Generator"
description: "Build a random quotes generator with ReactJS."
type: workshop
authors:
  - { name: "faisalsayed10", github: "faisalsayed10" }
  - { name: "s1ntaxe770r", github: "s1ntaxe770r" }
source: "https://workshops.hackclub.com/quotes_generator/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript"]
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fef-c1cf-7db5-aed3-e27e874c3911/0quotes-generator.png"
imported: true
last_checked: "2026-12-19"
---

In this workshop, we'll build a random quotes generator in React that fetches its quotes from an API. By the end, you'll have handled API data in React and used two React Hooks, `useState` and `useEffect`.

[![Quotes Generator](https://cdn.hackclub.com/01a28fef-a942-7f8b-8358-9bfd8d659a31/0image.png)](https://rzfit.csb.app/)

Here's the [source code](https://codesandbox.io/s/random-quotes-generator-rzfit).

## What you will build

A single page with a title, a random quote, the quote's author (or "Anonymous" when there isn't one), and a "New Quote" button that fetches another quote.

## What you need

- Some basic React knowledge. The guide suggests following the [Next.js starter workshop](https://workshops.hackclub.com/nextjs_starter/) first. If you get stuck, ask in the [Hack Club Slack](https://hackclub.com/slack/).
- A free [CodeSandbox](https://codesandbox.io) account. CodeSandbox is an online code editor for React, and you'll use it to write the code. Create an account so your project is saved.

Some words used in this guide:

- **API**: a web address that returns data (here, quotes) instead of a web page. The data comes back as JSON, a text format for structured data.
- **State**: data a React component remembers between renders. When state changes, the component re-renders to show the new value.
- **Hook**: a built-in React function, such as `useState` or `useEffect`, that lets a component use state or run code at the right moment.
- **JSX**: the HTML-like syntax you write inside React's JavaScript files.

## Step 1: Set up the starter code

1. Open the [starter code](https://codesandbox.io/s/quotesgeneratorstartercode-29ffd). Press **`ctrl+s`** / **`cmd+s`** to fork it into your own copy.
2. Look at the project. There are two main folders and a `package.json` file. You can ignore `package.json` for now.
   - `public/` holds the HTML file and assets. You won't change anything here.
   - `src/` holds your JavaScript and CSS. `index.js` renders your React code, and `style.css` is already written for you.
3. Open `App.js`. It currently renders `Hello World`. You will write all the code in the `App` component, since this project is small enough not to need separate components.

You should see "Hello World" in the preview window.

## Step 2: Build the basic UI

Replace the `App` component's `return` with this markup:

```jsx
export default function App() {
  return (
    <div className="App">
      <h1 className="title">Quotes Generator</h1>
      <p className="quotes">This is a quote</p>
      <p className="author">- author name</p>
      <button className="button">New Quote</button>
    </div>
  );
}
```

The button doesn't work yet, and there are no API calls. You'll add those next.

You should see the title, placeholder quote, placeholder author, and a "New Quote" button in the preview window.

Your page should look like this:

![The Quotes Generator page with a sample quote, an author name and a New Quote button](https://cdn.hackclub.com/01a2b6a5-6129-799b-a0aa-6a2fb2fcde68/quotes-generator-basic-ui.webp)

## Step 3: Fetch quotes from the API

The API is `https://type.fit/api/quotes`. If you open that link in a browser, you'll see a JSON file full of quotes.

![A page of JSON, where every quote has a text and an author](https://cdn.hackclub.com/01a2b631-c730-7401-b523-de7737964f24/0image.png)

1. At the top of `App.js`, import `useState` and store the URL in a constant. A `const` value never changes after it's set.

   ```jsx
   import React, { useState } from "react";
   import "./styles.css";

   const url = "https://type.fit/api/quotes";

   export default function App() {
     const [quotes, setQuotes] = useState({}); // starts as an empty object
     // ...
   }
   ```

2. Inside `App`, write an `async` function named `getQuotes`. An `async` function returns a promise, a value that will arrive later. Inside it, `await` pauses until the promise finishes, so you can use the result on the next line. You can only use `await` inside an `async` function. A `try` / `catch` block lets you handle errors from the request. Learn more about [async and await](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Async_await).

   ```jsx
   async function getQuotes() {
     try {
       const res = await fetch(url);
       const data = await res.json();
       setQuotes(data);
     } catch (err) {
       console.log(err);
     }
   }
   ```

   `fetch` requests the URL and gives back a response. That response isn't usable as data yet, so `res.json()` converts it to JSON. `setQuotes` stores the result in state. If anything fails, `catch` logs the error to the console.

3. The response is a long array of hundreds of quote objects, but the page only needs one. Create a helper outside the component that returns a random index:

   ```jsx
   const randomNo = () => Math.floor(Math.random() * data.length);
   ```

   `Math.random()` returns a number from 0 up to, but not including, 1. Multiplying by `data.length` and rounding down gives an index from `0` through `data.length - 1`. Arrays start at index `0`, so adding `1` could point past the end.

   This helper reads `data`, which is defined inside `getQuotes`, so the browser will complain that `data` is undefined. Fix this by declaring `let data;` above `randomNo` and changing `const data` to plain `data = ...` inside `getQuotes`. Then store one random object:

   ```jsx
   setQuotes(data[randomNo()]);
   ```

   Each object has a `text` and an `author`. Your code so far:

   ```jsx
   import React, { useState } from "react";
   import "./styles.css";

   const url = "https://type.fit/api/quotes";
   let data;
   const randomNo = () => Math.floor(Math.random() * data.length);

   export default function App() {
     const [quotes, setQuotes] = useState({});

     async function getQuotes() {
       try {
         const res = await fetch(url);
         data = await res.json();
         setQuotes(data[randomNo()]);
       } catch (err) {
         console.log(err);
       }
     }

     return (
       <div className="App">
         <h1 className="title">Quotes Generator</h1>
         <p className="quotes">This is a quote</p>
         <p className="author">- author name</p>
         <button className="button">New Quote</button>
       </div>
     );
   }
   ```

   You can check the stored data in React DevTools, which appears next to the console in CodeSandbox. Before the random pick, the state holds the whole array.

## Step 4: Load a quote when the page opens

Use `useEffect` to call `getQuotes()` once, when the component first appears. Pass an empty dependency array (`[]`) so it doesn't run again on every render. Import `useEffect` too:

```jsx
import React, { useState, useEffect } from "react";
```

```jsx
export default function App() {
  const [quotes, setQuotes] = useState({});

  useEffect(() => {
    getQuotes();
  }, []);
  // Rest of the code
```

Learn more about [`useEffect`](https://medium.com/javascript-in-plain-english/react-hooks-how-to-use-useeffect-ecea3e90d84f).

You should see a random quote appear as soon as the page loads.

## Step 5: Show the quote and author

Change the markup so it displays the values in state:

```jsx
return (
  <div className="App">
    <h1 className="title">Quotes Generator</h1>
    <p className="quotes">{quotes.text}</p>
    <p className="author">- {quotes.author ? quotes.author : "Anonymous"}</p>
    <button className="button">New Quote</button>
  </div>
);
```

The curly braces run JavaScript inside JSX. Some quotes have no author, so the [ternary operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_Operator) (`condition ? a : b`) shows the author if there is one and "Anonymous" if not.

You should see the quote text and its author on the page. A quote without an author shows "Anonymous".

## Step 6: Get a new quote on click

Add an `onClick` handler to the button:

```jsx
<button className="button" onClick={getQuotes}>New Quote</button>
```

Each click calls `getQuotes()`, which stores a new random quote in state. The state change re-renders the component with the new quote.

You should see a different quote each time you click "New Quote". Here is the full final code:

```jsx
import React, { useEffect, useState } from "react";
import "./styles.css";

const url = "https://type.fit/api/quotes";
let data;
const randomNo = () => Math.floor(Math.random() * data.length);

export default function App() {
  const [quotes, setQuotes] = useState({});

  useEffect(() => {
    getQuotes();
  }, []);

  async function getQuotes() {
    try {
      const res = await fetch(url);
      data = await res.json();
      setQuotes(data[randomNo()]);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="App">
      <h1 className="title">Quotes Generator</h1>
      <p className="quotes">{quotes.text}</p>
      <p className="author">- {quotes.author ? quotes.author : "Anonymous"}</p>
      <button className="button" onClick={getQuotes}>
        New Quote
      </button>
    </div>
  );
}
```

This is what the finished project looks like:

![Final Preview](https://cdn.hackclub.com/01a28fef-bf20-7662-acd0-4b3c5757ba04/0final_preview.gif)

Yay! You built a simple random quotes generator and learned how to handle an API in React.

![Yaaaay](https://cdn.hackclub.com/01a2b48f-dc36-72ca-92b9-4c2fc7342573/giphy.gif)

## Step 7: Try these challenges

1. Display a list of quotes on your website instead of one at a time. [Example](https://codesandbox.io/s/quotesgenerator-example-1-6thve)
2. Add a way to go back and forth between quotes. [Example](https://codesandbox.io/s/peaceful-fog-80vmr)

Once you can handle APIs in React, try one of these:

1. [Weather API](https://openweathermap.org/api): [Example and source code](https://github.com/faisalsayed10/weatherer).
2. [Movies API](https://www.themoviedb.org/documentation/api): [Example and source code](https://github.com/faisalsayed10/Movie-Search-App).
3. [Hack Club API](https://scrapbook.hackclub.com/api/users/)
4. [Fortnite API](https://fortnite-api.com/)
5. [apilist.fun](https://apilist.fun) lists many more APIs.

Other Hack Clubbers have built:

1. [Khushraj Rathod](https://codesandbox.io/s/quotesgeneratorstartercode-forked-z0wzm), with a quotes app and a dad joke generator that uses the dad joke API.
2. [Aaryan Porwal](https://codesandbox.io/s/quotesgenerator-sdqkm)
3. Jason Antwi-Appah, with a food suggestion app that uses a food API.

## Share your project

Share your creation with other people. Slack is the best place to reach the worldwide Hack Club community:

1. In a new tab, open [the Hack Club Slack signup](https://slack.hackclub.com/) and follow the directions to sign up.
2. Post the link to the [`#ship`](https://hackclub.slack.com/messages/ship) channel and ping me!

PS. I'm `@fayd` on Slack.

---

For a Python server version of this project, try the [KanyeRest Quote Generator](/guides/kanye-rest-quote-generator/), a separate workshop by s1ntaxe770r using Flask, Jinja templates, and CSS.
