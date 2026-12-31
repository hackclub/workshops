---
title: "JavaScript Snake"
description: "A snake game made with HTML, CSS, and JavaScript!"
type: workshop
authors:
  - { name: "GurshanBrar", github: "GurshanBrar" }
source: "https://workshops.hackclub.com/javascript_snake/"
license: "CC BY-SA 4.0"
topics: [Games]
category: "Classic games"
languages: ["JavaScript", "HTML", "CSS"]
difficulty: beginner
time: "2 hours"
thumbnail: "https://cdn.hackclub.com/01a28fec-4841-72c5-83f1-9bb71dcbc668/0javascript_snake_cover.png"
imported: true
last_checked: "2026-12-27"
changed: improved
---

Snake is addicting. We've all played the game on those tiny flip phones and as programmers, wondered the internal logic of them. But it turns out that creating one is a super easy thing to do! This workshop exists to teach you how to create your own **customizable** snake game that works smooth and looks good! **Are you excited???**

### What you'll build
Here's what you'll be building:

![Final game screenshot](https://cdn.hackclub.com/01a28fec-4841-72c5-83f1-9bb71dcbc668/0javascript_snake_cover.png)

### Know this beforehand
You’ll get more out of this workshop if you’ve seen a little HTML, CSS and JavaScript. We’ll go through each file, so you can also learn as you go.

### What this workshop will cover, and what it won't
Workshops get really boring when they're absurdly long, so we'll be focusing on just JavaScript for most of it. The page and its styles are ready for you to paste in, and we'll go over them first.

## Let's begin, shall we?

### Step 0: Get the starter template
You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

Then replace what's in them with these three:

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>JS Snake</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <div id="snake-container" class="snake-container">
      <div class="stats">
        <span id="score">Score: 0</span>
        <span id="length">Length: 1</span>
      </div>
      <canvas id="snake-canvas"></canvas>
    </div>
    <script src="script.js"></script>
  </body>
</html>
```

```css title="style.css"
:root {
  --beige: #f5f5dc;
}

.snake-container {
  max-width: 960px;
  margin: 30px auto;
  padding: 30px;
  border-radius: 10px;
  background-color: var(--beige);
}

.stats {
  display: flex;
  justify-content: space-between;
}

#snake-canvas {
  background-color: white;
}
```

```js title="script.js"
'use strict';

let snakeContainer = document.getElementById('snake-container');
let snakeCanvas = document.getElementById('snake-canvas');
let scoreDisplay = document.getElementById('score');
let lengthDisplay = document.getElementById('length');

