---
title: "Synth"
description: "Make a synth pad with Tone.js."
type: workshop
authors:
  - { name: "polytroper", github: "polytroper" }
source: "https://workshops.hackclub.com/synth/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML", "CSS"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28ff1-f3ab-7ce7-a366-51de53aada8c/0demo-6.png"
imported: true
last_checked: 2026-12-30
changed: improved
---

Let's make a synth pad, using simple HTML and a fun JavaScript package called Tone.js.

This gets noisy, so **grab your headphones!** Turn the volume down a bit before you start.

![Dragging across the Synth](https://cdn.hackclub.com/01a28ff1-e7c8-7422-b5db-77c9a150a2f7/0color_synth.gif)

## Getting Started

You only need one file, `index.html`. [Set up a web page](/docs/place-to-code/#a-web-page) has the steps, in your browser or on your own computer.

Then delete _everything_ inside `index.html`. We'll build it back up from nothing.

![Our starter project](https://cdn.hackclub.com/01a28ff1-ea7c-7d4b-83ae-fbb7ff5debe9/3new_project.png)

We're going to do everything in one file, for the sake of simplicity.

Set up your `index.html` like this:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>synth</title>
  </head>

  <style>
    /* Your CSS will go here... */
  </style>

  <body>
    <!-- Your HTML will go here... -->
  </body>

  <script>
    // Your JS will go here...
  </script>
</html>
```

## HTML

First let's do our HTML. Our synth pad will be one big button, so the HTML is just a single `div` named "pad":

```html
<body>
  <div id="pad"></div>
</body>
```

Now if you run the page, you get... nothing. So let's give that pad some style.

## CSS

We want the pad to occupy the whole page, so we're going to set it to `position: absolute;`. This gives us full control over this `div`'s position and size, instead of placing it relative to its neighbors.

Then we'll set `top`, `left`, `right`, and `bottom` all to 0. This means there will be zero pixels between each side of the `div` and the browser window (in other words, it fills the page).

Finally, we'll set `background: black;` so you can actually see it. `touch-action: none` keeps a drag on the pad from scrolling the page.

Your `style` section should now look like this:

```html
<style>
  #pad {
    position: absolute;

    top: 0;
    left: 0;
    right: 0;
    bottom: 0;

    background: black;
    touch-action: none;
  }
</style>
```

Now if you run the page, you should get a big black rectangle. Which is pretty exciting.

## JavaScript

Let's make some noise using Tone.js. Add this line just before the closing `</html>` tag. It tells the browser to load Tone.js with this page:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.9/Tone.js"></script>
```

Let's add some code to make Tone do something simple. Put this right below it:

```html
<script>
  const synth = new Tone.Synth().toDestination();
</script>
```

This creates a synthesizer. Browsers only allow audio to start after a user action, so we will call `Tone.start()` when the pad is pressed.

This is what you should have until now:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>synth</title>
  </head>

  <style>
    #pad {
      position: absolute;

      top: 0;
      left: 0;
      right: 0;
      bottom: 0;

      background: black;
      touch-action: none;
    }
  </style>

  <body>
    <div id="pad"></div>
  </body>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.9/Tone.js"></script>

  <script>
    const synth = new Tone.Synth().toDestination();
  </script>
</html>
```

## Adding Click/Touch with "Pointer Events"

Ok, now we need a way to turn our tone on and off. We're going to do that by creating two _functions_ and two _listeners_—the functions will turn the synth on and off, and the listeners will activate those functions when a _pointer_ (mouse or finger) is moving through the page.

First, add the `down` and `up` functions:

```js
const synth = new Tone.Synth().toDestination();

async function down(event) {
  await Tone.start();
  synth.triggerAttack(400);
}
function up(event) {
  synth.triggerRelease();
}
```

Now let's listen for `pointerdown` and `pointerup` events on our pad element. First we need to find the pad using `document.getElementById`:

```js
const synth = new Tone.Synth().toDestination();
var pad = document.getElementById('pad'); // <--

async function down(event) {
  await Tone.start();
  synth.triggerAttack(400);
}
function up(event) {
  synth.triggerRelease();
}
```

Then we add two listeners to the pad element:

```js
const synth = new Tone.Synth().toDestination();
var pad = document.getElementById('pad');

async function down(event) {
  await Tone.start();
  synth.triggerAttack(400);
}
function up(event) {
  synth.triggerRelease();
}

pad.addEventListener('pointerdown', down); // <--
pad.addEventListener('pointerup', up);     // <--
```

Now if you run your page, the synth should respond to a click!

## Adding a Range of Pitches

It's kind of boring to make just _one_ pitch though. What if the left side of the page was a low pitch, and the right side was a high pitch?

To do that, we need to know where the pointer is.

Our `down` function takes in a variable called `event`, which contains data about our click—including where it happened. To get the number of pixels from the left side of the page, we use `event.pageX`. Get that value and plug it into `synth.triggerAttack` like so:

```js
async function down(event) {
  await Tone.start();
  var x = event.pageX;
  synth.triggerAttack(x);
}
```

Now if you run your page, you should get a low pitch by clicking on the left and a high pitch by clicking on the right!

## Adding a Pitch Label

Ok, so what if we want to know exactly what pitch we're making? Let's add a label to make that clear.

Inside your synth pad, add one more `div`, call it "label", and put CLICK / DRAG inside (we're going to add some dragging action later):

```html
<body>
  <div id="pad">
    <div id="label">CLICK / DRAG</div>
  </div>
</body>
```

Our new label needs some style. Add this to your `style` section to change the text's font, size, color and disable its selection:

```css
#label {
  font: 40px Arial;
  color: white;
  user-select: none;
}
```

Now if you run the page you should get a big white "CLICK / DRAG" in the upper-left corner. Let's put that in the middle of the page.

To center our text, we need to add three new properties to the `#pad` `div`:

