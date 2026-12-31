---
title: "Parallax Effect"
description: "Give a web page depth with a parallax effect in JavaScript."
type: workshop
authors:
  - { name: "giridhar7632", github: "giridhar7632" }
source: "https://workshops.hackclub.com/parallax_effect/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Websites and CSS"
languages: ["JavaScript", "HTML"]
difficulty: beginner
time: "30 minutes"
thumbnail: "https://cdn.hackclub.com/01a2b494-fc81-749f-8513-93013577881c/image_from_ios.jpg"
imported: true
last_checked: 2026-12-30
changed: improved
---

One of the most popular effects of modern web experience is **the parallax effect**. We are going to build a basic project to understand how the parallax effect works.
To understand this workshop you will need to be familiar with HTML, CSS and JavaScript.

![Five colored boxes move at different speeds while the page scrolls](https://cdn.hackclub.com/01a2c8a2-09ad-74a3-9e48-ded87d5e1d28/parallax-boxes.gif)

## Parallax

Parallax movement is when things move at different speeds relative to each other. This effect can be used to create an illusion of depth.
We will experience this effect in websites while scrolling a webpage. It's called Parallax scrolling.

The technique is popular in many places including video games, where it’s usually seen in the layered backgrounds.

But what exactly causes the illusion?

We know that objects at farther distances move with slower speeds than the nearer ones. As you scroll or do something to trigger the effect, you experience the illusion as elements move with different velocities.

> **Note:** Parallax scrolling does not always work on mobile devices smartphones. However, you can use media queries to turn off the effect on mobile devices.

We can see how the parallax scrolling works in this example [here](https://codepen.io/samdbeckham/full/OPXPNp).

<a href="https://codepen.io/samdbeckham/full/OPXPNp" target="_blank"><img src="https://cdn.hackclub.com/01a28fed-bdfd-7472-b20a-06eec1bb1a7c/ezgif.com-add-text.gif" alt="parallax scrolling"/></a>

^As you scroll, each of the layers moves at different speeds.

## Advantages of Parallax Effect

If you want to make your website amazing, it's not enough to show static elements. You have to amaze your visitors and make them want to explore your site, otherwise they can leave fast. You have to show them some cool things and some short visual surprises. The Parallax effect makes it possible. Moving components on scrolling or on hovering will make them interested.
You can create something interesting using parallax effect of your choice.

## Getting started

Practically a parallax is composed of more than one layer in parallel, moving along on scroll at different speeds, giving us the feeling that they're at different distances.

### Setup

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

We'll start with three `div` elements, with the classes `layer l1`, `layer l2` and `layer l3`. Put them in the `<body>` of your `index.html`, above the `<script>` line:

```html
<div class="layer l1">Faster</div>
<div class="layer l2">No Effect</div>
<div class="layer l3">Slower</div>
```

And give them some basic styles in `style.css`. The `body` is much taller than the screen, so there's something to scroll:

```css title="style.css"
body {
  height: 300vh;
  margin: 0;
  overflow-x: hidden;
  font-family: sans-serif;
}

.layer {
  position: absolute;
  top: 60vh;
  width: 28%;
  padding: 40px 0;
  text-align: center;
  color: white;
}

.l1 { left: 4%; background: #ec3750; }
.l2 { left: 36%; background: #338eda; }
.l3 { left: 68%; background: #33d6a6; }
.l4 { top: 100vh; left: 4%; background: #a633d6; }
.l5 { top: 100vh; left: 68%; background: #ff8c37; }
```

`l4` and `l5` are for later.

For applying parallax effect, the thing we need to do is select the layer and change it's speed while scrolling. That's it!

Let's start doing it!

Go to script.js and add the following <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions">`function`</a>.

```javascript
function parallax(layer, distance, speed) {
  const item = document.querySelector(layer)
  item.style.transform = 'translateY(' + -distance * speed + 'px)'
}
```

This `function` has three arguments.

- `layer`- the layer you want to add parallax
- `distance`- how much we scroll
- `speed`- the required speed change
  
  We will add parallax for multiple layers. That is the reason we made a function to recall it for different layers. Then we will get the element(layer) required using `querySelector`. You can use any JavaScript DOM selector as your wish. Then translate the `Y-offset` of the element using CSS `transform: translateY();` to change the speed of that layer.
  The positive value into `translateY()` translates downwards and negative value translates upwards. Discover more about `translateY()` [here](https://developer.mozilla.org/en-US/docs/web/css/transform-function/translateY).


## addEventListener

Now call this `parallax` function while scrolling. Add an [event listener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener) <a href="https://developer.mozilla.org/en-US/docs/Web/API/Document/scroll_event">`scroll`</a> . The function given as argument to event-listener gets executed.

```javascript
document.addEventListener('scroll', function () {
  // code here!
})
```

> **scrollY:** The read-only scrollY property of the Window interface returns the number of pixels that the document is currently **scrolled vertically**. This value is subpixel precise in modern browsers, meaning that it isn't necessarily a whole number. You can get the number of pixels the document is **scrolled horizontally** from the **scrollX** property. - [MDN web docs](https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollY).

The `parallax` function is called inside the event-listener. Here, for this project we will select the layers with classes `l1` and `l3` from the document. The `distance` argument in `parallax` function is how much we scroll i.e., `window.scrollY` and you can give any value to the `speed` argument. The `speed` argument decides whether the layer moves faster(upwards) or slower(downwards).

Add the following code inside the event listener (in between the opening and curly braces of the above function).

```javascript
parallax('.l1', window.scrollY, 0.5)
parallax('.l3', window.scrollY, -0.5)
```

For faster speeds the `speed` will be positive and for slower speeds it should be negative. Anyhow we have to make sure that `translateY()` is negative for the faster layer and positive for slower layer.
In the above code, we added faster speed to `l1` and slower to `l3`. That means if you scroll down `100px`, the faster layer moves up `150px` on the screen and the slower one moves up `50px`.

So finally check the output and scroll.

The red box runs ahead of the others, and the green one stays behind.

Try `1` for `.l1` and `-1` for `.l3`. Watch what happens as you scroll down.

## Speed-1

At `1`, the transform moves the layer up by the same amount as the page, doubling its speed. At `-1`, the transform moves it down by exactly that amount, so it appears to stay still.

That's it! You can add any number of layers for the document and call the `parallax` function. This is the _parallax effect_.
These are the main basic principle of Parallax effect. You can modify the function `parallax` and get the result you want.

Let's try another method of applying parallax.

## Horizontal Parallax

Now add another two `div` tags with classes `layer l4` and `layer l5` to `index.html`

```html
<div class="layer l4">Right</div>
<div class="layer l5">Left</div>
```

In horizontal parallax, the elements in the page move horizontally as you scroll vertically.
Add the following `function`, to your `script.js` file , which causes horizontal motion.

```javascript
function hrparallax(layer, distance, speed) {
  const item = document.querySelector(layer)
  item.style.transform = 'translateX(' + -distance * speed + 'px)'
}
```

The `hrparallax` function makes the layer translate along x-direction as you scroll vertically.
The positive value translates rightwards and negative value translates leftwards. Discover more about `translateX()` [here](https://developer.mozilla.org/en-US/docs/web/css/transform-function/translateX).

![translateX(-70px) moves a box to the left of its normal place and translateX(70px) moves it to the right](https://cdn.hackclub.com/01a2cd3b-ed56-7bf0-a1fb-f2ffe0026caa/translate-x.png)

Add the following code inside the event listener.

```javascript
hrparallax('.l4', window.scrollY, -0.5)
hrparallax('.l5', window.scrollY, 0.5)
```

For rightward movement the `speed` will be negative and for leftward movement it should be positive. Here `l4` moves rightwards and `l5` moves leftwards.

Here's everything together:

<details>
<summary>The whole script.js</summary>

```javascript
function parallax(layer, distance, speed) {
  const item = document.querySelector(layer)
  item.style.transform = 'translateY(' + -distance * speed + 'px)'
}

function hrparallax(layer, distance, speed) {
  const item = document.querySelector(layer)
  item.style.transform = 'translateX(' + -distance * speed + 'px)'
}

document.addEventListener('scroll', function () {
  parallax('.l1', window.scrollY, 0.5)
  parallax('.l3', window.scrollY, -0.5)
  hrparallax('.l4', window.scrollY, -0.5)
  hrparallax('.l5', window.scrollY, 0.5)
})
```

</details>

Your finished page moves like this:

![Five colored boxes move at different speeds while the page scrolls](https://cdn.hackclub.com/01a2c8a2-09ad-74a3-9e48-ded87d5e1d28/parallax-boxes.gif)

That's it! You added both `vertical-parallax` and `horizontal-parallax` effects. Well done.

## Hacking

You can create different parallax effects.

1. In this workshop, I focused only on scrolling vertically. You can make use of <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollX">`scrollX`</a> for creating parallax while scrolling horizontally.
1. You can use <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/translate">`transform: translate(X,Y);`</a> or <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/translate3d">`transform: translate3d(X,Y,Z);`</a> for creating different effects.

You can add parallax-effect to your websites for creating better user experience and display your content more interactively.

Make use of your creativity and make different parallax effects. Also customise the styles. Share it with me on slack [@giridhar](https://hackclub.slack.com/team/U013E6KE9UJ), I'd love to here from you!

## Inspiration

Two more effects to try:

- _Zoom on scroll_ — try changing `scale()` as `window.scrollY` increases.
- _Mouse-move parallax_ — listen for `pointermove` and use `event.clientX` and `event.clientY` to move each layer a different distance.

Check [this article](https://www.awwwards.com/30-great-websites-with-parallax-scrolling.html) for awesome another-level parallax examples

Hope you love this workshop! ✌️
