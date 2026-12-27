---
title: "Personal Site"
description: "Make your own personal site, step by step."
type: guide
authors:
  - name: "Hack Club"
source: "https://stardance.hackclub.com/missions/personal-page/guide"
license: none
ysws: stardance
topics: ["Web"]
category: "Websites and CSS"
languages: ["HTML"]
difficulty: beginner
time: "2 hours"
finish: false
imported: true
---

## Introduction

# Personal Website

hiya! in this guide, we are learning to make our own personal site :)

### What is a personal site?

A personal site is a website about one person. It is divided into sections about who they are, what they do, their hobbies, projects, etc. Think of it as a small space on the internet about you.

### Prerequisites:

-   A code editor with hackatime installed (VS Code is recommended)
-   Basics of html, css and js (we’ll cover it in this guide!)
-   A deployment service (Github pages, vercel: these are absolutely free)
-   your creativity!

By the end of this guide, you will:

-   Know the basics of html, css, js
-   have your own personal site
-   deploy your site

lets go!

## Set Up

### In this step, we’ll set up:

-   VS Code with hackatime installed
-   our github repository

### Setting your github repository:

-   Go to [github](https://github.com/) and make your account if you havent already.
-   Once you’ve done that and you’re in your dashboard, click on the green “new” button and make your repo.
-   Enter your repository name (you can name it as my-website, personal-site etc), enter a small description, make your sure visiblity is set to **Public** and add a readme and click create repository.

### Installing VS Code:

-   To install VS Code, go to [here](https://code.visualstudio.com/download) and download the version for your operating system (Windows, Linux or MacOS).
-   Open the downloaded file and install it on your system.
-   Once installed, open it and log in with your github account.

### Installing Hackatime:

-   For installing hackatime and setting it up, please follow the instructions given on:  
    [hackatime](https://hackatime.hackclub.com/docs/editors/vs-code).

Note: If you’re using another code editor, you can also check the setting up instructions at [here](https://hackatime.hackclub.com/docs) or in the “docs” section of hackatime.

## Structure of a webpage

Now that we’ve set up our github, vscode, lets move to our project :)

### What is HTML?

**HTML** stands for Hyper Text Markup Language, it’s basically the structure of a webpage and defines a browser what things are on the page such as links, buttons, images, videos etc.  
**CSS** stands for Cascading Style Sheets, it is used to format and design the structure, think of adding colors, different fonts, design styles etc  
**JS** is javascript and is responsible for adding interactivity in a webpage, for example, updating texts, fetching info from APIs.

in short:

-   **HTMl** : structure
-   **CSS** : style
-   *JSS*\* : behavior/style

lets go over each one slowly!


## HTML

Before we begin, here’s some info:  
We use **<>….</>** to create “tags” in html, what are tags you ask?  
Tags are instructions given to a web browser to act a specific way, it could be adding links, creating images etc  
Most tags inside HTML are in pairs i.e. they have a opening **<>** and a closing ‘slash’ attached to it **</>**, it is added to tell the browser where that element ends.  
Some examples would be;

```
<html> ...... </html>
<body> ...... </body>
<p> ..... </p>
```

But not all the tags are built that way, some tags such as `<br>, <hr>` etc do not have a closing tag because they dont have any content inside them. For example, `<br>` tag is used to break lines in HTML while writing, it doesnt has any content inside the tag, its only work is to break a line and start fresh from a new line.

this is a basic code of a HTML:

```
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    
</body>
</html>
```

lets go over each tag used here, one by one:

-   `<html>....</html>` : It is the root tag of HTML, an html document should always begin with `<html>` tag and end with `</html>`
-   `<head>...</head>`: It is used for storing info which isn’t directly visible on the webpage, such as `<title>` tag or linking to css page (we’ll get to it!) etc
-   `<title>...</title>`: Title is the text which appears on a browser tab
-   `<body>...</body>`: The main visible content visible on the webpage goes here
-   `<!DOCTYPE html>`: tells the browser that the file is written in modern html.

Woah, that was a lot of info!  
Lets get to coding now and get some work done in setting up in our structure for our personal info page!

When you open any editor, im using VS code here, an html file is saved with .html and “index.html” is the default name servers look for while opening the site.  
For VS Code, you can press `!` and you will see something like this appear in your file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>

</body>
</html>
```

Here are some more HTML tags:

-   `<p>....</p>` is use to start a new paragraph.
-   `<h1> to <h6> tags`: for different sizes of text appearing
-   `<a>...</a>`: for adding links
-   `<img`\>\`: For adding images in the webpage
-   `<b>...</b>, <i>...</i>`: for making the text appear bold and italic etc!

Your to-do:

-   Add the title of your webpage under the tag.
-   Add a small introduction to your page under the tag.

## The <div> tag

The `<div>` tag is a container tag for grouping elements. It helps us create a layour, group and organize our elements.

For examples, this gives:  
![HTML code with a div that says: Hii, im learning web dev](https://cdn.hackclub.com/019eb2fe-4991-7674-8980-192409e36cf1/image.png)

`output`:  
![The text Hii, im learning web dev in a light purple box](https://cdn.hackclub.com/019eb2fe-b125-7af7-a119-e83e2bd6af1e/image.png)

We havent covered css yet, so I’ll give a short introduction about the used properties.  
`code`:  
![css](https://cdn.hackclub.com/019eb304-59f8-7587-ae87-2dbe2cd90476/image.png)

`background-color:` sets the background color of the div used.  
`height`: sets the height of the div tag.  
`width`: sets the width of the div tag.

Now, there’s two ways to use the div tag while styling CSS:

-   class attribute
-   id attribute

1.  `class`:  
    we use class when we want to style one or many elements similarly. It starts with a .`classname` { css properties }  
    eg:  
    ![HTML code with a div of the class intro inside a div of the class panel](https://cdn.hackclub.com/019eb310-8854-77e9-b3e1-9403a4889b7a/image.png)

and here’s the `css`  
![css code](https://cdn.hackclub.com/019eb314-bd92-7286-94ea-08f09a228703/image.png)

`output`;  
![output](https://cdn.hackclub.com/019eb316-fcdf-73d1-9cb7-dc10a3ebafbd/image.png)

Notice how the `intro` div is inside the `panel` div, it is because it is written under the `<div class="panel">`.  
All the css properties written for intro and panel are different and hence we see two different results. But what if I wanted to have another div in my page with same css properties, we can just use the same class :).

1.  `id`:  
    we use `id` for a specific unique element on a web page or overriding the class attribute or connecting with javascript. We write it like, #`idname` { css properties }  
    `html:`  
    ![html2](https://cdn.hackclub.com/019ec3b6-9222-779d-8213-c9f065e693c4/image.png)

`css:`  
![css](https://cdn.hackclub.com/019ec3b7-d4bc-76b7-85bb-a6f41fc4b414/image.png)

`result:`  
![result](https://cdn.hackclub.com/019ec3b9-c472-7267-a587-f7320e4ce793/image.png)  
Here, in this, as we can see, both the div boxes are of same size but using “id” we changed the position, size and color of the text.

## More HTML elements

In this step, we’ll take a look at adding more text, links, images, and dividing your page into sections :)

### How to add a hyperlink?

A hyperlink lets people click on text and go to another page or website. In HTML, we use the `<a>` tag to create links.

```html
<a href="https://github.com/">open GitHub</a>
```

here:

-   tag creates a link
-   href stores the URL the link should go to
-   “[https://github.com/](https://github.com/) “ is the website being linked
-   “open GitHub” is the text people will click on
-   tag closes the link.

### How to add an image?

To add an image in HTML, we use the `<img>` tag

```html
<img src="cat.jpg" alt="my cat :3">
```

Here’s what each part means:

-   `<img>` tag creates an image
-   `src` tells the browser where the image file is (tip: please enter the correct source of your image or it might not show up)
-   `cat.jpg` is the image file name (this should same as the file name you’ve the image)
-   `alt` describes the image if the image does not load.

Some of other attributes include:

-   `height`: for defining the height of the image
-   `width`: for defining the width of the image

Also, the `<img>` tag does not need a closing tag.

### Creating a navigation bar:

Add this inside your `<body>` tag:

```html
<header>
  <h1>My Personal Site</h1>
  <nav>
    <a href="#about">About</a>
    <a href="#projects">Projects</a>
  </nav>
</header>
```

Now add these sections below the header:

```html
<section id="about">
  <h2>About Me</h2>
  <p>Write a short intro about yourself here.</p>
</section>

<section id="projects">
  <h2>Projects</h2>
  <p>Add your projects here.</p>
</section>
```

Here’s what is happening:

-   `<header>` tag is the top part of the website.
-   `<nav>` tag keeps the navigation links.
-   `<a href="#about">About</a>` creates a link that jumps to the section with `id="about"`.
-   `<section>` groups related content together.
-   `id="about"` gives that section a name so the navbar can link to it.

What happens here is when you give the tag an id, on the site, upon being clicked, it redirects the user to the section which contains the same id.


## Adding CSS

Wooo! Now let’s start with CSS, like before,  
**CSS** stands for Cascading Style Sheets and it is used to add different colors, fonts, just styling, so our page looks better.

For adding css to your page, you can use it in different ways, I recommend using the external css version, it helps in keeping our project organized.  
So, begin with, start by adding `<link rel="stylesheet" href="">` in the `<head>` tag of your html file.  
`rel` and `href` are attributes of `<link>` tag.

-   `rel="stylesheet"` is telling the browser this file contains css.
-   `href` is used for adding the link of the file which contains out css codes.

```
    background-color: rgb(115, 115, 212);
}
```

here background-color is the property we’re using for changing the background color of the page, you can choose any color you like. If it doesnt work, please check semicolon, use of correct brackets etc.

-   `background-color`: to chage the color of color of the page or an element
-   `color`: is used to change color of texts
-   `font-size`: is used to change the size of text
-   `font-family`: it is used to change different fonts of texts such as comic sans, arial, sans serif etc.
-   `text-align`: used to align text
-   `width`: to set the width of the element used
-   `height`: to set the height of the element used
-   `margin`: to add space outside of an element
-   `padding`: to add space inside of an element
-   `border`: to set the color, type and size of the element’s border
-   `border-radius`: to round the corners of a box element

woo! these are most common css properties used, now lets get back to our profile page. right now our text is simply there, lets work on css and add borders and make our layout.

## Deploying your site

### What does deploying mean?

Deploying is putting your code/website on the internet, so it can be accessible to people online with a URL instead of it being on your computer running as local host.

1.  GitHub Pages  
    This is one of the easiest and free method to deploy for static sites.  
    What you need to ensure is that you have the home page, which you’d want people to open saved as `index.html` and your repository is **public**.

Then,

-   go to github, open your repository and go to settings and scroll down to pages on the left panel.
-   Under Build and deployment, choose **Deploy from a branch**, its usually `main`.
-   Select folder, `/root` if index.html is in the main folder and click save.
-   Refresh after 2 minutes and you should have your link to the deployed site.  
    ![GitHub Pages settings with the main branch and the /root folder selected](https://cdn.hackclub.com/019eb2ee-b61f-79ba-a7d8-270b941570f2/image.png)  
    Apart from Github Pages, you can also use the free tiers of Netlify and Vercel.


## Get creative!

Now, that we’ve covered all the basics of HTML and CSS, its your time to get creative and make your projects!

-   Use the tags explained in the guide or research more if you them
-   Make your own custom CSS, add your element to it
-   It should at least have 3 sections, about you, your projects, blogs, contact section, some silly stuff etc
-   Add images, nav bars, etc
-   Maybe a themed website, anything that describes you :)

**Tip**: If you help with more tags or adding elements/css which aren’t mentioned in this guide, check out:

-   [w3schools html](https://www.w3schools.com/html/) for HTML
-   [w3schools css](https://www.w3schools.com/css/default.asp) for CSS, these are super helpful sites I personally used.
