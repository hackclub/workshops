---
title: "Making 3D Worlds in HTML"
description: "Making 3D Worlds in HTML"
type: jam
authors:
  - { name: "shubhampatilsd", github: "shubhampatilsd" }
source: "https://jams.hackclub.com/jam/3d-website"
topics: [Web]
languages: ["HTML", "CSS", "JavaScript"]
difficulty: beginner
time: "90 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fe7-3bbc-742f-afe3-3fcaecd786d0/0slide_16_9_-_1thumbnail.png"
slides: "https://www.figma.com/proto/mxwZ1xrkPSWKDvU3VTX9Au/Hackaccino-Slides?page-id=0%3A1&node-id=1-2&viewport=-7853%2C490%2C0.74&t=V1iwVSMKcxtlBxPL-1&scaling=contain&content-scaling=fixed"
imported: true
---

:::note[Replit]
This guide uses Replit, and we are looking for people who would like to redo it for another platform.
:::

:::caution[Some tools have changed]
It was written for Replit (formerly repl.it), which has changed a lot since. The steps work in any editor, such as [vscode.dev](https://vscode.dev) or [CodeSandbox](https://codesandbox.io), though some screens will look different.
:::

Hey there 👋

If you've ever wanted to make your own immersive and expansive 3D worlds, you've come to the right spot. Imagine big forests, huge deserts, all the things in your imagination coming to life.

**Outline:**
1. Setting up Replit
2. What's A-Frame?
3. Adding A-Frame
4. Creating a scene
5. Adding elements
6. Attributes
7. Customization
8. Deploying your site
9. Getting a free frappuccino
10. Wrapping up
## Setting up Replit 
Go to [https://replit.com](https://replit.com) and create/log into an account:
![Replit authentication page](https://cdn.hackclub.com/01a28fe7-1181-78d9-b06a-faae5295908a/0image.png)

Then, go ahead and create a project by going to "Create Repl" on the sidebar > selecting HTML, CSS, JS > giving it a title > hitting "Create Repl"

![Creating HTML CSS JS Repl](https://cdn.hackclub.com/01a28fe7-1496-74bc-b26e-32cb8f7f00b1/0outputgif.gif)

## What's A-Frame?

![aframe logo](https://cdn.hackclub.com/01a28fe7-17b1-7ee8-91b2-1d6aef6a6954/0image.png)

Building 3D worlds used to be pretty hard to approach due to its high learning curve. A-Frame is a library to help make this stuff MUCH easier. Instead of getting lost in the weeds, it provides a simple interface for you to create 3D websites.

Here are some of the amazing things people have made with A-Frame:
1. [A-Blast](https://aframe.io/a-blast/)
![a-blast ui](https://cdn.hackclub.com/01a28fe7-1a0d-70c9-b73c-e578c0c52f17/0image.png)
2. [Access Mars](https://accessmars.withgoogle.com/)
![access mars preview](https://cdn.hackclub.com/01a28fe7-1d40-75eb-abfb-b17130bd860f/0image.png)
3. [Moonrider](https://moonrider.xyz/)
![moonrider ui](https://cdn.hackclub.com/01a28fe7-20c6-7c65-ac60-95fd8613445f/0image.png)

## Adding A-Frame

Hey, do you notice the `<head>` tag in our HTML? Yeah, we can add a script via the  `<script>` tag to give our website A-Frame's superpowers! Put this within the `<head>`

```js
<script src="https://aframe.io/releases/1.6.0/aframe.min.js"></script>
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

Within your `<a-scene>`, add a box:

```html
<a-scene>
	<a-box></a-box>
</a-scene>
```

Click on the panel on the right and use your WASD keys + mouse to move around. You should see a box after you move around (click the run button at the top of the page if nothing shows up):
![demo of white box ](https://cdn.hackclub.com/01a28fe7-2b23-7d09-adc3-f07740ad3ebd/0screen_recording_june_17.gif)

Hmm, we should probably have some color. After all, things are much better with colors!

To do this you can add the `color` attribute to `<a-box>`! For example, you can do `<a-box color="blue"></a-box>` to get a blue cube.

Choose any color you want, you can put a [CSS color keyword](https://www.w3.org/wiki/CSS/Properties/color/keywords) or a hex code (like `#000`) as a color. 

## Attributes

There are lots of attributes (A-Frame calls them components) that you can add to your objects. For example, there is the `position` attribute that allows you to put your object in a certain position in space (e.g. `position="1 0 3"` correlates to the x, y, and z positions respectively).

Experiment with these attributes (Google for more!) and build something amazing.

Some example props you can play around with are:
1. `animation`: animates the objects (you can use these to move your object)
2. `rotation`: rotate your object, allows for fun designs

## Customization

While you probably just have a cube right now, you can add so much more!

Want to add physics? There's [a library](https://github.com/c-frame/aframe-physics-system/blob/master/CannonDriver.md#installation) for that. Want to create a cool environment? Check out [this](https://github.com/supermedium/aframe-environment-component) environment component!

The possibilities are truly endless with A-Frame, and it's super easy to share your site as well!

## Deploying your site

It's really simple to deploy your site. Go to https://netlify.app and create an account.

After doing so, go to Replit and download your files as a `.zip` file. You can do this by clicking the three dots above all your files and clicking "Download as ZIP":

![image of ui to download as zip](https://cdn.hackclub.com/01a28fe7-2dcd-7b4b-b93a-49f717291b26/0image.png)

After this, go to https://app.netlify.com/drop and drag and drop your `.zip` file there.

After it uploads, click "Open production deploy" to see your live site!

![image of opening deploy](https://cdn.hackclub.com/01a28fe7-3093-7b00-b7c3-5c7ab75929a8/0image.png)

## Getting a free frappuccino

You've put so much effort into getting your site up and running—we think you deserve a little treat after all that. Head over to https://github.com/hackclub/hackaccino, submit your pull request for review, and get a free Frappuccino!

![frap spinning gif](https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3B3M2xkM3FyczZhY2lrdzkxd3dycHA5Mzc0MW1laHF6Nzh1MGNhZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/2FazplK2PyGh3Rjby/giphy.webp)

## Wrapping up
Awesome work on this site! To wrap up, we suggest sharing your site in our [Slack](https://hackclub.com/slack), it's where a bunch of cool teen coders are shipping projects daily and having fun with projects like these! Head over to the `#ship` channel and post about your project!

Here's some cool stuff that Hack Clubbers have made:

1. [Adrian De Gendt](https://github.com/Space1415/) made an amazing [solar system model](https://subsequent-thoughtful-tarantula.glitch.me/) 
![solar system example from adrian de gendt](https://cdn.hackclub.com/01a28fe7-3338-7af5-8101-537971c6b5b8/0image.png)

2. [Aayan Rahman](https://github.com/aayanrahman/) made [Bloxy](https://aayanrahman.github.io/HackaccinoGrant.github.io/), a block-game demo inspired by Minecraft 
![bloxy demo](https://cdn.hackclub.com/01a28fe7-35cc-7dd9-9029-32bb5a579277/0image.png)

3. [Dieter Schoening](https://github.com/Deetschoe) made [Aurality](https://aurality.vercel.app/), a webapp that displays your Spotify top songs in 3D!
![aurality demo](https://cdn.hackclub.com/01a28fe7-3915-7460-9a58-8672c68788b2/0image.png)

So there you have it, go out and create great things with the tools and skills you have.

— Shubham Patil
