---
title: "Build your first explorable!"
description: "A beginner tutorial: build a small explorable about pizza with HTML, CSS and JavaScript, then make one about anything you like."
type: guide
authors:
  - name: "Hack Club"
source: "https://explorables.hackclub.com/tutorial"
license: MIT
ysws: explorables
topics: ["Web"]
category: "Websites and CSS"
languages: ["HTML", "CSS", "JavaScript"]
difficulty: beginner
time: "1.5 hours"
finish: false
imported: true
thumbnail: "https://cdn.hackclub.com/01a2cd3c-cb63-7fe8-85cc-86b49dffd62c/explorables-build-your-first-explorable.png"
---

## So, you want to build an explorable?

You've made the right choice!

In this tutorial, we'll build a really simple explorable about pizza together. It's a starting point for you to learn the basics of web development, and you can then modify it to be about anything you're interested in!

Our explorable will answer this simple question:

**Is one 16-inch pizza larger than two 10-inch pizzas?**

Make a guess and we'll find out at the end :) Let's get started!

## 1. Setting up

In order to code, you'll need a text editor. Feel free to use any that you're already familiar with. If you don't have one, [VSCode](https://code.visualstudio.com) is one of the most popular options.

That's all you need.

## 2. Make a webpage!

By the end of this step, you'll have a fully working webpage. (We'll add the interactivity after!)

Make a new file and call it `index.html`. Put the following boilerplate code in. This is the structure that your website will build upon.

```html
<!DOCTYPE html>
<html>
    <head>
        <title>Pizza math</title>
    </head>
    <body>
        <p>I love pizza!</p>
    </body>
</html>
```

- `<html>` contains everything on your page.
- `<!DOCTYPE html>` marks this file as a modern HTML page. It always goes on the first line, and you won't need to change it.
- `<head>` contains information about the page that isn't shown on it, like the title.
- `<title>` sets the name shown on the browser tab. Try changing "Pizza math", then save and refresh to see the tab change.
- `<body>` contains everything that is shown on the page.
- `<p>` is a paragraph of text. Try changing "I love pizza!" to something else.

Each item in HTML is called a **tag**. Each tag has an opening and a closing. The opening tags like `<p>` and `<body>` are surrounded by angular brackets, while the closing tags like `</p>` and `</body>` have a `/` before the name.

Everything we can *see* on the webpage goes in `<body>`.

Save it, and double-click the `index.html` file in your file browser in order to open it as a website. Congratulations, that's your first site!

## 3. Add text and inputs!

You might be able to tell that the `<p>` tag contains the text that's displayed on the page.

Let's try displaying other things...

Replace this line:

```html
<p>I love pizza!</p>
```

with:

```html
<h1>I love big pizza!</h1>
```

Or replace it with two lines instead:

```html
<p>I love pizza!</p>
<p>You love pizza too!</p>
```

`<h1>` stands for Heading 1. You can also use `<h2>`, `<h3>` ... all the way until `<h6>` for headings of different sizes.

We'll now add a slider input so that we can play with different pizza sizes. Add this line **somewhere inside `<body>`** (either before or after the texts, up to you!)

```html
<input type="range" id="size" min="6" max="20" value="10">
```

- `<input>` creates an element people can interact with, like a text box, a checkbox or a slider. It has no closing tag.
- `type="range"` sets what kind of input this is. "range" makes a slider. Try "color" or "checkbox" to see other kinds, then change it back.
- `id="size"` gives the slider a name, "size", so we can refer to it in the JavaScript later. Each id can only be used once on a page.
- `min="6"` is the lowest value of the slider: 6, for a 6-inch pizza.
- `max="20"` is the highest value of the slider: 20, for a 20-inch pizza. Try 30 for a bigger pizza.
- `value="10"` is the value of the slider when the page loads: 10, for a 10-inch pizza.

> [!NOTE]
> Note that the input tag **doesn't have a closing tag**. There's no need to make an `</input>` to close it!

Save and refresh your browser. There'll be a slider!

