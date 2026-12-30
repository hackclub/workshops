---
title: "Splatter Paint in Your Browser"
description: "Crazy colorful splatter paint in your browser with Paper.js."
type: jam
authors:
  - { name: "sahitid", github: "sahitid" }
source: "https://jams.hackclub.com/jam/splatter-paint"
topics: [Web]
languages: ["HTML", "JS", "CSS", "JavaScript"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28ff1-5243-764b-9668-cd79d0fd5dd3/1final-demo.png"
imported: true
changed: improved
---

One of the most common myths about coding among people who are first learning to code is that coding mostly consists of sitting in a dark room all day writing algorithms in a black terminal window with green text, solving complex mathematical equations, and generally being a genius.

You’re going to crush this myth in this workshop by making crazy, colorful splatter paint right in your web browser.

![Colorful patterns of dots and lines on a canvas](https://cdn.hackclub.com/01a28ff1-5243-764b-9668-cd79d0fd5dd3/1final-demo.png)


## Getting started

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer. Its starter `index.html` already links `style.css` in the `<head>` and `script.js` at the bottom of the `<body>`. On your own computer, use Live Server as that page describes: if you just double-click `index.html`, the browser won't let Paper.js load your `script.js`.

We’re going to be using a library called [Paper.js](https://paperjs.org/), which makes it easy to create cool visuals on an [HTML canvas](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/canvas).

To import a JavaScript library in HTML, we use the `<script>` tag and include a link to the library we want to import. For Paper.js, this looks like:

```html
<script src="https://unpkg.com/paper@0.17.1/dist/paper-full.min.js"></script>
```

Add a script tag that imports Paper.js somewhere in the `<head>`. Then, directly under it, add the following:

```html
<script
  type="text/paperscript"
  canvas="splatterPaint"
  src="script.js"
></script>
```

Let’s go over what each attribute of this tag does:

1. `type="text/paperscript"` tells Paper.js that the code in the script is Paper.js code
2. `canvas="splatterPaint"` refers to the ID of the HTML canvas that Paper.js will operate on (we haven’t created this canvas yet, but we will in a second)
3. `src="script.js"` means that the content of this script is located in your `script.js` file

Remember when we referred to a canvas called `splatterPaint` that hasn’t been created yet? Let’s create that canvas. In the `<body>`, remove the `<script src="script.js"></script>` line and replace it with the line below. The old line has to go, or the browser would also run your Paper.js code as plain JavaScript.

```html
<canvas id="splatterPaint" resize></canvas>
```

The `resize` attribute lets Paper.js update its drawing area when the browser window changes size. Your whole `index.html` should now look like this:

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Splatter paint</title>
    <link rel="stylesheet" href="style.css" />
    <script src="https://unpkg.com/paper@0.17.1/dist/paper-full.min.js"></script>
    <script
      type="text/paperscript"
      canvas="splatterPaint"
      src="script.js"
    ></script>
  </head>
  <body>
    <canvas id="splatterPaint" resize></canvas>
  </body>
</html>
```

## Drawing some circles

Now that we’ve successfully imported Paper.js and created a canvas to work on, it’s time to write the JavaScript code that will create our splatter paint.

Let’s write a function that draws a circle at the cursor’s position whenever the mouse is moved.

Navigate to your `script.js` file and create a function called `onMouseMove`:

```js
function onMouseMove(event) {}
```

Although you can normally call functions whatever you want, it’s important that this function is called `onMouseMove` and passes in an `event`. Paper.js knows what `onMouseMove` is: when it sees this function, it will know to run the code you write inside it every time your mouse moves over the canvas, and to pass in an `event` that is a [Paper.js Tool Event](https://paperjs.org/reference/toolevent/), which describes what the mouse is doing. Cool, right?

Time to draw our circle! Inside the function you just created, add this code snippet, which creates a circle with a radius of 10px. `event.middlePoint` is the point halfway between where the mouse was last time and where it is now, so the circle appears right by the cursor:

```js
var path = new Path.Circle({
  center: event.middlePoint,
  radius: 10
})
```

If you save now and move your mouse around, you’ll see...nothing. You are, in fact, drawing circles, but the circles are currently transparent. So, let’s give them some color. Under the previous code snippet, still in the `onMouseMove` function, add:

```js
path.fillColor = {
  hue: 0,
  saturation: 1,
  brightness: 1
}
```

Right now, your entire `script.js` file should look like this:

```js
function onMouseMove(event) {
  var path = new Path.Circle({
    center: event.middlePoint,
    radius: 10
  })
  path.fillColor = {
    hue: 0,
    saturation: 1,
    brightness: 1
  }
}
```

Instead of the more common hexadecimal or RGB color codes, we are describing this color with the HSB color system (Paper.js understands both), which uses angles on a color wheel to describe color. In the HSB color system, 0 = 0° = red, and `360*n`° is also red.

![Color wheel in which each color is assigned a degree value](https://cdn.hackclub.com/01a28ff1-54f4-74a1-9baf-1ef6fff59783/0hsb-color-wheel.png)

(If you’re interested in learning more about the HSB color system, check out [this fantastic explanation](https://learnui.design/blog/the-hsb-color-system-practicioners-primer.html))

With this in mind, save and look at your page now. Because you set `hue` to 0, you’re now drawing red circles! But your circles only appear in the top left corner of the screen. That’s because your canvas is still the size the browser gives every canvas by default: 300px by 150px.

Let’s make your canvas fill the whole screen. In your `style.css` file, add the following:

```css
canvas {
  display: block;
  width: 100%;
  height: 100%;
}
```

(`display: block` stops the browser leaving a small gap under the canvas, which would give you a scrollbar.)

Save and look at your page again.

Almost there. The CSS you just wrote set the canvas width and height to 100% of the parent element. In your `index.html` file, `<body>` is parent element of the `<canvas>` because you created the canvas in between the `<body>` tags.

A percentage height needs a parent with a defined height. Right now both `<body>` and `<html>` get their heights from their content. With this in mind, add the following to your CSS file:

```css
html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
}
```

This sets the width and height of the body to the width and height of your screen, and removes any extra space between the edge of your screen and the body.

Just to recap: your entire CSS file should now look like this:

```css
html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
}
canvas {
  display: block;
  width: 100%;
  height: 100%;
}
```

If you save again, you should notice that your red circles are now filling the entire screen!

![Random pattern formed by red circles](https://cdn.hackclub.com/01a28ff1-5720-794f-a70b-c9bf618a75d6/6red-circles.jpg)

## Making it Splattery

We’re getting somewhere, but this still doesn’t feel very splattery.

![colorful paint randomly splattered on a canvas](https://cdn.hackclub.com/01a28ff1-5981-758e-8f6f-a7b75385662b/5real-splatter-paint.jpg)

Part of what makes splatter paint so fun to create and look at is the chaotic randomness of everything on the canvas. So, if you want to get your website as close to splatter paint as possible, the best way to do it is to introduce some randomness.

Change the radius of your circles from `10` to `Math.round(Math.random() * 25) + 5`. This makes the radius a random number between 5 and 30. Then save and look again.

![Circles with large radii forming a random pattern on a canvas](https://cdn.hackclub.com/01a28ff1-5c3b-776c-9337-7cebe365896a/4random-radius.jpg)

Not bad, but it feels sort of mashed together, doesn’t it? Maybe we can make each circle unique by making it a different color than the last. Try changing the hue from `0` to `event.count * 3`. Save and see what happens.

![Rainbow assortment of circles of various sizes on a canvas](https://cdn.hackclub.com/01a28ff1-5e85-704d-9fa2-96d6cb3d8c55/3rainbow-colors.jpg)

`event.count` is the number of times your mouse movement has been handled, so it goes up by one with each circle. Multiplying it by 3 moves the hue 3° further around the color wheel every time, which creates a rainbow effect. And it looks great!

Your finished `script.js` is:

```js
function onMouseMove(event) {
  var path = new Path.Circle({
    center: event.middlePoint,
    radius: Math.round(Math.random() * 25) + 5
  })
  path.fillColor = {
    hue: event.count * 3,
    saturation: 1,
    brightness: 1
  }
}
```

Congratulations! You can now splatter colorful circles all over your screen. If you haven’t already, open your page in its own tab and treat yourself to a bigger canvas to go crazy on.

## Hacking

Your journey is far from over. There are endless directions you can take this project in. Here are a few suggestions.

1. If you want to increase the distance between each circle, you can add `tool.fixedDistance = SOME_NUMBER` to the top of your `script.js` file. This will fire the event after your cursor has moved every `SOME_NUMBER` px instead of every time your mouse moves. You can set it to fixed number, or you can make it random!
2. If you find the rainbows too predictable, you can set the hue to a random number between 0 and 360 (remember, this covers every color on the HSB system).
3. Who says your canvas has to be white? Try setting the background color of your website to something custom—your favorite color, an image, or even a [gradient](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/gradient/linear-gradient)—and/or change it every time a new circle is created.
4. Who says you have to draw circles? Try drawing a random mix of circles, ovals of random lengths and widths, and other shapes.
5. Randomness is fun, but controlled randomness is even more fun. Take a look at the [Paper.js docs on tool events](https://paperjs.org/reference/toolevent/). How can you use the properties of the event to play with the radius? (here’s what I came up with: try setting the radius to `event.delta.length` and see what happens)
6. Try clearing the canvas when you press a key. Look for the `onKeyDown` event in the [Paper.js tool reference](https://paperjs.org/reference/tool/).

Now make this project insanely cool and totally yours!
