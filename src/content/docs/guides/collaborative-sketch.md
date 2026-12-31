---
title: "Sketch Together"
description: "Make a drawing pad where people sketch together in real time, using p5.js."
type: workshop
authors:
  - { name: "jkwok91", github: "jkwok91" }
source: "https://workshops.hackclub.com/collaborative_sketch/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML"]
difficulty: intermediate
time: "1.5 hours"
thumbnail: "https://cdn.hackclub.com/01a28fe8-cc89-790d-8fdf-46aadd6238c2/0demo.png"
last_checked: "2026-12-19"
changed: improved
---

| What you'll build       |
| ----------------------- |
| ![Smiley face being drawn on 2 screen simultaneously](https://cdn.hackclub.com/01a28fe8-ca47-7869-81cb-3c6ddfad765a/1final_demo.gif) |

_We recommend going through this workshop in Google Chrome._

This workshop should take around 1.5 hours. You should know some JavaScript first.

There's no live demo, because anyone could draw over everyone else's work in it. The whole code is at the end of Part III, so you can compare.

---

Draw with one or more friends! In this project we'll be combining HTML, p5.js, Firebase, and jQuery to create a collaborative sketchpad. We'll use p5.js to manipulate the drawing space, Firebase to keep track of our drawing in terms of points that we've marked in our drawing, and jQuery to easily manipulate HTML elements.

## Part I: Set-up

### Setting up the Files

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

Next, clear the contents of `index.html` and put the following in its place:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Collaborative Sketch!</title>
  </head>
  <body></body>
</html>
```

And we'll add script tags for Firebase, p5.js, jQuery, and our own `script.js` file within our `body`.

```html
<script src="https://www.gstatic.com/firebasejs/12.19.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/12.19.0/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/12.19.0/firebase-database-compat.js"></script>
<script src="https://cdn.jsdelivr.net/npm/p5@1.11.13/lib/p5.min.js"></script>
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script src="script.js"></script>
```

Why three files for Firebase? The first one starts it, the second signs people in, and the third is the database. The word `compat` in their names means that they still understand the short way of writing Firebase code that we use here.

### Setting up the Firebase App

Firebase is a real-time database. This means that whenever one person edits the sketch, the sketch on everyone else's computer or phone will update!

Before we can start coding, we need to sign up on the Firebase website. Go to [Firebase](https://firebase.google.com/) and sign up for an account.

Now that we're at our dashboard, we'll create our app. Let's head over to our [Firebase dashboard](https://console.firebase.google.com/) and create a new project, which we will name `collaborative-sketch`.

First, make the database, so its address is in the code we copy later. Open **Realtime Database** in the menu, click **Create Database**, pick the place that's closest to you and start in locked mode.

Then open **Authentication**, go to **Sign-in method** and enable **Anonymous**. That way people can draw without making an account. If you put your page online later, add its domain under **Settings** and **Authorized domains**.

Now add a web app: open the project settings, scroll to **Your apps** and click the `</>` icon. Firebase shows you a piece of code with a `firebaseConfig` in it. Copy _only the values_ into your `script.js`, so it looks like this. Yours will be different, and that's fine!

```js title="script.js"
var config = {
  apiKey: 'YOUR_FIREBASE_API_KEY',
  authDomain: 'collaborative-sketch.firebaseapp.com',
  databaseURL: 'https://collaborative-sketch-default-rtdb.firebaseio.com',
  projectId: 'collaborative-sketch',
  appId: 'YOUR_APP_ID'
}
firebase.initializeApp(config)
```

Is there no `databaseURL` in yours? Copy the address from the top of the **Realtime Database** page.

Next, go back to the **Realtime Database**, open its **Rules** tab and replace what's there with this. Only people who are signed in can read and add `points`, and nothing else in the database is open.

```json
{
  "rules": {
    "points": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

Click `Publish` to save the rules. Do not publish rules that allow `.read` and `.write` for the whole database; those rules let anyone read, overwrite, or delete its data.

This is still a public drawing app: anyone who can load it can sign in anonymously and add points. Do not store private data here; add moderation and rate limits if you want to limit vandalism.

We'll now head back to our `script.js` file. Keep the single `firebase.initializeApp(config)` call from the configuration. Declare a database reference and an array for the shared points; the reference will be set after anonymous sign-in succeeds.

```js
var pointsData;
var points = [];
```

## Part II: The JS File

At this point, `script.js` looks something like this:

```js
var config = {
  apiKey: 'YOUR_FIREBASE_API_KEY',
  authDomain: 'collaborative-sketch.firebaseapp.com',
  databaseURL: 'https://collaborative-sketch-default-rtdb.firebaseio.com',
  projectId: 'collaborative-sketch',
  appId: 'YOUR_APP_ID'
}
firebase.initializeApp(config)

var pointsData;
var points = [];
```

Let's quickly walk through what a part of this code does. For example:

```js
var config = {
  // stuff hidden here for simplicity
}
```

This section of code creates a new `object` in JavaScript named `config`.

**What is a JavaScript Object?**

Take the object closest to you right now, for most of you that might be a cell phone. A cell phone can have a lot of characteristics, or _properties_. One could be a screen.

How would you describe a screen to someone who hasn't seen it before? You can tell them how big that screen is. JavaScript objects are bundles of information stored in this way: a property and a value. What would a JavaScript object of our phone look like?

```js
var phone = {
  screenSize: '5.5 inches'
}
```

See how similar it looks to the `config` object we have in our `script.js`? The `apiKey` is a unique property to _your_ `config` object that lets Firebase know who is accessing your app's database.

```js
var config = {
  apiKey: 'YOUR_FIREBASE_API_KEY'
  // ...other stuff
}
```

The first thing we've added to the object is a `property` named `apiKey`, which we assigned a jumbled value of text to. To access this value, we can write:

```js
config.apiKey
```

The `.` is a special character that allows us to look inside of an `object`. This can be used as a shortcut to replacing code, so writing `config.apiKey` is many times equivalent to writing the full jumbled text of your key.

In the same manner, `config.authDomain` would look inside to the `object` for the value of `authDomain` and become "replaced" by `"collaborative-sketch.firebaseapp.com"`.

Can anybody guess what this line replaces?

```js
config.databaseURL
```

### Keeping Track of the Points

Beneath that, we'll add our p5.js functions, `setup()` and `draw()`:

```js
var config = {
  // stuff hidden here for simplicity
}
firebase.initializeApp(config)

var pointsData;

function setup() {}

function draw() {}
```

Then, within the `setup()` function, we'll create a canvas and paint the background. Here, we're creating a 400 by 400 canvas and coloring the background white:

```js
function setup() {
  createCanvas(400, 400)
  background(255)
}
```

We'll also set the fill to black, so that the ellipses we draw will be filled in black:

```js
function setup() {
  createCanvas(400, 400)
  background(255)
  fill(0)
}
```

### Syncing to Firebase

Next, we'll create an array to store the points that have been drawn on the canvas so far. Let's put this line above the `setup()` function:

```js
var pointsData;
var points = []

function setup() {
  // ...the rest of the setup function
}
```

We'll need some way to get data from Firebase and into our `points` array, so let's add a call to Firebase at the end of `setup()`:

```js
function setup() {
  createCanvas(400, 400)
  background(255)
  fill(0)
  noLoop()
  firebase.auth().signInAnonymously().then(function () {
    pointsData = firebase.database().ref('points')
    pointsData.on('child_added', function (point) {
      points.push(point.val())
    })
    loop()
  }).catch(function (error) {
    console.error('Could not sign in to Firebase:', error)
  })
}
```

You'll notice that we've created a function at the same time that we're passing it as an argument. This function does not have a name, and is not stored anywhere. It exists only to be passed as an argument to `.on()`. This is called an anonymous function.

It would be equivalent if we had declared a function, perhaps named `addPointToPointsArray`, and then passed that in as our argument to `.on()`.

Now our `script.js` should look like this:

```js
var config = {
  apiKey: 'YOUR_FIREBASE_API_KEY',
  authDomain: 'collaborative-sketch.firebaseapp.com',
  databaseURL: 'https://collaborative-sketch-default-rtdb.firebaseio.com',
  projectId: 'collaborative-sketch',
  appId: 'YOUR_APP_ID'
}
firebase.initializeApp(config)

var pointsData;
var points = []

function setup() {
  createCanvas(400, 400)
  background(255)
  fill(0)
  noLoop()
  firebase.auth().signInAnonymously().then(function () {
    pointsData = firebase.database().ref('points')
    pointsData.on('child_added', function (point) {
      points.push(point.val())
    })
    loop()
  }).catch(function (error) {
    console.error('Could not sign in to Firebase:', error)
  })
}

function draw() {}
```

### Displaying the Points

Next, we'll want to display the points that we've requested from Firebase, by moving through the `points` array and drawing an ellipse at each point:

```js
function draw() {
  for (var i = 0; i < points.length; i++) {
    var point = points[i]
    circle(point.x, point.y, 5)
  }
}
```

We'll also want to repaint the background at each `draw()` function call, so let's call `background()` before drawing the points:

```js
function draw() {
  background(255)

  for (var i = 0; i < points.length; i++) {
    var point = points[i]
    circle(point.x, point.y, 5)
  }
}
```

### Drawing Points

Now let's add functionality to be able to click and draw, and have the points that we've drawn be updated in Firebase.

We'll first create a function after the draw function that takes the mouse x and y position and pushes that information to Firebase:

```js
function draw() {
  // ...the rest of the draw function
}

function drawPoint() {
  if (pointsData) {
    pointsData.push({ x: mouseX, y: mouseY })
  }
}
```

[`mouseX`](https://p5js.org/reference/#p5/mouseX) and [`mouseY`](https://p5js.org/reference/#p5/mouseY) are provided by p5.js.

We don't even have to draw ellipses directly in these functions, because that'll be taken care of by the `.on()` handler that we have in `setup()`, which will get our newly created points from Firebase and add them to the `points` array, which will then be drawn by `draw()`.

Next, we'll set up our functions to detect clicking and dragging. Normally we would use `mousePressed()` and `mouseDragged()`, but we want to restrict the event handling to the canvas. We don't want to send mouse data to Firebase if the clicking isn't happening within the canvas.

So instead, we'll be detecting mouse activity with one of the canvas's methods. In order to call a method of canvas, we must store our canvas in a variable. Alter the `createCanvas()` line in `setup()`:

```diff
- createCanvas(400, 400);
+ var canvas = createCanvas(400, 400);
```

And then we can use the `.mousePressed()` method, and pass in our previously created `drawPoint()` function as an argument. This means that `drawPoint()` will be executed when there is a mouse pressed on the canvas.

Type the following at the end of the `setup()` function:

```js
function setup() {
  // ...the rest of the setup function
  noLoop()
  firebase.auth().signInAnonymously().then(function () {
    pointsData = firebase.database().ref('points')
    pointsData.on('child_added', function (point) {
      points.push(point.val())
    })
    loop()
  }).catch(function (error) {
    console.error('Could not sign in to Firebase:', error)
  })

  canvas.mousePressed(drawPoint)
}
```

We also want `drawPoint()` to be called when we drag our mouse, but there is no `.mouseDragged()` method. So we'll make our own, out of the `mouseIsPressed` p5.js property, and the canvas method `.mouseMoved()`. If `mouseIsPressed` is true during `.mouseMoved()`, that means our mouse is being dragged!

We can start by adding this beneath `canvas.mousePressed(drawPoint);`:

```js
function setup() {
  // ...the rest of the setup function
  canvas.mousePressed(drawPoint)
  canvas.mouseMoved(drawPoint)
}
```

That's not _quite_ right, because we want to execute `drawPoint()`, but only if `mouseIsPressed` is true.

We could write a separate function right under `drawPoint`:

```js
function drawPoint() {
  // ...the rest of the drawPoint function
}

function drawPointIfMousePressed() {
  if (mouseIsPressed) {
    drawPoint()
  }
}
```

And then use it:

```diff
- canvas.mouseMoved(drawPoint);
+ canvas.mouseMoved(drawPointIfMousePressed);
```

Now, if we save and refresh live preview we'll be able to draw stuff. Then, if we open the page in a second window, we'll see the same drawing in both! Awesome!

## Part III: Odds and Ends

The last part of this workshop is including some nice features. We'll add two buttons: one to save the drawing that's been made, and one to delete the drawing.

In our `index.html`, we'll create a sort of control panel, with a `div` containing our two buttons:

```html
<body>
  <div id="controls">
    <button id="saveDrawing">Save to Computer</button>
    <button id="clearDrawing">DELETE DRAWING</button>
  </div>

  <script src="https://www.gstatic.com/firebasejs/12.19.0/firebase-app-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/12.19.0/firebase-auth-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/12.19.0/firebase-database-compat.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/p5@1.11.13/lib/p5.min.js"></script>
  <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
  <script src="script.js"></script>
</body>
```

In our `script.js`, we'll create the functionality behind these two buttons, and then attach it to the HTML elements using jQuery. Add this code below everything else in your `script.js`

```js
function drawPointIfMousePressed() {
  if (mouseIsPressed) {
    drawPoint()
  }
}

$('#saveDrawing').on('click', saveDrawing)

function saveDrawing() {}

$('#clearDrawing').on('click', clearDrawing)

function clearDrawing() {}
```

How do we define these functions? Well, we've already seen how to save our canvas -- using the `saveCanvas()` function offered by p5.js! Let's fill in our `saveDrawing()` function:

```js
function saveDrawing() {
  saveCanvas()
}
```

And what of our `clearDrawing()` function? Well, first, we should remove everything currently stored in our Firebase app, and then we should wipe our `points` array:

```js
function clearDrawing() {
  if (pointsData) pointsData.remove()
  points = []
}
```

Right now other screens won't clear when we remove the drawing from Firebase. To fix this, add the following:

```js
function setup() {
  // ...the rest of the setup function
  noLoop()
  firebase.auth().signInAnonymously().then(function () {
    pointsData = firebase.database().ref('points')
    pointsData.on('child_added', function (point) {
      points.push(point.val())
    })
    pointsData.on('child_removed', function () {
      points = []
    })
    loop()
  }).catch(function (error) {
    console.error('Could not sign in to Firebase:', error)
  })

  canvas.mousePressed(drawPoint)
  canvas.mouseMoved(drawPointIfMousePressed)
}
```

Congratulations! Your collaborative drawing app is now complete.

<details>
<summary>The whole script.js</summary>

```js title="script.js"
var config = {
  // your own values from Firebase
}
firebase.initializeApp(config)

var pointsData
var points = []

function setup() {
  var canvas = createCanvas(400, 400)
  background(255)
  fill(0)
  noLoop()
  firebase.auth().signInAnonymously().then(function () {
    pointsData = firebase.database().ref('points')
    pointsData.on('child_added', function (point) {
      points.push(point.val())
    })
    pointsData.on('child_removed', function () {
      points = []
    })
    loop()
  }).catch(function (error) {
    console.error('Could not sign in to Firebase:', error)
  })

  canvas.mousePressed(drawPoint)
  canvas.mouseMoved(drawPointIfMousePressed)
}

function draw() {
  background(255)

  for (var i = 0; i < points.length; i++) {
    var point = points[i]
    circle(point.x, point.y, 5)
  }
}

function drawPoint() {
  if (pointsData) {
    pointsData.push({ x: mouseX, y: mouseY })
  }
}

function drawPointIfMousePressed() {
  if (mouseIsPressed) {
    drawPoint()
  }
}

$('#saveDrawing').on('click', saveDrawing)

function saveDrawing() {
  saveCanvas()
}

$('#clearDrawing').on('click', clearDrawing)

function clearDrawing() {
  if (pointsData) pointsData.remove()
  points = []
}
```

</details>

## Part IV: Publishing and Sharing

Save your files and try it once more. To let other people join, [put your page online](/docs/place-to-code/#put-your-page-online). Then add its domain, like `yourname.github.io`, to the **Authorized domains** in Firebase, or signing in fails there.

Share your URL to the [`#ship`](https://hackclub.slack.com/messages/ship/) channel on Slack, so that everyone can collaborate together!

## Part V: Hacking

You can create other collaboration-driven projects using Firebase, such as a story game! Or use Firebase to organize an internet scavenger hunt!
