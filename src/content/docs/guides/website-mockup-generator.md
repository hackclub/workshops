---
title: "Website Mockup Generator"
description: "Build a website mockup generator with HTML, CSS, and JS."
type: workshop
authors:
  - { name: "hackyguru", github: "hackyguru" }
source: "https://workshops.hackclub.com/website_mockup_generator/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Web apps"
languages: ["HTML", "JavaScript"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28ff3-5d30-799f-8da3-b97e1c516f2e/0screen_shot_2021-01-19_at_9.58.49_pm.png"
imported: true
changed: improved
---

Creating mockups for websites manually can be pretty time-consuming. In this workshop, we're going to make it easy by writing our own website mockup generator with HTML, CSS, and JavaScript!

Take a screenshot of your own website and save it as a PNG or JPEG. We'll give it a browser frame and a colorful background, then download the finished picture. All the work happens in your browser, so you can even use a screenshot of a project that lives on your laptop.

## Part 1: Prerequisites

It is recommended to have a basic understanding of:

- HTML
- JavaScript

![Difference between HTML CSS and JS](https://cdn.hackclub.com/01a2b496-1a56-7f37-af22-e51cdb5d9e95/giphy.gif)

## Part 2: Getting started

### Setting up your code editor

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

In order to keep it tight, we're not going to be writing any CSS ourselves. Paste this into `style.css`. After the workshop, I highly recommend playing around with it and making it totally your own!

```css title="style.css"
body {
  margin: 0;
  font-family: sans-serif;
  background: #f1f3f5;
}

.cont {
  max-width: 600px;
  margin: 40px auto;
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  background: white;
}

input {
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  font-size: 1rem;
}

.color_cont {
  display: flex;
  gap: 10px;
  margin: 15px 0;
}

#color_demo {
  flex: none;
  width: 42px;
  border-radius: 8px;
  background: #b6b308;
}

button {
  margin-bottom: 10px;
  padding: 10px 20px;
  border: none;
  border-radius: 99px;
  font-size: 1rem;
  color: white;
  background: #ec3750;
  cursor: pointer;
}

#resultImg {
  max-width: 100%;
}
```

## Part 3: Building The Website Mockup Generator

Now you're ready to get going!

![Coding cat](https://cdn.hackclub.com/01a2b496-313e-7a98-936f-e3f4d4c47118/giphy.gif)

### 1) `index.html`

We'll start by writing some HTML that will make the front-end of our website mockup generator.

#### The site title

In between the `<head>` `</head>` tags, Replace the text inside the title tag to the title you want. In my case, I am replacing it with 'Website Mockup Generator'.

```html
<title>Website Mockup Generator</title>
```

#### The heading

Next, let's add a heading to the website. Add the following code in between the `<body>` `</body>` tags:

```html
<h1>Website Mockup Generator</h1>
```

#### Choose a screenshot

Under the heading, add a file picker.

```html
<label>Screenshot <input type="file" id="screenshot" accept="image/png,image/jpeg"></label>
```

The browser gives us access to the file the visitor chooses. We'll use the ID `screenshot` to find that input later.

#### Divs!

Next, we're going to create some `<div>` elements. You can think of a `<div>` as a container for other HTML elements. It's useful if you want to style multiple elements in a particular website—which is exactly why we're adding `<div>`s here :)

Under the closing `</label>` tag you just wrote, add:

```html
<div class="color_cont">

</div>
```

Then, inside this `<div>`, add another `<div>`:

```html
<div class="color_cont">
  <div id="color_demo"></div>
</div>
```

The `color_demo` div is a little weird—after all, didn't I just say that divs are useful for nesting other elements inside? So why are we immediately closing? You'll find out the answer to that in a minute!

#### Color input

Now, we need to add a second input for selecting a color. After the `color_demo` div, but inside the `color_cont` div, add:

```html
<div class="color_cont">
  <div id="color_demo"></div>
  <input type="color" id="bgColor" value="#b6b308" aria-label="Background color">
</div>
```

This input has type `color`, id `bgColor`, and a default `value` of `#b6b308`, which is a mustard yellow. You'll see the purpose this serves in a minute!

#### Placing the buttons

Next, we need to add two buttons—one for generating the mockup, and one to download the mockup. Under the `color_cont` div, add the following code:

```html
<button id="submitBtn">Create Mockup</button>
<button id="Download" disabled>Download</button>
```

Download starts off disabled. We'll enable it once there's a picture to save.

#### Displaying the image

Next, we want to display the final mockup to the user once it has been generated. We'll have to do some JavaScript magic in order to make this work, but for now, add the following code under the two buttons you just wrote:

```html
<img id="resultImg" alt="Your website mockup" hidden>
```

*Note: `img` tags in HTML don't require a closing tag.*

#### The parent div

Now, take the elements you've added to the body and wrap it in between a big `<div>` with a class `cont`:

```html
<div class="cont">
  <h1>Website Mockup Generator</h1>
  <label>Screenshot <input type="file" id="screenshot" accept="image/png,image/jpeg"></label>
  <div class="color_cont">
    <div id="color_demo"></div>
    <input type="color" id="bgColor" value="#b6b308" aria-label="Background color">
  </div>
  <button id="submitBtn">Create Mockup</button><br>
  <button id="Download" disabled>Download</button>
  <img id="resultImg" alt="Your website mockup" hidden>
</div>
```

#### Final index.html code:

Nice! You've now written all of the HTML you need for this workshop.

<details>

<summary>Here's what your HTML file should look like now:</summary>

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width">
    <title>Website Mockup Generator</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
  </head>

  <body>
    <div class="cont">
      <h1>Website Mockup Generator</h1>
      <label>Screenshot <input type="file" id="screenshot" accept="image/png,image/jpeg"></label>
      <div class="color_cont">
        <div id="color_demo"></div>
        <input type="color" id="bgColor" value="#b6b308" aria-label="Background color">
      </div>
      <button id="submitBtn">Create Mockup</button><br>
      <button id="Download" disabled>Download</button>
      <img id="resultImg" alt="Your website mockup" hidden>
    </div>
    <script src="script.js"></script>
  </body>
</html>
```

</details>

Want to see what it looks like so far? Save and look at your page: you should see a white card with a title, two inputs and two buttons.

### 2) `script.js`

Now that you've written all of the frontend code for this project, it's time to write some JavaScript and make it work!

Paste the following into `script.js`. Let's see how the pieces fit together.

```javascript
const screenshot = document.getElementById("screenshot");
const color = document.getElementById("bgColor");
const resultImg = document.getElementById("resultImg");
const create = document.getElementById("submitBtn");
const download = document.getElementById("Download");

async function generateMockup() {
  const file = screenshot.files[0];
  if (!file) {
    alert("Choose a screenshot first!");
    return;
  }

  create.disabled = true;
  try {
    const image = await createImageBitmap(file);
    const canvas = document.createElement("canvas");
    const scale = Math.min(1000 / image.width, 800 / image.height, 1);
    const width = Math.round(image.width * scale);
    const height = Math.round(image.height * scale);
    canvas.width = width + 120;
    canvas.height = height + 160;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = color.value;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.fillRect(60, 60, width, 40);
    ctx.fillStyle = "#333";
    for (const x of [80, 96, 112]) {
      ctx.beginPath();
      ctx.arc(x, 80, 4, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.drawImage(image, 60, 100, width, height);
    image.close();
    resultImg.src = canvas.toDataURL("image/png");
    resultImg.hidden = false;
    download.disabled = false;
  } catch {
    alert("Try another PNG or JPEG screenshot.");
  } finally {
    create.disabled = false;
  }
}

create.addEventListener("click", generateMockup);
color.addEventListener("input", () => {
  document.getElementById("color_demo").style.background = color.value;
});
download.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = resultImg.src;
  link.download = "mockup.png";
  link.click();
});
```

#### Get the screenshot

`screenshot.files[0]` gives us the first file the visitor picked. If they skipped that step, we stop and ask for a file. [`createImageBitmap`](https://developer.mozilla.org/en-US/docs/Web/API/Window/createImageBitmap) decodes it. The `await` tells JavaScript to wait until we have an image to draw.

#### Show the color

The `input` event runs each time someone picks another color. We give the small `color_demo` square the same color, so that's what the empty div was for.

#### Make a frame

Our canvas is a drawing surface. We use the same scale for both dimensions to fit the screenshot into a 1000 by 800 box without stretching it. The extra 120 pixels leave 60 on either side. The extra 160 leave the same space above and below, plus a 40-pixel toolbar.

`fillRect` gives us a colored background and a white bar. Each trip through the loop adds a dot to that bar. Finally, [`drawImage`](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/drawImage) puts the screenshot just below it. Can you work out why the y position is 100?

#### Download the image

[`toDataURL`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL) turns the canvas into a PNG we can use as our image's `src`. The Download button makes a link to that same picture and clicks it. We attach both listeners just once, outside the function. That way you can make five mockups and clicking Download still saves just the latest one.

## Part 4: The End

Yay!!! Save, pick your screenshot and press **Create Mockup**. Change the background color, make a second mockup and press **Download** once. Open `mockup.png` and check that it has the new color.

![Man celebrating](https://cdn.hackclub.com/01a2b496-3a89-72bc-9fd5-be7b528db781/giphy.gif)

Here are a couple of ideas for other frames you could try.

![Mockup of my portfolio](https://cdn.hackclub.com/01a28ff3-57c9-71f4-990b-8bdd600c9f0d/0mockup2.png)

![Mockup of Hack Club website](https://cdn.hackclub.com/01a28ff3-5a5f-702b-afda-281422ae1c75/0mockup1.png)

What mockups can you make? Share a few with your friends.

## Hacking 🚀

![Thinking man meme](https://cdn.hackclub.com/01a2b496-45dc-7482-8656-5b635e3ffe38/giphy.gif)

Now it's your turn to play around and make this project your own! Here are a few ideas.

- A retro style mockup generator
- A minimalistic mockup generator
- A dark themed mockup generator
- A second color input that changes the bar at the top of the frame

I would love to hear from you and take a look at your own mockup generators! You can share it in the `#scrapbook` channel on Hack Club Slack or send it to me directly via DM (@Guru). Thanks and happy hacking!