- `display: flex;`, which lets `#pad` automatically resize/center things
- `justify-content: center;`, which makes anything inside `#pad` left/right-centered
- `align-items: center;`, which makes anything inside `#pad` top/bottom-centered

Your whole style section should now look like this:

```html
<style>
  #pad {
    position: absolute;

    top: 0;
    left: 0;
    right: 0;
    bottom: 0;

    background: black;
    touch-action: none;

    display: flex;
    justify-content: center;
    align-items: center;
  }

  #label {
    font: 40px Arial;
    color: white;
    user-select: none;
  }
</style>
```

Now your text should be neatly centered—the only problem is that all it says is "CLICK / DRAG".

When we trigger `down`, we want it to change our label to show the pitch. When we trigger `up`, we want it to reset to "CLICK / DRAG".

To change the text inside our label, first we need to grab that label element in JavaScript. Add this to the top of your `script` section:

```js
var label = document.getElementById('label');
```

Now add this to your `down` function to insert your pitch:

```js
label.innerHTML = Math.round(x) + 'Hz';
```

And add this to your `up` function to reset it:

```js
label.innerHTML = 'CLICK / DRAG';
```

Your whole `script` section should now look like this:

```html
<script>
  const synth = new Tone.Synth().toDestination();
  var pad = document.getElementById('pad');
  var label = document.getElementById('label');

  async function down(event) {
    await Tone.start();
    var x = event.pageX;
    synth.triggerAttack(x);
    label.innerHTML = Math.round(x) + 'Hz';
  }
  function up(event) {
    synth.triggerRelease();
    label.innerHTML = 'CLICK / DRAG';
  }

  pad.addEventListener('pointerdown', down);
  pad.addEventListener('pointerup', up);
</script>
```

When you run the page, you should now see the frequency of the pitch you're playing!

## Adding Drag

Now to add that drag feature. For this we need one more function like `up` and `down` called `move`:

```js
function move(event) {
  var x = event.pageX;
  synth.frequency.value = x;
  label.innerHTML = Math.round(x) + 'Hz';
}
```

