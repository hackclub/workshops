---
title: "Speech Recognition"
description: "Create a speech recognition app with JavaScript."
type: workshop
authors:
  - { name: "wollygfx", github: "wollygfx" }
source: "https://workshops.hackclub.com/speech_recognition/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "CSS", "HTML"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28ff1-2d01-7cbd-b07b-f8d86979bf61/0image.png"
imported: true
last_checked: 2026-12-19
changed: improved
---

In this workshop, you'll learn how to make a speech recognition app: speak and your words appear in a text box, then press PLAY to hear them read back. Follow along with me and see how easy it is 🚀

![Speech recognition app](https://cdn.hackclub.com/01a28ff1-2d01-7cbd-b07b-f8d86979bf61/0image.png)


*Note: Use Google Chrome for this workshop, because speech recognition support is patchy in other browsers. You'll also need a computer that has a microphone, and an internet connection: Chrome may send audio to an online service to turn it into text. Stick to a harmless test phrase.*

## Setup

This workshop requires a very basic knowledge of HTML and JavaScript. Don’t worry if you get stuck at some point in the workshop, everything is explained the best way for you to understand!

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer. Its starter `index.html` already links `style.css` in the `<head>` and `script.js` at the bottom of the `<body>`.

## HTML

Start in the `index.html` file.

The first thing we need to do is create a `div` container with the class `main-container` with 2 more `div` elements inside. The first `div` container will have 3 `button` elements in, and the second one will have a `textarea` element. Put all of this in between the `<body>` `</body>` tags, above the `<script>` line, and leave the `<head>` as it is.

Here's what your HTML body will look like once you've done this:

``` html
<body>
  <div class="main-container">
    <div>
      <button id="btnStartRecord">START</button>
      <button id="btnStopRecord">STOP</button>
      <button id="playText">PLAY</button>
    </div>

    <div>
      <textarea id="text" cols="30" rows="10"></textarea>
    </div>
  </div>
  <script src="script.js"></script>
</body>
```

- Using the `<div>` tag, we are creating a container, in which the `START`, `STOP` and `PLAY` buttons are going to be in.
- Each button will have an `id` that will let us work with our buttons later in JavaScript.
- We are creating a `<textarea>` element, in which all the text will be in.
- The `<script>` element is linking our JavaScript file with our HTML document.

This is the result of the code above:

![HTML](https://cdn.hackclub.com/01a28ff1-2fde-7e5e-9c5c-55dc56bd07e0/0image.png)

Nice! This is all the HTML we need to write. Now, let's add some styling.

## CSS

Navigate to the `style.css` file.

First, we'll give to our website a background color:

```css
body {
  margin: 0;
  background: #c5c5c5;
}
```

Then, we want to center the `main-container` vertically and horizontally on the page.

```css
.main-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
}
```

Let's break this down:
- `display: flex` turns the container into a flex box, which lets us line up the elements inside it.
- `flex-direction: column` stacks those elements from top to bottom, so the buttons sit above the text box.
- `justify-content: center` centers them along that column, which means vertically.
- `align-items: center` centers them across it, which means horizontally.
- `height: 100vh` makes the container as tall as the window. Without it there would be no spare room to center anything in vertically.

Here's how our website looks so far:

![CSS Result 1](https://cdn.hackclub.com/01a28ff1-327c-7979-88d3-f17b848dc82e/0image.png)

And finally, we'll style the `button` and `textarea` elements.

```css
button {
  background-color: #34495E;
  color: #fff;
  font-size: 15px;
  padding: 8px 20px;
  margin: 0 3px 5px 0;
  border: 0;
  border-radius: 2px;
  cursor: pointer;
}

#text {
  border: 2px #34495E solid;
  border-radius: 2px;
  overflow-y: scroll;
}
```

Let's break this down:

- The `background-color`, `color` and `font-size` properties give the buttons a background color, a color to the text and a size to the text respectively.
- The `padding` and `margin` properties are part of the [CSS box model](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Introduction).
- The `border` and `border-radius` allow you to specify the style, width, and color of an element's border and define the radius of the element's corners respectively.
- The `cursor` property sets the type of mouse cursor, if any, to show when the mouse pointer is over the buttons.
- The `overflow-y` property sets what shows when content overflows a block-level element's top and bottom edges. This may be nothing, a scroll bar, or the overflow content.

Finally, this is what our website looks like:

![CSS Final result](https://cdn.hackclub.com/01a28ff1-35c7-7b3e-8c36-4b80d2522607/0image.png)

## JavaScript

Now that we've styled our page, let's write some JavaScript! Navigate to the `script.js` file.

First, we'll need to take the buttons from our HTML document and then assign them to the following variables:

```js
const btnStartRecord = document.getElementById('btnStartRecord');
const btnStopRecord = document.getElementById('btnStopRecord');
const btnPlayText = document.getElementById('playText');
const text = document.getElementById('text');
```

Let's break this down:
- Using the method `document.getElementById()`, we are getting the elements in the document that have the corresponding IDs.
- We are holding those elements that we got in [constant](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const) variables.

Speech recognition is not supported in every browser. Use the standard `SpeechRecognition` name when available, with `webkitSpeechRecognition` as a compatibility fallback. If neither exists, disable the recording buttons and let the user know that typing and text-to-speech are still available.

```js
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
} else {
  btnStartRecord.disabled = true;
  btnStopRecord.disabled = true;
  text.placeholder = 'Speech recognition is not supported in this browser. You can still type text and use Play.';
}
```

Now we can control the way the speech recognition constructor works:

```js
if (recognition) {
  recognition.lang = 'en-US';
  recognition.continuous = true;
  recognition.interimResults = false;
}
```

- `recognition.lang` is used to set a language for the speech recognition. For example, use `en-US` for US English or `es-ES` for Spanish as spoken in Spain.
- `recognition.continuous` sets whether the microphone keeps listening after your first phrase. With `true` it carries on until you press STOP or you stay quiet for too long.
- `recognition.interimResults` sets whether you get rough guesses while you are still talking. We leave it as `false`, so we only get each phrase once the browser has settled on it and nothing is added to the text twice.

The next thing we want to do is return the results that the speech recognition app got:

```js
if (recognition) {
  recognition.onresult = (event) => {
    const results = event.results;
    const sentence = results[results.length - 1][0].transcript;
    text.value += sentence;
  };
}
```

- The `onresult` property of the SpeechRecognition interface represents an event handler that will run when the speech recognition service returns a result — a word or phrase has been positively recognized and this has been communicated back to the app.
- The `results` variable holds every result since you pressed START. You can read it like an array.
- `results[results.length - 1]` is the newest result, and `[0]` is the browser's best guess for it. Its `transcript` is the text, which we store in `sentence`.
- Finally, `text.value += sentence;` adds that text to the end of whatever is already in the text box, using the `+=` operator.

Now, we'll create an event that shows a message when the speech recognition ends.

```js
if (recognition) {
  recognition.onend = () => {
    btnStartRecord.disabled = false;
    console.log('the microphone stops listening');
  };
}
```

- The `console.log` is a function that writes a message to **log** on the debugging **console**
- `recognition.onend` is an event that runs certain code when the speech recognition ends.

And we'll create another event that shows us when an error occurs.

```js
if (recognition) {
  recognition.onerror = (event) => {
    console.log(event.error);
  };
}
```

- `recognition.onerror` runs certain code when an error occurs.
- `console.log (event.error)` writes in the console the occurred error.

Now, we'll make the buttons work when they are clicked.

```js
btnStartRecord.addEventListener('click', () => {
  if (recognition) {
    recognition.start();
    btnStartRecord.disabled = true;
  }
});
btnStopRecord.addEventListener('click', () => {
  if (recognition) recognition.stop();
});
btnPlayText.addEventListener('click', () => {
  readText(text.value);
});
```

- The method **`addEventListener()`** sets up a function that will be called whenever the `click` event is delivered to the buttons.
- The `recognition.start()` method starts listening. We disable START until `onend` so a second click can't start it twice.
- The `recognition.stop()` method stops listening and still turns what you just said into text. (There is also `recognition.abort()`, which stops and throws that last bit away.)
- In the third event listener we are calling the function `readText()` that we'll create.

The last thing we'll do is to create a function that reads the text gotten from the speech recognition app.

```js
function readText(text) {
  const speech = new SpeechSynthesisUtterance();
  speech.text = text;
  speech.volume = 1;
  speech.rate = 1;
  speech.pitch = 1;
  window.speechSynthesis.speak(speech);
}
```

Let's break this down:

- First we are creating an object called `SpeechSynthesisUtterance`. It contains the content the speech service should read and information about how to read it.
- `speech.text` defines which text is going to be read, in this case it will be the text inside of the `<textarea>` element in our document.
- The property `speech.volume` of the interface gets and sets the volume that the utterance will be spoken at
- The `speech.rate` property of the interface gets and sets the speed at which the utterance will be spoken at.
- The `speech.pitch` property of the interface gets and sets the pitch at which the utterance will be spoken at.
- This line of code `window.speechSynthesis.speak(speech);` makes the speech synthesis start speaking.

### Running the program

Alright, let's test it out! Save, and open your page in a tab of its own in Google Chrome. Click **START**, allow microphone access and say “Hello, Hack Club!” Press **STOP**. Check that your words appear, correct any mistakes in the box and click **PLAY** to hear the edited version.

If it doesn't work, press <kbd>F12</kbd> (<kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>I</kbd> on a Mac) and open **Console**. A message such as `not-allowed` means the browser was not given the microphone, and `no-speech` means it didn't hear anything. Otherwise, go through your code line by line and try to see if you can find what went wrong. If you're stuck, ask your club leader.

<details>

<summary>Here's the final JavaScript code:</summary>

```js
const btnStartRecord = document.getElementById('btnStartRecord');
const btnStopRecord = document.getElementById('btnStopRecord');
const btnPlayText = document.getElementById('playText');
const text = document.getElementById('text');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
} else {
  btnStartRecord.disabled = true;
  btnStopRecord.disabled = true;
  text.placeholder = 'Speech recognition is not supported in this browser. You can still type text and use Play.';
}

if (recognition) {
  recognition.lang = 'en-US';
  recognition.continuous = true;
  recognition.interimResults = false;

  recognition.onresult = (event) => {
    const results = event.results;
    const sentence = results[results.length - 1][0].transcript;
    text.value += sentence;
  };

  recognition.onend = () => {
    btnStartRecord.disabled = false;
    console.log('the microphone stops listening');
  };

  recognition.onerror = (event) => {
    console.log(event.error);
  };
}

btnStartRecord.addEventListener('click', () => {
  if (recognition) {
    recognition.start();
    btnStartRecord.disabled = true;
  }
});

btnStopRecord.addEventListener('click', () => {
  if (recognition) recognition.stop();
});

btnPlayText.addEventListener('click', () => {
  readText(text.value);
});

function readText(text) {
  const speech = new SpeechSynthesisUtterance();
  speech.text = text;
  speech.volume = 1;
  speech.rate = 1;
  speech.pitch = 1;

  window.speechSynthesis.speak(speech);
}
```

</details>

## Hack it
Yay! you made it to the end of this workshop. I know this was a pretty simple workshop, but you can still make pretty complex stuff... Let me give you some ideas:

- Use [if statements](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else) to do certain things when the speech recognition app returns text.
- Create an app that plays, stops and skips songs.
- Style your app to make it look cool.

Here are some demos made by other people:

- [Phrase matcher app](https://mdn.github.io/dom-examples/web-speech-api/phrase-matcher/)
- [This demo changes the background color of the website when a color is recognized](https://mdn.github.io/dom-examples/web-speech-api/speech-color-changer/)
