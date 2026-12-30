---
title: "Making 3D Worlds in HTML"
description: "Build a 3D scene for your browser with A-Frame and plain HTML."
type: jam
authors:
  - { name: "shubhampatilsd", github: "shubhampatilsd" }
source: "https://jams.hackclub.com/jam/3d-website"
topics: [Web]
languages: ["HTML", "CSS", "JavaScript"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fe7-3bbc-742f-afe3-3fcaecd786d0/0slide_16_9_-_1thumbnail.png"
imported: true
slides: "https://www.figma.com/proto/mxwZ1xrkPSWKDvU3VTX9Au/Hackaccino-Slides?page-id=0%3A1&node-id=1-2&scaling=contain&content-scaling=fixed"
slides_source: "https://www.figma.com/design/mxwZ1xrkPSWKDvU3VTX9Au/Hackaccino-Slides?node-id=1-2"
slides_pdf: "https://cdn.hackclub.com/01a2b69c-9fb0-7b38-a78f-4fe92683b886/hackaccino_slides.pdf"
changed: improved
---

Hey there 👋

If you've ever wanted to make your own immersive and expansive 3D worlds, you've come to the right spot. Imagine big forests, huge deserts, all the things in your imagination coming to life.

**Outline:**
1. Setting up your files
2. What's A-Frame?
3. Adding A-Frame
4. Creating a scene
5. Adding elements
6. Attributes
7. Customization
8. Deploying your site
9. Wrapping up
## Setting up your files

[Set up a web page](/docs/place-to-code/#a-web-page). We’ll work in `index.html`. You can leave `style.css` and `script.js` empty.

## What's A-Frame?

![aframe logo](https://cdn.hackclub.com/01a28fe7-17b1-7ee8-91b2-1d6aef6a6954/0image.png)

Building 3D worlds used to be pretty hard to approach due to its high learning curve. A-Frame is a library to help make this stuff MUCH easier. Instead of getting lost in the weeds, it provides a simple interface for you to create 3D websites.

Here are some of the amazing things people have made with A-Frame:
1. [A-Blast](https://aframe.io/a-blast/)
![a-blast ui](https://cdn.hackclub.com/01a28fe7-1a0d-70c9-b73c-e578c0c52f17/0image.png)
2. [Access Mars](https://accessmars.withgoogle.com/)
![access mars preview](https://cdn.hackclub.com/01a28fe7-1d40-75eb-abfb-b17130bd860f/0image.png)
## Adding A-Frame

Hey, do you notice the `<head>` tag in our HTML? Yeah, we can add a script via the  `<script>` tag to give our website A-Frame's superpowers! Put this within the `<head>`

```html
<script src="https://aframe.io/releases/1.7.1/aframe.min.js"></script>
```
![instructions of putting script within head tag](https://cdn.hackclub.com/01a28fe7-2379-7081-8fcb-706517f52d2b/0image.png)

## Creating a scene

To actually use A-Frame, we need to create a scene to add elements. We can do so with the `<a-scene>` tag

Remove the "Hello world" text within the `<body>` tags and add:

```html
<a-scene>
</a-scene>
```

All of our elements will go here. What are these elements you might ask?
## Adding elements

A-Frame has different tags for different 3D elements. For example, you can use `<a-box>` to create a cube, and `<a-sphere>` to create a ball.

Here are all the different kinds of elements (use `<a-[ELEMENT-NAME]>` to use these):
![showcase of all a-frame tags](https://cdn.hackclub.com/01a28fe7-25e7-7b67-98f6-6e3ff49bbfb7/0image.png)

![visual map of entities in a scene](https://cdn.hackclub.com/01a28fe7-287b-7b49-87ab-98d362f0c121/0image.png)

Add a box inside the scene. Your whole scene should now look like this.

```html
<a-scene>
	<a-box position="0 0.5 -4"></a-box>
</a-scene>
```

Save the page and refresh your browser preview. You should see a white box ahead. Click and drag to look around, then use the WASD keys to move. If the box disappears behind you, reload the page to reset the camera.

![demo of white box ](https://cdn.hackclub.com/01a28fe7-2b23-7d09-adc3-f07740ad3ebd/0screen_recording_june_17.gif)

Hmm, we should probably have some color. After all, things are much better with colors!

To do this you can add the `color` attribute to `<a-box>`! For example, you can do `<a-box position="0 0.5 -4" color="blue"></a-box>` to get a blue cube.

Choose any color you want, you can put a [CSS color keyword](https://www.w3.org/wiki/CSS/Properties/color/keywords) or a hex code (like `#000`) as a color. 

## Attributes

`position` takes three numbers in metres. The first moves the cube left or right, the second sets its height and the last moves it toward or away from the camera. The camera starts facing down the negative Z axis. Our cube is a metre tall and centred half a metre above the ground, so its base sits at zero.

## Customization

Let's turn that cube into a tiny floating sculpture! Replace just your `<a-scene>` block with this one.

```html
<a-scene>
  <a-sky color="#f5cca6"></a-sky>
  <a-plane rotation="-90 0 0" position="0 0 -4"
           width="16" height="16" color="#477664"></a-plane>
  <a-box position="0 0.5 -4" rotation="0 30 0" color="#17456c"></a-box>
  <a-sphere position="0 1.6 -4" radius="0.4" color="#f79923"
            animation="property: position; to: 0 2.3 -4; dur: 1400; dir: alternate; loop: true">
  </a-sphere>
</a-scene>
```

The plane starts upright. Rotating it −90° around X lays it flat. The cube turns 30° around Y, which lets us see two faces. The [animation](https://aframe.io/docs/1.7.0/components/animation.html) moves the sphere up in 1,400 milliseconds and then reverses. Walk around the box and check the sphere still floats above it. Try changing the duration or adding a second sculpture two metres to the right.

Want to add physics? There's [a library](https://github.com/c-frame/aframe-physics-system/blob/master/CannonDriver.md#installation) for that. Want to create a cool environment? Check out [this](https://github.com/supermedium/aframe-environment-component) environment component!

The possibilities are truly endless with A-Frame, and it's super easy to share your site as well!

## Deploying your site

Put your site files in one folder with `index.html` at the top level, open [Netlify Drop](https://app.netlify.com/drop) and drag the folder onto the page. Your site gets an address you can share. Make a free account to keep it online.

After it uploads, click "Open production deploy" to see your live site!

![image of opening deploy](https://cdn.hackclub.com/01a28fe7-3093-7b00-b7c3-5c7ab75929a8/0image.png)

## Wrapping up
Open your live URL on another device. You should see your sculpture moving against the sky.

Here's some cool stuff that Hack Clubbers have made:

1. [Adrian De Gendt](https://github.com/Space1415/) made an amazing solar system model 
![solar system example from adrian de gendt](https://cdn.hackclub.com/01a28fe7-3338-7af5-8101-537971c6b5b8/0image.png)

2. [Aayan Rahman](https://github.com/aayanrahman/) made Bloxy, a block-game demo inspired by Minecraft
![bloxy demo](https://cdn.hackclub.com/01a28fe7-35cc-7dd9-9029-32bb5a579277/0image.png)

3. [Dieter Schoening](https://github.com/Deetschoe) made [Aurality](https://aurality.vercel.app/), a webapp that displays your Spotify top songs in 3D!
![aurality demo](https://cdn.hackclub.com/01a28fe7-3915-7460-9a58-8672c68788b2/0image.png)

So there you have it, go out and create great things with the tools and skills you have.

— Shubham Patil
