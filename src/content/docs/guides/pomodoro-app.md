---
title: "Pomodoro App"
description: "Build a timer that alternates between focus sessions and breaks, with your own task list."
type: workshop
authors:
  - { name: "Hack Club", github: "hackclub" }
source: "https://workshops.hackclub.com/pomodoro_app/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML", "CSS"]
difficulty: beginner
time: "45 minutes"
imported: true
last_checked: "2026-12-19"
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a28fee-8bd6-7dc7-9948-a352e0541c75/0pomodoro_pic.png"
---

## Introduction
I'm sure you've used a timer before, whether for work or just for fun! Have you ever thought about how awesome it would be to create our own Pomodoro App? Well, today, we're going to make a simple yet helpful Pomodoro App!

![pomodoro pic](https://cdn.hackclub.com/01a28fee-8bd6-7dc7-9948-a352e0541c75/0pomodoro_pic.png)

You should have a beginner understanding of:

- HTML
- CSS
- JavaScript

[Live demo](/demos/pomodoro-app/) · [Final code](https://github.com/hackclub/workshops/tree/main/examples/pomodoro-app/final)

## Building the Project

### 1. Create the files

Make a new folder and open it in your editor. Add three empty files named `index.html`, `style.css` and `app.js`. We’ll write all three here. Open `index.html` in a browser and refresh after saving each change.

### 2. HTML
Start a container in `index.html`. We’ll put the timer below the heading and add controls inside the container. The full HTML follows these short examples.

```html
<div class="container">
<h1>Pomodoro App</h1>
<div class="timer">
  <span id="time">25:00</span>
</div>
</div>
```
Inside the container `div`, we will add some buttons for the functioning of our Pomodoro App. Create a `<div>` tag below our timer div and add 3 buttons inside it with the text and the IDs of start, stop, and reset respectively.

```html
<div class="controls">
  <button id="start">Start</button>
  <button id="stop">Stop</button>
  <button id="reset">Reset</button>
</div>
```
Next, we will add some settings inputs to allow users to customize the work and break durations. Create a `<div>` tag below our controls div and add two input fields with labels for work and break durations.
``` html
 <div class="settings">
  <label for="work-duration">Work Duration (minutes):</label>
  <input type="number" id="work-duration" value="25" min="1">
  <label for="break-duration">Break Duration (minutes):</label>
  <input type="number" id="break-duration" value="5" min="1">
</div>
```
Lastly, we will add a section for tasks. Create a `<div>` tag below our settings div and add an input field for new tasks, a button to add tasks, and an unordered list to display the tasks.

```html
<div class="tasks">
  <h2>Tasks</h2>
  <input type="text" id="new-task" placeholder="Add a new task">
  <button id="add-task">Add Task</button>
  <ul id="task-list"></ul>
</div>
```
Here is our complete HTML code so far:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pomodoro App</title>
  <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;700&family=Roboto:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div class="container">
    <h1>Pomodoro Timer</h1>
    <div class="timer">
      <span id="time">25:00</span>
    </div>
    <div class="controls">
      <button id="start">Start</button>
      <button id="stop">Stop</button>
      <button id="reset">Reset</button>
    </div>
    <div class="settings">
      <label for="work-duration">Work Duration (minutes):</label>
      <input type="number" id="work-duration" value="25" min="1">
      <label for="break-duration">Break Duration (minutes):</label>
      <input type="number" id="break-duration" value="5" min="1">
    </div>
    <div class="tasks">
      <h2>Tasks</h2>
      <input type="text" id="new-task" placeholder="Add a new task">
      <button id="add-task">Add Task</button>
      <ul id="task-list"></ul>
    </div>
  </div>
  <script src="app.js"></script>
</body>
</html>
```
### 3. CSS
Here is `style.css` for our `index.html`

```css
:root{
    --primary-font: 'Open Sans', sans-serif;
    --background: linear-gradient(
        45deg,
        #cad2c5, 
        #84a98c 33%,
        #52796f 66%,
        #2f3e46 100% 
    );
    --button-color:#84a98c;
    --button-hover-color:#52796f;
    --secondary-color:#2f3e46;
}

body {
    font-family: var(--primary-font);
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
    background: var(--background);
    color: var(--secondary-color);
    
}

.container {
    text-align: center;
    background: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    width: 300px;
}

h1 {
    font-family: 'Roboto', sans-serif;
    font-size: 2em;
    margin-bottom: 20px;
}

.timer {
    font-size: 3em;
    margin-bottom: 20px;
}

.controls button, .tasks button {
    font-family: 'Roboto', sans-serif;
    margin: 5px;
    padding: 10px 20px;
    border: none;
    background-color: var(--button-color);
    color: white;
    border-radius: 5px;
    cursor: pointer;
}

.controls button:hover, .tasks button:hover {
    background-color: var(--button-hover-color);
}

.settings, .tasks {
    margin-top: 20px;
}

.settings label {
    display: block;
    margin-bottom: 5px;
}

.settings input {
    margin-bottom: 10px;
    padding: 5px;
    width: 100%;
    box-sizing: border-box;
}

.tasks input {
    padding: 5px;
    width: 70%;
    box-sizing: border-box;
}

.tasks button {
    padding: 5px;
}

.tasks ul {
    list-style-type: none;
    padding: 0;
}

.tasks li {
    background: #e0e0e0;
    margin: 5px 0;
    padding: 10px;
    border-radius: 5px;
}
```

### 4. JavaScript
Navigate to your `app.js` file and let's start writing JavaScript!
First, we will link the timer elements and buttons in our HTML with JavaScript variables.
``` js
const timeDisplay = document.getElementById('time');
const startButton = document.getElementById('start');
const stopButton = document.getElementById('stop');
const resetButton = document.getElementById('reset');
const workInput = document.getElementById('work-duration');
const breakInput = document.getElementById('break-duration');
const addTaskButton = document.getElementById('add-task');
const newTaskInput = document.getElementById('new-task');
const taskList = document.getElementById('task-list');
```

The settings are in minutes. Multiplying by 60 gives us seconds, so each tick can subtract one. `isWorkTime` tells us which duration to use when a session ends.

``` js
let timer;
let isRunning = false;
let workDuration = 25 * 60;
let breakDuration = 5 * 60;
let timeRemaining = workDuration;
let isWorkTime = true;
```
`setInterval` calls `updateTimer` about once per second. We keep its ID in `timer` so Stop can cancel it. Checking `isRunning` first prevents a second click from starting another interval.

``` js
function startTimer() {
  if (!isRunning) {
    timer = setInterval(updateTimer, 1000);
    isRunning = true;
  }
}
```
Similarly, we will define functions to stop and reset the timer.

```js
function stopTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  timeRemaining = isWorkTime ? workDuration : breakDuration;
  updateDisplay();
}
```
Each tick subtracts one second. When the countdown reaches zero, flip `isWorkTime` and load the other duration. Update the display after both of those steps.

``` js
function updateTimer() {
  timeRemaining--;
  if (timeRemaining === 0) {
    isWorkTime = !isWorkTime;
    timeRemaining = isWorkTime ? workDuration : breakDuration;
    alert(isWorkTime ? 'Time to work!' : 'Take a break!');
  }
  updateDisplay();
}
```
To display 95 seconds as `1:35`, divide by 60 and round down for the minutes. The remainder (`% 60`) gives us the seconds. Add a leading zero for values below 10.

```js
function updateDisplay() {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  timeDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}
```
Add these handlers so changes to a duration update the matching phase. Only reset the displayed time if we’re in that phase and stopped, or editing the next break would interrupt a work session.

```js
function updateWorkDuration() {
  const minutes = Number(workInput.value);
  if (Number.isSafeInteger(minutes) && minutes >= 1) {
    workDuration = minutes * 60;
    if (isWorkTime && !isRunning) {
      timeRemaining = workDuration;
      updateDisplay();
    }
  }
}

function updateBreakDuration() {
  const minutes = Number(breakInput.value);
  if (Number.isSafeInteger(minutes) && minutes >= 1) {
    breakDuration = minutes * 60;
    if (!isWorkTime && !isRunning) {
      timeRemaining = breakDuration;
      updateDisplay();
    }
  }
}
```

Define `addTask` below before testing the listeners. It ignores blank tasks and uses `textContent` so the browser treats what you type as text.

Add event listeners to the buttons and duration fields.

```js
startButton.addEventListener('click', startTimer);
stopButton.addEventListener('click', stopTimer);
resetButton.addEventListener('click', resetTimer);
addTaskButton.addEventListener('click', addTask);
workInput.addEventListener('change', updateWorkDuration);
breakInput.addEventListener('change', updateBreakDuration);
```
To add tasks, we define the addTask function.

```js
function addTask() {
  const taskText = newTaskInput.value;
  if (taskText.trim() !== '') {
    const taskItem = document.createElement('li');
    taskItem.textContent = taskText;
    taskList.appendChild(taskItem);
    newTaskInput.value = '';
  }
}
```

And that's it! Here's the complete JavaScript code.

```js
const timeDisplay = document.getElementById('time');
const startButton = document.getElementById('start');
const stopButton = document.getElementById('stop');
const resetButton = document.getElementById('reset');
const workInput = document.getElementById('work-duration');
const breakInput = document.getElementById('break-duration');
const addTaskButton = document.getElementById('add-task');
const newTaskInput = document.getElementById('new-task');
const taskList = document.getElementById('task-list');

let timer;
let isRunning = false;
let workDuration = 25 * 60;
let breakDuration = 5 * 60;
let timeRemaining = workDuration;
let isWorkTime = true;

startButton.addEventListener('click', startTimer);
stopButton.addEventListener('click', stopTimer);
resetButton.addEventListener('click', resetTimer);
addTaskButton.addEventListener('click', addTask);
workInput.addEventListener('change', updateWorkDuration);
breakInput.addEventListener('change', updateBreakDuration);

function startTimer() {
  if (!isRunning) {
    timer = setInterval(updateTimer, 1000);
    isRunning = true;
  }
}

function stopTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  timeRemaining = isWorkTime ? workDuration : breakDuration;
  updateDisplay();
}