You can drag it, but nothing will happen yet. We'll make something happen in the next step.

Last thing for this step: some text to show the pizza's size and area. We give each number an `id` so that we can find it with JavaScript later. Add these lines **right after your `<input>` line**:

```html
<p>Diameter: <span id="sizeLabel">10</span> inches</p>
<p>Area: <span id="area">79</span> square inches</p>
```

- `<span>` specifies a section of the text. It's just a container, and doesn't change how the text looks.
- `id="sizeLabel"` lets us refer to this span in the JavaScript later.
- `id="area"` lets us refer to this span in the JavaScript later.

## 4. Make it react!

Right now the numbers never change. To make the page react when the slider moves, we need **JavaScript**: the language that makes webpages do things.

Add this **right before `</body>`**, after everything else in the body, so the page is ready by the time it runs:

```html
<script>
  const slider = document.getElementById("size");
  const sizeLabel = document.getElementById("sizeLabel");
  const area = document.getElementById("area");

  slider.addEventListener("input", () => {
    const radius = slider.value / 2;
    sizeLabel.textContent = slider.value;
    area.textContent = Math.round(Math.PI * radius * radius);
  });
</script>
```

- `<script>` specifies that everything in this block is JavaScript. JavaScript is what makes the page react and do things.
- `const` creates a variable that can't be changed. Since this is a reference to an element on the page, we won't need to change it, and we can use this variable to refer to the element.
- `const radius` creates a variable for the radius, which is half the slider's value. It's made again every time the slider moves.
- `document.getElementById` gets the element on the page that has this id.
- `addEventListener("input", ...)` runs the code between { and } every time the slider's value changes. "input" is the event that happens while the slider is dragged.
- `slider.value` is the slider's current value, like 10 or 16.
- `.textContent` is the text inside an element. Setting it with = replaces that text on the page.
- `Math.PI * radius * radius` is the area of a circle: π × radius × radius. Math.PI is π, about 3.14.
- `Math.round` rounds to the nearest whole number, so the page shows 79 instead of 78.53981633974483.

Save and refresh. Drag the slider, and watch the numbers follow it.

## 5. Draw the pizzas!

Numbers are nice, but it's easier to *see* which is bigger. Let's put one pizza next to two 10-inch pizzas. Add these lines **right after the area paragraph, before the script**:

```html
<p>One pizza:</p>
<div class="pizza" id="bigPizza"></div>
<p>Two 10-inch pizzas (157 square inches):</p>
<div class="pizza"></div>
<div class="pizza"></div>
```

- The div tag is a container with nothing in it. It shows up once CSS gives it a size and a color.
- class="pizza" gives the element a class, "pizza", so CSS can style it. Unlike an id, many elements can share a class.
- id="bigPizza" lets us refer to this pizza in the JavaScript later. Only this pizza needs one, because it's the one the slider resizes.

The boxes are empty, so nothing shows up yet. To give them a size and a color, we need **CSS**: the language that decides how webpages look. Add this **inside `<head>`, right after the `</title>`**:

```html
<style>
  .pizza {
    display: inline-block;
    width: 100px;
    height: 100px;
    background: #f6c945;
    border: 8px solid #c8742c;
  }
</style>
```

- `<style>` specifies that everything in this block is CSS. CSS controls how the page looks: sizes, colors and shapes.
- `.pizza { ... }` selects every element with class="pizza". The rules between { and } apply to all of them.
- `display: inline-block` places the pizzas side by side. Without it, each one takes up a whole line.
- `width` and `height` set the size of the box in pixels. We use 10 pixels per inch, so 100px is a 10-inch pizza.
- `background` is the color inside the box: the cheese. `#f6c945` is a color code. Try "tomato" for a different color.
- `border` is an 8-pixel brown line around the edge: the crust.

Every box on a webpage starts out as a rectangle. Pizzas aren't, so let's round off the corners. Add this line **inside the pizza rules, right after the border line**:

```css
border-radius: 50%;
```

`border-radius` rounds the box's corners. At 50%, the square becomes a circle. Try 20% to see a rounded square.