const cellSize = Math.max(1, Math.floor((snakeContainer.offsetWidth - 60) / 40));
snakeCanvas.width = 40 * cellSize;
snakeCanvas.height = 16 * cellSize;
```

Save, and you should see a beige box with a score, a length and an empty white field in it.

### Step 1: How the files fit together

#### The HTML file

The `<head>` includes the title, the character encoding, the viewport settings and a link to `style.css`. In the `<body>`, our outer `<div>` groups two things together:

- Two `<span>` elements show our score and length. Their IDs let JavaScript update each one independently.
- The `<canvas>` is our playing field. Imagine graph paper with the origin in the top-left corner. Moving right increases x, and moving down increases y.

![Image of HTML Canvas coordinate system](https://cdn.hackclub.com/01a28fec-4ad4-7750-a8e4-e6754f93d4c7/0canvas_example.png)

The last element is the ```<script>``` tag, with a ```src``` attribute that points to our own `script.js`.

#### The CSS file

The class `.snake-container` gives the game its beige background, rounded corners and 30 pixels of padding on each side. The `.stats` row uses flexbox to put the score and length at opposite ends. The white rectangle underneath is the canvas.

#### The JavaScript file

`document.getElementById('snake-canvas')` looks up the canvas we named in HTML. We keep a reference to it and the other elements so we can change them from JavaScript.

The browser reports the full container width as `offsetWidth`. Subtract 60 to account for the two sides of padding and divide by 40 columns. Rounding down gives us an integer cell size. Now the canvas fits 40 columns and 16 rows exactly, so when the snake reaches a piece of food their coordinates match.

## Step 2: Game loop

Now lets start making the functionality of our snake game! Refer to the flowchart: 

![Flowchart depicting the game loop's logic](https://cdn.hackclub.com/01a28fec-4ddb-70dc-a5eb-cc74b937afeb/0flowchart.png) 

Let me explain the processes more thoroughly:
- First we make the game variables. These can include a snake object, a gameOver variable, etc.
- We add an [event listener](https://www.w3schools.com/js/js_htmldom_eventlistener.asp) on the ```document``` searching for a keypress. When it's pressed, our snake can move. This event listener is documented at the bottom of the flowchart.
- Now we get to our game loop. This loop controls the snake's movement and is run during the game. These processes go in order:
	- JavaScript repeats our game loop every `interval` milliseconds.
	- Then, we move the snake in the direction the user has selected. The direction is stored in a ```moveDirection``` variable which is controlled by the event listener. It is *emulated* because the display doesn't change, only the internal coordinates do.
	- We run our conditionals which are just functions that run based on the snake's position. These are ```checkBounds()```, ```checkPassThrough()```, and ```checkFood()```
	- Finally, we update our display if the game is not over. If it's over we simply stop the main loop.
This repeats over and over until our snake dies. 
This is the general gist of the program, so lets break it up. Development will consist of multiple milestones to help keep track of progress and check for accuracy.

### Milestone 1
For milestone 1 we will initialize variables used during the game loop, and also for proper rendering of our canvas. We will then create a ```render()``` function that draws our snake. The file used for the rest of this workshop is "script.js".

To start off, add this code at the very end:
```javascript
const blocksX = 40;
const blocksY = 16;
const pixelsPerBlock = snakeCanvas.height / blocksY;
let centerX = (Math.ceil(blocksX / 2) - 1) * pixelsPerBlock;
let centerY = (Math.ceil(blocksY / 2) - 1) * pixelsPerBlock;
```
This looks big! Lets tackle it step by step. ```const``` is another way to declare variables in JavaScript and it's used when the variable's value shouldn't be changed. If a ```const``` was changed, JavaScript would throw an error making it easy to avoid accidental changes. First we declare the number of blocks running across the canvas and up and down. These have to be in a 5:2 ratio to keep every block square.

We calculate ```pixelsPerBlock``` by dividing the height by ```blocksY```. ```pixelsPerBlock``` defines the width and height of the blocks. We calculate the center by divided the number of blocks by 2 to get half. Since our canvas rendering starts at coordinate 0, coordinate 0 is actually block 1. Therefore, we have to subtract one block and then multiply it by the pixels per block to get an accurate placement of our block. This placement is at the top left corner of the block. After we subtract one and multiply it by ```pixelsPerBlock``` we get the coordinate of the center. 

Now, add 
```javascript
const interval = 80;
``` 
at the end. This just defines how much time in milliseconds to wait before repeating the game loop.

```javascript
const eventKeysToDirection = {
    w: 'up',
    a: 'left',
    s: 'down',
    d: 'right',
    ArrowRight: 'right',
    ArrowLeft: 'left',
    ArrowDown: 'down',
    ArrowUp: 'up',
};

