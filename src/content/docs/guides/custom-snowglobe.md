---
title: "Making a Custom Digital Snowglobe"
description: "This workshop leads participants through a journey of creating their very own custom digital snowglobe that can even react to device motion!"
type: jam
authors:
  - { name: "VelocityDesign" }
source: "https://jams.hackclub.com/jam/custom-snowglobe"
topics: [Web]
languages: ["HTML", "JavaScript", "CSS"]
difficulty: intermediate
time: "60 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fe9-61fb-7bb4-b545-a4118981e052/0snowglobe.gif"
imported: true
last_checked: 2026-12-21
slides: "https://www.figma.com/proto/irzmIKLAgp2DC0Op6LL46d/Snowglobe?node-id=1-3&scaling=contain&page-id=0%3A1"
slides_source: "https://www.figma.com/file/irzmIKLAgp2DC0Op6LL46d/Snowglobe"
slides_pdf: "https://cdn.hackclub.com/019c5a68-41b3-717e-9702-c4880a45d761/snowglobe-compressed.pdf"
notes: "https://cdn.hackclub.com/019c5a66-ff83-7ecc-9dda-0b1dd23d7f27/presentation_notes.pdf"
poster: "https://cdn.hackclub.com/019c5a66-bb8e-7e0a-ae8d-fdd7f23af68c/poster.pdf"
changed: improved
---

# Introduction
Winter is objectively the best season of the year. Hot cocoa, pine trees, family tradition, sledding, and, most importantly, snow, are all favourites from this cozy season. However, winter doesn't last forever, and snow melts, much to the dismay of every five-year-old with a snowman. But, we humans have made a solution... snowglobes!