Last thing: the first pizza should follow the slider. In your `<script>`, add this line **right after the `const area = ...` line**:

```javascript
const bigPizza = document.getElementById("bigPizza");
```

And these two **right after the `area.textContent = ...` line, before the `});`**:

```javascript
bigPizza.style.width = slider.value * 10 + "px";
bigPizza.style.height = slider.value * 10 + "px";
```

- .style sets the element's CSS from JavaScript.
- slider.value * 10 converts inches to pixels at 10 pixels per inch, so a 16-inch pizza is 160 pixels wide.
- + "px" adds the unit. CSS sizes need a unit like px, or the browser ignores them.

Save and refresh, then drag the slider.

## 6. Compare the areas!

So, is the big pizza larger than the two small ones put together? It's hard to tell just by dragging the slider.

We're bad at comparing circles, so let's turn them into bars. Add these lines **right after the last pizza `<div>`**.

```html
<p>Area of one pizza:</p>
<div class="bar" id="oneBar" style="width: 79px"></div>
<p>Area of two 10-inch pizzas:</p>
<div class="bar" style="width: 157px"></div>
<h2 id="verdict">Two pizzas win!</h2>
```

- style="width: 79px" sets CSS directly on this element. The bar is 1 pixel wide per square inch, so 79px is the area of a 10-inch pizza.
- style="width: 157px" is the area of two 10-inch pizzas: about 157 square inches. This bar doesn't change.
- id="verdict" lets us refer to this heading in the JavaScript later, to change who wins.

Then give the bars a shape. Add this **inside `<style>`, right after the `}` that closes the `.pizza` rules**:

```css
.bar {
  height: 30px;
  background: #c8742c;
  border-radius: 15px;
}
```

- height: 30px makes all the bars 30 pixels tall, so only their lengths differ.
- border-radius: 15px rounds the ends. 15px is half the height, so the ends become half circles.

Now the script. Add these **right after the `const bigPizza = ...` line**:

```javascript
const oneBar = document.getElementById("oneBar");
const verdict = document.getElementById("verdict");
const twoArea = 2 * Math.PI * 5 * 5;
```

2 * Math.PI * 5 * 5 is the area of two 10-inch pizzas, which have a 5-inch radius. It doesn't change, so it's calculated once, outside the event listener.

And these **right after the two bigPizza.style lines, before the closing });**. This is where your page makes a decision:

```javascript
const oneArea = Math.PI * radius * radius;
oneBar.style.width = oneArea + "px";
if (oneArea > twoArea) {
  verdict.textContent = "One pizza wins!";
} else {
  verdict.textContent = "Two pizzas win!";
}
```

- oneArea + "px" sets the bar's width to the pizza's area, at 1 pixel per square inch.
- if (...) { ... } runs the code in the first { } only if the condition in ( ) is true.
- > means greater than.
- else { ... } runs the code in these { } if the condition is false.

Save, refresh and drag.

