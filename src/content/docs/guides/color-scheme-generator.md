---
title: "Color Scheme Generator"
description: "Create color schemes using React Hooks"
type: workshop
authors:
  - { name: "giridhar7632", github: "giridhar7632" }
source: "https://workshops.hackclub.com/color_scheme_generator/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/rescue?url=https://cloud-dshtwo7if.vercel.app/0colorschemegenerator.png"
imported: true
last_checked: "2026-12-19"
---

:::caution[Some tools have changed]
It was written for repl.it (now Replit), which has changed a lot since. The steps work in any editor, such as [vscode.dev](https://vscode.dev) or [CodeSandbox](https://codesandbox.io), though some screens will look different.
:::

In this workshop, we're going to use [React Hooks](https://reactjs.org/docs/hooks-intro.html) to create a random color scheme generator.

![Final Result](https://cdn.hackclub.com/rescue?url=https://cloud-16p9skn27.vercel.app/0colorscheme.png)

Here's the live demo and source code

## Prerequisites

You should have basic knowledge about both [React.js](https://reactjs.org) as well as some of the new [ES6](https://www.w3schools.com/Js/js_es6.asp) features in JavaScript.

You should know some React Fundamentals like:
 - [JSX](https://reactjs.org/docs/introducing-jsx.html)
 - [Components and Props](https://reactjs.org/docs/components-and-props.html)
 - [State and LifeCycle](https://reactjs.org/docs/state-and-lifecycle.html)

If you are familiar with these, let’s get going.

## React Hooks API

Previously, [Class components](https://reactjs.org/docs/components-and-props.html#function-and-class-components) were the only way to define a component that has its own state, and lifecycle methods. [Functional components](https://reactjs.org/docs/components-and-props.html#function-and-class-components) of React, which were light and more flexible, are limited in functionality. 

React Hooks enable us to use state and other React features, like lifecycle methods and event handlers, without writing a class component.

There are many benefits of using Functional components. They include:

- Easier to read, test, and debug.
- Have better performance.
- More reusable.

> **Note:** Hooks don’t work inside class components. But you can use them instead of writing class components in React.

## Setup

For writing code, you'll make a React project on your computer with [Vite](https://vite.dev). You need [Node.js](https://nodejs.org) installed. In a terminal, run:

```sh
npm create vite@latest color-scheme-generator -- --template react
cd color-scheme-generator
npm install
npm install randomcolor
npm run dev
```

Vite prints a local address in the terminal. Open it in your browser to see the starter app. Then open `src/App.jsx` and replace what the `App` component returns with `<h1>Hello world!</h1>`, so you start from a blank page.

Vite names files that contain JSX with `.jsx`. Where this guide says `App.js`, use `App.jsx`, and name the new component file `Color.jsx`.

Let's start creating.

## The Color Component

Navigate to the `src` folder. Inside, create a file called `Color.js`. In here, you'll write a component that will be used to display the colors on the page. Add the following code:

```jsx
import React from 'react'

export default function Color() {
  return (
    <div className="container">
      
    </div>
  )
}
```

This is a basic react functional component that renders a `div` element with the class of `container`. Don't forget to include classes to the elements throughout the project. All the styles are prewritten.

Now let's create some elements that contains our colors. But what colors? We'll give them random colors later. 

The functional components can accept arbitrary inputs (called “`props`”) and return React elements describing what should appear on the screen.

Add a [prop](https://reactjs.org/docs/components-and-props.html#props-are-read-only) `colors` which will be an `array`, which we will get from other components. 

```jsx
export default function Color({ colors = [] }) { // <–– accepts an array as prop
  // code goes here
}
```

Then we will loop through the array with [`map()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map). 

The final component will look like this:

```jsx
import React from 'react'

export default function Color({ colors = [] }) {
  if (!colors.length) return null
  return (
    <div className="container">
      {colors.map((color, i) => ( // <–– map method
          <div
            key={i}
            className="color"
            style={{ background: color }}
          ><span className="name">{color}</span></div>
      ))}
    </div>
  )
}
```

The above component gets the `colors` array as a prop from another component and returns an array of `div` elements with a background color. Each element contains the respective `backgroundColor` in form of hex code. You can observe that a [`key`](https://reactjs.org/docs/lists-and-keys.html#keys) is given to every element for its identity. 

Now we finished writing our `Color.js` component. But nothing will appear on the screen without rendering this component.

## Getting a random color

Open the `App.js` component. To get a random color we will use a package called [randomcolor](https://randomcolor.lllllllllllllllll.com/). It is a small library that returns some random colors. You installed it during setup. 

Let's import `Color.js` and `randomColor` into our `App.js` component. Add these lines of code to the `App` component.

```jsx
import Color from './Color' // <–– importing Color.js
import randomColor from 'randomcolor' // <–– importing random color package
```

We will create an array of colors and change the colors when you click the button. Create a button with a class of `btn` inside the `div`.

```html
<button className="btn">Change!</button>
```

We use the state to update the colors array every time you click the button. 

## The State Hook - `useState()`

Using the `useState()` API, you can create a new state variable, and have a way to alter it. `useState()` accepts the initial value of the state item and returns an array containing the state variable, and the function you call to alter the state. Since it returns an array we use [array destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment) to access each item. 

You can add as many `useState()` calls as you want, to create as many state variables as you want. Just make sure you call it in the [top level](https://reactjs.org/docs/hooks-rules.html#only-call-hooks-at-the-top-level) of a component (not in an `if` statement or in any other block). 

Now create two states `count` and `colors` using `useState`. 

You have to import the `useState()` hook from the react library.

```jsx
import React, { useState } from 'react' // <—— importing useState
import Color from './Color'
import randomColor from 'randomcolor'

export default function App() {
  const [count, setCount] = useState(0) // <—— state variables
  const [colors, setColors] = useState([])

  return (
    <div>
        <button className="btn">Change!</button>
    </div>
  )
}
```

Let's create a function `change()` which changes `count` when the button is clicked. We use the function `setState()` for changing the count. 

```jsx
const change = () => {
  setCount(prevCount => prevCount + 1) // <—— changing count on clicking
}
```

Add event `onClick` to the button and call the function.

```html
<button className="btn" onClick={change}>Change!</button>
```

At this point, our `App.js` looks something like this:

```javascript
export default function App() {
  const [count, setCount] = useState(0)
  const [colors, setColors] = useState([])

  const change = () => {
      setCount(prevCount => prevCount + 1) // <—— changing count on clicking
    }

  return (
    <div>
        <button className="btn" onClick={change}>Change!</button>
    </div>
  )
}
```

## The Effect Hook - useEffect()

The `useEffect()` API accepts a function as argument. The function runs when the component is first rendered, and on every subsequent rerender/update. React first updates the DOM, then calls any function passed to `useEffect()`. All without blocking the UI rendering even on blocking code, unlike the old `componentDidMount` and `componentDidUpdate`, which makes our apps feel faster. 

Effects are useful for synchronizing with external APIs or registering event listeners. Without a dependency array, `useEffect()` runs after every render. That alone does not create an infinite loop; a loop happens when an effect updates state on every render and that update triggers another render. Pass an empty array to run the effect after the initial mount, or list the values it depends on to rerun it when those values change.

Now we can set the colors of our project using `useEffect()`. We get a base color from `randomColor()` and make a color scheme using an [the color API](https://www.thecolorapi.com/form-scheme). 

The following `getColors()` function creates elements in the `colors` array. We can get different color schemes using our `baseColor` from [the color API](https://www.thecolorapi.com/form-scheme).

Make sure that you import `useEffect` from React.

```jsx
import React, { useState, useEffect } from 'react' // <—— importing useEffect 

const getColor = () => {
    const baseColor = randomColor().slice(1);
    fetch(`https://www.thecolorapi.com/scheme?hex=${baseColor}&mode=quad&count=5`)
    .then(data => data.json())
    .then(data => {
      setColors(data.colors.map(color => color.hex.value))
    })

    ...
  }
```

**Explanation**: The above code fetches the data from the URL. The [fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) method in JavaScript provides an easy, logical way to fetch resources asynchronously across the network.

In the above code, We will get a random color in hex code like `#FA6745` when we use `randomColor()`. But the color API takes only the code without `#`. So we use the `slice()` method to remove `#` from the color.

```js
const baseColor = randomColor().slice(1)
```


Then we will call this function inside our `useEffect()` hook. As described, we use `count` as a second parameter for recalling the hook every time the `count` changes. 

```js
useEffect(getColor, [count])
```

Every time you click the button, `count` changes. As the `count` changes, the `useEffect()` runs, `getColor()` is executed, and the `colors` array changes. 

![Visualisation](https://cdn.hackclub.com/rescue?url=https://cloud-endlseu6b.vercel.app/0resized.png)

You cannot see any colors on the screen. Let's now render the `Color.js` component inside for the `App.js` component and pass the `colors` array as a prop.

```jsx
import React, { useState, useEffect } from 'react'
import Color from './Color'
import randomColor from 'randomcolor'

export default function App() {
  const [count, setCount] = useState(0)
  const [colors, setColors] = useState([])

  const change = () => {
      setCount(prevCount => prevCount + 1)
    }

  const getColor = () => {
    const baseColor = randomColor().slice(1);
    fetch(`https://www.thecolorapi.com/scheme?hex=${baseColor}&mode=quad&count=5`)
    .then(data => data.json())
    .then(data => {
      setColors(data.colors.map(color => color.hex.value))
    })
  }

  useEffect(getColor, [count])
  
  return (
    <div>
        <Color
          colors={colors}
        />
        <button className="btn" onClick={change}>Change!</button>
    </div>
  )
}
```

Click on the `Run` button to see the output. You can see random color-schemes on the webpage. When you click the `Change` button the colors will change. 


You can check the final code here.

The `useState()` and `useEffect` are the most used hooks in react. There are other additional hooks and are rarely used.

- [`useContext`](https://reactjs.org/docs/hooks-reference.html#usecontext) 
- [`useRef`](https://reactjs.org/docs/hooks-reference.html#useref)
- [`useCallback`](https://reactjs.org/docs/hooks-reference.html#usecallback)
- [`useMemo`](https://reactjs.org/docs/hooks-reference.html#usememo)

You can also create [custom hooks](https://reactjs.org/docs/hooks-custom.html).

## Hacking

- You can customize the styles in `index.css` and make the project mobile responsive.
- Create different types of schemes. Refer [the color api](https://www.thecolorapi.com/docs#schemes) for more types of schemes.
- You can add some more functionality to this app, like getting the `baseColor` from the user.
- You can also create a custom function which generates a random color, without using [randomcolor](https://randomcolor.lllllllllllllllll.com/) package.

Make use of your creativity, use hooks in your projects, and share it with me on slack as [@Giridhar](https://hackclub.slack.com/team/U013E6KE9UJ).

## Inspiration

- Example-1: Demo. Source code.<br>
Monochrome Color Schemes - It generates monochrome color-schemes. Same as the project in this workshop, but with different types of schemes.

- Example-2: Demo. Source code.<br>
Analogic Color Schemes -   It generates Analogic-complement color-schemes. Same as the project in this workshop, but with a different type of scheme.

- Example-3: Demo. Source code.<br>
In this example, the [randomcolor](https://randomcolor.lllllllllllllllll.com/) package is not used. Instead created a custom function to generate random colors.

Use the power of React Hooks in your next React project. Hope you enjoy this workshop!