![Snow doge](https://cdn.hackclub.com/01a28fe9-4de1-7f2d-b72f-4ea6e4a9bbb0/6snow_doge.png)

So much snow in a small sphere?!? What much more could a person want?

![Power graph](https://cdn.hackclub.com/01a28fe9-50b5-760c-a459-eedad68a3657/7power_graph.png)
> It's scientifically proven!

So, how would you like to create your own, virtual, shareable snowglobe? (I guess you don't have a choice at this point because, spoiler alert, you are doing that right about now...)

## What We're Making

![Demo](https://cdn.hackclub.com/01a28fe9-534a-7050-977f-7ea4283b465d/0ezgif.com-resize.gif)

In this workshop, we'll be making a custom, digital snowglobe (as implied by the title!) You'll be able to choose the background, particles, or even the music. [Here's a live demo of what we're building.](https://snowglobe.judahbrown.dev/)

# The Basics


## Setting the Page Up
Every good project starts with a plan! Here, we'll link to some essential libraries and lay out the page. We'll be using basic HTML, intermediate CSS, and more advanced JavaScript, but it's really easy to figure out!

> [For a video on some HTML basics, click here!](https://www.youtube.com/watch?v=salY_Sm6mv4)

### 🦴 Add the Skeleton
While some skeletons are spooky-scary, these skeletons are actually really useful! A page skeleton is just the basic HTML that every website should have, such as a `<!DOCTYPE>`, `<html>` tags, and a `<head>`/`<body>`.

Make an `index.html` file in a new folder. Start with this skeleton. All the CSS below goes inside `<style>`. The second script, at the bottom of `<body>`, is where we'll write our own JavaScript.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My snowglobe</title>
  <style></style>
  <script src="https://cdn.jsdelivr.net/npm/tsparticles@4.6.0/tsparticles.bundle.min.js"></script>
</head>
<body>
  <!-- Put the globe here -->
  <script></script>
</body>
</html>
```

The first script loads the [tsParticles bundle](https://particles.js.org/guide/bundles) from jsDelivr. We'll use it to make the snow.

### Lay it all Out
To lay out our page, we'll be using `div`'s (inside of the `<body>` tag) which allow us to split the page into separate areas. They can be nested inside of each other and stylized with CSS. Let's make a `snowglobe` div with sections `particles` and `ground`...

```html
<div id="snowglobe">
	<div id="particles">
	</div>
	<div id="ground">
	</div>
</div>
<button id="motion" type="button" disabled>Enable motion</button>
```

Put that markup where the globe comment is. The snow goes inside `particles` and the button lets phone users decide whether to turn on motion controls.

### 🖌 Make it look ✨ fabulous ✨
CSS is a language that allows us to style HTML pages! With it, we can resize elements, change fonts, mess with colors, and even animate things!

To start, let's reset all of the spacing!

```css
* {
	padding: 0;
	margin: 0;
}
```

Next, we'll set up flex display on body. Make sure to set its `flex-direction` to `column`. Additionally, we'll make the body fill the whole viewport, set its background color (feel free to change this! this is the page background, not the snowglobe background), and make it center all the items with `justify-content` and `align-items`.

```css
body {
	/* Set up flex display */
	display: flex;
	flex-direction: column;
	
	/* Fill the whole viewport */
	width: 100%;
	height: 100dvh;
	background: #172338;
	overflow: hidden; /* Hide all overflow */
	
	/* Center the items */
	justify-content: center;
	align-items: center;
}
```

> [For more information on Flex, read this article!](https://www.w3schools.com/css/css3_flexbox.asp)

Now, we'll set up the globe itself. First, we'll want to make the globe take up as much of the screen as possible. To do this, we'll use CSS's `vmin` unit to use the smallest screen dimension as a reference. To add some margin, we'll only want to take up around 85% of this space (so... `85vmin`). Next, we'll set the background to a nice, balmy blue (`#45b3e0`, to be exact.) After that, we'll round off the snowglobe by setting `border-radius` to 100%. We'll hide the `overflow` in order to keep things within limits. Then, we'll set the `margin` to `auto` in order to make the globe flow nicely within its new home. Finally, we'll add a nice glow effect!

```css
#snowglobe {
	/* Set the sizing*/
	width: 85vmin;
	height: 85vmin;
	
	/* Nice, but temporary, background */
	background: #45b3e0;
	
	/* Make the globe round */
	border-radius: 100%;
	overflow: hidden;
	
	/* Add some nice spacing */
	margin: auto;
	
	/* And finally, add a nice glow*/
	box-shadow: 0px 0px 20px 35px #FFFFFF05;
}
```

Adding the ground and particle settings are easy at this point... we'll have the ground take up just 25% of the snowglobe and leave the rest to the sky.

```css
#particles {
  height: 75%;
  width: 100%;
}

#ground {
  height: 25%;
  width: 100%;
  background: #bebebe; /* You can change this now or later if you want */
}
```

#### Bonus: A shake animation!
If you want, we can add a fun little shake animation for whenever the snowglobe is activated! First, we'll add some springy keyframes. Then, we'll add a class called "shake" that we'll add to the snowglobe once it's activated.

```css
@keyframes shake {
	0%,
	100% {
    transform: rotate(0deg);
	}
	
	25% {
    transform: rotate(15deg);
	}
	
	50% {
    transform: rotate(-15deg);
	}
	
	75% {
    transform: rotate(10deg);
	}
}

.shake {
  animation: shake 1s;
}
```

> [Read more about CSS Animations here!](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations/Using_CSS_animations)

### Script it up!
Now, after everything else is done, let's get the dirty work done!

In the empty `<script>` at the end of the body, let’s declare some variables real quick...

```js
	// Select the globe
	let globe = document.getElementById("snowglobe");
	
	// Declare particles
	let particles;
```

Next, we'll add a function that will help us later on with activating the snowglobe when a device is shaken. This will accept an input event from the motion sensor on a device and calculate the magnitude with which the device was shaken. First, we'll grab the acceleration from the sensor. Then, we'll use a mathematical function that calculates the magnitude using those values. The function will finally return the result of that calculation.

```js
	// Measure acceleration along all three axes
	function calculateAcceleration(event) {
		const values = event.accelerationIncludingGravity;
		if (!values) return 0;
		const {x, y, z} = values;
		const accelerationMagnitude = Math.sqrt(x * x + y * y + z * z);
		return accelerationMagnitude;
	}
```

Finally, we'll add the function to handle shaking activation!

```js
	function shakeItUp() {
		if (globe.classList.contains("shake")) return;
		particles.play();
		
		// Only include this code if you're making the shake animation
		globe.classList.add("shake")
		setTimeout(() => {globe.classList.remove("shake")}, 1100)
	}
```

### ↕ Choices, choices
Now, time to tie it all together! tsParticles can load particle configuration in a number of ways, but one of the easiest is to load it from a `.json` file. Go ahead and download [this default snow configuration](https://cdn.hackclub.com/019c5a6e-c4b8-7252-862d-5cf22d8157cc/particles.json) and place it in your website root as `particles.json`. You can customize these values later.

Add this last block after `shakeItUp()`. We’ll load the bundle’s features, use `load` to read the JSON into the `particles` div and pause the snow until someone clicks or shakes the globe.

```js
async function startGlobe() {
  await loadFull(tsParticles);
  particles = await tsParticles.load({ id: "particles", url: "particles.json" });
  particles.pause();
  globe.addEventListener("click", shakeItUp);

  const button = document.getElementById("motion");
  if (!window.isSecureContext || !window.DeviceMotionEvent) {
    button.textContent = "Tap the globe to start";
    return;
  }

  button.disabled = false;
  button.addEventListener("click", async () => {
    try {
      if (typeof DeviceMotionEvent.requestPermission === "function") {
        const result = await DeviceMotionEvent.requestPermission();
        if (result !== "granted") {
          button.textContent = "Motion off. Tap the globe instead";
          return;
        }
      }
      window.addEventListener("devicemotion", (event) => {
        if (calculateAcceleration(event) > 23) shakeItUp();
      });
      button.disabled = true;
      button.textContent = "Motion enabled";
    } catch {
      button.textContent = "Motion unavailable. Tap the globe instead";
    }
  });
}

startGlobe().catch(console.error);
```

A phone can report motion many times a second. We compare its acceleration to a threshold of 23 and ignore more shakes during the animation. On iPhones, the [motion permission request](https://developer.mozilla.org/en-US/docs/Web/API/DeviceMotionEvent/requestPermission_static) needs a direct tap. That's why we ask inside the button's click handler. You can still tap the globe if you decline.

### Try it!

Open your folder with a local web server so the browser can read `particles.json`. For example, run `python -m http.server 8000 --bind 127.0.0.1` there and visit `http://localhost:8000`. Click the globe and check that the snow starts falling.

To test motion, [put the two files online](/docs/place-to-code/#put-your-page-online) and open the **HTTPS** address directly on your phone. Tap **Enable motion**, allow access if prompted and gently shake the phone. If nothing happens, tap the globe to check that the particles loaded first.

# Customization
At this point, you have a nice, amazing snowglobe. Congratulations 🎉
However, it's looking like all of these snowglobes are the same...

![Identical snowglobes](https://cdn.hackclub.com/01a28fe9-561f-7c30-9c48-70b3235069be/8identical_snowglobes.png)

Let's fix that by spicing them up a bit!

## Setting the Setting (Adding a background)

### Adding an Image
Adding an image is super simple! If you don't have an image you'd like to use already, you can find one on a free service like [Unsplash!](https://unsplash.com/) 

![Mountains](https://cdn.hackclub.com/01a28fe9-588c-707b-b4a6-87b78eb67472/3mountains.png)
> For example, this one.

Download the image and put it next to your other files. For simplicity, let's rename the file to `background.jpg` (or `.png`, etc.) Now, go into the CSS for the `#snowglobe` element. Let's change up that background...

```css
#snowglobe {
	background: url('background.jpg') center/cover;
}
```

Now, if you want to change up the position of the image within the globe, just change `center` in `center/cover`  to another location such as `right`, `top`, or `bottom`.

![Picture globe](https://cdn.hackclub.com/01a28fe9-5aed-7edc-ba1d-22e0cd6de44b/4picture_globe.png)
> Hurrah, cool mountains!

### Adding a Gradient
To keep it simple, you can use a tool like [cssgradient.io](https://cssgradient.io/) to generate a cool gradient background. Once you're done, all you need to do is copy the part that starts with `linear-gradient`.

![Gradient highlighted](https://cdn.hackclub.com/01a28fe9-5d42-7a35-aa91-067491b425a0/2gradient_highlighted.png)
> Just the highlighted part!

Next, go into the CSS for the `#snowglobe` element. Let's change up that background...

```css
#snowglobe {
	/* You'll replace the gradient here with your own */
	background: linear-gradient(4deg, rgba(134, 100, 0, 1) 0%, rgba(121, 9, 9, 1) 32%, rgba(4, 0, 70, 1) 100%);
}
```

![Gradient globe](https://cdn.hackclub.com/01a28fe9-5f9f-7d36-b34a-c1969088467e/5gradient_globe.png)
> A cool sunset made with the gradient `linear-gradient(4deg, rgba(134, 100, 0, 1) 0%, rgba(121, 9, 9, 1) 32%, rgba(4, 0, 70, 1) 100%)`

If you want an extra cool challenge, try animating it! See the shake animation above and try to figure it out for yourself!

> [If you'd like to learn more about CSS Gradients, you can read this article from MDN!](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/linear-gradient)

## It's raining, It's pouring! (Change what's falling)
To change what's falling, we'll need to go into the `particles.json` file. Here, we can change animation, color, or even shape!

### Change the Color
Changing the color is super easy! Just locate the `color` object within `particles`. If you're using the default configuration, it should be near line 30. Change the `value` within this to whatever color you want and then you'll be good to go!

### Change the Shape to a new Shape
Here are three shapes you can try with this bundle: `square`, `circle`, and `triangle`. To change this, simply locate the `particles.shape` object within `particles.json`. If you're using the default config, this is located near line 129. Within this object, change the `type` to the shape you want. Ta-da! Now you have a new shape!

### Make More Stuff Fall
tsParticles allows you to adjust a `number` value to make more or less particles fall. It uses a density calculator to scale this value up or down, too. This value in the default config is located near line 106, under the `particles.number` object. Change the `value` to whichever value you'd like.


## Optional sound

If you have your own recording, save it beside `index.html` as `audio.mp3` and add this below the globe. The controls let people choose when to start and stop it.

```html
<audio controls src="audio.mp3"></audio>
```

## It's an App! (Making it a PWA)
At this point, you have a cool snowglobe that's custom to you. Now, you can make it installable. Thankfully, you don't need to do much to create it as an installable app. You won't even need to have an App Store Developer account.

In order to do this, we'll use a web technology called a Progressive Web App (Or, PWA for short.) PWA uses a combination of smaller web technologies, like web manifests that declare your site and its content and service workers that allow your site to cache content and run in the background. All in all, it creates a neat little package for a web app.

To start, download [these assets](https://cdn.hackclub.com/019c5a6f-5f75-7b1c-bea4-c507e60f514d/pwa.zip) and copy the **contents** of the extracted `pwa` folder next to `index.html`. The paths below assume the site is at the root of your domain. If you want, you can generate these assets with a custom icon and color scheme using a tool like [Real Favicon Generator](https://realfavicongenerator.net/), my personal favourite. Now, add the following HTML to the end of your head:

```html
  <!-- PWA Stuff -->
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
  <link rel="manifest" href="/manifest.json">
  <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#3063ac">
  <meta name="apple-mobile-web-app-title" content="Snowglobe">
  <meta name="application-name" content="Snowglobe">
  <meta name="msapplication-TileColor" content="#2b5797">
  <meta name="theme-color" content="#2e2e2e">
```

> Note: If you're using a custom pack, follow the instructions that they give instead.

Upload the new files and reopen the HTTPS site. In a supported browser, try **Install** or **Add to Home Screen**. This version still needs a network connection for the particle library. Congratulations! If you need help with this, [check out this article.](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Installing)

That's all, folks!
