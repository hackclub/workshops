---
title: "Stopwatch"
description: "Build a simple stopwatch with HTML, CSS, & JavaScript."
type: workshop
authors:
  - { name: "faisalsayed10", github: "faisalsayed10" }
source: "https://workshops.hackclub.com/stopwatch/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Web apps"
languages: ["JavaScript", "HTML"]
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/019e030c-274a-7d90-b0f6-7f7bcde68e32/unknown__1___1_.png"
imported: true
last_checked: "2026-12-27"
changed: improved
---

I bet you have used a stopwatch many times be it racing or just for fun! Have you wondered how cool would it be if we built our own stopwatch? Well today, we will together build a simple but sweet stopwatch!

![Stopwatch](https://cdn.hackclub.com/01a28ff1-a43c-7b71-abcf-4df0a8669460/0image.png)

## Part 1: Prerequisites

You should have a beginner understanding of:

- HTML
- CSS
- JavaScript

## Part 2: Setup

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

### 1) Starter Code

Replace what's in `index.html` and `style.css` with these:

```html title="index.html"
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>Stopwatch</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
  </head>
  <body>
    <div class="container">
      <h1>STOPWATCH</h1>
    </div>
    <script src="script.js"></script>
  </body>
</html>
```

```css title="style.css"
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: sans-serif;
  color: white;
  background: linear-gradient(120deg, #338eda, #33d6a6);
}

.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}

.main {
  padding: 20px 40px 40px;
  border-radius: 12px;
  text-align: center;
  background: rgba(0, 0, 0, 0.25);
}

.time {
  margin: 20px 0;
  font-family: monospace;
  font-size: min(4rem, 10vw);
}

button {
  padding: 10px min(20px, 3vw);
  border: none;
  border-radius: 99px;
  font-size: 1rem;
  cursor: pointer;
}
```

`index.html` has a `container` div with an `<h1>` tag inside it. All the styles are written for you in `style.css`, but change any you like!

## Part 3: Building the project

### 2) HTML

We need to add some more HTML lines to build our stopwatch. We will write all our HTML code inside the `container` div. Define a `<div>` tag with a class of `main` below the `<h1>` tag.

```html
<h1>STOPWATCH</h1>
<div class="main"></div>
```

Inside the `main` div, we will add a `<p>` tag with a class of `time` and separate `<span>` tags for minutes, seconds and hundredths of a second. Confusing? You'll get it in a minute.

```html
<p class="time">
  <span class="minutes">00</span>:<span class="seconds">00</span>:<span class="hundredths">00</span>
</p>
```

Save, and you'll see that we have built a basic layout for our stopwatch!

![Basic Layout](https://cdn.hackclub.com/01a28ff1-a8e9-73bc-87b4-6e6330b35adb/0image.png)

Next, we will add some buttons for the functioning of our stopwatch. Create a `<div>` tag below our `<p>` tag and add 3 buttons inside it with the text and the class of `start`, `stop` and `reset` respectively.

```html
<div>
  <button class="start">START</button>
  <button class="stop">STOP</button>
  <button class="reset">RESET</button>
</div>
```

<details>
<summary>This is our code so far:</summary>

```html
<body>
  <div class="container">
    <h1>STOPWATCH</h1>
    <div class="main">
      <p class="time">
        <span class="minutes">00</span>:<span class="seconds">00</span>:<span class="hundredths">00</span>
      </p>
      <div>
        <button class="start">START</button>
        <button class="stop">STOP</button>
        <button class="reset">RESET</button>
      </div>
    </div>
  </div>
  <script src="script.js"></script>
</body>
```

</details>

And this is what you'll see:

![Output after writing the HTML code](https://cdn.hackclub.com/01a28ff1-ab25-78c9-befc-7d7972af532d/0image.png)

Here's a fun fact! You just completed writing HTML!

As the `style.css` file was prewritten for you, we will now directly move on to the JavaScript.

### 3) JavaScript

Navigate to your `script.js` file and let's start writing JavaScript!

First we will link the hundredths, seconds and minutes in our HTML with some JavaScript variables.

```js
const hundredth = document.querySelector('.hundredths')
const sec = document.querySelector('.seconds')
const min = document.querySelector('.minutes')
```

Explanation: We define 3 variables `hundredth`, `sec` and `min` using `const` and set their value to the first element that matches a specified CSS class(s) in the document. In our case, those CSS selectors are `.hundredths` , `.seconds` , `.minutes` respectively.

Now, if you are wondering what is a `const` and what is a `querySelector()`, let me clear all your doubts!

Mainly, there are 3 ways of defining a variable in JavaScript.

1. `var`
2. `let`
3. `const`

We will ignore `var` for now as we won't use it. If we define a variable using `let`, then we can change its value anytime in the code afterwards. Meanwhile, a `const` (“constant”)’s value always remains constant and cannot be changed—if you try to change it, JavaScript will show you an error in the console.

**What is querySelector()?** The querySelector() method returns the first element that matches a specified CSS class(s) in the document.

Learn more about [query selector](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector).
Learn more about the [types of variables](https://www.freecodecamp.org/news/var-let-and-const-whats-the-difference/).

Moving ahead, we'll define 4 more variables but this time, using `let`

```js
let hundredthNum = 0
let secNum = 0
let minNum = 0
let INTERVAL
```

Explanation: We'll increment the `hundredthNum`, `secNum` and `minNum` variables and display it on the screen when the user starts the stopwatch. The `INTERVAL` variable will be used to clear or set the intervals.

Next up, we'll define few functions each for incrementing hundredths, seconds and minutes and we will add them to our HTML.

```js
function hundredths() {
  hundredthNum++
  hundredth.innerHTML = hundredthNum
}

function seconds() {
  secNum++
  sec.innerHTML = secNum
}

function minutes() {
  minNum++
  min.innerHTML = minNum
}
```

Now these functions need to be called when someone presses the START button. For this, we'll also create a `start()` function.

```js
function start() {
  clearInterval(INTERVAL)
  INTERVAL = setInterval(() => {
    hundredths()
  }, 10)
}
```

Explanation: In the `start()` function, we use the `setInterval` and `clearInterval` functions to run our stopwatch. But first of all, we'll clear the old interval, if any, before setting a new one, so that pressing START twice doesn't make the stopwatch run twice as fast. We defined the `INTERVAL` variable for this purpose.

After we clear the previous interval, we set a new interval of 10 milliseconds and call the `hundredths()` function every 10 milliseconds.

**NOTE:** 1 second = 1000 milliseconds, so 10 milliseconds is 0.01 seconds, or one hundredth of a second. That's why `hundredthNum` will count up to 100 before it makes a whole second.

Now, the `setInterval` function's syntax looks a bit weird, right? Let's break it down.

```js
setInterval(func, intervalTime)
```

`setInterval` takes in a function and an interval time in **milliseconds**. It asks the browser to call the function every `intervalTime` milliseconds. So using that syntax, we pass it an arrow function (=>) which calls the `hundredths()` function every 10 milliseconds.

Learn more about [`setInterval()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval).

Your code so far:

```js
const hundredth = document.querySelector('.hundredths')
const sec = document.querySelector('.seconds')
const min = document.querySelector('.minutes')

let hundredthNum = 0
let secNum = 0
let minNum = 0
let INTERVAL

function hundredths() {
  hundredthNum++
  hundredth.innerHTML = hundredthNum
}

function seconds() {
  secNum++
  sec.innerHTML = secNum
}

function minutes() {
  minNum++
  min.innerHTML = minNum
}

function start() {
  clearInterval(INTERVAL)
  INTERVAL = setInterval(() => {
    hundredths()
  }, 10)
}
```

Now if you save and then press the `start` button, nothing happens because we haven't called that function.

For this, we will go back to our `index.html` file. We will add an `onclick` attribute to our buttons and we will call our functions.

```html
<button onclick="start()" class="start">START</button>
<button onclick="pauseTimer()" class="stop">STOP</button>
<button onclick="reset()" class="reset">RESET</button>
```

Explanation: Although we haven't defined the `pauseTimer()` and the `reset()` function, we will still add them to `onclick` here and we'll define them later.

Now clicking START calls `start()`!

Let's go back to our JavaScript file and test it out!

![Test](https://cdn.hackclub.com/01a28ff1-ad8f-7956-b260-5532e715d29d/01.gif)

Hmm... It works, but not as expected. There are 2 flaws.

1. If you notice closely, it doesn't show as '01' '02' etc. but it shows as '1' '2' etc. Now this looks really bad.
2. Hundredths keep on increasing and even above 100 but the seconds never increase.

Let's fix them up.

Inside our `hundredths()` function, we'll write some `if-else` statements. First, if `hundredthNum` has reached 100, a whole second has passed, so we'll set it back to 0 and call the `seconds()` function. Then, if it is less than 10, we'll put a `0` in front of it. The reset has to come before we update the screen, so that the display goes from 99 to 00.

Your `hundredths()` function will look like this:

```js
function hundredths() {
  hundredthNum++
  if (hundredthNum == 100) {
    hundredthNum = 0
    seconds()
  }

  if (hundredthNum < 10) {
    hundredth.innerHTML = '0' + hundredthNum
  } else {
    hundredth.innerHTML = hundredthNum
  }
}
```

Similarly, we'll do this for the seconds and minutes too!

**Challenge:** Try to implement the `if-else` statements inside the `seconds()` and `minutes()` function.
**Hints:**

1. When the seconds reach 60, set them back to 0 and call the `minutes()` function.
2. Minutes don't need to be checked whether they exceed or not because hours are absent in our stopwatch.

<details>
<summary>Here's the answer:</summary>

```js
function hundredths() {
  hundredthNum++
  if (hundredthNum == 100) {
    hundredthNum = 0
    seconds()
  }

  if (hundredthNum < 10) {
    hundredth.innerHTML = '0' + hundredthNum
  } else {
    hundredth.innerHTML = hundredthNum
  }
}

function seconds() {
  secNum++
  if (secNum == 60) {
    secNum = 0
    minutes()
  }

  if (secNum < 10) {
    sec.innerHTML = '0' + secNum
  } else {
    sec.innerHTML = secNum
  }
}

function minutes() {
  minNum++
  if (minNum < 10) {
    min.innerHTML = '0' + minNum
  } else {
    min.innerHTML = minNum
  }
}
```

</details>

Save and press START. Check that `00:00:99` rolls over to `00:01:00` and `00:59:99` rolls over to `01:00:00`. A fast display can skip a frame, so try those values in the debugger if you want to see each step.

Now, we have only 2 last functions to implement and we are done! They are the `pauseTimer()` function and the `reset()` function.

The `pauseTimer()` function is pretty much a one-line code. You can write it in 2 different ways as you like.

Either in this way:

```js
function pauseTimer() {
  clearInterval(INTERVAL)
}
```

Or:

```js
const pauseTimer = () => clearInterval(INTERVAL)
```

We just have to clear the interval and our stopwatch will stop! Also both the functions work exactly the same!

**NOTE:** Only write any 1 of the above 2 functions.

For resetting the stopwatch, we'll implement the `reset()` function which will:

1. Clear all the intervals.
2. Set all the variables to 0.
3. Set the `innerHTML` to "00".

```js
function reset() {
  clearInterval(INTERVAL)
  hundredthNum = 0
  secNum = 0
  minNum = 0
  hundredth.innerHTML = '00'
  sec.innerHTML = '00'
  min.innerHTML = '00'
}
```

After we are done implementing these 2 functions, I'm happy to say that you have actually completed building the stopwatch!

<details>
<summary>Here's the final JavaScript code:</summary>

```js
const hundredth = document.querySelector('.hundredths')
const sec = document.querySelector('.seconds')
const min = document.querySelector('.minutes')

let hundredthNum = 0
let secNum = 0
let minNum = 0
let INTERVAL

function hundredths() {
  hundredthNum++
  if (hundredthNum == 100) {
    hundredthNum = 0
    seconds()
  }

  if (hundredthNum < 10) {
    hundredth.innerHTML = '0' + hundredthNum
  } else {
    hundredth.innerHTML = hundredthNum
  }
}

function seconds() {
  secNum++
  if (secNum == 60) {
    secNum = 0
    minutes()
  }

  if (secNum < 10) {
    sec.innerHTML = '0' + secNum
  } else {
    sec.innerHTML = secNum
  }
}

function minutes() {
  minNum++
  if (minNum < 10) {
    min.innerHTML = '0' + minNum
  } else {
    min.innerHTML = minNum
  }
}

function start() {
  clearInterval(INTERVAL)
  INTERVAL = setInterval(() => {
    hundredths()
  }, 10)
}

function pauseTimer() {
  clearInterval(INTERVAL)
}

function reset() {
  clearInterval(INTERVAL)
  hundredthNum = 0
  secNum = 0
  minNum = 0
  hundredth.innerHTML = '00'
  sec.innerHTML = '00'
  min.innerHTML = '00'
}
```

</details>

Here's the final output:

![Final Output GIF](https://cdn.hackclub.com/01a28ff1-affd-7acd-92f3-ba65fde8502e/0final-output.gif)

## Part 4: The End

One thing to know about counting ticks is that `setInterval` isn't exact. Browsers often run it late, especially in a background tab. Time ten seconds, switch tabs for a while, then compare the result with a real clock.

### Keep time even when updates run late

To improve the stopwatch, keep the three `querySelector` lines at the top of `script.js` and replace everything below them with this version. [`performance.now()`](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now) tells us the time in milliseconds. We subtract the start time to find how long this run has lasted, then add the time from previous runs. The interval just refreshes the display.

```js
let elapsed = 0
let startedAt = 0
let timer = null

function display(ms) {
  const ticks = Math.floor(ms / 10)
  hundredth.textContent = String(ticks % 100).padStart(2, '0')
  sec.textContent = String(Math.floor(ticks / 100) % 60).padStart(2, '0')
  min.textContent = String(Math.floor(ticks / 6000)).padStart(2, '0')
}

function start() {
  if (timer !== null) return
  startedAt = performance.now()
  timer = setInterval(() => display(elapsed + (performance.now() - startedAt)), 10)
}

function pauseTimer() {
  if (timer === null) return
  clearInterval(timer)
  timer = null
  elapsed += performance.now() - startedAt
  display(elapsed)
}

function reset() {
  pauseTimer()
  elapsed = 0
  display(0)
}
```

The remainder operator `%` wraps the hundredths every 100 ticks and the seconds every 60 seconds. Try START twice, STOP, then START again. It should resume without speeding up. RESET should stop the clock and show `00:00:00`.

If you built this on StackBlitz, sign in to save this wonderful piece of creation!

Here are some things which you can do:

1. Try adding hours in our stopwatch.
2. Try to change the START button to display RESUME whenever someone clicks STOP.
3. Display elapsed milliseconds with three digits using `Math.floor(ms) % 1000` in `display`.
4. Try adding laps in our stopwatch which will get displayed when someone clicks STOP.

[Put your page online](/docs/place-to-code/#put-your-page-online) and share the link with a friend. Ask them to time the same event with another stopwatch and compare the results.
