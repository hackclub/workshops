---
title: "That Was Easy"
description: "Make a website with buttons that play sounds."
type: workshop
authors:
  - { name: "jkwok91", github: "jkwok91" }
source: "https://workshops.hackclub.com/that_was_easy/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Web apps"
languages: ["HTML", "JavaScript", "CSS"]
difficulty: beginner
time: "1 hour"
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-e708-7c4e-9a3f-00357e3514e1/that-was-easy.png"
---

![A page with a large red button that says Easy](https://cdn.hackclub.com/01a28ff2-156c-7bf2-b61a-422340dd8149/2final.png)

This workshop should take around 1 hour.

[Live demo](/demos/that-was-easy/) · [Original code](https://github.com/hackclub/workshops/tree/main/examples/that-was-easy/final)

---

Hey there! Today we're gonna build a replica of the Staples Easy Button that'll make sounds when clicked.

<img src="https://cdn.hackclub.com/01a2b5bd-b023-7479-ae0f-cd3741761581/clicking_button.gif" width="130" align="right" alt="A hand presses a red Easy Button">

Just like in Personal Website, we'll be using HTML to build stuff for your browser.

On top of that, we'll be introducing JavaScript, a new programming language that'll let us do a bunch of neat-o things on the site, like play sounds in your browser.

If this feels like an exorbitant amount of new tools -- you're absolutely right. But no need to fret, we'll be biting these off in manageable chunks. And remember, you're not expected to understand everything by the end of this workshop.

## Part I: Set-up

### Getting ready

First, [set up a web page](/docs/place-to-code/#a-web-page) with three files next to each other, `index.html`, `script.js` and `style.css`.

From there, clear the contents of `index.html` and paste in the following

```html
<!DOCTYPE html>
<html>
  <head>
    <title>That Was Easy</title>
  </head>
  <body></body>
</html>
```

Similar to our HTML file in the [Personal Website workshop](/guides/personal-website/), we have a bare template upon which we will build interactions for the user. As you can see, we've named this page "That Was Easy" using the title (`<title>`) tag.

Save, and look at your page: it should still be blank.

### Adding `script.js` to the HTML File

As you can see in the pane on the left (called a file tree) we have an `script.js` file. Since HTML depends on JavaScript to make our button play sounds, we must include a reference to the JavaScript file within the HTML file. We can do this by using an HTML tag called the script tag (`<script>`), which is how JavaScript files are included in HTML files.

The script tag has an attribute called source (`src`), which is where we will fill in the URL to the JavaScript file we want to include.

Let's write this line of code inside the **body** of the HTML file, to include our `script.js` file:

```html
<script src="script.js"></script>
```

There! Now our HTML file knows that it should grab the `script.js` file.

Now we have successfully hooked up the JavaScript to the HTML. Our `index.html` now looks like this:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>That Was Easy</title>
  </head>
  <body>
    <script src="script.js"></script>
  </body>
</html>
```

### Adding `style.css` to the HTML File

Lastly, we'll add our `style.css` to the HTML file. Add it to the **head** of `index.html` under the title, like so:

```html
<head>
  <title>That Was Easy</title>
  <link href="style.css" rel="stylesheet" />
</head>
```

`index.html` now looks like this:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>That Was Easy</title>
    <link href="style.css" rel="stylesheet" />
  </head>
  <body>
    <script src="script.js"></script>
  </body>
</html>
```

## Part II: The HTML File

### Adding the Button

Now that we've set up our HTML file, let's add a button using the [`<button>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button).

We use the button tag by typing the text we want on the button between the start (`<button>`) and close (`</button>`) tags. Create a button in the **body** of `index.html`, by typing a line above the `script` tags, like so:

```html
<body>
  <button>Easy</button>

  <script src="script.js"></script>
</body>
```

This button will say "Easy" on it. Save and refresh live preview to see it.

You can have any text on your button.

Now `index.html` looks like this:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>That Was Easy</title>
    <link href="style.css" rel="stylesheet" />
  </head>
  <body>
    <button>Easy</button>

    <script src="script.js"></script>
  </body>
</html>
```

As a user, we can identify this button as the "Easy" button. But how will we identify it in code? One easy way is to supply each with an attribute known as an "`id`."

### Adding an `id` to the Button

An `id` is a unique-valued attribute we can add to HTML elements. We'll give our button its own `id` by modifying the previously added line, which will help us assign the corresponding sound to it.

```html
<button id="easy">Easy</button>
```

Our HTML now looks like this:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>That Was Easy</title>
    <link href="style.css" rel="stylesheet" />
  </head>
  <body>
    <button id="easy">Easy</button>

    <script src="script.js"></script>
  </body>
</html>
```

## Part III: The JavaScript File

Now it's time to write the functionality behind our sound-playing button. We can separate this into several steps:

- playing a sound
- creating a function that plays the sound
- detecting a click on the button, and executing the function when that happens

Let's open up `script.js` and start writing JavaScript!

### Playing the Sound

JavaScript makes using audio easy with the Audio object. We are going to play audio in our code by creating an Audio object for our `.mp3` file.

We'll be storing the Audio object in a variable. A variable in JavaScript is something that stores a value. First, let's declare the existence of our variable by typing the following into `script.js`:

```js
var thatWasEasy
```

Go ahead and download our "That was easy" audio: [that_was_easy.mp3](https://raw.githubusercontent.com/hackclub/workshops/main/examples/that-was-easy/final/that_was_easy.mp3). (The workshop's original sound file is no longer online, so this one was recorded with a speech synthesiser. Any short sound file works, so you can record your own too.)

Once you've downloaded the audio file, move it into your project's folder, next to `index.html`. In an online editor you can usually drag the file into the list of files.

Next, we'll make a new Audio object with the `that_was_easy.mp3`, and assign it to our variable, by modifying the line we just added:

```diff
- var thatWasEasy;
+ var thatWasEasy = new Audio("that_was_easy.mp3");
```

Here, we've created a new `Audio` object that will have the sound `that_was_easy.mp3`, and assigned the Audio object to a variable named `thatWasEasy` which we declared in the same line.

And we'll play the sound by using a built-in method (`.play()`) included in the Audio object. We'll add this line beneath the creation of `thatWasEasy`, like so:

```js
var thatWasEasy = new Audio('that_was_easy.mp3')
thatWasEasy.play()
```

`.play()` is a function that is a part of the Audio object, and it plays the sound.

Yay! We've added audio to our webpage.

Now if you save and reload your page, you may get to hear your "That was easy!" audio play. If it doesn't play, no need to fret, adding the button click will make it work :)

### Creating Functions

Right now, the browser tries to play the sound when the page loads, and it might block that autoplay. But we don't want this. We want the sound to play at our command.

To have a little more control over this, let's create a function that will play the sound only when we call the function. A function in JavaScript stores a set of instructions in a variable. We can call the function to execute these instructions whenever we want.

We can create a function by **enclosing the code we've already written in the following way**:

```diff
- var thatWasEasy = new Audio("that_was_easy.mp3");
- thatWasEasy.play();

+ function sayThatWasEasy() {
+   var thatWasEasy = new Audio("that_was_easy.mp3");
+   thatWasEasy.play();
+ }
```

Now, if we run our project, we'll find that nothing happens at all. Even when we press the button, no functions get called.

It's time to connect the button to our sound function.

### Detecting the Click

In order to connect the button and the function, we must first identify the button in `script.js`. Conveniently, we've given the button an `id` attribute in our `index.html`, making it easy to refer to in `script.js`.

We'll type this below our function, in `script.js`:

```js
var easy = document.querySelector('#easy')
```

`document` is the whole page, and [`querySelector`](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector) finds something on it. The `#` means that we're looking for an `id`. We keep the button in a variable called `easy`.

Now the button should do something when it's clicked. Things that happen on a page, like a click or a key press, are called [events](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events). Add this line:

```js
easy.addEventListener('click', sayThatWasEasy)
```

`addEventListener` needs two things:

1. The name of the event to wait for, here `'click'`.
2. The function to run when it happens, here `sayThatWasEasy`. There are no `()` behind it, because the browser should run it later, not right now.

Now, save your `script.js` file and try clicking on the "Easy" button! Congratulations!

Your JavaScript file should now look like this:

```js
function sayThatWasEasy() {
  var thatWasEasy = new Audio('that_was_easy.mp3')
  thatWasEasy.play()
}

var easy = document.querySelector('#easy')
easy.addEventListener('click', sayThatWasEasy)
```

## Part IV: The CSS File

Our button looks a little pathetic in its small default form. Open up `style.css` and let's spruce it up with some CSS!

First, let's select it! Using our very handy `id`:

```css
#easy {
}
```

And now let's make it bigger. A lot bigger.

```css
#easy {
  width: 300px;
  height: 300px;
}
```

Looking good so far. Let's change the shape:

```css
#easy {
  width: 300px;
  height: 300px;
  border-radius: 150px;
}
```

Next, we'll set the border color to be black and the background color to red:

```css
#easy {
  width: 300px;
  height: 300px;
  border-radius: 150px;
  border-color: black;
  background-color: red;
}
```

Finally, we'll increase the text size and change the text color to white:

```css
#easy {
  width: 300px;
  height: 300px;
  border-radius: 150px;
  border-color: black;
  background-color: red;
  font-size: 50px;
  color: white;
}
```

It's beautiful!

## Part V: Upgrading

Maybe you'd like to use this button mouse-free. Maybe you prefer using the keyboard to navigate your computer. Well, we can make that happen.

### Detecting Keyboard Inputs on the Page

We used `addEventListener` on the button to react to clicks. Let's use it on the whole page to listen for a key going down. Add this at the bottom of `script.js`.

```js
document.addEventListener('keydown', delegateKeypress)

function delegateKeypress(event) {
  console.log(event.key)
}
```

Click inside the page, press a few keys and look in your browser's console.

### Attaching Keyboard Inputs to Sound

For the space bar, `event.key` is a single space. Replace the log with a check for that value. `preventDefault()` stops the page scrolling or the focused button getting an extra click. `event.repeat` tells us when the key is being held down.

```js
function delegateKeypress(event) {
  if (event.key === ' ') {
    event.preventDefault()
    if (event.repeat) return
    var thatWasEasy = new Audio('that_was_easy.mp3')
    thatWasEasy.play()
  }
}
```

Now if we press the space bar, we will hear "That was easy!".

But wait, that's the same code twice. The button already plays the sound when it's clicked. So why don't we just click it, with code? Every button has a `click()` method that does exactly that:

```diff
function delegateKeypress(event) {
  if (event.key === ' ') {
    event.preventDefault()
    if (event.repeat) return
-   var thatWasEasy = new Audio('that_was_easy.mp3')
-   thatWasEasy.play()
+   easy.click()
  }
}
```

The button notices the click and runs `sayThatWasEasy()`, just like when you use the mouse.

Our JavaScript file now looks like this:

```js
function sayThatWasEasy() {
  var thatWasEasy = new Audio('that_was_easy.mp3')
  thatWasEasy.play()
}

var easy = document.querySelector('#easy')
easy.addEventListener('click', sayThatWasEasy)

document.addEventListener('keydown', delegateKeypress)

function delegateKeypress(event) {
  if (event.key === ' ') {
    event.preventDefault()
    if (event.repeat) return
    easy.click()
  }
}
```

And that's it! Save your new `script.js`, reload the page and try out the key binding!

## Part VI: Hacking

Now that you know how to add sounds to buttons, you can do many things, including but not limited to:

- Customize with more sounds (just add more buttons and sounds) [Orpheus Remix](http://prophetorpheus.github.io/soundboard/)
  - Use sounds of someone speaking and construct silly sentences
- `setInterval` for looping. Tell someone how easy it was, forever.
- Change what this button does. Maybe it doesn't play a sound. Maybe it changes the background color! Maybe it trolls the user and closes the tab!
- Bind more actions to keys. Surprise me.

**Made by Professionals:**

- [Cookie Clicker](http://orteil.dashnet.org/cookieclicker/)
- [Buttons!](http://dhmholley.co.uk/buttons/)
- [The Useless Web](http://www.theuselessweb.com)
- [RGB](http://www.rrrgggbbb.com)
