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
difficulty: intermediate
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fef-c1cf-7db5-aed3-e27e874c3911/0quotes-generator.png"
imported: true
last_checked: 2026-12-30
changed: improved
---

In this workshop, we'll build a random quotes generator in React that fetches its quotes from an API. By the end, you'll have handled API data in React and used two React Hooks, `useState` and `useEffect`.

![Quotes Generator](https://cdn.hackclub.com/01a28fef-a942-7f8b-8358-9bfd8d659a31/0image.png)]

Here's the [original source code](https://codesandbox.io/s/random-quotes-generator-rzfit). This version uses a different quotes API.

## What you will build

A single page with a title, a random quote, the quote's author (or "Anonymous" when there isn't one), and a "New Quote" button that fetches another quote.

## What you need

- Some basic React knowledge. New to it? Follow [Starting with Next.js](/guides/nextjs-starter/) first. If you get stuck, ask in the [Hack Club Slack](https://hackclub.com/slack/).
- A browser. We'll use [Vite's React starter](https://vite.new/react) on StackBlitz. Sign in if you want to save your copy.

Some words used in this guide:

- **API**: a web address that returns data (here, quotes) instead of a web page. The data comes back as JSON, a text format for structured data.
- **State**: data a React component remembers between renders. When state changes, the component re-renders to show the new value.
- **Hook**: a built-in React function, such as `useState` or `useEffect`, that lets a component use state or run code at the right moment.
- **JSX**: the HTML-like syntax you write inside React's JavaScript files.

## Step 1: Set up the starter code

1. Open the [React starter](https://vite.new/react) and wait for the preview. `src/main.jsx` already renders the `App` component.
2. Empty `src/index.css`. Create `src/styles.css` for the styles below. You can change the colors later.
3. Replace the contents of `src/App.jsx` with the code in Step 2.

```css
body { font: 1.2rem system-ui; margin: 2rem; background: #eee; }
.App { max-width: 32rem; margin: 10vh auto; padding: 2rem; background: white; }
.author { text-align: right; }
.button { padding: .75rem 1rem; cursor: pointer; }
```

## Step 2: Build the basic UI

Here's our first version of `App.jsx`.

```jsx
import "./styles.css";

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

Open [DummyJSON's quotes API](https://dummyjson.com/quotes). Look for the `quotes` array inside the JSON object. Each entry contains a `quote` and an `author`.

1. At the top of `App.jsx`, import `useState` and store the URL in a constant. A `const` value never changes after it's set.

   ```jsx
   import React, { useState } from "react";
   import "./styles.css";

   const url = "https://dummyjson.com/quotes";

   export default function App() {
     const [quotes, setQuotes] = useState({}); // starts as an empty object
     // ...
   }
   ```

2. Inside `App`, write an `async` function named `getQuotes`. An `async` function returns a promise, a value that will arrive later. Inside it, `await` pauses until the promise finishes, so you can use the result on the next line. Here, `async` lets you use `await` inside `getQuotes`. A `try` / `catch` block lets you handle errors from the request. Learn more about [async and await](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous/Async_await).

   ```jsx
   async function getQuotes() {
     try {
       const res = await fetch(url);
       if (!res.ok) throw new Error(`Request failed (${res.status})`);
       const { quotes: data } = await res.json();
       setQuotes(data);
     } catch (err) {
       console.log(err);
     }
   }
   ```

   `fetch` gives us a response. `res.json()` reads the JSON and turns it into a JavaScript object. We pull out its `quotes` array and store it in state. If the request fails, `catch` logs the error.

3. The page needs one quote. Outside the component, write a helper that takes an array and returns a random index.

   ```jsx
   const randomNo = (data) => Math.floor(Math.random() * data.length);
   ```

   `Math.random()` returns a number from 0 up to, but not including, 1. Multiplying by `data.length` and rounding down gives an index from `0` through `data.length - 1`. Arrays start at index `0`, so adding `1` could point past the end.

   Pass the array into `randomNo` from inside `getQuotes`. Replace `setQuotes(data)` with this line so the state holds one object.

   ```jsx
   setQuotes(data[randomNo(data)]);
   ```

   Your code so far should look like this.

   ```jsx
   import React, { useState } from "react";
   import "./styles.css";

   const url = "https://dummyjson.com/quotes";
   const randomNo = (data) => Math.floor(Math.random() * data.length);

   export default function App() {
     const [quotes, setQuotes] = useState({});

     async function getQuotes() {
       try {
         const res = await fetch(url);
         if (!res.ok) throw new Error(`Request failed (${res.status})`);
         const { quotes: data } = await res.json();
         setQuotes(data[randomNo(data)]);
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

   Nothing calls `getQuotes` yet, so you'll still see the placeholder text.

## Step 4: Load a quote when the page opens

Use `useEffect` to call `getQuotes()` when the component first appears. The empty dependency array (`[]`) keeps it from running on every render. React's Strict Mode may run the effect twice during development. Update the React import too.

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
}
```

Learn more about [`useEffect`](https://react.dev/reference/react/useEffect).

In your browser's Network tab you should see a request to `/quotes`. Let's display the result next.

## Step 5: Show the quote and author

Change the markup so it displays the values in state:

```jsx
return (
  <div className="App">
    <h1 className="title">Quotes Generator</h1>
    <p className="quotes">{quotes.quote}</p>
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

Each click makes a fresh random pick, so you may get the same quote twice. Here is the full final code.

```jsx
import React, { useEffect, useState } from "react";
import "./styles.css";

const url = "https://dummyjson.com/quotes";
const randomNo = (data) => Math.floor(Math.random() * data.length);

export default function App() {
  const [quotes, setQuotes] = useState({});

  useEffect(() => {
    getQuotes();
  }, []);

  async function getQuotes() {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const { quotes: data } = await res.json();
      setQuotes(data[randomNo(data)]);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="App">
      <h1 className="title">Quotes Generator</h1>
      <p className="quotes">{quotes.quote}</p>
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

