---
title: "Image Editor"
description: "Make your own image editor that runs in the browser."
type: workshop
authors:
  - { name: "wollygfx", github: "wollygfx" }
source: "https://workshops.hackclub.com/image_editor/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["HTML", "JavaScript", "CSS"]
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fec-4612-7d2e-afea-a90e122d0bea/0image.png"
imported: true
last_checked: 2026-12-30
changed: improved
---

In this workshop, you'll learn how to make a very simple image editor using [CSS Filters](https://www.w3.org/TR/filter-effects/) and [Bootstrap](https://getbootstrap.com/docs/4.5/getting-started/introduction/). Follow along with me and see how easy it is!

![live demo](https://cdn.hackclub.com/01a28fec-2b9b-7209-b533-4f7e13312536/0screen_recording_2020-11-09_at_8.14.57_pm.gif)

## Set Up
This workshop requires a basic knowledge of the following languages: HTML, CSS & JS. Don’t worry if you get stuck at some point in the workshop, everything is explained the best way for you to understand!

You need three files: `index.html`, `style.css` and `script.js`. [Set up a web page](/docs/place-to-code/#a-web-page) gives you all three, in your browser or on your own computer.

## HTML
To begin, we're going to make all the elements that will be in our image editor. The layout will look like this:

![Image editor's layour](https://cdn.hackclub.com/01a28fec-2e18-7b02-816f-0ec47c49ac14/0image.png)
1. In **section 1** we will put an image input and a button that updates the image displayed in section 2.
2. In **section 2** the chosen image will be displayed.
3. In **section 3** we will put some inputs that will let the user edit the image displayed in section 2.

### Coding the layout
We're going to use [Bootstrap](https://getbootstrap.com), a library that makes CSS styling easy, to easily make this layout.

Add the following code inside of your `<head>` tag. This links the HTML file to the Bootstrap CSS file, and it'll give our app a little bit of cool styling without us having to do it ourselves.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootswatch@4.5.2/dist/cerulean/bootstrap.min.css">
```
[Bootstrap’s grid system](https://getbootstrap.com/docs/4.1/layout/grid/) uses a series of containers, rows, and columns to layout and align content. Our website will be full of them:
![Div Containers](https://cdn.hackclub.com/01a28fec-3069-7031-b123-0dfb018b49f4/0image.png)
- Color grey represents the ```<body>``` tag
- Color green represents the main container.
- Color pink represents a row.
- Color blue represents a column, the two last rows are divided by 3 columns.

Replace everything inside `<body>` with this code so `script.js` loads just once.

```html
<div class="container-fluid">

    <!--Section #1-->
  <div class="row">
    <div class="col-md-12">
    </div>
  </div>
  
  <!--Section #2-->
  <div class="row">
    <div class="col-md-4">
    </div>
    <div class="col-md-4">
    </div>
    <div class="col-md-4">
    </div>
  </div>

    <!--Section #3-->
  <div class="row">
    <div class="col-md-4">
    </div>
    <div class="col-md-4">
    </div>
    <div class="col-md-4">
    </div>
  </div>
  
</div>
<script src="script.js"></script>

```
Each ```<div>``` tag simply creates a container where the rows/columns will be in. What we actually need to understand are the classes that we are using:

- The main container has the class **container**-**fluid**, which is like any other div but that can expand/shrink depending on how big your browser is displaying the website. This is what's known as [responsive web design](https://www.w3schools.com/html/html_responsive.asp).
- Column classes indicate the number of columns you’d like to use out of the possible 12 per row. We need three equal-width columns across, so we can use  ```col-md-4```. We also need a single column for the first row, which is why we are using ```col-md-12```.

## Section 1
In this section we are going to put an input where people will be able to choose what image they want to edit. To do this we are going to need a form, a text input and a button with these values:
```html
<!--Section #1-->
<div class="row">
  <div class="col-md-12 text-center mb-3 mt-3">
    <form id="imgurl">
      <input type="text" placeholder="Image URL" id="onlineurl">
      <button type="submit">Change Image</button>
    </form>
  </div>
</div>
```
Let's break this down:
- The class ```text-center``` keeps the input and the button elements in the center of the column.
- The Bootstrap spacing class `mb-3` gives the column `1rem` of bottom margin.
- The Bootstrap spacing class `mt-3` gives the column `1rem` of top margin.

<details><summary>Here's how our HTML document looks so far:</summary>

```html
<div class="container-fluid">

  <!--Section #1-->
  <div class="row">
    <div class="col-md-12 text-center mb-3 mt-3">
      <form id="imgurl">
        <input type="text" placeholder="Image URL" id="onlineurl">
        <button type="submit">Change Image</button>
      </form>
    </div>
  </div>
  
  <!--Section #2-->
  <div class="row">
    <div class="col-md-4">
    </div>
    <div class="col-md-4">
    </div>
    <div class="col-md-4">
    </div>
  </div>

    <!--Section #3-->
  <div class="row">
    <div class="col-md-4">
    </div>
    <div class="col-md-4">
    </div>
    <div class="col-md-4">
    </div>
  </div>
  
</div>
<script src="script.js"></script>
```

</details>

![Section 1 Result](https://cdn.hackclub.com/01a28fec-32c7-78b9-b94f-7e393c0ddd97/0section1.png)

## Section 2
In section 2 we'll just have to add an image tag inside of the **second column** of the **second row**:
```html
<!--Section #2-->
<div class="row">
  <div class="col-md-4">
  </div>
  <div class="col-md-4 text-center">
    <img src="https://assets.hackclub.com/flag-orpheus-top.svg" id="targetimage" alt="">
  </div>
  <div class="col-md-4">
  </div>
</div>
```
- The class ```text-center``` as seen before, keeps all the elements in the center.
- The ```src``` attribute inside of the ```<img>``` tag let us put an image as default, feel free to change it if you want to!

<details><summary>Here's how our HTML document looks so far:</summary>
  
```html
<div class="container-fluid">

  <!--Section #1-->
  <div class="row">
    <div class="col-md-12 text-center mb-3 mt-3">
      <form id="imgurl">
        <input type="text" placeholder="Image URL" id="onlineurl">
        <button type="submit">Change Image</button>
      </form>
    </div>
  </div>
  
  <!--Section #2-->
  <div class="row">
    <div class="col-md-4">
    </div>
    <div class="col-md-4 text-center">
      <img src="https://assets.hackclub.com/flag-orpheus-top.svg" id="targetimage" alt="">
    </div>
    <div class="col-md-4">
    </div>
  </div>

    <!--Section #3-->
  <div class="row">
    <div class="col-md-4">
    </div>
    <div class="col-md-4">
    </div>
    <div class="col-md-4">
    </div>
  </div>
  
</div>
<script src="script.js"></script>
```
</details>

![Section 2 Result](https://cdn.hackclub.com/01a28fec-35be-7309-a2e4-29b8c3175b9a/00image-2.png)

## Section 3
In this section we will put some inputs that will let the user edit the image displayed in section 2.

Replace the middle column in the third row with this heading and form.
```html
<div class="col-md-4 p-2" id="section_three">
  <h3 class="text-center">Image Filters</h3>
  <form id="slider-form" class="text-center">
  </form>
</div>
```
Notes:
- The `p-2` class adds `0.5rem` of padding.
- The column has an id because we want to style the section 3 later using css.

Now, inside of that form we're going to start adding range inputs that will let us play with the image filters:
```html
<p>
  <label for="hue-rotate">Hue-Rotate</label>
  <input id="hue-rotate" name="hue-rotate" type="range" min="0" max="360" value="0" class="slider">
</p>
```
All of these attributes are very important and deleting them might cause problems later.

And then we'll add 3 more inputs but with different values:
```html
<p>
  <label for="gs">Grayscale</label>. 
  <input id="gs" name="gs" type="range" min="0" max="100" value="0" class="slider">
</p>
                    
<p>
  <label for="blur">Blur</label>
  <input id="blur" name="blur" type="range" min="0" max="20" value="0" class="slider">
</p>

<p>
  <label for="sepia">Sepia</label>
  <input id="sepia" name="sepia" type="range" min="0" max="100" value="0" class="slider">
</p>
```
Finally we need a button that we can use to reset the filters, this button goes inside of the form too:
```html
<button type="reset" class="btn btn-primary" >Reset</button>
```
The classes ```btn``` & ```btn-primary``` are used to style the button.

<details><summary>Here's how our HTML document looks so far:</summary>
  
```html
<div class="container-fluid">

  <!--Section #1-->
  <div class="row">
    <div class="col-md-12 text-center mb-3 mt-3">
      <form id="imgurl">
        <input type="text" placeholder="Image URL" id="onlineurl">
        <button type="submit">Change Image</button>
      </form>
    </div>
  </div>
  
  <!--Section #2-->
  <div class="row">
    <div class="col-md-4">
    </div>
    <div class="col-md-4 text-center">
      <img src="https://assets.hackclub.com/flag-orpheus-top.svg" id="targetimage" alt="">
    </div>
    <div class="col-md-4">
    </div>
  </div>

  <!--Section #3-->
  <div class="row">
    <div class="col-md-4">
    </div>
    <div class="col-md-4 p-2 text-center" id="section_three">
      <h3>Image Filters</h3>
        <form id="slider-form">
          <p>
            <label for="gs">Grayscale</label>. 
            <input id="gs" name="gs" type="range" min="0" max="100" value="0" class="slider">
          </p>
                              
          <p>
            <label for="blur">Blur</label>
            <input id="blur" name="blur" type="range" min="0" max="20" value="0" class="slider">
          </p>

          <p>
            <label for="hue-rotate">Hue-Rotate</label>
            <input id="hue-rotate" name="hue-rotate" type="range" min="0" max="360" value="0" class="slider">
          </p>

          <p>
            <label for="sepia">Sepia</label>
            <input id="sepia" name="sepia" type="range" min="0" max="100" value="0" class="slider">
          </p>
            
          <button type="reset" class="btn btn-primary" >Reset</button>
        </form>
    </div>
    <div class="col-md-4">
    </div>
  </div>
</div>
<script src="script.js"></script>
```
</details>

![Section 3 Result](https://cdn.hackclub.com/01a28fec-3843-78f2-a6c6-1cd64ac1ca13/0screen_shot_2020-11-11_at_12.33.02_pm.png)

# CSS
The Boostrap stylesheet we added at the beginning of this workshop gives us most of the styling we need. But let's do a little bit of our own customizing.

Open your `style.css` file and add:

```css
img {
  width: 400px;
  max-width: 100%;
}

#section_three {
  border: 2px solid black; 
}
```
Let's break this down:
- First, we set `400px` as the default width for every image we edit because some images can be too big and otherwise might not fit on the website.
- Then, we add a border to the section 3 to make it look a little bit better.

Here's the result:

![CSS Result](https://cdn.hackclub.com/01a28fec-3b10-7585-ac75-315a1bd406fa/0image.png)

If your styles don't show up, make sure this line is in the `<head>` of your `index.html`:

```html
<link rel="stylesheet" href="style.css">
```

# JavaScript
This is my favorite part of the workshop, because this part makes the website actually work.

Open your `script.js` file and create these 3 variables:

```javascript
let myForm = document.getElementById('imgurl');
let targetImage = document.getElementById('targetimage');
let inputRange = document.querySelectorAll('.slider');
```
- The first and second variable will hold html elements, we get those elements using the method ```document.getElementById('')```. So those variables will hold the form in section 1 and the image in section 2 respectively.
- In the third variable, you'll find `document.querySelectorAll` returns a NodeList, a special type of list of elements, that will contain the amount of elements with the class of `slider` in the document. So the 3rd variable contains the value of all the range inputs in the section 3.

Next, we want to trigger some JavaScript code to run when the form is submitted. Under the three variables, add the following code:

```js
myForm.addEventListener('submit', function(e) {
  let urlImage = document.getElementById('onlineurl');
  let urlImageval = urlImage.value;
  if(urlImageval.length){
    targetImage.setAttribute('src',urlImageval);
      urlImage.value = '';
  }
    
  e.preventDefault();
  console.log('Image displayed');
});
```

Let's break this down:
We are using the method ```addEventListener()``` to the first variable that we created, when the button in the form is submitted we call a function that:
1. Creates a variable that holds the text input that we placed in section 1.
2. Creates another variable that will hold the data we get from the text input, we do this using the **`value`** property.
3. Creates an if statement that checks if the variable `urlImageval` is empty or not using the **length** property, this property returns `true` if the length of the string is greater than 0 or `false` if the length of the string is 0. When the property returns true, it takes the `img` element in section 2 and sets its `src` to the value of `urlImage`, then it resets the value of `urlImage`.
4. Then we use the `preventDefault();` method to prevent the default way the browser handles `submit` when it happens, which includes refreshing the page.
5. Finally, we use the function `console.log('');` to send a message to the console.

Now let's test it:

![Image displaying gif](https://cdn.hackclub.com/01a28fec-3d7e-7533-8c1d-3abf83610ca6/0screen_recording_2020-11-08_at_11.26.14_pm.gif)

Works perfectly!

Now we'll need to add an event listener to each range input in section 3, in order to be able to edit the image:
```js
for (let i = 0; i < inputRange.length; i++) {
  inputRange[i].addEventListener('input', editImage);
}
```

Let's break this down:
In this code we are creating a for statement, in which we create a variable called `i` that starts at 0, on each iteration, we check if the condition is false or true, or in other words, whether `i` is smaller than the amount of elements in `inputRange`.

- If the condition is true, for each input it adds an event listener to it, and when the event happens, the `editImage` function gets called.
- If the condition is false, we stop the loop.

 In order to get to the next iteration, we add one to `i` using `i++`.

Now we'll create a function that takes the values from the range inputs, and then update the style of the image applying the css filter function using those values:

```js
function editImage() {
  let gs = document.getElementById('gs');
  let blur = document.getElementById('blur');
  let huerotate = document.getElementById('hue-rotate');
  let sepia = document.getElementById('sepia');

  let gsval = gs.value;
  let blurval = blur.value;
  let huerotateval = huerotate.value;
  let sepiaval = sepia.value;

  targetImage.style.filter = 'grayscale('+gsval+'%) blur('+blurval+'px) hue-rotate('+huerotateval+'deg) sepia('+sepiaval+'%)';
}
```
Breaking down:
1. The first 4 variables hold the range inputs from the HTML document using the method: ```document.getElementById('')``` 
2. The next 4 variables take those range inputs and get their actual values, using the `value` property
3. Then we take the `targetImage` element and we style it using the `style` & `filter` properties, and we specify what filters we want to apply.

Let's test it:

![Image displaying gif](https://cdn.hackclub.com/01a28fec-4007-7d34-9c06-0f5914ec5489/0screen_recording_2020-11-08_at_11.31.24_pm.gif)

Finally we'll need to give the reset button its functionality:
```js
let sliderForm = document.getElementById('slider-form');
sliderForm.addEventListener('reset', function() {
  setTimeout(function() {
    editImage();
  }, 0)
})
```
Let's break it down:
- We are creating a variable that holds the form in section 3.
- The form's native reset action resets its inputs after the `reset` event. The `setTimeout()` lets us call `editImage` after those values have been reset, so the preview returns to the original filters.

Let's try it:

![Image displaying gif](https://cdn.hackclub.com/01a28fec-437f-71b4-9bda-9f15a84d6c3d/0screen_recording_2020-11-08_at_11.35.41_pm.gif)

Doesn't work yet? Compare your file with this one.

<details>
<summary>The whole script.js</summary>

```js
let myForm = document.getElementById('imgurl');
let targetImage = document.getElementById('targetimage');
let inputRange = document.querySelectorAll('.slider');

myForm.addEventListener('submit', function(e) {
  let urlImage = document.getElementById('onlineurl');
  let urlImageval = urlImage.value;
  if(urlImageval.length){
    targetImage.setAttribute('src',urlImageval);
      urlImage.value = '';
  }
    
  e.preventDefault();
  console.log('Image displayed');
});

for (let i = 0; i < inputRange.length; i++) {
  inputRange[i].addEventListener('input', editImage);
}

function editImage() {
  let gs = document.getElementById('gs');
  let blur = document.getElementById('blur');
  let huerotate = document.getElementById('hue-rotate');
  let sepia = document.getElementById('sepia');

  let gsval = gs.value;
  let blurval = blur.value;
  let huerotateval = huerotate.value;
  let sepiaval = sepia.value;

  targetImage.style.filter = 'grayscale('+gsval+'%) blur('+blurval+'px) hue-rotate('+huerotateval+'deg) sepia('+sepiaval+'%)';
}

let sliderForm = document.getElementById('slider-form');
sliderForm.addEventListener('reset', function() {
  setTimeout(function() {
    editImage();
  }, 0)
})
```

</details>

## Hack it
Congratulations! You just made an amazing image editor. 

![Congrats gif](https://cdn.hackclub.com/01a28fe7-0d6f-7ef5-b939-d6017eb100e4/0bec38a05d56ac6ae2d9dec2f482ebff9.gif)

Hack this workshop and share it in the [Hack Club Slack](https://hackclub.slack.com/), I would love to see what you can create using what you've learned in this workshop!

## Other examples
- Check out this [example](https://webdevtrick.com/demos/css-filter-editor/) that contains more CSS Filters.

## Resources
Check these resources to go even further:
- [15 CSS Image Filter Libraries & Tools](https://speckyboy.com/css-image-filter-toolbox/)
- [Font Awesome icons](https://fontawesome.com/v4.7.0/icons/)
- [5 Stunning CSS Filters tricks you must see](https://www.youtube.com/watch?v=XEuzpXmAEG4)
- [jQuery for beginners](https://www.tutorialrepublic.com/jquery-tutorial/)
