---
title: "Make an interactive Christmas tree website"
description: "Use HTML, CSS and JavaScript to build a tree that you can decorate in the browser."
type: guide
authors:
  - { name: "Astra" }
source: "https://github.com/hackclub/hackmas-day-7/blob/main/README.md"
topics: [Web]
languages: ["HTML", "CSS", "JavaScript"]
ysws: hackmas
difficulty: beginner
time: "1 hour"
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d239-732b-b835-a29d92fc8bea/interactive-christmas-tree.png"
---

Hey everyone! I’m Astra, and I’ll be guiding you through how to make a simple interactive Christmas tree using HTML, CSS, and JavaScript

Before we start, create **three files in the same directory**. The CSS and JavaScript file can be named something else but the HTML file should be named `index.html`:

- `index.html`
- `style.css`
- `script.js`

Throughout this workshop, I’ll be using those file names as an example.

You also need the pictures of the tree, the ornaments and the background:

1. [Download the pictures as a ZIP](https://github.com/hackclub/hackmas-day-7/archive/refs/heads/main.zip) and unzip it.
2. Inside, there's a folder called `img`. Copy that whole folder next to your `index.html`.

This is how your folder should look now:

```txt
christmas-tree
├── index.html
├── style.css
├── script.js
└── img
    ├── backgroundtile.png
    ├── tree.png
    └── ornaments
```

If you’re using an IDE or editor, your HTML file might start out looking like this:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Christmas Tree</title> <!-- This shows up as the browser tab title -->
</head>
<body>

</body>
</html>
```

This is a great starting template.

HTML elements usually have an **opening tag** and a **closing tag**, like `<title>` and `</title>`. Everything between them is part of that element.

---

## Section 1:  HTML

Before we start styling and scripting anything, we need to make sure we have something to do that with.

We're going to be making some `div`s. The `<div>` tag is a powerful and flexible container used to group elements together. Think of it as an invisible box.

####  IDs and Classes

- IDs are for labelling a unique element (meaning there shouldn't be 2 elements with the same ID)
- Classes label _groups of elements_ that share styles or behavior

  both of these are used to identify, control, and add specific attributes to specific elements.

```html
<body>
    <div id="header">
        <h1 class="important-text">Christmas Tree</h1>
        <h2 id="date"></h2>
    </div>

    <div id="tree-container" class="container">
        <div id="star"></div>
        <div id="decorations"></div>
    </div>

    <div id="footer">
    </div>
</body>
```

You can then insert other elements inside the `div`s. Some styles you put on a `div`, like the text color and font, are passed on to the elements inside it as well! This is called inheritance which will be important in the next section.

Here's how it looks populated!

```html
<!DOCTYPE html>  
<html lang="en">  
<head>  
    <meta charset="UTF-8">  
    <title>Christmas Tree</title>  
</head>  
<body>  
    <div id="header">  
        <h1 class="important-text">Christmas Tree</h1>  
        <h2 id="date">December 19, 2025</h2>  
    </div>
    <div id="tree-container" class="container">  
        <img src="img/tree.png" id="tree">  
        <div id="star">⭐</div>  
        <div id="decorations">  
            <img src="img/ornaments/1.webp" class="ornament">
        </div>
    </div>
    <div id="footer">  
        <h3 class="important-text">workshop made by astra</h3>  
    </div>
</body>  
</html>
```

#### Images (`<img>`)

To insert images, you would utilize the `<img>` tag. Unlike most HTML elements, this does not have a closing tag. To link the image file you want to use, you can use `src="relative/path/to/file.png"` like this:

```html
<img src="img/tree.png" id="tree">
```

It's good practice to put images in their own directory for organization, like our `img` folder.

Now if we try to open this and take a look...

... It looks terrible. All the things we want *exists*, but none of it looks good and nothing's in the place we want it to be. That brings us to our next section...

---
## Section 2: CSS

CSS is what actually makes your site looks good, it's what *stylizes* the webpage - colors, sizes, overlays. Those are all CSS! But before you do anything. you'll have to link your CSS file to the HTML file first.

In your `<head>` tag, link your CSS file like this:

```html
<!DOCTYPE html>  
<html lang="en">  
<head>  
    <meta charset="UTF-8">  
    <title>Christmas Tree</title>
    <link rel="stylesheet" href="style.css">  
</head>
```

### Text, colors, fonts, backgrounds

First off, let's add a font and some colors!
```css
body{  
    font-family: sans-serif;  
    background-image: url("img/backgroundtile.png");  
    color: azure;  
}  
  
#header, #footer{  
    text-align: center;  
}
```

`sans-serif` picks a clean font that every computer has. Want a fancier one? [Google Fonts](https://fonts.google.com) has lots of free ones, and shows you the line to add.

The bits without a prefix (such as `body{...}`) will apply the attributes to every tag of that type
The ones with a `#` prefix (like `#header{...}`) will apply to the tag with that **id**
The ones with a `.` prefix (like `.decoration{...}`) will apply to all tags with that **class**

Since the `body` tag encompasses the entire visible page, anything you put in there will apply to the entire page, unless overwritten by the attributes of another tag. Here, besides from setting the font using `font-family`, and font color `color`, you can set the background image by using `background-image: url("path/to/image.png")` (Alternatively, you can use `background-color` or `background-image: gradient(...)`).

