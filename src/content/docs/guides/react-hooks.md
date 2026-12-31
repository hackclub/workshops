---
title: "React Hooks API"
description: "Build an RGB color picker that updates your browser tab as you move the sliders."
type: workshop
authors:
  - { name: "shmishtopher", github: "shmishtopher" }
source: "https://workshops.hackclub.com/react_hooks/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Frameworks"
languages: ["JavaScript"]
difficulty: intermediate
time: "45 minutes"
imported: true
last_checked: 2026-12-30
changed: improved
---

## Before You Start

You need three small ideas for this guide:

- **Array destructuring:** `const [a, b] = [1, 2]` takes a list apart, so `a` is 1 and `b` is 2.
- **Lexical scoping:** a function can use the variables around it, but nobody outside can use the ones inside it.
- **Basic React:** you know what a component is and how it returns something that looks like HTML. If not, do [Starting with Next.js](/guides/nextjs-starter/) first.

You’ll make a counter, then use the same idea to build a color picker. If you have [Node.js](/docs/place-to-code/#nodejs) on your computer, open a terminal and run these commands, one at a time. If the installer offers to install and start immediately, decline so you can do those steps yourself.

```sh
npm create vite@latest hook-lab -- --template react
cd hook-lab
npm install
npm run dev
```

Open the local URL that Vite prints. Each code block below replaces all of `src/App.jsx`. Save after each one to see the change. The starter’s `main.jsx` loads the default export, so you can change the component’s name without editing another file.

## The State Hook

A "hook" simply gives you access to some part of React. The state hook is the most basic hook, giving you access to React component state. State is what a component remembers, like the number on a counter. When it changes, React draws the component again.

To use the state hook, you simply need to import `useState` from React. We will start with a simple counter component and show how to augment with state via Hooks. Start with the `import` statement and a `function` component.

```jsx
import { useState } from 'react'

export default function Counter() {
  return <div>0</div>
}
```

This component simply renders the number `0` to the screen. To give your component state, you will need to call `useState(initialState)`, which will return two things, a reference to your state and updater that functions like `setState` would in a normal React component.

```jsx
import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return <div>{count}</div>
}
```

Now all you need to do is increment your state, which can be done using `onClick`.

```jsx
import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(count + 1)}>{count} (click to increase)</button>
  )
}
```

That's all there is to `useState`! This simple example teaches you everything you need to know to create and set states inside of functional components. With this knowledge, let's make something slightly more advanced, like a color picker component. Again, start with a basic functional component.

```jsx
import { useState } from 'react'

export default function ColorPicker() {
  return (
    <div>
      <div />
      <div>
        <input type="range" max={255} />
        <input type="range" max={255} />
        <input type="range" max={255} />
      </div>
    </div>
  )
}
```

Your component will render one empty div (later, we'll fill it with a color) and three sliders that will be used to control the red, green, and blue channel values. The first thing you need to do is save the r, g, b values to state with `useState`.

```jsx
import { useState } from 'react'

export default function ColorPicker() {
  const [red, setRed] = useState(0)
  const [green, setGreen] = useState(0)
  const [blue, setBlue] = useState(0)

  return (
    <div>
      <div />
      <div>
        <input type="range" max={255} />
        <input type="range" max={255} />
        <input type="range" max={255} />
      </div>
    </div>
  )
}
```

Next, sync up your state with your three slider controls. Set `value` from state so each slider starts at zero, and update state in `onChange`. The browser gives us the selected number in `valueAsNumber`.

```jsx
import { useState } from 'react'

export default function ColorPicker() {
  const [red, setRed] = useState(0)
  const [green, setGreen] = useState(0)
  const [blue, setBlue] = useState(0)

  return (
    <div>
      <div />
      <div>
        <label>Red <input type="range" max={255} value={red} onChange={e => setRed(e.target.valueAsNumber)} /></label>
        <label>Green <input type="range" max={255} value={green} onChange={e => setGreen(e.target.valueAsNumber)} /></label>
        <label>Blue <input type="range" max={255} value={blue} onChange={e => setBlue(e.target.valueAsNumber)} /></label>
      </div>
    </div>
  )
}
```

Finally, compute the styles for the first div to render the color, like this:

```jsx
import { useState } from 'react'

export default function ColorPicker() {
  const [red, setRed] = useState(0)
  const [green, setGreen] = useState(0)
  const [blue, setBlue] = useState(0)

  const sx = {
    background: `rgb(${red},${green},${blue})`,
    width: 100,
    height: 100,
    borderRadius: 5
  }

  return (
    <div>
      <div style={sx} />
      <div>
        <label>Red <input type="range" max={255} value={red} onChange={e => setRed(e.target.valueAsNumber)} /></label>
        <label>Green <input type="range" max={255} value={green} onChange={e => setGreen(e.target.valueAsNumber)} /></label>
        <label>Blue <input type="range" max={255} value={blue} onChange={e => setBlue(e.target.valueAsNumber)} /></label>
      </div>
    </div>
  )
}
```

There you go, your second component done! Now that you know how to use the state hook, you're ready to learn about the next most useful hook.

## The Effect Hook

Our color picker already has a job for an effect. When you move a slider, let’s put the color in the browser tab so you can easily copy it later.

The tab title belongs to the browser. React won’t update it when it redraws our component, so we’ll use [`useEffect`](https://react.dev/reference/react/useEffect) to keep it in sync. Add `useEffect` to the import and compute the color once so both the tab and the square use the same string.

```jsx
import { useEffect, useState } from 'react'

export default function ColorPicker() {
  const [red, setRed] = useState(0)
  const [green, setGreen] = useState(0)
  const [blue, setBlue] = useState(0)
  const color = `rgb(${red}, ${green}, ${blue})`

  useEffect(() => {
    const previousTitle = document.title
    document.title = color
    return () => { document.title = previousTitle }
  }, [color])

  return (
    <div>
      <div style={{ background: color, width: 100, height: 100, borderRadius: 5 }} />
      <p>{color}</p>
      <label>Red <input type="range" max={255} value={red} onChange={e => setRed(e.target.valueAsNumber)} /></label>
      <label>Green <input type="range" max={255} value={green} onChange={e => setGreen(e.target.valueAsNumber)} /></label>
      <label>Blue <input type="range" max={255} value={blue} onChange={e => setBlue(e.target.valueAsNumber)} /></label>
    </div>
  )
}
```

The array `[color]` lists the value our effect depends on. React runs the effect when the picker first appears and again when that color changes. The returned cleanup function restores the old title before the effect runs again or the picker disappears.

Drag red and blue to 255 and leave green at zero. You should see a magenta square, with `rgb(255, 0, 255)` both below it and in your tab. Can you add a button that resets all three sliders?

## Other Hooks

The state and effect hooks cover many common cases. React has other built-in hooks for specific situations; check the [current React Hooks reference](https://react.dev/reference/react/hooks) for details. Some examples are:

- `useContext`
- `useReducer`
- `useCallback`
- `useMemo`
- `useRef`
- `useImperativeHandle`
- `useLayoutEffect`

With this introduction to React Hooks, you know enough to use them in your next React project!
