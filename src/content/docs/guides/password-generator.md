---
title: "Password Generator"
description: "Build a password generator tool with HTML, CSS, and JavaScript."
type: workshop
authors:
  - { name: "HariOm987", github: "HariOm987" }
source: "https://workshops.hackclub.com/password_generator/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Web apps"
languages: ["HTML", "JavaScript", "CSS"]
difficulty: beginner
time: "45 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fed-c717-77df-b485-d8905bb2cb9f/0sample-demo.png"
imported: true
changed: improved
---

In this workshop, you’ll make a button that generates a fresh 20-character password every time you press it. 🤩

This is a practice project. Anyone watching your screen can see the result. Leave real account passwords to your password manager and never put them in your HTML or source code.

# Part 1: Prerequisites

Basic knowledge of HTML, CSS, and JavaScript would be helpful for better understanding but is not necessary to continue further in this workshop.

# Part 2: Setup
## Setting up our code environment
You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

# Part 3: Building the Project
## 1) HTML
### Adding image and welcoming text

Inside the `body` tags, we will insert an image using

```html
<img src="https://cdn.hackclub.com/01a28fed-dd58-7478-ac0c-4bcde64d23bf/0image.png" width="250" height="250">
```

Here, `img` and `src` stand for **‘image’** and **‘source’** respectively. You are free to replace that URL with your image and set its width & height accordingly. 

Next, we will add a welcome message. Under your image, add `<h2>` & `</h2>` tags like this:

```html
<h2> Welcome! 👋 Let's make a random password. </h2>
```

Now we want to leave the next line as blank in our output to separate our main tool from the welcoming line. For that, we use a `<br>` tag. So, in the next line, type `<br>`.

### Making our password generator tool.

Make a new section with the assistance of the `<div>` tag below your break (`<br>`) line. Add the attribute `class="inputBox"` inside that segment. Adding `class` attribute gives this particular div its own **“name”**, which will allow us to reference it directly using CSS (as we’ll see later in this workshop!).
```html
<div class="inputBox"></div>
```
Now from here, we will add some elements inside this section.

Add a sub heading using `<h2>` tag stating the topic of our project that is “Random Password Generator”. Then underline it using `<u>` to make it more attractive. 😍
```html
<h2><u> Random Password Generator </u></h2>
```
Now we will create a box where we will get the passwords, for that we will have to use `<input>` tag. Add the attributes `type="text"`, `placeholder="Create Password"`, `id="password"` and `readonly=""` inside that. 
```html
<input type="text" placeholder="Create Password" id="password" readonly="">
```
Uses of these attributes:
* The `type` attribute specifies the type of `<input>`, the element should display.
* The `placeholder` attribute specifies a short hint inside the input field.
*	The `id` attribute specifies an unique id for the element. We will learn more about it later in this workshop.
*	The `readonly` attribute specifies that the input field is read-only.

Add a `<button>` with the attributes `id="btn"` and `onclick="getPassword()"`. Then put the text you want to display on the button responsible for generating our passwords. When you are done with that, close the button using `</button>`. We will learn more about `onclick="getPassword()"` later in this workshop.
```html
<button id="btn" onclick="getPassword()">Generate Password</button>
```
Now we will navigate out of our first section. Your code block will look something like this:
```html
<div class="inputBox">
  <h2><u> Random Password Generator </u></h2>
  <input type="text" placeholder="Create Password" id="password" readonly="">
  <button id="btn" onclick="getPassword()">Generate Password</button>
</div>
```
## 2) CSS

Open your `style.css` file.

Now add the following code:
```css
*{
  margin: 0;
  padding: 0;
  font-family: Comic sans MS;
}
body{
  background: rgb(133,255,147);
  background: radial-gradient(circle, rgba(133,255,147,1) 16%, rgba(34,193,195,1) 55%, rgba(255,153,0,0.9110994739692753) 86%);
}
```
#### Explanation:
Here we opened a new section (code block) using `{`. `padding` and `margin` are set to zero. With `font-family: Comic sans MS;`, we described the specific font that should be used on our webpage.

Now we have applied a background to our webpage. You can use any solid color or gradient of your choice.