const oppositeDirections = {
    right: 'left',
    left: 'right',
    up: 'down',
    down: 'up',
};
```
This block of code defines two constant variables. Go ahead and add it to the end. Remember we talked a bit about objects? Well, the accurate definition of an [object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects) is that it is a variable that can store multiple "keys" paired with "values". The keys are simply ways to access values and we can do so by referring the object, and then the key in dot notation. 

So to get the value 'up' from ```eventKeysToDirection``` we can simply do ```eventKeysToDirection.w``` because ```w``` is the key under which 'up' is stored. Please don't confuse this with a key on the keyboard! A key can be any word or group of letters. The first object pairs event listener keycodes to directions and the other one simply states opposite directions for any given direction. These will both be used for our event listener.

Now we start to add in variables that affect our game state.  Add in 
```javascript
let score = 0;
let length = 1;
let growth = 0;
``` 
`length` counts the blocks we can see. `growth` counts the extra blocks the snake still needs to grow after it eats.

Here's a very interesting variable!

```javascript
let snakeCoords = {
    H: { x: centerX, y: centerY },
    B: [],
    F: {},
};
```
Let me explain. All of our snake will reside in ```snakeCoords```. ```snakeCoords``` is an object that includes keys of ```H```, ```B```, and ```F```. These stand for *head*, *body*, and *food* respectively. Inside these are objects with x and y keys representing the coordinates. Inside ```H``` is a single object that we set to ```centerX``` and ```centerY```. At first, we only need a head because our snake hasn't eaten yet. 

The key ```B``` includes an [array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array). An array in JavaScript can include a collection of variables, objects, and values. We use it to include many different ```{x: number, y: number}``` objects which each represent a block of the body. ```B``` and ```F``` are empty for now. 

For food generation, add this block at the end:
```javascript
do {
    snakeCoords.F = {
        x: Math.floor(Math.random() * blocksX) * pixelsPerBlock,
        y: Math.floor(Math.random() * blocksY) * pixelsPerBlock,
    };
} while (snakeCoords.F.x === centerX && snakeCoords.F.y === centerY);
```
A ```do while``` loop in JavaScript initially runs the ```do``` block, and runs it over and over again until the ```while``` is evaluated false. We use the built-in ```Math.random()``` library to generate a random number from 0-1. We multiply it by our block count to get a number from 0-```blocksX```. ```blocksX``` isn't included, so we don't have to subtract 1. 

The ```while``` means that the ```do``` part repeats until the snake's food is not equivalent to the snake's head because we don't want food spawning there. The two ampersands in the middle (&&) simply mean that left and right conditions have to be true for the whole statement to be true. So if they are both true that means that the food is in fact on the head and the loop repeats. MDN explains the others in [its page on expressions and operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#logical_operators).


Finally, we add 
```javascript
let gameOver = false;
let oppositeDirection = null;
let moveDirection = null;
``` 
as game variables. We set gameOver to false, and the directions to null since our snake hasn't moved yet.

Now we need to create a ```render()``` function. This function will be responsible for drawing our snake on the canvas. But first, we need to clarify the term *function*. A [function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) in JavaScript is a reusable block of code that can be run simply by adding parentheses after the function name. Our function will be called ```render```. Lets make it! Add this at the end of your file:
```javascript
function render() {
    if (!gameOver) {
        let canvas = snakeCanvas;
        let ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'black';
        ctx.fillStyle = 'red';
    }
 }
