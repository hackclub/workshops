---
title: "Clicker Game"
description: "Build your own clicker game using React!"
type: workshop
authors:
  - { name: "jasonappah", github: "jasonappah" }
source: "https://workshops.hackclub.com/clicker_game/"
license: "CC BY-SA 4.0"
topics: [Games, Web]
languages: ["JavaScript"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/rescue?url=https://cloud-a2dkhe77f.vercel.app/0screen_shot_2020-12-26_at_12.20.26_am.png"
imported: true
last_checked: "2026-12-19"
---

:::note[Updated starter]
This workshop was first written for repl.it, and its original repls are no longer online. The starter and finished code now live in this site's repository and open in [StackBlitz](https://stackblitz.com), which runs them in your browser with nothing to install. They use [Vite](https://vite.dev) in place of Create React App, so a few file names differ from the old screenshots.
:::

In this workshop, we'll be building a clicker game! By the end of this workshop, you'll have your own game like this one and learn more about React along the way.

[Live demo](/demos/clicker-game/) · [Final code](https://github.com/fazin-ahamed/hackclub-guides/tree/main/examples/clicker-game/final)

![A screenshot of a page with a red background and a number in the center](https://cdn.hackclub.com/rescue?url=https://cloud-hr9ez7m8r.vercel.app/0clicker.gif)

## Getting started

Open the [starter project in StackBlitz](https://stackblitz.com/github/fazin-ahamed/hackclub-guides/tree/main/examples/clicker-game/starter). It installs everything and starts the game in a preview on the right. Press **Fork** at the top to save your own copy (you'll need a free StackBlitz account to keep it). If you'd rather work on your own computer, download the [starter folder](https://github.com/fazin-ahamed/hackclub-guides/tree/main/examples/clicker-game/starter) and run `npm install` and then `npm run dev` in it.

If you see a red screen with some white text in the center, you're good to go! Right now, the game doesn't really do a whole lot - if we click the screen or press any keys, nothing happens.  

## Moving on!

Now let's take a look at the files we already have. 

- In the root of the project, `package.json` lists the packages the project needs, including React, and `vite.config.js` sets up Vite, the tool that runs and builds it.
- `index.html` is the page our game is drawn into. It has one empty `<div id="root">` that React fills in.
- In `src`, `App.css` and `index.css` hold the styles. Most of our styling is in `App.css`.
- `App.jsx` is where the magic really happens: this is where we'll build our game.
- Finally, `main.jsx` is where all the pieces come together to draw our game into `index.html`.

Let's hop into `App.jsx`. In the end, we need to be able to count many times the screen gets clicked, see how many points we have accumulated, and be able to reset our points by pressing on our keyboard. To keep track of the clicks, let's make a `count` variable and add an `onClick` handler to the main `<div>` element, like so:

```jsx
function App() {
    // variable to keep track of our click count
    var count = 0;
    return (
        <div onClick={() => {
            count++ // uses the increment operator to increase our count variable by one
            console.log(count) // prints the current count to the browser console
        }} className="App">
            <h4>Click anywhere to add to your count! Press any key to reset.</h4>
        </div>
    );
}
```

Now let's test what we've done so far. Open your application in a new tab, right-click on the screen, and hit inspect element, then click Console. Now, you should be able to see the `count` variable get printed to our console every time we click on the screen!

We're making progress - but now we need to figure out how to get the variable to show up on the page. Let's add an `<h1>` element to show our number. Insert this line right above your `<h4>` tag:

```jsx
<h1>Number here</h1>
```

Now we have our `<h1>` tag, so all we need to do is put the `count` variable inside the tags, like this!

```jsx
<h1>{count}</h1>
```

Now, when we test, everything should work... or not? Try it out and see what happens.

![A screen recording showing numbers being printed to the browser console when the page is clicked, with no page updates](https://cdn.hackclub.com/rescue?url=https://cloud-rbqvdgtkm.vercel.app/0screen_recording_2020-11-20_at_10.04.52_pm.gif)

As you can see, the variable is still being increased every time we click, which we can tell because we can see the updated count being printed to the console. But, for some reason, the page isn't updating. Why is that? Well, we have to explicitly tell React to re-render a certain component when we want to update it - otherwise, it'll stay the same as it was from the initial render when we first load the page. How do we do that? That's where the React `useState()` hook comes in. 

`useState()` is a function that returns 2 things: a variable and a function. The variable acts like a regular variable and can be set to any value, but to edit the variable, you have to use the function. When you use the function to edit the variable, it also re-renders the component - so the variable will be updated everywhere in the component where the variable is used. Here's a quick example of how `useState()` works.

```jsx
const [variable, setVariable] = useState("value")
console.log(variable) // prints "value"
setVariable("different value")
console.log(variable) // prints "different value"
```

It's totally fine if that didn't make any sense. Let's look at another example before we use this hook in our code. If you want, you can run this example in your project - just make sure to undo the changes when you're done.

<details>

<summary>Another example of a React Hook</summary>

```jsx
// In addition to importing React, we also need to import useState. 
// Without doing this, our game won't be able to use useState at all!
import React, { useState } from 'react';
import './App.css';

// Here, we are creating a component. 
function App() {
    // This defines a state variable named bgColor and sets it to green.
    // It also defines the setColor function, which we can use to edit the bgColor variable.
    const [bgColor, setColor] = useState("green")

    console.log(bgColor) // prints "green" to the console

    return (
        <div className="App">
            {/* This is an <h1> element that uses our state variable, bgColor to set its background color. */}
            <h1 style={{ backgroundColor: bgColor }}>This is some text.</h1>

            {/* Using the setColor function, we can change the bgColor variable to blue, 
                which will re-render this component and update any elements that use it - including our <h1> tag.
                When we console.log this time, it will print blue. 
                If the button gets clicked again, the component will re-render,
                but the <h1> tag will have the same color because we are setting the bgColor to blue again.
             */}

            <button onClick={() => {
                setColor("blue")
                console.log(bgColor)
            }}>Change Color to Blue!</button>
        </div>
    )

}

export default App;
```

</details>

Now let's try this in our own code!

At the beginning of our `App()` component, before the `return` statement, replace this...

```jsx
var count = 0;
```

with this:

```jsx
const [count, setCount] = useState(0)
```

This new line initializes a variable named `count` and sets its initial value to 0, and gives us a function named `setCount()` that we can use to edit `count` and re-render the component. Now, let's edit the `onClick` handler in the `<div>` to use our `setCount()` function, like this:

```jsx
<div onClick={() => {
    setCount(count+1)
    console.log(count)
}} className="App">
```

Now let's see if everything works!

![A screen recording showing a large number on a page being incremented on click](https://cdn.hackclub.com/rescue?url=https://cloud-4q8ijirlb.vercel.app/0screen_recording_2020-11-24_at_5.40.24_pm.gif)

That's cool, but what about when we want to reset? Sure, we could just refresh the page, but that's not very elegant. Let's use the keyboard to reset `count` to 0. React components can render many times, so register this listener once with `useEffect` and remove it when the component unmounts. Make sure `useEffect` is included in the React import at the top of `App.jsx` (for example, `import React, { useEffect, useState } from 'react';`). Add this before the `return` statement.

```jsx
useEffect(() => {
    const resetCount = () => setCount(0);
    window.addEventListener("keydown", resetCount);
    return () => window.removeEventListener("keydown", resetCount);
}, []);
```

This registers one keyboard listener when the component mounts and removes it when the component unmounts. The listener resets `count` to 0 whenever a key is pressed. Let's be sure everything works!

Click the preview a few times, then press any key. The count should go back to 0.

## Anddd... we're done!

Yay! Everything works! Here are some ideas you could use to change up your game:

- Change the background color every time you click, or when you reach a certain score (hint: look at the example component to get started!)
- Add sounds every time you click (check out the [`use-sound` hook here](https://github.com/joshwcomeau/use-sound), and take a look at this example)
- Create a [click per second (CPS) calculator](https://cpstest.org/)
- Edit `App.css` to completely change the styling and give your game a theme, like [this cookie clicker game?](https://orteil.dashnet.org/cookieclicker/)
