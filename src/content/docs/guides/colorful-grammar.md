---
title: "Color the Screen with Your Words"
description: "Let your words color the screen as you type!"
type: jam
authors:
  - { name: "sahitid", github: "sahitid" }
source: "https://jams.hackclub.com/jam/colorful-grammar"
topics: [Web]
languages: ["JavaScript", "CSS", "HTML"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fe8-d7af-7777-8545-c217eb390683/0demo.png"
imported: true
changed: improved
---

Converting words to colors is a difficult concept to wrap your head around when you first think about it, but that’s exactly what you’re going to do in this workshop. You’re going to build a website that allows you to type all over the screen and watch the color of your screen change based on the number of verbs, nouns, adjectives, and adverbs in the text.

## Getting started

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

We’re going to use [WordPOS](https://github.com/moos/wordpos), a cool dictionary library that identifies the grammar type of a given word (e.g. noun, verb, etc).

Let’s start by importing it. Just before the end of the `<head>` tag of your `index.html` file, add this line:

```html
<script src="https://cdn.jsdelivr.net/npm/wordpos-web@1.0.2/dist/wordpos.min.js"></script>
```
## Typing on the screen

Great! Now that we’ve imported the library we need, it’s time to write some code.

In order to use our entire screen as our canvas for writing, we need to create a `<textarea>` in our HTML file and use CSS to make it fill the entire screen.

In the `<body>` of your `index.html` file, just before the line where `script.js` is imported, add this line:

```html
<textarea id="sentence" aria-label="Type a sentence" autofocus></textarea>
```

This creates a [textarea](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/textarea) element with the id “sentence”, and automatically focuses on it so that you don’t have to click on it to start typing. If you look at your page, you’ll see this textarea in the top left corner.

In order to be able to use this textarea as our writing canvas, we’ll need to do some CSS work. Namely:

1. Remove the white background
2. Remove the blue outline around the edges
3. Remove the black border around the edges
4. Make it fill the entire screen without overflowing

Start by adding

```css
textarea {
}
```

to your `style.css` file.

To remove the white background, we use `background: none;`. To remove the blue outline, we use `outline: 0;`. To remove the black border, we use `border: 0;`. Add these three [declarations](https://developer.mozilla.org/en-US/docs/Web/CSS/Syntax) inside the `textarea` [block](https://developer.mozilla.org/en-US/docs/Web/CSS/Syntax) of your `style.css` file. When you’re done, the file should look like this:

```css
textarea {
  background: none;
  outline: 0;
  border: 0;
}
```

Save, and the textarea seems to have disappeared. But if you click at the top left corner of the preview, you’ll notice that you can still type. The textarea is still there—you’ve just made it invisible.

We still need to make the textarea fill the whole screen. Add `width: 100%;` and `height: 100%;` to the `textarea` block in your `style.css` file. While you’re at it, go ahead and also add `font-size: 48px`, which makes the font size bigger.

```css
textarea {
  background: none;
  outline: 0;
  border: 0;
  width: 100%;
  height: 100%;
  font-size: 48px;
}
```

Your textarea still doesn’t quite fill the whole screen, though—these two properties only made it fill 100% of its parent element. In our case, this is the `<body>`, which doesn’t fill the whole screen.

To make the `<body>` fill the whole screen, simply add

```css
html,
body {
  margin: 0;
  height: 100%;
}
```

to your `style.css` file.

Save, and the textarea fills the whole screen! But if you type too much, it’ll shift a little bit to the right, obscuring some of the text. We can fix this by adding `padding: 0;` to the `textarea` block. Add `resize: none;` too, so the resize handle in the corner goes away.

Now the textarea fills the whole screen without overflowing!

Just to recap—this is what your entire `style.css` file should now look like:

```css
html,
body {
  margin: 0;
  height: 100%;
}

textarea {
  background: none;
  outline: 0;
  border: 0;
  width: 100%;
  height: 100%;
  font-size: 48px;
  padding: 0;
  resize: none;
}
```

## Coloring our canvas

Now that we can write anywhere on our screen, it’s time to make use of the library we imported earlier.

Navigate to your `script.js` file and add the following:

```js
const wordpos = new WordPOS({
  dictPath: 'https://cdn.jsdelivr.net/npm/wordpos-web@1.0.2/dict'
})
```

This initializes a new instance of the WordPOS library with a dictionary to identify words with.

Under this, get the textarea. We gave it the id “sentence”, and `#` means “id” to `querySelector`:

```js
const box = document.querySelector('#sentence')
```

Now, let’s write a function that updates the background of our page. It starts by reading the text. If the box is empty, it turns the background red and stops.

```js
async function updateBackground() {
  const sentence = box.value
  if (!sentence.trim()) {
    document.body.style.backgroundColor = 'red'
    return
  }
}
```

After the `if`, still inside the function, ask WordPOS what kind of words are in the sentence:

```js
const types = await wordpos.getPOS(sentence)
if (box.value !== sentence) return
```

Looking up words takes a moment. `await` waits for the answer, and it only works in a function that starts with `async`. If you’ve typed something new in the meantime, the second line skips the old answer.

## Converting text to a color

The beauty of this workshop is that there are endless ways you can go about creating a color from all of this data, and each will produce a different result. I’m going to show what I personally came up with, but as you read the next steps, be actively thinking of ways you can change it to do something different.

We’re going to be creating our color with the [HSL (Hue, Saturation, Lightness) color system](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/hsl). If you’re not familiar with it, all you need to understand for this demo is that the HSL system uses a color wheel, and you identify a color according to its position on the color wheel in degrees. Also important to note is that colors start a new cycle once you pass 360°. Just like a 60° angle looks the same as a 420 (360 + 60)° angle, 60° on the HSL color system is the same color as 420°: yellow.

[![Color wheel divided into 6 equal parts](https://cdn.hackclub.com/019c5ac0-1c6b-7e80-b58c-d748e5bef67e/hsl-color-wheel.png)](https://cdn.hackclub.com/019c5ac0-1c6b-7e80-b58c-d748e5bef67e/hsl-color-wheel.png)

WordPOS groups words by the parts of speech they can be. `types.verbs.length` counts entries in the verbs list. A word can fit more than one list, and the dictionary can skip common words or repeated words. That's half the fun!

At the end of `updateBackground`, give each list a different step around the wheel. One noun moves us 45° and one verb moves us 90°. The remainder operator `% 360` wraps the result back around the wheel.

```js
const color = (
  90 * types.verbs.length +
  30 * types.adverbs.length +
  45 * types.nouns.length +
  60 * types.adjectives.length +
  15 * types.rest.length
) % 360
```

Now we have a number between 0 and 359. Turn it into an HSL color and make it the background, right below:

```js
document.body.style.backgroundColor = `hsl(${color}, 100%, 50%)`
```

In JavaScript, text between back-ticks can hold a variable: `${color}` is swapped for the number.

We’re almost done! The final step is to run `updateBackground()` once when the page loads, and then each time the text changes. Add these two lines at the very bottom, outside the function. The `input` event also runs when you paste or delete words.

```js
updateBackground()
box.addEventListener('input', updateBackground)
```

Now, your whole `script.js` file should look like this:

```js
const wordpos = new WordPOS({
  dictPath: 'https://cdn.jsdelivr.net/npm/wordpos-web@1.0.2/dict'
})
const box = document.querySelector('#sentence')

async function updateBackground() {
  const sentence = box.value
  if (!sentence.trim()) {
    document.body.style.backgroundColor = 'red'
    return
  }

  const types = await wordpos.getPOS(sentence)
  if (box.value !== sentence) return

  const color = (
    90 * types.verbs.length +
    30 * types.adverbs.length +
    45 * types.nouns.length +
    60 * types.adjectives.length +
    15 * types.rest.length
  ) % 360

  document.body.style.backgroundColor = `hsl(${color}, 100%, 50%)`
}

updateBackground()
box.addEventListener('input', updateBackground)
```

Save and reload. The first lookup downloads the dictionary, which can take a moment. Try typing `elephant`, then add `quickly`. Paste another sentence, then delete everything. The background should change as the word lists change and return to red when the box is empty.

## Hacking

Your journey is far from over. There are endless ways you can make this your own. Here are a few suggestions:

1. Give nouns a bigger step than verbs and try the same sentence again.
2. Why make your background only one color? How about using the CSS [linear-gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/linear-gradient) function? There are many, many different ways you can make a gradient!
3. I kept the saturation and lightness of my color at 100% and 50%, but that doesn’t mean you have to! Try changing those numbers around and see how many new colors you can create.
4. Change the font and size of the text in the textarea

...and much, much more!

Your new task is to hack away at this project until it looks noticeably different from this demo and is totally your own. Go crazy, and good luck!
