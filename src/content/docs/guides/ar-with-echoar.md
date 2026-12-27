---
title: "3D models in augmented reality"
description: "Show 3D models on your page, and put them in your room with a phone."
type: workshop
authors:
  - { name: "aaditgupta21", github: "aaditgupta21" }
source: "https://workshops.hackclub.com/ar_with_echoar/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["HTML", "JavaScript", "CSS"]
difficulty: beginner
time: "30 minutes"
thumbnail: "https://cdn.hackclub.com/01a29d4e-44b2-71bb-8cfd-11b4ab9b626e/0unknown.png"
imported: true
last_checked: "2026-12-27"
---
In this workshop, we will talk about how to display 3D Models and show them in AR (Augmented Reality) inside an HTML webpage. You can turn a model around on any screen, and put it on your own desk with a phone.

The Final Project will look like this.

![Final Project](https://cdn.hackclub.com/01a2b487-76c1-784a-a956-c33796e03454/0unknown.png) ![Final Project](https://cdn.hackclub.com/01a2b487-89f7-7cc7-94f1-7590dd8808d3/0unknown.png)

## Prerequisites

You should have a basic understanding of:

- HTML
- CSS
- JavaScript

## Setup

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/guides/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

Your models need to be reachable by your phone later on, so an online editor or a page you put online works best.

## Learning the Default Files

### HTML File

Let's first start looking at the default `index.html` file.

At the top of the file we have `<!DOCTYPE html>`. This line helps tell the browser that this is an `HTML` file. We then have the `<html>` and `<head>` tag. Inside the `<head>` tag we will add our imports.

### CSS/JS Files File

The starter has these two lines, one in the `<head>` and one at the end of the `<body>`.

```html
<link rel="stylesheet" href="style.css" />
<script src="script.js"></script>
```

This is linking the `style.css` file and the `script.js` file to your `index.html` file.

## Getting some models

3D models come in many kinds of files. The web uses `.glb`, which keeps the shape, the colours and the pictures on it in one file.

To start with, we'll use two free ones that are already online: an [astronaut](https://modelviewer.dev/shared-assets/models/Astronaut.glb) and a [robot](https://modelviewer.dev/shared-assets/models/RobotExpressive.glb). When you want your own, make one in [Tinkercad](#tinkercad-models), or pick one from [Poly Pizza](https://poly.pizza) and download it as GLB. Add the file to your project, next to `index.html`.

## Creating the HTML

First, we need to import a script people have made that shows 3D models and opens them in AR. In addition, we import `Bootstrap` in order to easily style our website. Both go at the end of the `head` tag.

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css"
/>
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@google/model-viewer@4.1.0/dist/model-viewer.min.js"
></script>
```

The script gives us a Web Component called `model-viewer`. You can read more about it on [its website](https://modelviewer.dev). This Web Component allows us to display 3D models in the browser. In addition, it also works with AR on Android using ARCore and works with AR on IOS using ARKit.

Inside the `body` tag we add the `model-viewer` Web Component which displays our 3D Model. Inside the `model-viewer` we have a button which will be displayed on compatible devies and will allow the user to see the object in AR (the `slot` and `ar-button` settings help display it). We use the classes `btn` and `btn-primary` as bootstrap gives the stylings for them.

```html
<model-viewer
  camera-controls
  auto-rotate
  ar
  ar-modes="webxr scene-viewer quick-look"
  shadow-intensity="1"
  loading="eager"
  id="modal-viewer"
>
  <button slot="ar-button" id="ar-btn" class="btn btn-primary">
    See in AR
  </button>
</model-viewer>
```

On the `model-viewer` we set some properties, here are what they each do:

- `camera-controls` Enables the user to control the model (ie. move it around/rotate it)
- `auto-rotate` Automatically rotates the model
- `ar` Enables the use of AR on the model
- `ar-modes` Lists the ways to open AR. The browser picks the first one the phone has: `webxr` and `scene-viewer` are for Android, `quick-look` is for iPhones and iPads
- `shadow-intensity` Turns on shadows for the model
- `loading` Loads the model immediatly (since it is "eager")
- `id` sets an id that we can use to access it from the JS and control its styling in the CSS

You can learn about more properties of the model-viewer on their [documentation](https://modelviewer.dev/docs/).

Above this, we can have some buttons which can be used to switch models. In addition, we will make the function `switchModel` used in the `onclick` when we work on the javascript.

```html
<button class="btn btn-primary" onclick="switchModel('astronaut')">
  Astronaut
</button>
<button class="btn btn-primary" onclick="switchModel('robot')">
  Robot
</button>
```

## A bit of styling

Inside the `style.css` file, we can add a bit of styling to make our site look better. First, we can tell our modal viewer to use the full screen and give it a background color.

```css
#modal-viewer {
  width: 100%;
  height: 40rem;
  background-color: #203864;
}
```

We can also give the buttons some margins so they are a bit spread out.

```css
.btn {
  margin: 5px;
}
```

## Connecting the models to the website using JavaScript

First, we want to get the modal-viewer element from the [DOM (Document Object Model) Document](https://www.w3schools.com/js/js_htmldom_document.asp) and put it into a variable so that we can change the sources of the modal viewer.

```javascript
var modalviewer = document.getElementById('modal-viewer')
```

Next, we want to create an object, or key-value store, containing the source of each of our models. For each model we store the `src`, which is where the file is, and the `alt`, which describes it for people who can't see it. For a model in your own project, the `src` is only its file name, such as `box.glb`. You can add more models by adding a new block in the `models` object. You can learn more about javascript objects [here](https://www.w3schools.com/js/js_objects.asp).

```javascript
var models = {
  astronaut: {
    src: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
    alt: 'An astronaut in a white space suit'
  },
  robot: {
    src: 'https://modelviewer.dev/shared-assets/models/RobotExpressive.glb',
    alt: 'A yellow robot with big black eyes'
  }
}
```

iPhones need a different kind of file, `.usdz`. We don't have to worry about that: `model-viewer` makes one from the `.glb` when it's needed.

Now, we create a function to switch the model shown in the model-viewer. Model, is a string passed into the function with the name of the model we want to display (eg. `robot`). We get the data for the relevant model by using `models[model]`, and then get the use the `setAttribute` function on the `modalviewer` to set the `src` and `alt` attributes of the modal viewer.

```javascript
function switchModel(model) {
  //Set src
  modalviewer.setAttribute('src', models[model].src)

  //Set alt text
  modalviewer.setAttribute('alt', models[model].alt)
}
```

Finally, we can set a default model by calling the `switchModel` function and specifying our default model.

```javascript
switchModel('astronaut')
```

To see it in AR, [put your page online](/guides/place-to-code/#put-your-page-online) and open it on a phone. The "See in AR" button only shows up on devices that can do it, so you won't see it on a computer.

## TinkerCAD Models

You can also create your own models and show it off on your website.

Go to [tinkercad.com](https://tinkercad.com)

Then click `Join Now`. You can then use your Google account and make an account.

You should then see this screen.

![TinkerCAD Dashboard Page](https://cdn.hackclub.com/01a2b488-4e6c-7978-a76d-275431f1f911/0unknown.png)

Then click Create New Design. Here I created a simple box model. You can make anything you want.

![Example TinkerCAD Model](https://cdn.hackclub.com/01a2b5be-6545-7bf6-ad59-a3fa0fbd4fcb/0unknown.png)

After you're done with your model click the export button on the top right.

![Export Button Image](https://cdn.hackclub.com/01a2b488-7541-7a69-ae4c-0d44cb8fc18e/0unknown.png)

Then pick the .glb option and download it.

![Download Section Image](https://cdn.hackclub.com/01a2b488-8885-7d26-be2b-ac70701b1287/0unknown.png)

Now that you have downloaded your model, add the file to your project and give it a block of its own in the `models` object.

## Finished Product

Voila!! You finished! If you are a little confused with something, please feel free to dm me on the HackClub Slack, `@aadit`.

![Congratulations image](https://cdn.hackclub.com/01a2b5be-748b-78fd-92c2-a3d9591ef6dd/0unknown.png)

## Hacking

Here are some things which you can do:

1. Switch the model every 10 seconds. [`setInterval`](https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval) runs a function again and again.

2. Make a function that would switch the model randomly.

3. Create an `Add` button, to add 3D models from the page itself.

Once you have made your own hack of this project, share it in `#ship` channel on the HackClub slack, or dm it to me `@aadit`. I would love to see your cool project!
