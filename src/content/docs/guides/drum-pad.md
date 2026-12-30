---
title: "Drum Pad"
description: "Create a drum pad with HTML, CSS and JavaScript."
type: workshop
authors:
  - { name: "emmanuel39hanks", github: "emmanuel39hanks" }
source: "https://workshops.hackclub.com/drum_pad/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["HTML", "CSS", "JavaScript"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fea-5675-7351-9d86-9618b6b10d01/0screencapture-drum-emmanuel39hanks-repl-co-2020-11-07-23_43_18.png"
imported: true
last_checked: 2026-12-30
changed: improved
---

Ever wondered how you can play sounds with code? In this workshop, we will be creating a drum pad that plays actual sounds.

![Am ready GIF](https://cdn.hackclub.com/01a2b488-1973-7cab-bdbc-09941f8732cd/giphy.gif)

# Overview

_Preview of the Drum Pad we are going to be creating_

![Drum Pad Preview](https://cdn.hackclub.com/01a28fea-5675-7351-9d86-9618b6b10d01/0screencapture-drum-emmanuel39hanks-repl-co-2020-11-07-23_43_18.png)

Apart from building the drum pad, you will also be learning about different types of events, functions, styling, and more with Vanilla JavaScript, HTML, and CSS.

The whole code is at the end, so you can compare.

## Getting started

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer. We'll start with the structure of the drum pad, in `index.html`.

## HTML

We will write most of our HTML code inside the `body` tag. Let's start by creating a header that displays the text `DRUM PAD` using the `h1` tag:

```html
<h1>DRUM PAD</h1>
```

Just under the `h1` tag, we will have three rows and four columns of buttons. Each button will be created with a `div` tag. You can think of a `div` tag as a box or container, and we are using it because each of our buttons will have a boxy look.

```html
<!-- Parent div -->
<div>
  <!-- nested child divs -->
  <div>A</div>
  <div>B</div>
  <div>C</div>
  <div>D</div>
  <div>E</div>
  <div>F</div>
  <div>G</div>
  <div>H</div>
  <div>I</div>
  <div>J</div>
  <div>K</div>
  <div>L</div>
</div>
```

Here, we have a parent `div` tag that nests our button `divs`, and then we label our buttons with letters to easily identify them.

<details>

<summary>Here's what your entire index.html file should look like so far:</summary>

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Drum Pad</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
</head>
<body>
    <h1>DRUM PAD</h1>
    <div>
        <div>A</div>
        <div>B</div>
        <div>C</div>
        <div>D</div>
        <div>E</div>
        <div>F</div>
        <div>G</div>
        <div>H</div>
        <div>I</div>
        <div>J</div>
        <div>K</div>
        <div>L</div>
    </div>
  <script src="script.js"></script>
</body>
</html>
```

</details>

When we run our code, it will look like this at the moment:

![Preview of HTML with no CSS](https://cdn.hackclub.com/01a28fea-58d9-782f-9348-3a7faeda4adc/0screencapture-drumpad-emmanuel39hanks-repl-co-2020-11-03-08_36_46.png)

# CSS

Now let's write some CSS styles for our drum pad to make it look visually appealing!

Navigate to your `style.css` file and add the following code:

```css
body {
  background-color: #fff;
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  font-family: sans-serif;
}
```

When we run our code, you will see that our content has been aligned to the center, and that's because we changed the properties of our `body` tag, and the tag basically renders the content on a web page.

![Preview of HTML with CSS applied, to change the layout](https://cdn.hackclub.com/01a28fea-5b4c-7bf7-93ed-a5a6ee33ea55/0screencapture-drumpad-emmanuel39hanks-repl-co-2020-11-03-08_35_57.png)

## Classes

We're going to be using classes to add styling to our `div` tags. A class name is an HTML attribute that points to a tag or a group of tags that have the same class name. Classes are used by CSS and JavaScript to select and access specific tags. The class attribute can be used on any HTML tag by adding the keyword `class=""` to it.

Let's navigate back to our `index.html`, We will give our parent `div` tag the class name `pad`, and all our nested `div` tags will get the class name `box` which will apply the styling that our classes have.

```html
<div class="pad">
  <div class="box">A</div>
  <div class="box">B</div>
  <div class="box">C</div>
  <div class="box">D</div>
  <div class="box">E</div>
  <div class="box">F</div>
  <div class="box">G</div>
  <div class="box">H</div>
  <div class="box">I</div>
  <div class="box">J</div>
  <div class="box">K</div>
  <div class="box">L</div>
</div>
```

Now navigate to your `style.css`, and change your header's font size, color, and letter spacing using the following code:

```css
h1 {
  color: #000;
  font-size: 5vw;
  letter-spacing: 6px; 
}
```

Then we create three rows and four columns to correctly align our header and buttons.

```css
.pad {
  width: 500px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}
```

We will write styling for our class name `.box`, to specify our buttons unique styling.

```css
.box {
  width: 100px;
  height: 100px;
  margin: 10px 0;
  user-select: none;
  box-shadow: 0 8px 6px -6px black;
  background-color: #444;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
  color: rgba(255, 255, 255, 0.4);
  border: 4px solid;
}
```

And when we run our code again, it should look like this:

![Preview of HTML with layout CSS applied, the pads are in a grid and all gray borders](https://cdn.hackclub.com/01a28fea-5675-7351-9d86-9618b6b10d01/0screencapture-drum-emmanuel39hanks-repl-co-2020-11-07-23_43_18.png)

We will then add styling that adds hovering effects, inactive or active states to our buttons:

```css
.box:hover {
  background-color: rgb(80, 80, 80);
  cursor: pointer;
}

.box:active {
  background-color: #444;
  transform: scale(1.1);
  transition: all 0.2s;
}
```

Now that we have finished our styling, let's work on our drum pad functionality.

## JavaScript

Right now, when you click on the buttons, no sound plays. We need to write some JavaScript code that will play sounds.

Navigate to your `script.js` file and add the following code:

```javascript
function play(link) {
  let audio = new Audio(link);
  audio.load();
  audio.play();
}
```

- First, we created a function called `play()`. It receives a parameter `link`, which is the link to the sound.
- Inside the function, we create a [JavaScript Audio object](https://developer.mozilla.org/en-US/docs/Web/API/HTMLAudioElement/Audio) and pass the link to the object.
- Then, we load the audio with the `load()` function (part of the Audio object)
- And finally, we play our sound using the Audio object's `play()` function

All the building blocks are in place. Now, all we need to do is play the sound when a button is clicked.

It turns out running a function when you click on an HTML element is super easy! HTML has a built-in [onclick event](https://www.w3schools.com/jsref/event_onclick.asp). So, all we need to do to play a sound when you click one of the boxes is run the `play()` function we just wrote when the user clicks a box.

Navigate back to the `index.html` file, and modify your divs to include these `onclick` events:

```html
<div class="pad">
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/CR78/snare.mp3')">A</div>
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/CR78/kick.mp3')">B</div>
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/CR78/hihat.mp3')">C</div>
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/snare.mp3')">D</div>
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/kick.mp3')">E</div>
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/hihat.mp3')">F</div>
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/tom1.mp3')">G</div>
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/tom2.mp3')">H</div>
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/tom3.mp3')">I</div>
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/Techno/snare.mp3')">J</div>
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/Techno/kick.mp3')">K</div>
  <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/Techno/hihat.mp3')">L</div>
</div>
```

If you run your code now, you should see a working drum pad!

![We did it GIF](https://cdn.hackclub.com/01a2b488-3040-739b-b302-44b3dd2bb5eb/giphy.gif)

No sound? Compare your files with these.

<details>
<summary>The whole index.html</summary>

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Drum Pad</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
</head>
<body>
    <h1>DRUM PAD</h1>
    <div class="pad">
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/CR78/snare.mp3')">A</div>
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/CR78/kick.mp3')">B</div>
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/CR78/hihat.mp3')">C</div>
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/snare.mp3')">D</div>
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/kick.mp3')">E</div>
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/hihat.mp3')">F</div>
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/tom1.mp3')">G</div>
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/tom2.mp3')">H</div>
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/acoustic-kit/tom3.mp3')">I</div>
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/Techno/snare.mp3')">J</div>
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/Techno/kick.mp3')">K</div>
      <div class="box" onclick="play('https://tonejs.github.io/audio/drum-samples/Techno/hihat.mp3')">L</div>
    </div>
    <script src="script.js"></script>
</body>
</html>
```

</details>

<details>
<summary>The whole style.css</summary>

```css
body {
  background-color: #fff;
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  font-family: sans-serif;
}

h1 {
  color: #000;
  font-size: 5vw;
  letter-spacing: 6px; 
}

.pad {
  width: 500px;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.box {
  width: 100px;
  height: 100px;
  margin: 10px 0;
  user-select: none;
  box-shadow: 0 8px 6px -6px black;
  background-color: #444;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
  color: rgba(255, 255, 255, 0.4);
  border: 4px solid;
}

.box:hover {
  background-color: rgb(80, 80, 80);
  cursor: pointer;
}

.box:active {
  background-color: #444;
  transform: scale(1.1);
  transition: all 0.2s;
}
```

</details>

<details>
<summary>The whole script.js</summary>

```javascript
function play(link) {
  let audio = new Audio(link);
  audio.load();
  audio.play();
}
```

</details>

## Hacking

Now that you have finished building, [put your drum pad online](/docs/place-to-code/#put-your-page-online) and share the link with your friends and in the Hack Club Slack.

But you're not done yet. There are many ways this project can be expanded on. Here are a few examples:

- **Play an automated beat track**
- **Play the drum pad with your keyboard**
- **Give it a new look with CSS**

<details>

<summary>Resources:</summary>

- [JavaScript Audio Object](https://www.w3schools.com/JSREF/dom_obj_audio.asp)
- [JavaScript onclick event](https://www.w3schools.com/jsref/event_onclick.asp)
- [CSS flex-direction](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-direction)
- [CSS flex-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-wrap)
- [CSS justify-content](https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content)
- [CSS Flex box](https://www.w3schools.com/css/css3_flexbox.asp)
- [CSS overflow](https://developer.mozilla.org/en-US/docs/Web/CSS/overflow)
- [CSS font-size](https://developer.mozilla.org/en-US/docs/Web/CSS/font-size)
- [CSS letter-spacing](https://developer.mozilla.org/en-US/docs/Web/CSS/letter-spacing)
- [CSS transition](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transitions/Using_CSS_transitions)
- [CSS transform](https://developer.mozilla.org/en-US/docs/Web/CSS/transform)
- [CSS :hover pseudo class](https://developer.mozilla.org/en-US/docs/Web/CSS/:hover)
- [CSS :active pseudo class](https://developer.mozilla.org/en-US/docs/Web/CSS/:active)
- [CSS cursor](https://developer.mozilla.org/en-US/docs/Web/CSS/cursor)
- [CSS lighten & darken function](https://css-tricks.com/snippets/javascript/lighten-darken-color/)
- [CSS border](https://developer.mozilla.org/en-US/docs/Web/CSS/border)
- [CSS rgba function](https://www.w3schools.com/cssref/func_rgba.asp)
- [CSS box-shadow](https://developer.mozilla.org/en-US/docs/Web/CSS/box-shadow)
- [CSS align-items](https://developer.mozilla.org/en-US/docs/Web/CSS/align-items)
- [CSS font-family](https://www.w3schools.com/css/css_font.asp)

</details>

Now it's up to you! Do anything with this project, go on and implement something crazy.