```
`!gameOver` is true while we’re playing. Each time `render()` runs, `clearRect` wipes the whole canvas. Its arguments are the starting x and y, then the width and height to clear.

Add the next lines **directly after `ctx.fillStyle = 'red';` inside `render()`**, still inside the `if (!gameOver)` block. We’ll draw the head in red, the body in black and food in green.
```javascript	
ctx.fillRect(snakeCoords.H.x, snakeCoords.H.y, pixelsPerBlock, pixelsPerBlock);
ctx.fillStyle = 'black';
for (let obj of snakeCoords.B) {
    ctx.fillRect(obj.x, obj.y, pixelsPerBlock, pixelsPerBlock);
}
ctx.fillStyle = 'green';
ctx.fillRect(snakeCoords.F.x,snakeCoords.F.y,pixelsPerBlock,pixelsPerBlock);
scoreDisplay.innerHTML = `Score: ${score}`;
lengthDisplay.innerHTML = `Length: ${length}`;
```
To draw our head, we first access the "head" object of our snake by referring to ```snakeCoords.H```. This gives us the object that looks like this: ```{x: centerX, y: centerY}```. Now however, we need to go further deep and get the ```x``` and ```y``` coordinates. To do this we can chain dot notation and simply add another dot and ```x``` or ```y``` after ```snakeCoords.H```.  So access ```H``` first, and then the key ```x``` inside that object. 

Inside ```ctx.fillRect()```, we define the two top-left starting coordinates as the first two parameters and then the length to go from each coordinate for the last 2. This is a built-in canvas function that draws a block on the screen. 

For the body blocks, we change the fill color, then begin a loop through ```snakeCoords.B```. ```let obj of``` loops through whatever element is after the ```of``` and assigns obj as that element. Since ```snakeCoords.B``` is after the ```of``` the loop loops through every object in that array. That object's coordinates can now be accessible with ```obj.x``` and ```obj.y```. We do the same thing, but over and over again until all the elements have been drawn. Then we repeat with the ```snakeCoords.F``` key in our object to access the coordinates and draw our food block.

Finally, we change the ```innerHTML``` properties of our score and length elements to the current score and length. Backticks are used in JavaScript to add variables in text. We can use the dollar sign and then add brackets to add our variable inside the quotes.

Finally, add ```render();``` immediately after ```let moveDirection = null;```. This calls the function for an initial render, and we'll remove it later.

That's it for this milestone! You should have a render working with score and length variables. If nothing shows, open the console: a typo shows up there in red. 
   
### Milestone 2
In this milestone we'll make our ```main()``` function and begin adding the components of our main loop!

Lets start off by making our main loop. **Remove the**
```javascript
render();
``` 
**statement** and add this after ```let moveDirection = null;```:
```javascript
function main() {
  moveSnake();

  checkBounds();
  gameOver = checkPassThrough(snakeCoords.H);
  
  render();
  if (gameOver) {
    clearInterval(repeat);
  }
}
```
`main()` moves the snake, checks for collisions and redraws the field. If the player hits a wall or the snake’s own body, `clearInterval` stops the timer. Add this line after `let moveDirection = null;` to start the timer:
```javascript
let repeat = window.setInterval(main, interval);
```
This line starts an interval on the ```window``` object. It repeats the function specified in its first argument and takes a duration in the second argument. Arguments in JavaScript are variables passed to a function. They can be used in a function when otherwise the variable would not be available. The ```repeat``` variable is used to clear the interval too, as seen above. Every ```interval``` milliseconds, ```main()``` will repeat automatically!

![A function with its parameters marked as slots for input, and a call to it with its arguments marked as the values that go into the slots](https://cdn.hackclub.com/01a2cd3b-ec52-7189-a5fe-55c5c3f9ac91/arguments.jpg)

Let's create our ```moveSnake()``` function now. This function moves our snake in ```moveDirection```. Its right here and you should add it after the last bracket of ```main()```:
```javascript
function moveSnake() {
    if (moveDirection === null) {
        return;
    }
    snakeCoords.B.unshift({ x: snakeCoords.H.x, y: snakeCoords.H.y });

    if (moveDirection === 'up') {
        snakeCoords.H.y -= pixelsPerBlock;
    } else if (moveDirection === 'down') {
        snakeCoords.H.y += pixelsPerBlock;
    } else if (moveDirection === 'right') {
        snakeCoords.H.x += pixelsPerBlock;
    } else {
        snakeCoords.H.x -= pixelsPerBlock;
    }
    snakeCoords.B.pop();
}
```
This function looks daunting, but trust me, it's not. For example, the first ```if``` statement simply calls the ```return``` keyword if ```moveDirection``` is ```null```. The [return](https://JavaScript.info/function-basics#returning-a-value) keyword simply breaks the function in our case. [Null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/null) is used as "nothing" in our case. 

To move the snake, we first need to add the current head object into the body. Then we make a new head, and remove the last body object to make the snake move. ```snakeCoords.B.unshift({ x: snakeCoords.H.x, y: snakeCoords.H.y });``` uses an array's [unshift](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift) method to add an element to the beginning. We create a new object with the snake head's coordinates and add that. Next, we use a ```if/else/else if``` statement to change the head's coordinates in the corresponding direction. If the snake moves up, the canvas coordinates decrease. Therefore we decrease the coords by ```pixelsPerBlock``` meaning one block. 

Finally we use an array's [pop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop) method to remove the last object. MDN has [a list of all the array methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#instance_methods).


That function is now done, so add this new function after the closing bracket of the ```moveSnake()``` function:
```javascript
function checkBounds() {
    if (
        snakeCoords.H.x < 0 ||
        snakeCoords.H.x > snakeCanvas.width - pixelsPerBlock ||
        snakeCoords.H.y < 0 ||
        snakeCoords.H.y > snakeCanvas.height - pixelsPerBlock
    ) {
        gameOver = true;
    }
}
```
`checkBounds()` uses `||` (or) statements. This means that one of the conditions either on the left or right side has to be true for the whole statement to evaluate to true. Therefore, if even one of the boundaries is true (meaning that our snake is outside of them) our whole snake is out. Then, the game is over.

For our last function we will check the passthrough of the snake relative to the body. Type this in after the closing bracket of ```checkBounds()```:
```javascript
function checkPassThrough(obj) {
    if (!gameOver) {
        return(
            snakeCoords.B.findIndex(item => {
                return obj.x === item.x && obj.y === item.y;
            }) !== -1
        );
    } else {
        return gameOver;
    }
}
```
After making sure the game isn't over, we use an array method called [```findIndex()```](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex) it takes a function as an argument and calls it for each element in the array. If the returned value is true it returns the index else it returns -1. That's it for milestone-2! Check your work and then continue!

### Milestone 3 We're almost done!!!
In this milestone we'll add our event listener, modify our ```main()``` and ```moveSnake()```, and make our ```checkFood()``` function.

Let's create our event listener. Add this right after ```let repeat = window.setInterval(main, interval);```:
```javascript
document.addEventListener('keydown', event => {
    const direction = eventKeysToDirection[event.key];
    if (!direction || gameOver) return;
    event.preventDefault();
    if (direction !== oppositeDirection) moveDirection = direction;
});
```

The listener only intercepts keys in our direction map. A new direction can’t be the reverse of the last move, or we’d double back on ourselves.

![A cartoon of an event listener: a stick figure who hears that a button was clicked, a key was pressed and a file finished loading](https://cdn.hackclub.com/01a2cd3b-ecd8-79d2-a906-c2276e8f7c8c/event-listener.png)

Now lets make our ```checkFood()``` function. Add this right before ```function render() {```:
```javascript
function checkFood() {
    if (gameOver || snakeCoords.H.x !== snakeCoords.F.x ||
        snakeCoords.H.y !== snakeCoords.F.y) return;

    score++;
    growth += 3;
    const free = [];
    for (let x = 0; x < blocksX; x++) {
        for (let y = 0; y < blocksY; y++) {
            const cell = { x: x * pixelsPerBlock, y: y * pixelsPerBlock };
            const isHead = cell.x === snakeCoords.H.x && cell.y === snakeCoords.H.y;
            if (!isHead && !checkPassThrough(cell)) free.push(cell);
        }
    }
    if (free.length === 0) {
        gameOver = true;
        scoreDisplay.textContent = 'You win! Score: ' + score;
        lengthDisplay.textContent = 'Length: ' + length;
        return;
    }
    snakeCoords.F = free[Math.floor(Math.random() * free.length)];
}
```
Eating adds one point and queues three blocks of growth. To find the next meal, we check each cell against the head and the body. We choose a random cell from those still free. If the snake fills the whole field, there’s nowhere to put the next meal, so we display a win.

Inside `main()`, add `checkFood();` immediately after `gameOver = checkPassThrough(snakeCoords.H);`. In `moveSnake()`, **replace** the line `snakeCoords.B.pop();` with this:

```js
if (growth > 0) {
    growth--;
    length++;
} else {
    snakeCoords.B.pop();
}
oppositeDirection = oppositeDirections[moveDirection];
```

When there’s growth left, we keep the tail instead of removing it. The snake gets one block longer on each of its next three moves. Recording the opposite direction here means we always compare input with the last move we actually made.

### Try it out

Reload the page and press an arrow key or W, A, S or D. Reach a green square, check that the score increases and count the next three moves. Your length should go from 1 to 4. Run into a wall and the game should freeze. Refresh to play again.

<details>
<summary>Complete script.js</summary>

```js title="script.js"
'use strict';

let snakeContainer = document.getElementById('snake-container');
let snakeCanvas = document.getElementById('snake-canvas');
let scoreDisplay = document.getElementById('score');
let lengthDisplay = document.getElementById('length');

const cellSize = Math.max(1, Math.floor((snakeContainer.offsetWidth - 60) / 40));
snakeCanvas.width = 40 * cellSize;
snakeCanvas.height = 16 * cellSize;

const blocksX = 40;
const blocksY = 16;
const pixelsPerBlock = snakeCanvas.height / blocksY;
let centerX = (Math.ceil(blocksX / 2) - 1) * pixelsPerBlock;
let centerY = (Math.ceil(blocksY / 2) - 1) * pixelsPerBlock;

const interval = 80;

const eventKeysToDirection = {
    w: 'up',
    a: 'left',
    s: 'down',
    d: 'right',
    ArrowRight: 'right',
    ArrowLeft: 'left',
    ArrowDown: 'down',
    ArrowUp: 'up',
};

const oppositeDirections = {
    right: 'left',
    left: 'right',
    up: 'down',
    down: 'up',
};

let score = 0;
let length = 1;
let growth = 0;

let snakeCoords = {
    H: { x: centerX, y: centerY },
    B: [],
    F: {},
};

do {
    snakeCoords.F = {
        x: Math.floor(Math.random() * blocksX) * pixelsPerBlock,
        y: Math.floor(Math.random() * blocksY) * pixelsPerBlock,
    };
} while (snakeCoords.F.x === centerX && snakeCoords.F.y === centerY);

let gameOver = false;
let oppositeDirection = null;
let moveDirection = null;
let repeat = window.setInterval(main, interval);

document.addEventListener('keydown', event => {
    const direction = eventKeysToDirection[event.key];
    if (!direction || gameOver) return;
    event.preventDefault();
    if (direction !== oppositeDirection) moveDirection = direction;
});

function main() {
  moveSnake();

  checkBounds();
  gameOver = checkPassThrough(snakeCoords.H);
  checkFood();
  render();
  if (gameOver) {
    clearInterval(repeat);
  }
}

function moveSnake() {
    if (moveDirection === null) {
        return;
    }
    snakeCoords.B.unshift({ x: snakeCoords.H.x, y: snakeCoords.H.y });

    if (moveDirection === 'up') {
        snakeCoords.H.y -= pixelsPerBlock;
    } else if (moveDirection === 'down') {
        snakeCoords.H.y += pixelsPerBlock;
    } else if (moveDirection === 'right') {
        snakeCoords.H.x += pixelsPerBlock;
    } else {
        snakeCoords.H.x -= pixelsPerBlock;
    }
    if (growth > 0) {
        growth--;
        length++;
    } else {
        snakeCoords.B.pop();
    }
    oppositeDirection = oppositeDirections[moveDirection];
}

function checkBounds() {
    if (
        snakeCoords.H.x < 0 ||
        snakeCoords.H.x > snakeCanvas.width - pixelsPerBlock ||
        snakeCoords.H.y < 0 ||
        snakeCoords.H.y > snakeCanvas.height - pixelsPerBlock
    ) {
        gameOver = true;
    }
}

function checkPassThrough(obj) {
    if (!gameOver) {
        return(
            snakeCoords.B.findIndex(item => {
                return obj.x === item.x && obj.y === item.y;
            }) !== -1
        );
    } else {
        return gameOver;
    }
}

function checkFood() {
    if (gameOver || snakeCoords.H.x !== snakeCoords.F.x ||
        snakeCoords.H.y !== snakeCoords.F.y) return;

    score++;
    growth += 3;
    const free = [];
    for (let x = 0; x < blocksX; x++) {
        for (let y = 0; y < blocksY; y++) {
            const cell = { x: x * pixelsPerBlock, y: y * pixelsPerBlock };
            const isHead = cell.x === snakeCoords.H.x && cell.y === snakeCoords.H.y;
            if (!isHead && !checkPassThrough(cell)) free.push(cell);
        }
    }
    if (free.length === 0) {
        gameOver = true;
        scoreDisplay.textContent = 'You win! Score: ' + score;
        lengthDisplay.textContent = 'Length: ' + length;
        return;
    }
    snakeCoords.F = free[Math.floor(Math.random() * free.length)];
}

function render() {
    if (!gameOver) {
        let canvas = snakeCanvas;
        let ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'black';
        ctx.fillStyle = 'red';
        ctx.fillRect(snakeCoords.H.x, snakeCoords.H.y, pixelsPerBlock, pixelsPerBlock);
        ctx.fillStyle = 'black';
        for (let obj of snakeCoords.B) {
            ctx.fillRect(obj.x, obj.y, pixelsPerBlock, pixelsPerBlock);
        }
        ctx.fillStyle = 'green';
        ctx.fillRect(snakeCoords.F.x,snakeCoords.F.y,pixelsPerBlock,pixelsPerBlock);
        scoreDisplay.innerHTML = `Score: ${score}`;
        lengthDisplay.innerHTML = `Length: ${length}`;
    }
}
```

</details>

Congrats! Now mess around with the result. Fiddle colors, add custom CSS, the choice is yours! If you need inspiration, here are some extensions you can try making:
- The snake game with a play button. You don't have to refresh to play again.
- The snake game with added sounds! Whenever the snake bumps into something or eats food it plays a sound!
- Rainbow colors. Right now our snake is looking a bit bland.... Why don't we add rainbow colors to it??? Plus, we'll make it flash!!!

Try showing your game to a friend and see how long they can keep the snake alive.