For making your gradient, simply navigate to [cssgradient.io](https://cssgradient.io/) and create a gradient of your imagination by dragging the markers. After that, copy the code given below and paste it into the `background` section. By this, your custom gradient background will be applied.

![steps for designing css gradient](https://cdn.hackclub.com/01a28fed-d14c-7bef-a6a7-a29b835b5c8e/0designing-gradient.gif)

Now add the following code below the body block.

```css
.inputBox{
  position: relative;
  width: min(450px, 90vw);
}
.inputBox h2{
  font-size: 28px;
  color:rgb(47, 0, 255);
}
.inputBox input{
  position: relative;
  width: 100%;
  height: 60px;
  border: none;
  margin: 15px 0 20px;
  background: rgb(255, 217, 0);
  padding: 0 20px;
  font-size: 24px;
  Letter-spacing: 4px;
  box-sizing: border-box;
  border-radius: 8px;
  color: rgb(0, 0, 0);
  box-shadow: 10px 10px;
}
.inputBox input::placeholder{
  Letter-spacing: 0px;
}
```
#### Explanation:
Here in the first block that is `.inputBox`,  we described the `position` and `width` of the box (the one containing our tool).

In the second block that is `.inputBox h2`, we specified the size of the `<h2>` tag  and its `color`, you are free to replace those values and customize it differently.

Then in the third block that is `.inputBox input`, we have customized the box which will return (show) the generated passwords. We marked its height as `60px` and removed its border. `margin` leaves `15px` above the box and `20px` below it. With `background`, we have changed the color of the box, you can set any color of your choice. Later we have customized its `padding`, `font-size`, and `box-sizing` according to our requirements. `border-radius` specifies the amount of curve in corners. `color` represents the font color of the password text. `box-shadow` specifies the direction of shadow in the `x` and `y`-axis respectively.

In the fourth block that is `.inputBox input::placeholder`, we described the space that is to be given between the letters for prefilled text in that box that is “Create Password”. In the third block, we have specified that space as `4px` as we want to keep the password text separated from each other.

Add the following code given below:

```css
.inputBox #btn{
  position: relative;
  cursor: pointer;
  color: #fff;
  background: #333;
  font-size: 24px;
  display: inline-block;
  padding: 10px 15px;
  border-radius: 8px;
}
.inputBox #btn:active{
  background: #9c27b0;
}
```
#### Explanation:
Now we are going to customize the button that says “Generate Password”.

In the first block that is `.inputBox #btn`, we specified its cursor as a `pointer`, which means when you will hover your cursor over that area then your cursor will convert into a pointer. After that, we described its `color` that is font color, `background` color, and font size as required. You are free to change the values of these fields.

In the second block that is `.inputBox #btn:active`, we changed the background color, this color will be applied to the button for the time we will keep that button pressed.

## 3) JavaScript

Open `script.js`. The `onclick` on our button calls `getPassword()`. Let’s give it a set of characters to pick from.

```js
const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_'
```

Count them up. Ten digits, 26 lowercase letters, 26 capitals and two symbols make 64 choices.

For passwords, skip [`Math.random()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random). It isn't designed for security. Instead, the browser can fill an array of bytes with random values using [`crypto.getRandomValues`](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues). Add this below `chars`.

```js
function getPassword() {
  const bytes = crypto.getRandomValues(new Uint8Array(20))
  let password = ''
  for (const byte of bytes) {
    password += chars[byte % chars.length]
  }
  document.getElementById('password').value = password
}
```

Each byte is a number from 0 through 255. The `%` operator gives the remainder after division. For example, `65 % 64` gives 1, so we pick `chars[1]`, the digit `1`. Since 256 divides evenly by 64, every character has four possible byte values. Keep the alphabet at 64 characters so the choices stay evenly distributed.

The loop adds one character per byte. Setting the input’s `value` displays the result. Click **Generate Password** twice and check that each result has 20 characters. The second result replaces the first.

Does something look different? Compare your files with these.

<details>
<summary>The whole index.html</summary>

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Random Password Generator</title>
    <link rel="stylesheet" href="style.css" />
  </head>
  <body>
    <img src="https://cdn.hackclub.com/01a28fed-dd58-7478-ac0c-4bcde64d23bf/0image.png" width="250" height="250">
    <h2> Welcome! 👋 Let's make a random password. </h2>
    <br>
    <div class="inputBox">
      <h2><u> Random Password Generator </u></h2>
      <input type="text" placeholder="Create Password" id="password" readonly="">
      <button id="btn" onclick="getPassword()">Generate Password</button>
    </div>
    <script src="script.js"></script>
  </body>
</html>
```

</details>

<details>
<summary>The whole style.css</summary>

```css
*{
  margin: 0;
  padding: 0;
  font-family: Comic sans MS;
}
body{
  background: rgb(133,255,147);
  background: radial-gradient(circle, rgba(133,255,147,1) 16%, rgba(34,193,195,1) 55%, rgba(255,153,0,0.9110994739692753) 86%);
}

.inputBox{
  position: relative;
  width: min(450px, 90vw);
}
.inputBox h2{
  font-size: 28px;
  color:rgb(47, 0, 255);
}
.inputBox input{
  position: relative;
  width: 100%;
  height: 60px;
  border: none;
  margin: 15px 0 20px;
  background: rgb(255, 217, 0);
  padding: 0 20px;
  font-size: 24px;
  Letter-spacing: 4px;
  box-sizing: border-box;
  border-radius: 8px;
  color: rgb(0, 0, 0);
  box-shadow: 10px 10px;
}
.inputBox input::placeholder{
  Letter-spacing: 0px;
}

.inputBox #btn{
  position: relative;
  cursor: pointer;
  color: #fff;
  background: #333;
  font-size: 24px;
  display: inline-block;
  padding: 10px 15px;
  border-radius: 8px;
}
.inputBox #btn:active{
  background: #9c27b0;
}
```

</details>

<details>
<summary>The whole script.js</summary>

```js
const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_'

function getPassword() {
  const bytes = crypto.getRandomValues(new Uint8Array(20))
  let password = ''
  for (const byte of bytes) {
    password += chars[byte % chars.length]
  }
  document.getElementById('password').value = password
}
```

</details>

## Congratulations
![congratulations for completing your project](https://cdn.hackclub.com/01a28fed-da21-7b49-ae3f-9609a3f25404/0finally_we_are_done__1_.gif)

You accomplished it! Now your tool is fully functional and looks creative. 😍🥳

# Hacking
Here are some hacks you can try in your project.

1. Add a button that clears the output.
2. Let the reader choose a length of 20, 24 or 32 characters. Pass the chosen number to `Uint8Array`.
3. Show the length next to the result.

**Happy Hacking!**
