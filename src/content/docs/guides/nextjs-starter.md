---
title: "Starting with Next.js"
description: "Meet React and Next.js by building a shopping list website."
type: workshop
authors:
  - { name: "lachlanjc", github: "lachlanjc" }
source: "https://workshops.hackclub.com/nextjs_starter/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML", "CSS"]
difficulty: beginner
time: "1 hour"
imported: true
last_checked: "2026-12-19"
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d95f-782e-b9b8-fccfe5b5a656/nextjs-starter.png"
---

Hi there! This workshop is an introduction to [React.js](https://react.dev) using [Next.js](https://nextjs.org). It assumes you have some familiarity with HTML and JavaScript, as well as functions, objects and arrays, but you should be able to follow along regardless. If you're having trouble, feel free to ask in the [Hack Club Slack](https://hackclub.com/community)!

We’ll use [arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions) and [const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const). If you’re new to those, keep the links handy.

## Intro to React

HTML, as you’re likely familiar, is the way you declare what content goes on your webpage. We’re now moving past just webpages toward building interactive apps. Traditional web apps have regular HTML, then use JavaScript to manually update the HTML when data changes. Consider getting a new message on Facebook: when there's a new message, the site automatically inserts the new message into the list without you having to reload the page.

React is a JavaScript library that makes building complex web apps way easier. We’re going to start super simply, using React to make a regular-looking website, then start adding more complex functionality. Here are four terms you should know:

- **JSX.** Some engineers came up with a way to write HTML inside JavaScript. It sounds crazy, but it uses almost the same syntax as regular HTML (deep inside it’s fancy syntax for JavaScript functions that create HTML elements). The simplest JSX: `<p>Hi!</p>`. You can also use JavaScript inside JSX. So if you’ve got `const name = 'Zach Latta'` in your JS file, you can write `<h1>Welcome, {name}</h1>`, and on your page it’ll show `Welcome, Zach Latta` in a heading.
- **Components.** React apps are built with the idea of components, which are pieces of your application that encapsulate all their stuff—data, state (see below), styling, subcomponents. A component can return a single tag or an entire section of a webpage. For example, if you created a component called "Welcome"—`const Welcome = () => <h1>Welcome!</h1>`—you could then write `<Welcome />` somewhere else in your app to load that component. This is a simple component, but you can imagine if that were a whole section of your site, being able to render it multiple times in different locations would be super useful. You can compose components together to create complex interfaces.
- **Props.** Short for “properties”, props are how you pass data between components. These are “inputs” that you can use inside the component. Let’s update the `Welcome` component we just talked about with props: `const Welcome = ({ name }) => <h1>Welcome, {name}!</h1>`. Here, we’re saying we have a component called `Welcome` and it accepts an input called `name`. You can use the curly braces inside a component to “embed” JavaScript values, in this case the `name` prop’s value. Props are passed just like HTML attributes: `<Welcome name="Zach Latta" />`.
- **State.** This is data in your app. That might be the fact that a dropdown menu is open, or not. If you need information to decide how you render your site, it goes in state. We’ll get to using state later.

### Components

Let’s make a more complex component now, with several props. Imagine you’re building a news website or a blog, so you need to show a list of articles with consistent styling.

```jsx
const Article = ({ title, author }) => (
  <div>
    <h3>{title}</h3>
    <p>By {author}</p>
  </div>
)
```

Now you can use it like this:

```jsx
<Article title="Hello Hack Club!" author="@lachlanjc" />
```

(Thinking ahead—instead of just using components one-at-a-time like this, imagine downloading a list of articles, then rendering this Article component for each one. Well, that’s how news websites work!)

JSX tip: when you’re passing a string (text) value to a prop, you can use quotes, just like in HTML, but if you’re passing JavaScript, you use curly braces. If our article had multiple authors, we could join an array of names into a string:

```jsx
<Article title="Hello Hack Club!" author={['@lachlanjc', '@zachlatta'].join(', ')} />
```

[(Want to read more about JSX?)](https://react.dev/learn/writing-markup-with-jsx)

## Next.js

So far we’ve just been looking at React. [Next.js](https://nextjs.org) is a framework built to make building React-based web apps way easier. It handles setting up multiple pages, starting a server, and a bunch of super complex setup in the background. Take a look at the [Next.js showcase](https://nextjs.org/showcase/) for examples.

You’ve been reading long enough. Install the current [Node.js LTS](https://nodejs.org/), open a terminal and run these commands. If npm asks to install `create-next-app`, say yes.

```sh
npx create-next-app@latest my-shopping-list --js --app --no-src-dir --no-tailwind --use-npm --yes
cd my-shopping-list
npm run dev
```

Open the local address the terminal prints, usually `http://localhost:3000`. Leave the server running. Open the `my-shopping-list` folder in your editor. The browser will refresh as you save changes.

We’ve asked [create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app) for JavaScript and the App Router, with the `app` folder at the project root. Here are the files we’ll use.

- `app/page.js` is the home page at `/`. Want an about page at `/about`? Make `app/about/page.js`.
- `app/layout.js` wraps all the pages in the shared HTML document. Leave it in place.
- `package.json` lists dependencies and scripts, including the `dev` script you just ran.

### Making your first Next.js page

Replace the contents of `app/page.js` with the code below. The function after `export default` tells Next.js what to render for the page.

```jsx
const Article = ({ title, author }) => (
  <div>
    <h3>{title}</h3>
    <p>By {author}</p>
  </div>
)

export default function Home() {
  return (
    <main>
      <h1>Articles</h1>
      <Article title="Hello Hack Club!" author="@zachlatta" />
      <Article title="Workshops are cool" author="@lachlanjc" />
    </main>
  )
}
```

Hey, look at that! Try adding your own. Your site should immediately update.

### Linking to a new page

Let’s make a second page, and add a link to it.

First up, the link. We need a way to make that link, but Next.js has our back here. Import `Link` at the top and add a link inside `main`. Here’s the complete `app/page.js`. You’ve just imported your first React component, and can use it!

```jsx
import Link from 'next/link'

const Article = ({ title, author }) => (
  <div>
    <h3>{title}</h3>
    <p>By {author}</p>
  </div>
)

export default function Home() {
  return (
    <main>
      <h1>Articles</h1>
      <Article title="Hello Hack Club!" author="@zachlatta" />
      <Article title="Goodbye Hack Club :(" author="@lachlanjc" />
      {/*Try adding another article!*/}
      <Link href="/shopping">Let’s go shopping</Link>
    </main>
  )
}
```

The `href` prop gives `Link` the address of the page to open.

### Building a shopping list page

Now, that doesn’t go anywhere yet. Make a `shopping` folder inside `app` and create `app/shopping/page.js`. We’re going to make a quick shopping list!

In your mind, imagine what this HTML will look like: (`ul` makes a bulleted list, if you haven’t used it before)

```html
<h1>Shopping List</h1>
<ul>
  <li>Apples</li>
  <li>Oranges</li>
  <li>Pears</li>
  <li>Strawberries</li>
</ul>
```

If we were going to only ever have those items on the page, it’d be the exact same thing in Next, wrapped in the `export default` code we saw on the first page.

However, declaring the `<li>` elements over & over is getting tiresome. Put this next JavaScript example in `app/shopping/page.js`, then try your link. Let’s move the list of items into a JavaScript array (`['thing', 'second thing']`, etc), then “map” through each item and put it in the HTML.

```jsx
const items = ['Apples', 'Oranges', 'Pears', 'Strawberries']

export default function ShoppingList() {
  return (
    <main>
      <h1>Shopping List</h1>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  )
}
```

Hold up. You just made a huge shift in how you develop things: you went from writing the code for the website directly yourself, to _writing the code for the website to generate itself_. You define the data (in most “real” apps, you’d fetch the data from a server) and _how_ it should be shown on your site, but the site puts two and two together for the final product.

This opens the gateway to drastically more powerful and interesting websites. You can fetch the current temperature from a weather service and make a component to display it in. You can fetch some news headlines and display a list of articles with images. Yes yes yes!

### Adding interactivity to the list

We’re going to take this to the next level now, allowing users to add items to the list. We’ll need to use React’s state feature to keep the data and handle the “events” (user typing, user clicking the Add button).

Pages in the App Router start as Server Components. To respond to typing in the browser, we’ll make the shopping page a [Client Component](https://nextjs.org/docs/app/getting-started/server-and-client-components) by putting `'use client'` above the imports. We’ll also import `useState`, one of React’s Hooks.

Replace the contents of `app/shopping/page.js` with this code. The `form` lets you add an item by clicking the button or pressing Enter.

```jsx
'use client'

import { useState } from 'react'

export default function ShoppingList() {
  const [items, setItems] = useState(['Apples', 'Strawberries'])
  const [newItem, setNewItem] = useState('')
  const changeNewItem = (e) => setNewItem(e.target.value)
  const addItem = (event) => {
    event.preventDefault()
    const item = newItem.trim()
    if (!item || items.includes(item)) return
    setItems((list) => [...list, item])
    setNewItem('')
  }
  return (
    <main>
      <h1>Shopping List</h1>
      <form onSubmit={addItem}>
        <input
          aria-label="New item"
          placeholder="New item"
          onChange={changeNewItem}
          value={newItem}
        />
        <button type="submit">Add item</button>
      </form>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  )
}
```

This is a little more complex, so let’s break it down:

1. `items` is our array of the items on the list (which `items.map` shows further down)
   - What we pass to `useState` is the default value, so before the user does anything, that’s the initial state.
   - React keeps that array between renders. `setItems` tells React to store a new array and render the list again.
2. `newItem` & `setNewItem` work similarly, keeping track of the text the user types into the input box in a second chunk of React state.
3. `changeNewItem` is a function we wrote so that when the user types into the input box, we get the value of the input & set it to the state. (`e` is the event React passes us, `target` is the HTML element the event happened to, then `value` is the current value of the element.)
4. `addItem` stops the form from reloading the page. It trims spaces and skips blank or repeated items because each `key={item}` needs to be unique. The `...list` copies the old items into a new array, then we add the new one and clear the input.

Try adding `Pears` with Enter. Try it a second time. You should have one row for Pears. Refresh the browser and you’ll be back to the original two items, since state only lasts while this component is mounted.

## Bonus: styling!

Want a magenta heading on the home page without changing the shopping list? Give the home page a [CSS Module](https://nextjs.org/docs/app/getting-started/css). Replace the contents of `app/page.module.css` with this rule.

```css
.title {
  color: magenta;
}
```

In `app/page.js`, add this import next to the `Link` import.

```js
import styles from './page.module.css'
```

Change just the Articles heading.

```jsx
<h1 className={styles.title}>Articles</h1>
```

Now open `/` and follow the shopping link again. Only the Articles heading should be magenta. Try changing the fonts, colors, & whatever else!

## Conclusion

Over the course of this workshop, you went from not knowing what JSX was to writing a two-page, interactive web app with it. Great work! For a challenge, use `filter` to make a Remove button for each item, then add a `Link` back to the home page.