> [!TIP]
> Stuck? Open the whole file below. Compare it with yours line by line, or copy it and start from here.

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Pizza math</title>
    <style>
      .pizza {
        display: inline-block;
        width: 100px;
        height: 100px;
        background: #f6c945;
        border: 8px solid #c8742c;
        border-radius: 50%;
      }
      .bar {
        height: 30px;
        background: #c8742c;
        border-radius: 15px;
      }
    </style>
  </head>
  <body>
    <h1>I love big pizza!</h1>
    <input type="range" id="size" min="6" max="20" value="10">
    <p>Diameter: <span id="sizeLabel">10</span> inches</p>
    <p>Area: <span id="area">79</span> square inches</p>
    <p>One pizza:</p>
    <div class="pizza" id="bigPizza"></div>
    <p>Two 10-inch pizzas (157 square inches):</p>
    <div class="pizza"></div>
    <div class="pizza"></div>
    <p>Area of one pizza:</p>
    <div class="bar" id="oneBar" style="width: 79px"></div>
    <p>Area of two 10-inch pizzas:</p>
    <div class="bar" style="width: 157px"></div>
    <h2 id="verdict">Two pizzas win!</h2>
    <script>
      const slider = document.getElementById("size");
      const sizeLabel = document.getElementById("sizeLabel");
      const area = document.getElementById("area");
      const bigPizza = document.getElementById("bigPizza");
      const oneBar = document.getElementById("oneBar");
      const verdict = document.getElementById("verdict");
      const twoArea = 2 * Math.PI * 5 * 5;

      slider.addEventListener("input", () => {
        const radius = slider.value / 2;
        sizeLabel.textContent = slider.value;
        area.textContent = Math.round(Math.PI * radius * radius);
        bigPizza.style.width = slider.value * 10 + "px";
        bigPizza.style.height = slider.value * 10 + "px";
        const oneArea = Math.PI * radius * radius;
        oneBar.style.width = oneArea + "px";
        if (oneArea > twoArea) {
          verdict.textContent = "One pizza wins!";
        } else {
          verdict.textContent = "Two pizzas win!";
        }
      });
    </script>
  </body>
</html>
```

## 7. So... which is bigger?

Drag your slider to 16. The top bar shoots past the bottom one: one 16-inch pizza is 201 square inches, and two 10-inch pizzas are only 157.

**One 16-inch pizza wins**, by 44 square inches! That's more than a whole extra 7-inch pizza. Did you guess right?

Now for the fun part. Find the size where one pizza catches up with two. Drag slowly and watch the verdict flip.

It flips between 14 and 15 inches. The exact tipping point is about **14.1 inches**. A pizza only 4 inches wider than a 10-inch pizza holds as much as two of them, because a pizza's area grows with the *square* of its size.

> [!TIP]
> Add step="0.1" to your slider's input, so it moves in tenths of an inch. Can you land right on the tipping point?

That's what an explorable does: instead of just telling you the answer, it lets you play until the answer makes sense.

## 8. Make it your own!

You just built your first explorable! Look closely and it's made of four parts. Swap out each part, and you've got a whole new explorable:

- **A question:** Is one 16-inch pizza bigger than two 10-inch pizzas?
- **An input:** A slider for the pizza's size.
- **Some math:** The area of a circle, π × radius × radius.
- **A picture:** Pizzas and bars that change as you drag, plus a verdict.

Here are some questions with the same shape. Most need only what you learned today, and a couple need one new trick you can look up:

### How long would it take to walk to the Moon?

- **Input:** A slider for how fast you walk.
- **Math:** Distance ÷ speed. The Moon is about 384,400 km away.
- **Picture:** A tiny walker on a long line, and a count of the years it takes.

### Is packing lunch really cheaper?

- **Input:** The price of a bought lunch, and of a packed one.
- **Math:** Price × the number of school days in a year.
- **Picture:** Two bars, just like the pizza ones.

### How much of your life will you spend asleep?

- **Input:** A slider for hours of sleep a night.
- **Math:** Hours ÷ 24, times the years in a life.
- **Picture:** A row of 80 squares, one per year, colored in for sleep.

### How big is the Sun next to Earth?

- **Input:** A slider to zoom in and out.
- **Math:** The Sun is about 109 times as wide as Earth.
- **Picture:** Two circles made with border-radius, like your pizzas.

### Does saving money early really matter?

- **Input:** The age you start, and how much you save a month.
- **Math:** Add a little interest every year (look up for loops).
- **Picture:** A bar for each year, growing faster and faster.

### How many basketballs would fill your classroom?

- **Input:** Number boxes for the room's length, width and height.
- **Math:** The room's volume ÷ one ball's volume.
- **Picture:** A grid of dots, one for every hundred balls.

When you start your own:

- **Start with a question you keep wondering about**, not with the code.
- **Sketch it on paper first.** What would someone drag or type, and what should change when they do?
- **Get one slider working before adding more.** You can always add to it later.
- **Check your math with a calculator**, like we checked 201 and 157.

What's something you've always wondered about?