function updateTimer() {
  timeRemaining--;
  if (timeRemaining === 0) {
    isWorkTime = !isWorkTime;
    timeRemaining = isWorkTime ? workDuration : breakDuration;
    alert(isWorkTime ? 'Time to work!' : 'Take a break!');
  }
  updateDisplay();
}

function updateDisplay() {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  timeDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function updateWorkDuration() {
  const minutes = Number(workInput.value);
  if (Number.isSafeInteger(minutes) && minutes >= 1) {
    workDuration = minutes * 60;
    if (isWorkTime && !isRunning) {
      timeRemaining = workDuration;
      updateDisplay();
    }
  }
}

function updateBreakDuration() {
  const minutes = Number(breakInput.value);
  if (Number.isSafeInteger(minutes) && minutes >= 1) {
    breakDuration = minutes * 60;
    if (!isWorkTime && !isRunning) {
      timeRemaining = breakDuration;
      updateDisplay();
    }
  }
}

function addTask() {
  const taskText = newTaskInput.value;
  if (taskText.trim() !== '') {
    const taskItem = document.createElement('li');
    taskItem.textContent = taskText;
    taskList.appendChild(taskItem);
    newTaskInput.value = '';
  }
}
```
Set work to one minute, add a task and click Start twice. The countdown should keep the same pace. Try Stop and Reset, then run a full minute and check that the break starts. This timer counts browser ticks, so keep the tab active while testing.

[Watch the timer in action](https://cdn.hackclub.com/019c5893-e9fc-78a0-8270-9f3071c0df5f/video.mp4)

Can you let someone cross off a task when they finish it?
