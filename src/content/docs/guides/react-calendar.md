---
title: "Mini Calendar"
description: "Build a simple mini calendar with ReactJS."
type: workshop
authors:
  - { name: "faisalsayed10", github: "faisalsayed10" }
source: "https://workshops.hackclub.com/react_calendar/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML"]
difficulty: beginner
time: "1.5 hours"
thumbnail: "https://cdn.hackclub.com/01a28fef-f4f5-7eac-9e4f-87fa4387cbc8/0image.png"
imported: true
changed: improved
---

You probably must have heard about [React](https://react.dev/) more often these days. React is the most popular JavaScript Framework through which you can build  powerful websites easily. Today, we'll be looking at some basics of React and we'll also build a simple mini calendar as we go!

Here's what it will look like:

[![Final Output](https://cdn.hackclub.com/01a28fef-d355-746f-b108-19113deb52c4/0image.png)](https://vjm3f.csb.app/)

The complete components are at the end of the workshop.

## Part 1: Prerequisites

![React image](https://cdn.hackclub.com/01a28fef-d5f1-7d1c-95f5-1c0329ab91d2/0image.png)

You should have some familiarity with HTML and JavaScript as well as programming functions like functions, objects, arrays etc. If you know some basics of React, It will be good for you. If not, I will recommend you [this](https://workshops.hackclub.com/nextjs_starter/) workshop. But don't worry, you should be able to follow along regardless. If you're having trouble, feel free to ask [me](https://app.slack.com/client/T0266FRGM/user_profile/U014ND5P1N2) or anyone in the [Hack Club Slack](https://hackclub.com/slack/)!

## Part 2: Setup

Install [Node.js](/docs/place-to-code/#nodejs) and open a terminal. Run these lines in order. If Vite asks to install and start automatically, choose no.

```sh
npm create vite@latest mini-calendar -- --template react
cd mini-calendar
npm install
npm run dev
```

Open the URL printed in the terminal. Keep the server running while you edit. Some screenshots show the original online editor, so follow the filenames here.

## Part 3: Building the project

### 1) File Structure and Basics

Open `src`. The `main.jsx` file renders our React code. Clear the starter styles from `index.css` and `App.css` so we can use our own. Replace `App.jsx` with this little test component.

```jsx
import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="App">
      <h1>Hello Calendar</h1>
      <h2>Start editing to see some magic happen!</h2>
    </div>
  );
}
```

At line 1, we import React into our file. Similarly, at line 2, we import the CSS file. We also need to export our `App` component so that the `main.jsx` file can have an access to it and render it. Therefore, we write our function beginning with `export default`.

Also, this is a React component, so the function will always return jsx code.

![the image showing jsx vs html](https://cdn.hackclub.com/01a28fef-daac-7a8b-bd2b-2553c57bb8ab/0image.png)

**What is jsx?** All the code from line 6 to 9 is known as jsx. It is pretty much similar to HTML but there are few differences which we'll see as we go along.

![Image of jsx in the code](https://cdn.hackclub.com/01a28fef-dcde-75f5-9e03-58f9803e567d/0image.png)

You'll see that instead of using `class` in our `<div>` tag, we are using `className`, this is one of the difference between jsx and HTML. Whenever we add class to our element in React, we'll use `className` instead of `class`.

This is pretty much about the `App.jsx` file as well as some React.

Make a folder called `components` inside `src`. Create `components.css` there and give the calendar a little styling so you can focus on React. Change these colors to your own favorites!

```css
body { margin: 0; background: #f1f5f9; font: 1.25rem system-ui; }
.container, .buttons { display: flex; justify-content: center; }
.main { margin-top: 10vh; width: 16rem; background: white; text-align: center; }
.month { background: tomato; color: white; margin: 0; padding: 1rem; }
.date { font-size: 4rem; font-weight: bold; margin: 0; }
.buttons { gap: 1rem; margin-top: 1rem; }
button { cursor: pointer; display: flex; align-items: center; padding: 0.5rem; }
```

![React Components Visual](https://cdn.hackclub.com/01a28fef-df5f-7b44-bf61-2408ef574c1e/0image.png)

[**What are Components?**](https://react.dev/learn/your-first-component)

### 2) Writing The Components

#### 1) CalendarUI Component

Create `src/components/CalendarUI.jsx` in your editor.

**Note:** For naming filenames in React, we use the `TitleCase` convention.

![5 main steps in writing React](https://cdn.hackclub.com/01a28fef-e24b-7534-ae87-949bee240782/0image.png)

Next, open the file which you just created and let's write our first React code.

We'll first import `React` and `components.css` in this manner:
```jsx
import React from 'react';
import './components.css';
```

**Note:** The `./` on line 2 means that the file which we are importing is in the same directory.

Next, we'll create a functional component. You can create it the normal way or by following the ES6 syntax. Here's how you'll do it either way.

```jsx
function CalendarUI() {
  return null
}
```

OR

```jsx
const CalendarUI = () => {
  return null
}
```

Use any syntax you like or feel that it is suitable/easier for you to understand.

Now we will return JSX from our component. React expects one expression after `return`, so put neighboring elements inside a single parent. We’ll use a `div` here and try a fragment later.

**This is wrong:**
```jsx
return(
  <h1>Hello world</h1>
  <h1>Lol</h1>
  <h1>Hi!!</h1>
)
```

**This is the correct way:**
```jsx
return(
  <div>
    <h1>Hello world</h1>
    <h1>Lol</h1>
    <h1>Hi!!</h1>
  </div>
  // Don't write anything outside the parent element.
)
```

Replace `return null` with `return (...)` and put the following JSX inside the parentheses.

```jsx
<div className="container">
  <div className="main">
    <p className="month"></p>
    <p className="day"></p>
    <p className="date"></p>
    <p className="year"></p>
  </div>
</div>
```

We won't see anything on our page yet, because our `<p>` tags are empty. By looking at the `className` you might have understood what will come there. Let's hardcode today's date in it and look at the page in the browser!

Wait what? Still nothing? That's because we haven't exported our component yet, so nothing else can use it.

It is a common mistake to forget this step while writing React, so if you ever feel your code isn't working fine, check your imports and exports first!

At the very end of our file, we'll export the component.
```jsx
export default CalendarUI;
```

Your code so far:
```jsx
import React from 'react';
import './components.css';

const CalendarUI = () => {
  return(
    <div className="container">
      <div className="main">
        <p className="month">October</p>
        <p className="day">Sunday</p>
        <p className="date">18</p>
        <p className="year">2020</p>
      </div>
    </div>
  )
}

export default CalendarUI;
```

We can also export it without the `default` keyword but for the scope of this workshop, we'll use the `default` keyword. Now we also need to import it somewhere so that it is rendered. Can you guess where will we import it? Yes! It's the `App.jsx` file.

[Difference between `export` and `export default`](https://react.dev/learn/importing-and-exporting-components).

Navigate to your `App.jsx` file and let's import it.
```jsx
import React from "react";
import "./App.css";
// Below all your imports add a new line to import our new component.
import CalendarUI from "./components/CalendarUI";
```
We'll first write the name of the component we want to import and then we specify its filepath which is, in our case, `./components/CalendarUI`.

Then, we treat our component just as an HTML tag and we'll write it in the `return null` of our `App` component.

```jsx
return (
  <div className="App">
    <CalendarUI />
  </div>
);
```

Now if you look at the page, you'll be amazed to see that we have correctly written our React code!

![Preview of our code](https://cdn.hackclub.com/01a28fef-e4ac-7b63-85ea-9ad047464245/0image.png)

But, we have hardcoded our date, right? Let's fix that now.

#### 2) Fixing The Hardcode

In our CalendarUI component, we'll now use a hook called as `useState()`. It is an efficient way of managing our data by storing them in states and rendering it in our component. (You can do many more things with the state).

![A fancy image of useState](https://cdn.hackclub.com/01a28fef-b108-70bb-9fb7-07621d4035a4/0image.png)

First, we'll import it from `react`. So we'll change the first line as:

```js
import React, { useState } from 'react';
```

**Note:** The `useState()` was not exported as `default`. That is why, we import it surrounded by curly braces.

Now inside our component, just above the `return` statement, we'll create the state.

```js
const [today, setToday] = useState(new Date());
```

Explanation: we define the 2 variables using the array destructuring syntax. The first variable (`today`) stores the default state and the second variable (`setToday`) helps in changing the value of the default state.

Next, we call the `useState()` and it takes in a value which will be the default state. So, we stored the today's date.

**Note:** It is also a convention to use the word `set` for the 2 variable which basically helps in changing the state.

Learn more about [React `useState`](https://react.dev/reference/react/useState).

Now, we can extract the year, month etc from our state and store them in other variables. We'll write these variable below the `useState()` and above the `return null`.

```js
const year = today.getFullYear();
const month = today.toLocaleString(undefined, { month: "long" });
const day = today.toLocaleString(undefined, { weekday: "long" });
const date = today.getDate();
```

Explanation: the `getFullYear()` method will give us the current year and the `getDate()` will also give us the current date.

But for month and day, if we use `getMonth()` and `getDay()` it returns the value in numbers. So if we want to get them in words, we need to use something called `toLocaleString()` which takes in our locale as the first parameter and an object with the value we want to return with its type. So, we pass `undefined` to use the browser’s locale and then we return the `month` and the `weekday` as `long`.

![toLocaleString's better and visual example](https://cdn.hackclub.com/01a28fef-e747-7a1e-8df1-364bb78ae2fd/0image.png)

**Note:** This is nothing React specific but it is how we would have done in JavaScript.

Learn more about [`toLocaleString()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toLocaleString).

Now, instead of hardcoding our values inside of our `<p>` tag, we can pass these variables inside the `<p>` tag.

Here comes the best thing about React.

Remember how we used to pass JavaScript variables inside HTML?

![Way of doing it in JavaScript](https://cdn.hackclub.com/01a28fef-e9cd-76e2-a272-140259f6818d/0image.png)

This is one of the way of doing it in plain JavaScript. But surprisingly, React can do this job better! Here's how:

```jsx
<div className="container">
  <div className="main">
    <p className="month">{month}</p>
    <p className="day">{day}</p>
    <p className="date">{date}</p>
    <p className="year">{year}</p>
  </div>
</div>
```

We just pass the variable name in curly braces and we are done! Now if we look at the page, we see the same thing but this time, we didn't hardcode it.
<details>
<summary>Our code so far:</summary>

```jsx
import React, { useState } from "react";
import "./components.css";

const CalendarUI = () => {
  const [today, setToday] = useState(new Date());

  const year = today.getFullYear();
  const month = today.toLocaleString(undefined, { month: "long" });
  const day = today.toLocaleString(undefined, { weekday: "long" });
  const date = today.getDate();

  return (
    <div className="container">
      <div className="main">
        <p className="month">{month}</p>
        <p className="day">{day}</p>
        <p className="date">{date}</p>
        <p className="year">{year}</p>
      </div>
    </div>
	);
};

export default CalendarUI;
```
</details>

We have successfully built a basic UI using React. Now let's learn how to manipulate states in React. If you saw the demo at the beginning of the workshop, we were able to navigate back and forth dates. This was done using state manipulation. If the state gets changed, the components are re-rendered and thereby show the new state. Let's start implementing this.

![Yesss](https://cdn.hackclub.com/01a2b495-56cf-79e3-9c87-7fbf43935412/giphy.gif)

#### 3) ChangeDate Component

In our components file, let's create another component named `ChangeDate.jsx`. Try to fill out that file with the basic boilerplate code by referring the 5 steps of writing React.

You should have something like this in your `ChangeDate.jsx` file.

```jsx
import React from "react";
import './components.css'

const ChangeDate = () => {
  return (
    <div></div>
  );
};


export default ChangeDate;
```

Also, give the `<div>` tags a `className` of `buttons`.

Now states are limited to that component itself. So we can't access our `today` state which is in `CalendarUI` component in our `ChangeDate` component.

So we'll need to pass that state in the form of `props` to our `ChangeDate` component. But for that, `ChangeDate` component needs to be the child component of `CalendarUI`. Confused? You'll understand it better once you write the code.

![Helpful image of props](https://cdn.hackclub.com/01a28fef-ebdf-7684-aa01-f048afd232ae/0image.png)

Import `ChangeDate` inside `CalendarUI.jsx`. Here’s an example of a mistake to watch for. Can you spot the two sibling elements in the return statement?

```jsx
import React, { useState } from "react";
import "./components.css";
import ChangeDate from "./ChangeDate.jsx"; // IMPORT THE COMPONENT

const CalendarUI = () => {
  const [today, setToday] = useState(new Date());

  const year = today.getFullYear();
  const month = today.toLocaleString(undefined, { month: "long" });
  const day = today.toLocaleString(undefined, { weekday: "long" });
  const date = today.getDate();

  return (
      <div className="container">
        <div className="main">
          <p className="month">{month}</p>
          <p className="day">{day}</p>
          <p className="date">{date}</p>
          <p className="year">{year}</p>
        </div>
      </div>
      <ChangeDate /> {/* RENDER THE COMPONENT */}
  );
};
```
But now, the browser will be badly yelling at you!!

![Rare footage of browser yelling at me](https://cdn.hackclub.com/01a28fef-ee32-70b3-880e-162aa00bb5f3/0image.png)

That is because we are rendering the `<ChangeDate />` outside the parent element. But here, we can't take it in because it will become a flex child (the `container` className is set to `display: flex`) and will be displayed weirdly on the browser.

Here comes something called `fragments`. If we add an empty tag as a parent element, we won't get errors anymore! Fragments let you group a list of children without adding extra nodes to the DOM.

If you are confused, here's how we'll do it.

```jsx
return (
  <> {/* Fragments opening tag */}
    <div className="container">
      <div className="main">
        <p className="month">{month}</p>
        <p className="day">{day}</p>
        <p className="date">{date}</p>
        <p className="year">{year}</p>
      </div>
    </div>
    <ChangeDate />
  </>
);
```

Now, as the component has a parent element, we won't get the errors anymore!

Learn more about [React fragments](https://react.dev/reference/react/Fragment).

Let's see how to pass our state as `props` to `<ChangeDate />`.

We'll first name the `prop` and then pass a value to the `prop`.

```jsx
<ChangeDate state={today} setter={setToday} />
```

Here, we name our first prop as `state` and then pass the value as `today`. Similarly, we name the second prop as `setter` and then pass it the `setToday` function.

Learn more about [passing states as props to children](https://www.youtube.com/watch?v=5Xew--ycx0o).

And now it is possible to manipulate the state from the `ChangeDate` component as it has access to those values. Let's move back to `ChangeDate.jsx` as we will also need to receive those props. This is done by adding their names as parameters in curly braces to our functional component.

```jsx
const ChangeDate = ({state, setter}) => {
  return (
    <div className="buttons"></div>
  );
};
```

In this way, we have received our props from the parent component and now we can use it in our component. Now we'll add 3 buttons to navigate back and forth as well as reset back to today.

We are going to use some SVGs taken from [Heroicons](https://heroicons.com). Replace `ChangeDate.jsx` with this version to add the icons.

```jsx
import React from "react";

const ChangeDate = ({state, setter}) => {

  return (
    <div className="buttons">
      <button aria-label="Previous day" className="prev">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32px"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"/>
        </svg>
      </button>
      <button className="reset">
        TODAY
      </button>
      <button aria-label="Next day" className="next">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          width="32px"
          viewBox="0 0 24 24"
          stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"/>
        </svg>
      </button>
    </div>
	);
};


export default ChangeDate;
```

We have basically taken 2 SVGs from [Heroicons](https://heroicons.com) and inserted them to our button.

**NOTE:** We can remove the `import` for styles from this file as it is a children of `CalendarUI` so it will eventually get the styles.

This is what your page looks like now.

![Preview Image](https://cdn.hackclub.com/01a28fef-f07a-7e1c-83c5-4571deb88900/0image.png)

We have our UI totally set up. Now we'll implement 3 functions to go back, forth and also to get back to the current date.

Inside the `ChangeDate` component and just above the return statement, let's create a function named `previousDate`. Now we'll need to subtract 1 from the current date to get the previous date. Here's how we'll accomplish this task.

```jsx
function previousDate() {
  const copy = new Date(state);
  copy.setDate(copy.getDate() - 1);
  setter(copy);
}
```

`setDate` changes the object it runs on. [React treats state as a snapshot](https://react.dev/learn/updating-objects-in-state), so first make a copy, move that copy back one day and pass it to `setter`. JavaScript handles month boundaries. Moving back one day from March 1 gives you the last day of February.

**Challenge:** Create a similar function `nextDate` which will set the date to `today + 1`.

And lastly, we'll create a `resetDate` function which will simply reset the date back to its original value.

```jsx
function resetDate() {
  setter(new Date());
}
```

Here's the code for all our 3 functions:

```jsx
function previousDate() {
  const copy = new Date(state);
  copy.setDate(copy.getDate() - 1);
  setter(copy);
}

function nextDate() {
  const copy = new Date(state);
  copy.setDate(copy.getDate() + 1);
  setter(copy);
}

function resetDate() {
  setter(new Date());
}
```

**NOTE:** We are using the name `state` instead of using the actual name of our state which is `today`. This is because, we previously passed the `today` state with the name of `state` to this component. You can change it to any name you like.

Finally, for our buttons to work, we need to link those functions to the button. So to do that, we'll add an `onClick` attribute to the button exactly as we did in HTML by adding `onclick` to our buttons. But there are a few differences. Let's take a look.

1. The `onclick` is lowercase in HTML but camelcase (`onClick`) in React.

2. We call the function in quotations in `onclick` in HTML. In React, we need to pass the name of the function in curly braces but not call it.

Here's a better example:

**HTML:**
```html
<button onclick="functionName()">BUTTON</button>
```

**React:**
```jsx
<button onClick={functionName}>BUTTON</button>
```

Now that you know how to implement `onClick` in React, try to do this on your own!

**Challenge:** Pass the `onClick` attribute to the buttons with appropriate functions.

<details>
<summary>Here's the full final code.</summary>

```jsx title="src/App.jsx"
import CalendarUI from "./components/CalendarUI";

export default function App() {
  return <CalendarUI />;
}
```

```jsx title="src/components/CalendarUI.jsx"
import { useState } from "react";
import "./components.css";
import ChangeDate from "./ChangeDate";

export default function CalendarUI() {
  const [today, setToday] = useState(new Date());
  const year = today.getFullYear();
  const month = today.toLocaleString(undefined, { month: "long" });
  const day = today.toLocaleString(undefined, { weekday: "long" });
  const date = today.getDate();

  return (
    <>
      <div className="container">
        <div className="main">
          <p className="month">{month}</p>
          <p className="day">{day}</p>
          <p className="date">{date}</p>
          <p className="year">{year}</p>
        </div>
      </div>
      <ChangeDate state={today} setter={setToday} />
    </>
  );
}
```

```jsx title="src/components/ChangeDate.jsx"
import React from "react";

const ChangeDate = ({ state, setter }) => {
  function previousDate() {
    const copy = new Date(state);
    copy.setDate(copy.getDate() - 1);
    setter(copy);
  }

  function nextDate() {
    const copy = new Date(state);
    copy.setDate(copy.getDate() + 1);
    setter(copy);
  }

  function resetDate() {
    setter(new Date());
  }

  return (
    <div className="buttons">
      <button onClick={previousDate} aria-label="Previous day" className="prev">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32px"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <button onClick={resetDate} className="reset">
        TODAY
      </button>
      <button onClick={nextDate} aria-label="Next day" className="next">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          width="32px"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </div>
  );
};

export default ChangeDate;

```

</details>

Yay! I'm happy to say that this is the end of our workshop! Yes, we have completed building our React Calendar!

![Final Product](https://cdn.hackclub.com/01a28fef-f2a6-7688-af41-de36c40e2e70/0final_product.gif)

## Part 4: The End

Try going past the end of a month and back again. The month and weekday should update along with the number. Click **TODAY** to jump back.

Now it is up to you! Do crazy things with this project!

Here are some useful resources for you!

1. [ReactJS Documentation](https://react.dev/)

2. [React Hooks](https://react.dev/reference/react/hooks)

3. [JavaScript Date Method](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)

Here are some tasks for you!

1. Try to add the current time below the calendar.

2. Make the calendar look like a stack of cards.  
Check this [Example](https://codepen.io/jpod/pen/KJaFc) to get an idea.

3. Play around with the CSS! (changing the display, fonts, animations etc)

4. Try to make it isometric using CSS 3d Transforms.  
Check this [Example](https://codepen.io/daniel-snows/pen/awvVoM) to get an idea.

5. Try to add options for displaying the calendar in a month view and week view!

6. Even the [`Date`](https://www.tutorialspoint.com/javascript/javascript_date_object.htm) object has so many features that you can play around with!

7. Finally, React is a whole different universe, play around with your newly learnt skills!