Notice that this one looks a lot like `down`. It gets the X position of the pointer, and sets the label text to match the pitch. The only difference is that it updates `synth.frequency.value`, since we're just _changing_ the pitch—not starting a new note.

Like `up` and `down`, we also need a listener for `move`:

```js
pad.addEventListener('pointermove', move);
```

Now when you run your page, you should be able to click and drag to change pitch!

![Dragging across our final synth](https://cdn.hackclub.com/01a28ff1-f13f-7474-8b69-80667044dd3d/1drag_pitch.gif)

Ok, one last detail: When you mouse over your page it will trigger `move` and show a frequency, even if you haven't clicked yet. So we just need one more variable to know whether we are dragging. So add a variable for that at the top of your `script` section:

```js
var dragging = false;
```

Put this at the start of `down`, before `await Tone.start()`. Pointer capture keeps sending us events if a drag leaves the pad.

```js
pad.setPointerCapture(event.pointerId);
dragging = true;
```

Right after `await Tone.start()`, add `if (!dragging) return;` in case you let go while the audio was starting. Listen for `pointercancel` as well as `pointerup` so an interrupted touch stops the sound. Put this in your `up` function:

```js
dragging = false;
```

And wrap everything in your `move` function with this:

```js
if (dragging) {
  // your move code
}
```

Now your script section should look something like this:

```html
<script>
  const synth = new Tone.Synth().toDestination();
  var pad = document.getElementById('pad');
  var label = document.getElementById('label');
  var dragging = false;

  async function down(event) {
    pad.setPointerCapture(event.pointerId);
    dragging = true;
    await Tone.start();
    if (!dragging) return;
    var x = event.pageX;
    synth.triggerAttack(x);
    label.innerHTML = Math.round(x) + 'Hz';
  }
  function up(event) {
    dragging = false;
    synth.triggerRelease();
    label.innerHTML = 'CLICK / DRAG';
  }
  function move(event) {
    if (dragging) {
      var x = event.pageX;
      synth.frequency.value = x;
      label.innerHTML = Math.round(x) + 'Hz';
    }
  }

  pad.addEventListener('pointerdown', down);
  pad.addEventListener('pointerup', up);
  pad.addEventListener('pointercancel', up);
  pad.addEventListener('pointermove', move);
</script>
```

Go ahead and try it out. If everything is set up right, you should have a fully-functional sliding synthesizer!

## That's All Folks!

For reference, here's my whole `index.html` file at the end of writing this:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>synth</title>
  </head>

  <style>
    #pad {
      position: absolute;

      top: 0;
      left: 0;
      right: 0;
      bottom: 0;

      background: black;
      touch-action: none;

      display: flex;
      justify-content: center;
      align-items: center;
    }

    #label {
      font: 40px Arial;
      color: white;
      user-select: none;
    }
  </style>

  <body>
    <div id="pad">
      <div id="label">CLICK / DRAG</div>
    </div>
  </body>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.9/Tone.js"></script>

  <script>
    const synth = new Tone.Synth().toDestination();
    var pad = document.getElementById('pad');
    var label = document.getElementById('label');
    var dragging = false;

    async function down(event) {
      pad.setPointerCapture(event.pointerId);
      dragging = true;
      await Tone.start();
      if (!dragging) return;
      var x = event.pageX;
      synth.triggerAttack(x);
      label.innerHTML = Math.round(x) + 'Hz';
    }
    function up(event) {
      dragging = false;
      synth.triggerRelease();
      label.innerHTML = 'CLICK / DRAG';
    }
    function move(event) {
      if (dragging) {
        var x = event.pageX;
        synth.frequency.value = x;
        label.innerHTML = Math.round(x) + 'Hz';
      }
    }

    pad.addEventListener('pointerdown', down);
    pad.addEventListener('pointerup', up);
    pad.addEventListener('pointercancel', up);
    pad.addEventListener('pointermove', move);
  </script>
</html>
```

See the colors in the GIF at the top? Try changing the background color as you drag, or experiment with a different sound!