`text-align: center` puts the text at the center. This is applied to the `header` and `footer` divs!

Now this is how it looks. Slightly better but still not good, no problem, we're gonna fix that in the next step...

#### Layout: display, position, margins

```css
#tree-container {
    max-width: 20rem;
    display: flex;
    margin: auto;
}

#tree {
    width: 20rem;
    margin-top: 4rem;
}

#star {
    position: relative;
    margin: 0 -13rem;
    font-size: 5rem;
    cursor: pointer;
}
```

You can experiment around with the sizes and margins here until it looks right!
Attributes like margin lets you declare the margin size of each direction like this: `margin: up right down left`

#### Layering with z-index

Sometimes you'll have elements that are covered by others. If you don't want that, you can try using `z-index` (it works on elements whose `position` isn't `static`, such as `relative`)

```css
#star {
...
z-index: 5;
}

.ornament {
...
z-index: 10;
}

#tree {
...
z-index: 0;
}
```

Higher `z-index` values appear **on top** of lower ones.

---

## Section 3: JavaScript

Just like the CSS file, you need to link your JavaScript file as well.
Add this anywhere in your `<body>`:
```html
<script src="script.js"></script>
```

#### Working with dates

```js
const date = new Date();
const days = date.getDate();
const month = date.getMonth() + 1;
const year = date.getFullYear();
```

We use this to:

- show today’s date
- decide how many ornaments to add in December

### Accessing HTML elements

```js
const decorations = document.getElementById("decorations");
const dateText = document.getElementById("date");
const star = document.getElementById("star");
```

javascript can **find and control HTML elements** using their IDs.

### Waiting for the DOM

```js
document.addEventListener('DOMContentLoaded', () => {
    // ...
});
```

This makes sure JavaScript runs **after the HTML has loaded**.
This works by adding an event listener to `document` (which is the entire document) to see when it loads! Only then will it execute the code inside.

```js
star.addEventListener('click', changeStar);
```

This adds a click event listener to `#star`.

Now to implement everything!

```js title="script.js"
//getting date  
const date = new Date();  
const days = date.getDate();  
const month = date.getMonth() + 1;  
const year = date.getFullYear();  
  
//list of all the images in img/ornaments and a list of emojis the top decoration thing can be  
const ornamentImg = ["1.webp","2.gif","3.png","4.png","5.png","6.png","7.webp","8.png","9.png","10.png","11.png","12.png","13.png","14.jpg", "15.gif","16.png", "17.png", "18.png"];  
const stars = ["⭐", "💫", "💖", "🎄", "🏴‍☠️", "👾"];  
  
function changeStar(){  
    let randomIndex = Math.floor(Math.random() * 6 );  
    document.getElementById("star").innerText = stars[randomIndex];  
}  
  
//checks if the HTML elements have loaded before doing anything  
document.addEventListener('DOMContentLoaded', () => {  
    //sets the elements with the IDs to variables for easy access!  
    const decorations = document.getElementById("decorations");  
    const dateText = document.getElementById("date");  
    const star = document.getElementById("star");  
  
    //sets the text inside dateText to DD/MM/YY (the superior format)  
    dateText.innerText = days + "/" + month + "/" + year;  
  
    //the example ornament from the HTML goes, and the random ones come  
    decorations.innerHTML = "";  
  
    //a full tree has 24 ornaments. From December 1 to 24 it has one for each day til christmas  
    let ornaments = 24;  
    if(month === 12 && days < 25){  
        ornaments = 25 - days;  
    }  
  
    for(let i = 0; i < ornaments; i++){  
        const randomImg= ornamentImg[Math.floor(Math.random()*18)]  
        decorations.innerHTML += `<img src="img/ornaments/${randomImg}" class="ornament" id="ornament${i}">`;  
        const ornament = document.getElementById("ornament"+i);  
        //sets the margins to a random value between (4,3) and (14,5)  
        ornament.style.marginLeft = (Math.random()*10+4)+"rem";  
        ornament.style.marginTop = (Math.random()*2+3)+"rem";  
    }  
  
    star.addEventListener('click', changeStar);  
})
```

And here's the whole `style.css`, so you can compare:

```css title="style.css"
body{
  font-family: sans-serif;
  background-image: url("img/backgroundtile.png");
  color: azure;
}

#header, #footer{
  text-align: center;
}

#tree-container{
  max-width: 20rem;
  display: flex;
  margin: auto auto;
}

#star{
  display: inline-block;
  position: relative;
  margin: 0 -13rem;
  font-size: 5rem;
  z-index: 5;

}

#tree{
  width: 20rem;
  display: inline;
  margin: 4rem 0 0 0;
  z-index: 0;
}

#decorations{
  display: inline-block;
}

.ornament{
  height: 2rem;
  position: relative;
  display: inline-block;
  margin-top: 10rem;
  margin-left: 10rem;
  z-index: 10;
}

.important-text{
  color:#5bc0de;
}
```

And we're done! Your tree has ornaments all year, and in December they count down the days: 24 on December 1, and one on Christmas Eve.

