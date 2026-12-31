---
title: "Spin The Wheel"
description: "Build a random picker spinning wheel using HTML, CSS, and JavaScript."
type: workshop
authors:
  - { name: "HariOm987", github: "HariOm987" }
source: "https://workshops.hackclub.com/spinning_wheel/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Web apps"
languages: ["HTML", "CSS", "JavaScript"]
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28ff1-5013-772f-8ce9-b8cf363b3fec/0image.png"
imported: true
changed: improved
---

In this workshop, you're going to make a colorful spinning wheel with your own custom content!

![Final Output of our Workshop](https://cdn.hackclub.com/01a28ff1-3893-79e5-a8cc-7608896b66a5/0final.png)

^^^ If you will follow this workshop strictly then you will make something like the above picture, but feel free to add up your imaginations with patterns and colors and you will end up with something better than this. So let's begin. 😁✨

# Part 1: Prerequisites
* Basic knowledge of HTML, CSS and JavaScript would be helpful but is not necessary to continue further.

# Part 2: Setup
## Setting up our code environment
You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

# Part 3: Inspecting Your Files
In your list of files you should see:

1. index.html
2. script.js
3. style.css

Now let’s take a look at those and try to understand each one.

## 1)	The HTML file
HTML gives the structure to our webpage. Here in the first line, we have `<!DOCTYPE html>` which tells the browser to read the page as modern HTML. Next, we have the `<title>` tag which specifies the title of our webpage that will be shown on the tab bar. Then we have the `<body>` tag which contains the main visible part of our web page. Make sure that all the code you write is included between the opening and closing tags. ( `<body></body>` )

## 2)	The CSS file
This is the `style.css` file. This defines the looks of our website. Whatever styles we give to our website are written in this file. If you take a look in the `<head>` tag in your HTML file, you will find a `<link>` line that points to `style.css`. This means that your HTML file is properly linked to your CSS file!

## 3)	The JavaScript file
This is the `script.js` file. It's empty for now, but we will fill it through the workshop! The code written here will be responsible for the functioning of our wheel. If you take a look in the `<body>` tag in your HTML file, you will find a line of code (`<script src="script.js"></script>`). This means that your HTML file is properly linked to your JavaScript file! Write all your HTML above that line.

# Part 4: Building the Wheel

## 1)	HTML

Let’s begin the coding part of our workshop. Here we will write the HTML code required to build our wheel.

Make a new section with the assistance of `<div>` tag inside your body labels (`<body> </body>`).

Add the attributes `id="mainbox"` and `class="mainbox"` inside that segment. Adding `id` and `class` attributes gives this particular `div` its own "name", which will allow us to reference it directly using CSS and JavaScript (as we'll see later in this workshop!).

```html
<div id="mainbox" class="mainbox"></div>
```

Next, create another div with `id="box"` and `class="box"`. Nest this inside the `mainbox` div, like so:

```html
<div id="mainbox" class="mainbox">
  <div id="box" class="box">

  </div>
</div>
```

Nested inside the `box` div, create another div with the class `box1`. Then, inside that, add 4 `span` tags, like so:

```html
<div id="mainbox" class="mainbox">
  <div id="box" class="box">
    <div class="box1">
      <span class="span1"></span>
      <span class="span2"></span>
      <span class="span3"></span>
      <span class="span4"></span>
    </div>
  </div>
</div>
```

^^^ Right now, your code should look something like this.

The options on your spinning wheel will be inside these `span` tags. So, between each `span` tag, add the options you want on your spinning wheel and wrap those options in `<b>` tags. Go crazy!

```html
<span class="span1"><b>Iron Man</b></span>
<span class="span2"><b>7500</b></span>
<span class="span3"><b>Bat Man</b></span>
<span class="span4"><b>Joker</b></span>
```

Once you've done that, put `<div class="box2">` after your `box1` div, then copy and paste all the above 4 `span` and change their options like this.👇

```html
<div class="box2">
  <span class="span1"><b>Shoplifters</b></span>
  <span class="span2"><b>Inception</b></span>
  <span class="span3"><b>Deadpool</b></span>
  <span class="span4"><b>Terminator</b></span>
</div>
```

Now that we've created all of our options, we need to add a button that says `spin`. Put this code after the closing tag of the `box` div but before the closing tag of the `mainbox` div, so that the button stays still while the box spins.

```html
<button class="spin" onclick="rotateFunction()">SPIN</button>
```
Here we have used the `onclick` event that will be explained in the JavaScript part of our workshop.

Here's what your final HTML file should look like:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Movie Selector</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
  </head>
  <body>
  <div id="mainbox" class="mainbox">
    <div id="box" class="box">
      <div class="box1">
        <span class="span1"><b>Iron Man</b></span>
        <span class="span2"><b>7500</b></span>
        <span class="span3"><b>Bat Man</b></span>
        <span class="span4"><b>Joker</b></span>
      </div>
      <div class="box2">
        <span class="span1"><b>Shoplifters</b></span>
        <span class="span2"><b>Inception</b></span>
        <span class="span3"><b>Deadpool</b></span>
        <span class="span4"><b>Terminator</b></span>
      </div>
    </div>
    <button class="spin" onclick="rotateFunction()">SPIN</button>
  </div>
  <script src="script.js"></script>
  </body>
</html>
```

Woot woot! We have completed HTML part successfully.😍😍

## 2)	CSS
After you have completed HTML part, save and look at your page. You just see a white screen with some text (your options) and a button that says "spin".

Now, let's add some styling.🤩

First, navigate to the `style.css` file on your sidebar.

Now add the following code:

```css
*{
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

body{
  font-family: "Open Sans", sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  overflow: hidden;
  background: rgb(60, 60, 242);
  background: linear-gradient(90deg, rgba(60, 60, 242, 1) 0%, rgba(98, 245, 230, 1) 52%, rgba(60, 60, 242, 1) 100%);
  background-size: cover;
}
```

### Explanation:
The `*` block applies to every element. `box-sizing: border-box` makes an element's `width` and `height` include its border and padding, so our 10px wheel border won't make the wheel any bigger. `padding: 0` and `margin: 0` remove the spacing the browser adds by default, as we don't want gaps between the triangles. Keep the browser's focus outline so you can tell when the button is selected with the keyboard.

In the `body` block, `font-family` names the font we want. `"Open Sans"` is only used if your computer has it installed, otherwise the browser uses its usual `sans-serif` font.

We changed the `display` from `block` (the default) to `flex`. A very good reason for this is because flex enables you to align your items perfectly to the center! And that's what we have done in the next two lines.

`justify-content: center;` centers the children of `<body>` horizontally.

`align-items: center;` centers them vertically.

`height: 100vh;` makes `<body>` exactly as tall as the window (`vh` means "viewport height"). Without it, `<body>` would only be as tall as its content and there would be no room to center the wheel vertically. `overflow: hidden` stops scrollbars from appearing.

Learn more about [viewport units](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length).

In the `background` lines, you can use any color’s hex code or gradient. You can make your gradient on this [website](https://cssgradient.io/).

For making your gradient, simply navigate to that website and design your gradient by dragging the markers. When you are satisfied with your creation, then copy the code given below and paste it in the background section. By this, your custom background will be applied.
![designing gradient for background](https://cdn.hackclub.com/01a28ff1-4167-7efa-b752-d7774b6a9149/0ezgif.com-gif-maker.gif)

Now add the following code below the body block.

```css
.mainbox{
  position: relative;
  width: min(500px, 75vmin);
  aspect-ratio: 1;
}
.mainbox:after{
  position: absolute;
  content: '';
  width: 32px;
  height: 32px;
  background: #fff;
  clip-path: polygon(0 50%, 100% 0, 100% 100%);
  right: -30px;
  top: 50%;
  transform: translateY(-50%);
}
.box{
  width: 100%;
  height: 100%;
  position: relative;
  font-weight: bold;
  border-radius: 50%;
  border: 10px solid #fff;
  overflow: hidden;
  transition: all ease 5s;
}
```

### Explanation:
The `.mainbox` is square. `75vmin` is three quarters of the shorter side of the window. `min()` caps that size at 500px so we have room for the arrow.

Then in the second block that is `.mainbox:after`, we draw the pointer that will point to the random option. `:after` adds an extra element inside `mainbox` without any HTML. We make it a white 32px square, then `clip-path` cuts it down to a triangle that points left, and `right` and `top` place it on the right edge of the wheel.

Coming to the third block, here we have drawn the circle with a border of `10px` and a radius of `50%`, which rounds a square all the way into a circle. The border color is `#fff`, which is white (you can change it if you wish). `overflow: hidden` cuts off anything that sticks out of the circle. On the last line is the `transition` property: whenever the box's style changes, the change takes 5 seconds instead of happening at once. That is what will make the wheel visibly spin.

Now add the code below:

```css
span{
  width: 50%;
  height: 50%;
  display: inline-block;
  position: absolute;
}
.span1{
  clip-path: polygon(0 92%, 100% 50%, 0 8%);
  background-color: #fffb00;
  top: 25%;
  left: 0;
}
.span2{
  clip-path: polygon(100% 92%, 0 50%, 100% 8%);
  background-color: #ff4fa1;
  top: 25%;
  right: 0;
}
.span3{
  clip-path: polygon(50% 0%, 8% 100%, 92% 100%);
  background-color: #ffaa00;
  bottom: 0;
  left: 25%;
}
.span4{
  clip-path: polygon(50% 100%, 92% 0, 8% 0);
  background-color: #22ff00;
  top: 0;
  left: 25%;
}
```

Here we have made the triangles that are present in the circle. And for making the triangles we have used `clip-path: polygon()`. Each pair of numbers is one corner of the shape, measured across and then down from the top left of the `span`. Only the part inside the corners stays visible. You can read more about it in [MDN's `clip-path` guide](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/clip-path). Each `span` is half as wide and tall as the wheel, so `top: 25%` or `left: 25%` puts it in the middle of that side.

Just like that, we have replicated the `span1` three more times then changed the name as `span2`, `span3`, and `span4` respectively. We have also changed the value of color as we want different background colors and the polygon path is also changed as we are looking for different orientations each of the time.

![Our webpage till now will look litk this](https://cdn.hackclub.com/01a28ff1-43c6-7c65-8ccf-56eb618b6a48/0webpage-till-now.png)

^^^ Right now our web page will be looking like this. Here triangle with **yellow** color is formed by `span1` and just like that **pink**, **orange** and **green** are formed by `span2`, `span3`, and `span4` respectively.

But still, we have only 4 triangles, Now to get the blank space filled, we can either create more triangles with the required orientation or we can simply rotate these 4 triangles and can fill up the spaces.

We will be rotating the triangles. So add this code:

```css
.box1 .span3 b{
   transform: translate(-50%, -50%) rotate(-270deg);
}
.box1 .span1 b,
.box2 .span1 b{
  transform: translate(-50%, -50%) rotate(185deg);
}
.box2 .span3 b{
  transform: translate(-50%, -50%) rotate(90deg);
}
.box1 .span4 b,
.box2 .span4 b{
  transform: translate(-50%, -50%) rotate(-85deg);
}

span b{
  font-size: min(24px, 3.2vmin);
  white-space: nowrap;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

}

.box2{
  width: 100%;
  height: 100%;
  transform: rotate(-135deg);
}
```

In the first 4 blocks, we have turned the text so that it reads along its triangle. The fifth block, `span b`, places the text in the middle of the triangle: `top: 50%` and `left: 50%` put its top left corner at the center, and `translate(-50%, -50%)` shifts it back by half its own size. Then in the sixth block, we rotate the whole of `box2` by `-135` degrees, so its triangles land in the gaps between the `box1` triangles.

Overall now after this, we have created our half structure of the wheel.

![Output of our code until now](https://cdn.hackclub.com/01a28ff1-45f2-7044-b200-6346715ac29c/0till-now.png)

^^^ Right now your webpage will look something like this—but the `spin` button looks off.

Let's fix that. Add this code below:

```css
.spin{
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 75px;
  height: 75px;
  border-radius: 50%;
  border: 4px solid #fff;
  background-color: #001aff;
  color: #fff;
  box-shadow: 0 5px 20px #000;
  font-weight: bold;
  font-size: 22px;
  cursor: pointer;
}
.spin:active{
  width: 70px;
  height: 70px;
  font-size: 20px;
}

.mainbox.animate:after{
  animation: animateArrow 0.7s ease infinite;
}
@keyframes animateArrow{
  50%{
    right: -40px;
  }
}
```

Here we have pointed our CSS selector at spin as we have given the `class` as `spin` in the HTML file for the button. We have marked its position in the center in the first 4 lines then in the next remaining lines of that block, we have formed the circle and edited its properties like `height`, `width`, `border`, `background color`, `shadows`, `font weight`, `font size`, and lastly in the `cursor` property we have given the value as `pointer` by which when we will hover our cursor over that button then our cursor will turn into the pointer type.

In the second block of our code that is `.spin:active` , we have decreased the size of the circle and font while we press our cursor over that button to give it a realistic look.

In the third block, `.mainbox.animate:after` styles the arrow only while the `mainbox` div also has the class `animate`. It applies the `animateArrow` animation, which moves the arrow out and back every 0.7 seconds. Right now it will not move, because nothing has added that class yet. We'll do that with JavaScript.

Right now our webpage will look something like this 👇
![Output of our code until now where spin button is not working](https://cdn.hackclub.com/01a28ff1-483c-7730-9684-e1191ffd5ad4/0ezgif-2-520a3b0bd382.gif)

We are all done with our CSS part. But still, it is not functional as we have not added any JavaScript part yet.

## What we did so far:
* We built the structure of the wheel with HTML.
* We built the display of the wheel with CSS.

Now with JavaScript, we will build the functionality of the wheel.

# 3) JavaScript

Jump to the `script.js` file and let's begin to make our wheel functional.

![Simple steps to make JavaSrcipt part simple and easy](https://cdn.hackclub.com/01a28ff1-4ab1-717d-bb28-3af9e15e3495/0simple_understanding.gif)

First of all, we will write:

```javascript
function rotateFunction(){

}
```

Do you remember that I mentioned explaining the reason for putting `onclick=rotateFunction()` later in this tutorial while we were on the HTML file?

Now's the time to write the code for `rotateFunction()`!

Here above we have written the blank code for the `onclick` event as now we are going to nest some other code that will function when the user will click on that `spin` button.

##### Simple steps with their meaning:
* Outside the function, make a variable `rotation` that remembers how far the wheel has turned (`var rotation = 0;`)
* Inside the function, take a variable `min` and give it the minimum value of 1024 (`var min = 1024;`)
* Take another variable `max` and give it the upper limit of 9999 (excluded) (`var max = 9999;`)
* Take the next variable `deg` and write this code: (`var deg = Math.floor(Math.random() * (max - min)) + min;`). This line will generate a value between minimum and maximum.
* Add `deg` to `rotation`, then find the element with the id "box" and set its `transform` style to turn by `rotation` degrees.

We add to `rotation` instead of using `deg` on its own because CSS turns from the old angle to the new one. If the new angle were just another random number, the second spin could go backwards or barely move. Adding at least 1024 degrees means every spin goes forwards for more than two full turns.

### For curious souls:
1. `Math.random()` gives a random number from 0 up to (but not including) 1.
2. Multiplying by (`max`-`min`), aka the range, gives a number from 0 up to (`max`-`min`): **stretching the range**.
3. Adding `min` moves the value up so it runs from `min` up to but excluding `max`: **sliding the value**.
4. `Math.floor()` rounds the result down to a whole number.

Now our code will look something like this👇

```javascript
var rotation = 0;

function rotateFunction(){
  var min = 1024;
  var max = 9999;
  var deg = Math.floor(Math.random() * (max - min)) + min;
  rotation = rotation + deg;
  document.getElementById('box').style.transform = "rotate("+rotation+"deg)";
}
```

## What we did so far:
* We designed the wheel in CSS and added `spin` button.
* We inserted the text in the columns of the wheel.
* We inserted the animation to rotate the wheel.

We have completed all the basic parts to make our project run.🥳🥳🥳

But if you wanna learn some more amazing stuff then proceed further.

Now we will make the `arrow` to move in its position after the wheel is stopped.

For this, inside our `rotateFunction` we will get the element with the id `mainbox` and then store it in a variable `element`. Then we will remove the `animate` class from that element with `element.classList.remove('animate');`. The `classList` property is the list of an element's classes, and lets you add, remove and toggle them. Removing the class stops the arrow while the wheel is rotating. Disable the button until the timeout finishes so a second spin can't interrupt this one.

```javascript
  // Code that we wrote before...
  var element = document.getElementById('mainbox');
  element.classList.remove('animate');
  var button = element.querySelector('.spin');
  button.disabled = true;
```

Now we will add the animation to the arrow after the 5 seconds from the time when the person has clicked on the `spin` button. For this use this code:

```javascript
  // Code that we wrote before...
  //...
  setTimeout(function(){
    element.classList.add('animate');
    button.disabled = false;
  }, 5000);
```

### Explanation:
The `setTimeout()` method calls a function or evaluates an expression after a specified number of milliseconds. Here we have added the animation to the arrow after 5000 milliseconds. (`1000 milliseconds = 1 second`).

All of this is inside the `rotateFunction()` block that we have used on the **`spin`** button, so it only runs when you click **`spin`**.

Finally, we are done with our coding part in JavaScript. Here is the whole `script.js`:

```javascript
var rotation = 0;

function rotateFunction(){
  var min = 1024;
  var max = 9999;
  var deg = Math.floor(Math.random() * (max - min)) + min;
  rotation = rotation + deg;
  document.getElementById('box').style.transform = "rotate("+rotation+"deg)";

  var element = document.getElementById('mainbox');
  element.classList.remove('animate');
  var button = element.querySelector('.spin');
  button.disabled = true;
  setTimeout(function(){
    element.classList.add('animate');
    button.disabled = false;
  }, 5000);
}
```

## Congratulations

![Congratulation for completing](https://cdn.hackclub.com/01a28ff1-4d5c-756d-b317-4f5b1c086512/0finally_we_are_done.gif)

We did it! Click **SPIN**. The wheel should turn, stop and leave the arrow bouncing beside an option. Try a second spin when the button comes back.

# Part 5: Hacking
First, if you built this on StackBlitz, sign in so that your project is kept. You can also [put your page online](/docs/place-to-code/#put-your-page-online) to share it.

Here are some things which you can do:

* Try changing the background gradient.
* Try adding some more options to the wheel
* Try making a game that uses the wheel.
* Try by displaying the name of the option separately in which the pointer stops.

Happy hacking!
