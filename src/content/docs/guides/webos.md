---
title: "Create Your Personal Web-based Operating System"
description: "What if instead of directing random strangers on the internet to your boring personal website, you could direct them to an entire OS - where through exploring, they get to know you?"
type: batch
authors:
  - { name: "SerenityUX" }
source: "https://jams.hackclub.com/batch/webOS"
topics: [Web]
category: "Web apps"
languages: ["HTML", "JavaScript", "CSS"]
difficulty: intermediate
time: "8-10 hours"
thumbnail: "https://cdn.hackclub.com/019d2a8c-64cf-7623-bb67-25fb4ebb4fa8/2026_03_26_0hg_Kleki%20(1).png"
imported: true
parts:
  - part: 1
    slides: "https://www.figma.com/proto/GKrLB0EfGWDcErrbrO1Wre/webOSPart1?page-id=0%3A1&node-id=1-14&scaling=contain&starting-point-node-id=1%3A2"
    slides_source: "https://www.figma.com/file/GKrLB0EfGWDcErrbrO1Wre/webOSPart1?node-id=0%3A1"
  - part: 2
    slides: "https://www.figma.com/proto/PTWgxtPTUU5ZdEr8JZtH7X/webOSPart2?page-id=0%3A1&node-id=1-2&scaling=contain&starting-point-node-id=1%3A2"
    slides_source: "https://www.figma.com/file/PTWgxtPTUU5ZdEr8JZtH7X/webOSPart2?node-id=0%3A1"
  - part: 3
    slides: "https://www.figma.com/proto/KxIYo80ojSHmEisOtn6MqC/webOSPart3?page-id=0%3A1&node-id=1-2&scaling=contain&starting-point-node-id=1%3A2"
    slides_source: "https://www.figma.com/file/KxIYo80ojSHmEisOtn6MqC/webOSPart3?node-id=0%3A1"
---



## Part 1: Build Your Welcome Screen

*(P.S. This is a sample of what your OS might look like at the end of the entire batch, except HA NO it's going to be about you and fit your vibe so not look/feel like this at all. Yours will also have a totally different set of apps by the end of the batch.)*

The Operating System (OS) will be entirely web-based (using HTML, CSS, and JS). An Operating System is the interface & set of logic you use to interact with applications. You'll be the designer and developer of your OS (so you'll have complete creative freedom). You'll decide the content, style, features, etc. If your website looks totally different from mine by the end of the batch jam, then you've done the Jam well. If it looks the same, go back to the drawing board. Your Personal Operating System will be a website you can share with people (friends, club members, people you meet at hackathons, etc) to allow them to easily get a sense of who you are and the type of things you like to do.

**Today you'll be creating an awesome welcome screen for your personalOS. It will be plenty of fun and you'll have an awesome-looking one-of-a-kind product that you'll build upon in subsequent Jams.**

![this is what today's build may look like](https://cdn.hackclub.com/019d2a8f-6ce5-7ba6-9262-e363b207f96e/web.png)

There are six steps/headings in this Jam! Go through each and begin building your personalOS.

**Outline:**

1. **Enter The Code Editor** *(start coding in your browser)*
2. **Build with Elements** *(create elements for your welcome screen)*
3. **Personalize Your Content** *(make the content personally relevant to you)*
4. **Style Your Elements** *(make your elements fit your aesthetic)*
5. **Next Time on Building Your Personal OS**
  
### Enter the Code Editor

Hey there Hacker! Let's get you setup

#### Create an Account

Head over to [GitHub](https://github.com/) and create an account

<details>
<summary>What is GitHub Codespaces?</summary>

GitHub Codespaces is a cloud-based development environment. It lets you edit code in a full VS Code editor in your browser and run your project without installing anything locally.

</details>

<details>
<summary>If you're unable to use GitHub Codespaces</summary>

If you can't access Codespaces, you can run the same code locally in VS Code, or use GitHub.dev to edit files in the browser. The code is identical regardless of editor.

</details>

#### 2. Create a new Repository + Codespace

Create a new GitHub repository (public or private). Open it, click **Code**, go to the **Codespaces** tab, and choose **Create codespace on main**.

Codespaces will open a browser-based VS Code editor connected to your repo.

### Build with Elements

#### What are elements?

Every site you've ever visited has elements. Elements are the building blocks that come together to create websites. For example, this block of text is an element. The gif you'll see below is also an element. Even the container that holds the text you are reading is an element. Try right-clicking this site and tapping Inspect, you'll see a bunch of elements. HTML is the file format for these elements.

![Inspect Screen](https://cdn.hackclub.com/019d2a8d-b1c8-76d2-b81e-66b7a7900c38/2026_03_26_0hi_Kleki%20(1).png)

##### What makes an element?

Elements consist of three parts.

Elements consist of an opening tag, the content in the middle, and a closing tag. So for example `<p>Sample Content</p>` creates paragraph text because there is an opening tag (`<p>`), with content in the middle (`Sample Content`), and a closing tag (`</p>`) indicating where the content ends

#### Where can I place them?

Let's begin by creating (or opening) an `index.html` file and deleting any starter code inside it.

Orpheus the Dinosaur *(don't ask who [Orpheus](https://workshops.hackclub.com/orpheus/) is)* asks that you please copy and paste the code below into your project

```html
<!DOCTYPE html>
<html>

  <body>
  
  </body>

</html>
```

The body of your site is contained inside of an opening tag (`<body>`) and a closing tag (`</body>`). The content of your site goes inside the body.  **Inside your body is where you'll place your elements.**

It's sort of like how cream cheese goes inside a bagel. A bagel has a top and bottom and all of the tasty cream cheese in the middle.

Let's fill your body tag sandwich with some tasty content! 🥯

#### How can I make elements for my welcome screen?

Inside of your body tags, let's write some code

```html
<body>
  <p>Hello world!</p>
</body>
```

You've created your first element & it's a `<p>` element (p stands for paragraph)! Congratulations!

Let's try making a heading! Simply create a new element with h1 tags.

```html
<body>
  <h1>Welcome to my OS</h1>
  <p>Hello world!</p>
</body>
```

Awesome. We can also make smaller headings. `h1` is the largest heading, but you can also create an `h2`, `h3`, `h4`, & so on.

```html
<body>
  <h1>Welcome to my OS</h1>
  <h2>Introduction</h2>
  <p>Hello world!</p>
</body>
```

The text is neat, but let's add an image:
First, we need to drag an image into the Codespaces file explorer.

```html
<body>
  <h1>Welcome to my OS</h1>
  <h2>Introduction</h2>
  <p>Hello world!</p>
  <img src="https://raw.githubusercontent.com/hackclub/jams/main/jams/batches/webOS/part-1/nameOfImage.jpeg" />
</body>
```

You can also do a direct link to the image (as .png, .jpeg, etc at the end of the URL), so for example here's code for placing an image of a Capybara

`<img src="https://raw.githubusercontent.com/hackclub/jams/main/jams/batches/webOS/part-1/imageOfMe.png" />`

The image tag has a property of `src` which stands for source. You can pass in the direct link to the image or import an image and set the src as `"./imageName.png"`.

![Website with text on top and a Capybara image](https://cdn.hackclub.com/019d2a90-4077-7026-aaeb-226301f2d0a9/2026_03_26_0hk_Kleki%20(1).png)

#### Let's link to another page

HTML (HyperText Markup Language) was built for scientists to be able to share research documents (& is now used on every website on the internet). If you know anything about scientists, then you know they LOVE to reference other pages.

For this reason, HTML makes it easy for you to hyperlink to other pages.

```html
<body>
  (rest of your content)
  <a href="https://example.com/">label</a>
</body>
```

Replace the label with the label of the button (so for example [Instagram](https://www.instagram.com/starthackclub/)) and link with the URL (like https://www.instagram.com/starthackclub/).

You can use this to link to a personal social media, a GitHub, a random website about your favorite creature, or just not make a tag at the moment. It's totally up to you. 

### Personalize Your Content

Soo... surprise, you didn't realize but you just started your onboarding screen for your operating system.

**Go ahead and fill it up with your content.**

Don't know what to add? Perhaps try:

* Linking to your favorite playlist
* Adding a picture of a pet
* Writing a bit about your favorite hobbies
* etc

#### Customize the text content and image

Make the text content whatever you would like users to see when they first land on your site. Be creative and have fun with it!

Select an image for your site that represents you (either literally like a selfie or metaphorically like your favorite creature) by changing the src of the image to a URL or path to your image.

#### Additional Challenge

Discover some unique tags on the [W3 Tags Site](https://www.w3schools.com/TAGS/default.asp). There are 100+  tags for you to experiment with. Go dive into the W3 Tags Directory and find some random tags and experiment with them on your site. Have fun :)

Here are some tags we really like:

* `<s>Strike Through</s>`
* `<p>break the <br> line like this</p>`
* `<p>use strong to <strong>bold text</strong></p>`
* `<p> <dfn>DFN Tag</dfn> is a tag that marks something being defined</p>`
* `<p><abbr title="abbreviation">abbr</abbr> is a tag that marks an abbreviated term</p>`

#### Content Complete

Okay, so you should now have the content for your "Welcome to My OS" screen and it should feel totally unique to you (i.e. if a friend saw your welcome screen, they would immediately know it was your OS).

Your content most likely looks rather bland and uninteresting which leads us into our next topic... styling our content!

### Style Your Elements

#### What's a style?

A style is a property-value pair that changes the way an element looks.

Styles can exist within an HTML file when written in-line, but can also be in a separate file (styles.css). For now, we're going to write the styles inside of our HTML file (inside of opening tags)

To apply a style, it's as simple as:
`<tag style="property: value"> content </tag>`

**Every style has a property and a value.**
For example, a style may be color with the value of red (to turn the text red)

#### Styling Color 🎨

To change the color text you would simply write
`<p style="color: red">This text is red</p>`

You can also add a background color:

```html
<body style="background-color: #c9ffcf">
  // your content//
</body>
```

Easy, right?

*p.s. you'll notice I used hex (#c9ffcf) instead of the name of a color (red) for the second example. Hex is a format for representing color. You can use either the name of a color or the hex value. To find hex values, try googling "hex color picker"

#### Styling Shape & Size

Images can have styles too!

Your image is probably very large. Let's change the size & shape.

**IF YOUR IMAGE IS TOO LARGE OR TOO SMALL, BE SURE TO ADJUST THE HEIGHT AND WIDTH AS IS DONE BELOW**

Simply go to the image and apply a style property that sets the width and height:

`<img style="width: 64px; height: 64px" src="" />`

I chose to make the width and height 64px, but you don't have to! Pick your own size, play with it, and have fun!

*Note: Semicolons are used to separate CSS properties*

###### *\*Crunch*\*

Your image might be a bit crunched up. Try to Google how to fix this (maybe even ask GPT). Even a very basic search term such as What is the CSS Property for making an image not crunch, would probably work.

<details>
<summary>Solution</summary>

  Upon scrubbing through the results, I found the `object-fit: cover` property. Let's try applying that to our image. Ah lovely, and just like that our image is uncrunched. Whenever you run into something that looks ugly and you want to make it look beautiful, just google it and Google will help you out.

</details>

###### *\*Rounddddd*\*
Optionally, you can round your corners. Try googling this! (maybe you can even turn your image into a circle shape if you'd like)

<details>
<summary>Solution</summary>

You probably found a nifty little CSS property called border-radius. 
simply write style="border-radius: 16px; object-fit: cover" on your image tag.
Note: Semicolons are used to separate CSS properties

</details>

#### Styling Font

Adding a font in CSS is easy!

The easiest way to add a font is to visit the [W3 Library of browser-built-in fonts](https://www.w3.org/Style/Examples/007/fonts.en.html) and select one that fits the vibe of your site!

Once you pick out your favorite font(s), go to the body and put a style property of font-family on the opening tag.

`<body style="font-family: Helvetica, Noto Sans, sans-serif">`

*Note: If you want cooler fonts, checkout [Google Fonts](https://fonts.google.com/) and [this document for learning how to integrate a Google font into your project](https://developers.google.com/fonts/docs/getting_started).*  *You'll need to put a link inside `head` tags (which includes content that is not visible on the site, but that the browser uses to configure the site)*

*Additional Note: not all computers have access to the same fonts, so if a computer does not have access to a font, it will go to the next one in the list. For this reason, I suggest putting selecting your favorite three fonts and putting them in order from most-liked to least-liked.*

*Final Note: you can use the font-size property and font-weight property to further change the visual appearance of a text element*  

#### Styling Space ✨

Space is created by a combination of Margin (not margarine, MARGIN) and padding (fluff).

Margin is the space between your picture frames on your wall.

Padding is the gap between the photo and the frame. If you had a box with an item in the middle, the space between the object in the center and the walls of the box is padding.

Also... here's a comedy skit by Shubham at Epoch Bay Area to learn about Margin and Padding

<video src="https://cdn.hackclub.com/019d2abc-8c14-7db5-800a-99c5795b18df/VID_20221230_184903086.mp4" controls="controls" style={{maxWidth: "480px"}}>
</video>

We'll get more into this later, but right now I would just like to bring our items closer together.

So if we open the inspect window...

We can see that the default margin on the h1 is quite large and it's making the site look a bit awkward. Let's correct that.

Let's reduce the margin on the h1 tag

`<h1 style="margin: 4px;">thomasOS</h1>`

*Note: px stands for pixels, so we now have a 4px space on all sides for the header text element*

If you wanted to add some space within your heading, you could add padding, so perhaps make it
`<h1 style="padding: 4px; margin: 4px; background-color: #000; color: #fff">thomasOS</h1>`
(you can see the padding added a gap between the walls of the element and the content itself)

#### Keep Hacking!

Try adding the `background-color`, `color`, and `font-family` properties on your `body` tag to make your site look funky (or whatever style you're going for). Not sure how to use those styles? Google it!

This is what mine looked like after some tinkering. Go for whatever makes you smile! This was just my style at the moment of writing the Jam.

*Note: with both padding and margin, you can change the spacing in a specific direction by appending -top, -bottom, -right, or -left. For example you could add margin-top: 4px; or padding-left: 16px;*

Alright, lovely! Here's my finished site for this episode of the batch. I hope your site looks nothing like this! Please take the opportunity to have fun with this site and do something wild!

*Note: You'll notice I added some unique-looking tags inside the paragraph text, YOU CAN DO THAT TOO BY CHECKING OUT THE SOMEWHAT OPTIONAL ADDITIONAL CHALLENGE BELOW.*

### Next time on building your own PersonalOS...

In the next episode, we will build the foundation of our OS by:

* Adding a wallpaper
* Creating Your Window
* Creating the top bar
* Tracking time with JS


:::note[Join Stardance!]
Congratulations on making your very own WebOS — now ship it to Stardance and earn free prizes! [Open it](https://stardance.space)
:::

## Part 2: Create Your OS Desktop & Top Bar (w/ a Clock)

Mmm... Hacker, you are more brave than I thought. You're continuing on to the second Jam in the Batch. I commend your efforts.

Today we're going to be diving into JavaScript and combining it with the HTML & CSS we learned about last time. Don't worry, you'll probably survive. We'll dive into JavaScript at the end of this Jam.

You'll be adding your outlining your window, creating your desktop, and adding a top bar.

While we will be writing JavaScript, all code will still remain in the HTML file *(until next time on WebOS Jams)*

**Outline:**

1. **Defining Our “Window”**
2. **Making Our Desktop** *(+ finding the coolest desktop images)*
3. **Topping off with a Top Bar** *(+ letting time tell)*

### Defining the "Window"

Alrighty, so you ended off last time with the start of your welcome screen. Hopefully, it looks nothing like mine. As a reminder, here's what mine looked like:

#### What is a window?

A window is a box that defines where an application on your user interface (UI) starts and ends. I suppose a div could be any shape (if you want your windows to be circles, go for it!).

As web developers, we refer to groupings/boxes as divs. You can create divs inside of divs if, for example, you had a bento box, that box itself is a group and then each little section within that group is a group.

The walls inside the box define where the content (tasty food) starts & ends & the walls along the edge of the box define where the box begins & ends.

![Bento Box of Divs](https://cdn.hackclub.com/019d2a92-86e8-7e3b-b0cb-c2b14fc13685/2026_03_26_0hn_Kleki%20(1).png)

#### Why do we need a window?

Having multiple windows will allow you to make users feel in control of their experience (by choosing which windows to open and focus on and which to ignore) and provide a novel/fun experience.

We need to create a div to group together the content of your window to define where your window begins and where it ends.

#### Creating our Window

Let's group all of our content within a div tag.

That should look something like...

```html
    <body>
        <div>
            (the content of your site)
        </div>
    </body>
```

Cool... well you're site hopefully looks the same & you may be thinking you did something wrong.

![grouped in a div](https://cdn.hackclub.com/019d2a93-2d44-7311-abf7-89474a35fb40/2026_03_26_0ho_Kleki%20(1).png)

Fear not, you're on the right path. The group has no style attributes that would make it visually distinct from the rest of the page **yet**.

#### Outlining our Window

Alrighty, let's apply a style on our div (yeah... you can apply styles to divs)

```html
    <div style="border: solid;">
        (content)
    </div>
```

Simple! Now we can see that we outlined our content.

![stroke added](https://cdn.hackclub.com/019d2a94-613c-788c-ad43-f6b9028be2d0/2026_03_26_0hp_Kleki%20(1).png)

*Hey... wanna have some fun? Visit [this site of border styles](https://developer.mozilla.org/en-US/docs/Web/CSS/border) and try adding some cool border effects (+ also your own width and color)*

#### Finding our Boundary

We can set the width and height of our box (div) using the style property.

At the moment our box is taking up the width of the entire site!

Let's change it to a fixed width.

```html
    <div style="border: solid; width: 128px;">
        (content)
    </div>
```

I chose 128 pixels, but you choose whatever size you'd like. If you'd like to be REALLY NIFTY you can also do `<div style="width: fit-content">`
which will make the div fit the width of your content.

Also, remember how last time how we rounded the corners of our image using border-radius? Try rounding the corners of your div:

`<div style="border: solid; width: 128px; border-radius: 16px">`

I chose 16px, but you can also make it much rounder by increasing that number! Experiment with it!

![image of it without space](https://cdn.hackclub.com/019d2a98-2a03-7eb7-8f24-b27c75da34f4/2026_03_26_0ht_Kleki%20(1).png)

AHH THE TEXT IS VERY *CLAUSTROPHOBIC*. YOU PUT IT IN A BOX AND IT HAS NOOOO BREATHING ROOM!

ADD PADDING FASTTTT

```html
    <div style="padding: 16px; (additional styles)">
        (content)
    </div>
```

ah... that feels *much* better...

(p.s. don't do 16px padding, do what feels right to you)

#### Placing our Window

We have a screen and we have an element (our window). We want to place our element on top of our window and specify where we want it to be on the screen.

Because our window is going to exist on top of our desktop we need to use position absolute (which means that the position will not be relative to other items, but rather relative to the screen).

You don't totally need to understand position absolute right now. As we go deeper into the batch, it will start to make more sense.

```html
    <div style="position: absolute; (additional styles)">
        (content)
    </div>
```

Awesome and with the `position: absolute` property, we unlock four more properties (top, bottom, left, right). Each one defines the distance that our window will be from the edges of the screen.

To place it in the center, we can simply write

```html
    <div style="position: absolute; top: 50%; left: 50%; (additional styles)">
        (content)
    </div>
```

Hmm.. well that doesn't look quite right. The reason why is that the top, left, bottom, and right properties define how far the top left corner of our window is from the walls of our browser. To fix this, let's adjust the window so that the center of the window is the point that we're positioning around by using the `transform: translate(-50%, -50%)` property.

```html
    <div style="position: absolute; top: 50%; left: 50%; 
transform: translate(-50%, -50%); (additional styles)">
        (content)
    </div>
```

Alrighty great this is looking lovely.

This may be a good time to take a stretch break. You've been doing a lot of coding & your site is looking beautiful!

### Designing Our Desktop

You're back. You're refreshed. Maybe you even ate a strawberry or two
~~(or maybe a whole package of strawberries)~~.

#### Adding The Desktop Background

Adding the background is surprisingly easy!

1. Find your image (I'll be using a photo I took in Michigan)
2. Drag it into the Codespaces file explorer
3. On your body tag as the style property of `background-image: url(./NAME_OF_YOUR_IMAGE.png)`
4. Adding `background-size: cover;` to the body to make the size of the image fit the screen.
5. If your image still isn't quite fitting, add height: 100vh as a property to your body. This will make the height of the background 100% of the vertical height of your browser.

*(optional bonus challenge, try using a gif instead of a png)*

#### Separating the Window from the Desktop

Alright well, this is looking beautiful!

Let's add a background color to our window so it looks visually distinct from the desktop.

### Creating Our Top Bar

A top bar is generally used to display the name of the OS, key functions of a selected application, and the time. You can choose to display all or none of these pieces of information. You may also decide to give it different functions!

I'll show you how you can add the name of the OS and the time. You can do whatever you want with it though!

#### Creating the Foundation

Alright, let's start by just making a div (a group) to contain our top bar.

```html
<div>

</div>
```

#### Horizontally Aligning The Elements

Now... let's add some text and make the text horizontally aligned (by using `display: flex` which by default places text into columns)

```html
    <div style="display: flex;">
        <p>
            ThomasOS
        </p> 
        <p>
            6/21/2023 3:41 PM
        </p>
    </div>
```

Note: Aye... I heard you want to master Flex. Is that right? If so, I CHALLENGE YOU (yes you) TO TAKE ON THE ULTIMATE FLEXBOX FROGGY CHALLENGE (basically tap [this link and play a super fun game to learn about flex](https://flexboxfroggy.com/))

#### Customizing the Spacing

We can optionally space out the content by applying justify-content (check out [this justify-content testing site](https://www.w3schools.com/cssref/playdemo.php?filename=playcss_justify-content) to see how you can use justify-content to space out content)

based on this demo, I decided I want to use space-between in the example below, but I encourage you to check out the testing site and pick what justify-content style works best for your design!

```html
    <div style="display: flex; justify-content: space-between">
        (content)
    </div>
```

#### Translucent Background

Now you can also add a semi-transparent background to your top bar by using RGBA. Try adding

RGBA stands for Red, Green, Blue, Alpha where Alpha is the level of transparency (0 being fully transparent and 1 being no-transparency or opaque). You can also google RGB color picker and then manually write the transparency from 0 to 1.

Here's an example.

```html
  <div
    style="position: absolute; width: 100%; display: flex; backdrop-filter: blur(10px); background-color: rgba(0, 0, 0, 0.25); color: #fff; justify-content: space-between;">
    <p style="margin-left: 16px;">
      ThomasOS
    </p>
    <p style="margin-right: 16px;">
      6/21/2023 3:41 PM
    </p>
  </div>
```

*Note: You'll also notice I threw in a backdrop-filter to blur the background. You can do that too!*

*Note: Please don't just copy this. Make it your own and make it look interesting in your visual aesthetic. This Jam is an absolute waste of your time if you're not experimenting and having fun while doing it. This isn't homework, this is your freedom, this is your art, this is your life! Enjoy it!*

#### Personalize It

At this point, you don't need your hand held. Let's take off the training wheels and try making it look cool in your own way.

Here's how I decided to make mine look

I hope yours looks totally different!
Here's my code in case you want to take some inspiration from it. (but again, DON'T MAKE AN EXACT STYLE COPY)

```html
  <div
    style="position: absolute; width: 100%; display: flex; backdrop-filter: blur(10px); background-color: rgba(0, 0, 0, 0.125); color: #fff; justify-content: space-between; gap: 32px;">
        <p
          style="margin-left: 16px; font-weight: 700; background-color: rgba(256, 256, 256, 0.125); padding: 4px 12px; border-radius: 16px;">
            ThomasOS
        </p>
        <p style="margin-left: 16px; background-color: rgba(256, 256, 256, 0.25); padding: 4px 12px; border-radius: 16px;">
            ☀️ Always Learning ☁️
        </p>
        <p
          style="margin-right: 16px; background-color: rgba(256, 256, 256, 0.125); padding: 4px 12px; border-radius: 16px;">
            6/21/2023 3:41 PM
        </p>
  </div>
```

Ideas to spice it up:

* Try different putting different content in the top bar
* Try a different color
* Try including more or fewer elements
* Include an image in your nav
* Make it a bottom bar! (using the absolute positioning and the bottom property instead of the top property)

#### Tracking The Time

I promised you JavaScript, so of course I am going to give you JavaScript.

JavaScript brings logic to your website. It's how your OS will respond to events (whether those be user events or events like the changing of time).

We can write JavaScript in its own file, or we can just write in the HTML file inside of a `<script>` tag. We're going to start inside the HTML file.

##### Where Do I Write JavaScript?

You can include your script tag in the HTML file.

```html
<html>
    <body>
        (site content)
        <script>
            (JavaScript Code)
        </script>
    </body>
</html>
```

**At the moment we're going to be writing our code inside of our HTML file. We're not touching the script.js file yet *(until next Jam)***

##### How Do I Get the Time?

Let's begin by getting the time and storing it in a variable.

```html
<script>
    var currentTime = new Date().toLocaleString();
</script>
```

Alright, let's break this down.

The var keyword indicates that we're creating a variable.

currentTime is the name of the variable that we're creating. We could've given this variable any name (I encourage you to try naming it something else, just for fun).

new Date().toLocaleString(); is a browser function that gets the current date and formats it into plain text (what we hackers call a String).

*Note: You don't need to know `new Date().toLocaleString`, you only need to know how to google "How do I get the current date as a String in JavaScript"*

##### How Do I Display the Time?

We have a value in JavaScript and we want to put it inside of our HTML text.

Here's how we go about doing that.

###### Mark the text we'd like to alter

Let's add an "id" to the time text so we can select it. Here's how that might look:

```html
    <p id="timeElement"
      style="(YOUR STYLES)">
      Time
    </p>
```

###### Select it in JavaScript

We can use a querySelector to select the element and store it in a variable. We pass into the querySelector the id of the element we're working with:

```html
<script>
    var currentTime = new Date().toLocaleString();
    var timeText = document.querySelector("#timeElement");
</script>
```

*Note: We placed a # in front of the id name to indicate it is an id*

###### Alter The Selected Element In JavaScript

Finally, we can set the innerHTML (the peanut butter in the bagel sandwich) and change the value (perhaps to cream cheese).

```html
<script>
    var currentTime = new Date().toLocaleString();
    var timeText = document.querySelector("#timeElement");
    timeText.innerHTML = currentTime
</script>
```

Boom, now we get the current time, but don't be too quick to celebrate. You'll notice the time doesn't update. This is because the code inside the script tag only runs a single time (when the page is first opened).

We need it to run every second.

###### Make it run every second

We can use the setInterval function to make the code repeat every 1000 milliseconds (every second).

Here's how we can go about doing that

```html
  <script>

    function updateTime() {
        var currentTime = new Date().toLocaleString();
        var timeText = document.querySelector("#timeElement");
        timeText.innerHTML = currentTime;
    }
    setInterval(updateTime, 1000);

  </script>
```

I placed our previous code into a function (think of a function as an operation that we're telling the machine to run) and put that function inside of a setInterval (think of this as a robot that does the function every set amount of time).

These five lines of code are very readable, but what if I told you there was a way to do it in just 3 lines line.

Try updating the time every second in just three lines and then check the solution below

<details>
<summary>Solution</summary>


```javascript
setInterval(function () {
  document.querySelector("#timeElement").innerHTML = new Date().toLocaleString();
}, 1000);
```


</details>

Lovely, here's what we've ended up with:

For your final bonus challenge, try adding something interesting to your background. Maybe make it a gif?

Remember, this is your site.

Farewell, my dearest Hacker.
I suspect we shall meet again... in the next Jam.

What will be there?
That's for me to know and for you to find out 👀


:::note[Join Stardance!]
Congratulations on making your very own WebOS — now ship it to Stardance and earn free prizes! [Open it](https://stardance.space)
:::

## Part 3: Make Your Window Draggable, Closable, and Openable

Surpassed my expectations, young one, you have. Confront your fears, you must, for a Jedi JavaScript master you have the potential to become.
 
Today we're going to be making our windows movable and throwing in some JavaScript magic (you'll see later what I mean by this).  Here's what that looks like:


**Outline:**
1. **Organizing Our Logic**
2. **Making Our Window Movable**
3. **Adding a Handle**
4. **Opening & Closing the Window** 
5. **Organizing Our Styles**

### Organizing Our Logic
Our index.html file is getting a bit messy. Let's try splitting our Logic (JavaScript) from our Content (HTML) by moving the JavaScript code to it's own `script.js` file.


As a reminder, this is what my code looked like at the end of the last Jam:
<details>
<summary>My Code (pls don't copy paste)</summary>

```html
<!DOCTYPE html>
<html>
<body
  style="font-family: Noto Sans, system-ui, sans-serif; height: 100vh; background-image: url(./beautifulImage.png); background-size: cover; background-repeat: no-repeat; margin: 0px;">

  <div style=" border: solid; padding: 16px; border-radius: 16px; width: fit-content; position: absolute; top: 50%; left:
  50%; transform: translate(-50%, -50%); background: #fff; justify-content: center;">

    <img src=""
      style="width: 64px; height: 64px; border-radius: 32px; object-fit: cover;" />
    <h1 style="margin: 4px;">thomasOS</h1>
    <p style="margin: 0px;">
      <dfn>ThomasOS</dfn> is a feature-limited <abbr title="Operating System">OS</abbr> to answer the <br />
      unanswerable
      question of <code>"who is Thomas?"</code>
    </p>
  </div>

  <div
    style="position: absolute; width: 100%; display: flex; backdrop-filter: blur(10px); background-color: rgba(0, 0, 0, 0.125); color: #fff; justify-content: space-between; gap: 32px;">
    <p
      style="margin-left: 16px; font-weight: 700; background-color: rgba(256, 256, 256, 0.125); padding: 4px 12px; border-radius: 16px;">
      ThomasOS
    </p>
    <p style="margin-left: 16px; background-color: rgba(256, 256, 256, 0.25); padding: 4px 12px; border-radius: 16px;">
      ☀️ Always Learning ☁️
    </p>
    <p id="timeElement"
      style="margin-right: 16px; background-color: rgba(256, 256, 256, 0.125); padding: 4px 12px; border-radius: 16px;">

    </p>
  </div>

  <script>
    function updateTime() {
      var currentTime = new Date().toLocaleString();
      var timeText = document.querySelector("#timeElement");
      timeText.innerHTML = currentTime;
    }

    setInterval(updateTime, 1000);

  </script>

</body>

</html>
```

</details>


Let's take that JavaScript logic and paste it into the script.js file (which you'll see on your file manager).

#### Connecting Script File to HTML File
Inside of our HTML file we display what the user sees in the body tags. To make a reference to our script file, we need to make a script tag in at the bottom of our body element and set the source to our script file. 

```html
<body>
	(content)
  <script src="script.js"></script>
</body>
```


#### Celebration
Great, it worked! Now going forward we'll write our JavaScript code in script.js and our HTML in index.html.

### Making The Window Movable

Making the window move is honestly one of the more difficult parts of this Batch. Let's see if we can find an online resource that can help us out...

*one google search later*

Ah yes here we go:  [How To Create a Draggable HTML Element W3 School](https://www.w3schools.com/howto/howto_js_draggable.asp)

According to this site, we need to 
1) apply an id to our welcome window div
1) make it display absolute (already done ✅)
2) create a function for dragging the element (that gets the position of the cursor and sets the position of the element to the position of the mouse)
3) run said function on the welcome window div. 

#### Identifying the Welcome Screen
Let's slap an id on the welcome screen
```html
<div id="welcome" styles="(styles)">
	(welcome screen content)
</div>
```

#### Grabbing the Dragging Logic
Let's take the code provided by W3 School and drop it into our script.js file. Here's the the code provided on the W3 School site (we adjusted some of the variable names to make it more readable):

```javascript
// Make the DIV element draggable:
dragElement(document.getElementById("mydiv"));

// Step 1: Define a function called `dragElement` that makes an HTML element draggable.
function dragElement(element) {
  // Step 2: Set up variables to keep track of the element's position.
  var initialX = 0;
  var initialY = 0;
  var currentX = 0;
  var currentY = 0;

  // Step 3: Check if there is a special header element associated with the draggable element.
  if (document.getElementById(element.id + "header")) {
    // Step 4: If present, assign the `dragMouseDown` function to the header's `onmousedown` event.
    // This allows you to drag the window around by its header.
    document.getElementById(element.id + "header").onmousedown = startDragging;
  } else {
    // Step 5: If not present, assign the function directly to the draggable element's `onmousedown` event.
    // This allows you to drag the window by holding down anywhere on the window.
    element.onmousedown = startDragging;
  }

  // Step 6: Define the `startDragging` function to capture the initial mouse position and set up event listeners.
  function startDragging(e) {
    e = e || window.event;
    e.preventDefault();
    // Step 7: Get the mouse cursor position at startup.
    initialX = e.clientX;
    initialY = e.clientY;
    // Step 8: Set up event listeners for mouse movement (`elementDrag`) and mouse button release (`closeDragElement`).
    document.onmouseup = stopDragging;
    document.onmousemove = dragElement;
  }

  // Step 9: Define the `elementDrag` function to calculate the new position of the element based on mouse movement.
  function dragElement(e) {
    e = e || window.event;
    e.preventDefault();
    // Step 10: Calculate the new cursor position.
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;
    // Step 11: Update the element's new position by modifying its `top` and `left` CSS properties.
    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
  }

  // Step 12: Define the `stopDragging` function to stop tracking mouse movement by removing the event listeners.
  function stopDragging() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}
```
*(btw you'll notice comments inside of the javascript marked by `//` which are segments of code that do not perform any function but rather make the code significantly more readable)*

Super confused? Here's what is happening:
The awesome `dragElement` function lets you drag and move the window around. It takes in an element and then adds this ability to it. The function captures the window's starting position and keeps track of its current position. 

If there's a header element (like a handle), it hooks up the magic of dragging to it (but not the rest of your window). But even without a header, you can still grab and move that window from anywhere inside it. 

*(in the example above, the pencil if your window's handle)*

The `startDragging` function is in charge of getting things rolling, capturing the initial mouse position and setting up the moves and release. 

As you move your mouse, the `dragElement` function works its magic, calculating the new position of the window and smoothly updating it on the screen. 

When you're done with the dragging extravaganza, the `stopDragging` function steps in and says, "No more mouse tracking!" by removing the event listeners. Now, go forth and drag those windows!!! (btw if this doesn't totally make sense, don't stress! You'll get it with time.)

#### Applying The Dragging Logic
Let's change the first line of code to select window instead of "mydiv"

```javascript
dragElement(document.getElementById("window"));  
```


Waaahooooooo 
Our div is moving!

### Adding A Handle
If we look at the code provided by W3 School:
```javascript
if (document.getElementById(elmnt.id + "header")) {
	// if present, the header is where you move the DIV from:
	document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
} else {
	// otherwise, move the DIV from anywhere inside the DIV:
	elmnt.onmousedown = dragMouseDown;
}
```

the provided code segment above indicates that if we create an element with the name of our element and "header", then we'll be able to make it only draggable from that element. 

Let's see if it actually works

(back to our HTML File inside of our page body)
```html
<div id="welcome">
	<p id="welcomeheader"> 
		Handle
	</p>
</div>
```

Awesome


<aside class="jam-comment">
<p class="jam-comment-by">A note from @jianmin-chen</p>

Hey... the creator of this Jam missed out on a huge upgrade to the site, but dw, I'll let you in on the inside scoop. You can avoid annoying underlining of the handle text on drag by adding `user-select: none;` & `cursor: grab;`

</aside>

Now it's time for you to customize your handle and make it look hover you'd like. Perhaps:

1) Add an icon as an image that conveys that the window can be dragged from that point
2) Place the handle in the div at the top and style similar to a traditional window
3) Make the "Handle" text look quite cool and leave it as text
4) Make it look like a door handle



Here's what I decided to do (I hope yours looks nothing like this)

<details>
<summary>My Code (please don't copy!)</summary>

```html
  <div id="welcome"
    style="border: solid; display: flex; flex-direction: column; border-radius: 16px; position: absolute; top: calc(50% - 90px); left: calc(50% - 180px); backdrop-filter: blur(4px); background-color: rgba(0, 0, 0, 0.125); ">
    <div id="welcomeheader"
      style="width: 100%; display: flex; align-items: center; cursor: move; justify-content: center; margin-top: 8px;">
      <p style="margin: 0px; color: #fff; font-weight: 500">Welcome</p>
    </div>
    <div style="background-color: #fff; margin: 6px; border-radius: 12px; width: 360px; padding: 16px;">
      <img src=""
        style="width: 64px; height: 64px; border-radius: 32px; object-fit: cover;" />
      <h1 style="margin: 4px;">thomasOS</h1>
      <p style="margin: 0px;">
        <dfn>ThomasOS</dfn> is a feature-limited <abbr title="Operating System">OS</abbr> to answer the <br />
        unanswerable
        question of <code>"who is Thomas?"</code>
      </p>
    </div>
  </div>
```

</details>



### Opening & Closing The Window

Alright, so let's break down this challenge
1) We need a way to toggle whether the window is visible
	* We can use the display property (which can be set to none)

2) We need to create a function to open the window 
	* We can pass in an element and enable its visibility

3) We need to create a function to close the window
	* We can pass in an element and disable its visibility

4) Create buttons for opening & closing the window
	* using the onClick function on our elements we can run these functions

#### Identifying Our Window
We already have an id on our welcome window of "welcome".

We can identify it in JavaScript using a querySelector. 

In our script.js file, let's select our window:
```javascript
var welcomeScreen = document.querySelector("#welcome")
```

#### Close Window Function
Next, let's create a function for disabling its visibility
```javascript
function closeWindow(element) {
  element.style.display = "none"
}
```

Let's break this down.

First we're declaring that we're creating a function with the `function` keyword. Next, we're naming this function as `closeWindow` and passing in a parameter of `element`.


Still not sure what a function is?
<details>
<summary>Explanation for the mathematical Hackers</summary>

 If you have a mathematical background (which to be clear, you don't need to understand this concept), you're probably already familiar with parameters. For example, if you have a function of f(x) you're passing the parameter of x into the f function and returning a value. 
 
</details>

<details>
<summary>Explanation for the non-mathematical Hackers (& those who like coffee)</summary>

If you don't have a mathematical background, think of a function like a machine with a certain task (let's say making a coffee) that is given parameters as to the specific order (like saying to make it have almond milk, Vermont maple syrup, etc) so the machine can have one operation but respond to the individual request accordingly. 

</details>

We take the element passed into the function, access the style property, and then the display property inside of the style property and change the value to "none" which hides it. 

#### Open Window Function
I typically make my windows with the display type of flex. If you try this & it breaks your window by stacking items horizontally, try adding the flex-direction: column property to your window element.

```javascript
function openWindow(element) {
  element.style.display = "flex"
}
```

*Note: If you don't want to use flex, you can also set the value of your windows to "block" and get the same effect.*

*Note: If you still don't understand flex, play [the flex box froggy game](https://flexboxfroggy.com/)!*

#### Creating Window Buttons

##### Creating Close Button

Let's create a close button inside of our window:
```html
	<p style="cursor: pointer" id="welcomeclose">Close</p>
```
For now, I just created some text that says "Close".

##### Creating Open Button

I am going to use the "ThomasOS" text in my top-bar to open the Welcome Screen, so I already have that button. 

I added an id of "welcomeopen"
```html
	<p style="cursor: pointer" id="welcomeopen">ThomasOS</p>
```

I encourage you to create your own button for opening the window if you'd like! You can put it in the top-bar, or opt not to. 

##### Identifying the buttons
Let's select them with the IDs we created
```javascript
var welcomeScreenClose = document.querySelector("#welcomeclose")

var welcomeScreenOpen = document.querySelector("#welcomeopen")
```

##### Adding Event Listeners
An event listener waits for a specific action to happen and then runs a function when said action happens. In this case, we're waiting for a click to trigger a function.

```javascript
welcomeScreenClose.addEventListener("click", function() {
  closeWindow(welcomeScreen);
});

welcomeScreenOpen.addEventListener("click", function() {
  openWindow(welcomeScreen);
});

```

*Note: There are a lot of event listeners, but don't worry you don't need to memorize all of them. It may be fun to give a look at [this list of event listeners supported by the browser](https://www.w3schools.com/jsref/dom_obj_event.asp)*

##### Styling Your Close Button
I made by button a red circle (this is a div with a set width and height, a border-radius, and a background-color). 

You can make a circle or whatever else you'd like. You can even keep it as text if you'd like to.

<details>
<summary>My Code (don't steal</summary>

```html
    <div id="welcomeheader"
      style="width: 100%; display: flex; align-items: center; cursor: grab; justify-content: space-between; margin-top: 8px;">
            <div id="welcomeclose" style="width: 16px; height: 16px; cursor: pointer; background-color: #EC6B5E; border-radius: 16px; border: solid 1px rgba(0, 0, 0, 0.25); margin-left: 6px;"></div>

      <p style="margin: 0px; color: #fff; font-weight: 500">Welcome</p>
      <div style="width: 16px; margin-right: 6x; height: 16px;"></div>
    </div>
```

</details>

### Organizing Our Styles
Windows have a lot in common. Wouldn't it be so annoying & ineffective it would be if every time you created an application, you had to redefine the close button, the top-bar, etc.

How can we define the styles once and then just reuse infinitely? 

#### Introducing CSS Classes
So you didn't know it, but all along you've been writing in-line CSS. There's another flavor of CSS which I am going to call class-based CSS *(because out-of-line CSS just sounds a bit strange)*

1) We need to link our HTML file to our CSS file
```html
<head>
  <script type="module" src="./script.js"></script>
  <link rel="stylesheet" type="text/css" href="style.css" />
</head>
```
2) We need to mark an object as belonging to a particular class in our HTML file inside the opening tag of an element 
```html
    <div class="closebutton" id="welcomeheader"
      style="(styles)">
    </div>
```

*Note: you can place classes on any element, not just divs*

3) We need to go into our style.css file (which already exists btw) *(dw about dragElement.js, that shouldn't be on your screen)*

4) Inside of the style.css file we need to write . and then the name of the class and then place styles inside of the curly brackets `{}` on separate lines separated by a semicolon.
```css
.className {
	property1: 5;
	property2: "16px";
	property3: "hidden";
}
```

5) Let's place our styles for our close button 

**Put your styles for the close button. DO NOT COPY THESE STYLES!**
```css
.closebutton {
  width: 16px;
  height: 16px;
  cursor: pointer;
  background-color: #EC6B5E;
  border-radius: 16px;
  border: solid 1px rgba(0, 0, 0, 0.25);
  margin-left: 6px;
}
```


3) Let's now delete those in-line styles we put in the initial div 
```html
<div class="closebutton" id="welcomeclose"></div>
```

Let's now do the same for our window header and our window. We're doing this so we can easily add new windows without too much complexity. 

```html
<div class="window" id="welcome" style="top: calc(50% - 90px); left: calc(50% - 180px); ">
    <div class="windowheader" id="welcomeheader">
    ...
    </div>
</div>

```

We may want to customize the positioning of the window, so I am leaving that as in-line and moving the rest to the CSS file:

Here's what my new CSS classes look like (inside the CSS file):
```css
.window {
  border: solid;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  position: absolute;
  backdrop-filter: blur(4px);
  background-color: rgba(0, 0, 0, 0.125);
}

.windowheader {
  width: 100%;
  display: flex;
  align-items: center;
  cursor: grab;
  justify-content: space-between;
  margin-top: 8px;
}

.headertext {
  margin: 0px;
  color: #fff;
  font-weight: 500
}
```

**NOTE MAKE SURE YOU USE YOUR STYLES AND NOT MINE!!!** 

Now adding additional windows will be easy because we can mark those windows with the class property and automagically have the styles applied! 

### Next Episode...
Congrats, your operating system is starting to feel quite real. You can now move, open, and close your welcome screen, but imagine how lame your computer would be if it could only open a single welcome screen! 

You need to make your first app, and that's exactly what we'll be doing in our next episode.

I'll see you there!


:::note[Join Stardance!]
Congratulations on making your very own WebOS — now ship it to Stardance and earn free prizes! [Open it](https://stardance.space)
:::

## Part 4: Create Your First App

Aye there mate, welcome to the fourth Jam in this Batch. We're quite impressed by your resilience. Surely you're a bit impressed with yourself as well.

Our first app is going to be a text-based app where you can create little text-based posts about yourself or whatever you'd like to post about. Your app is going to look totally different from mine, so prepare to get your creative thinking cap on and begin your first app. 


You could make the theme of your blog/article app about whatever you'd like! For example, you could use this as a place to store reviews of/notes about your favorite restaurants, cafes, recipes, books, etc. 

HAVE FUN WITH THIS! IT'S YOURRRR **app** ON YOUR **personalOS**! Do whatever you'd like. 

**Outline:**
1. **Adding App to Desktop**
2. **Making App Icon Tappable** 
3. **Making our App Window** 
4. **Making Our First App** 
5. **Additional Challenges**

### Adding App to Desktop
Alrighty, so let's go into our body tag and create a div beneath the menu bar (hey, pro tip btw, you can collapse your divs to make your code more readable for cases like this by tapping the dropdown button next to the code line number of a div)

```
  <div id="desktopApps" style="padding-top: 64px; padding-left: 16px;">
    <p>Name Of Your App</p>
  </div>
```

Note: I added some padding on the top and left to give the application icons some breathing room and to make sure it was not covered by the top-bar. 

Here's what my code looks like

```html
<body style="font-family: Noto Sans, system-ui, sans-serif; height: 100vh; background-image: url(./beautifulImage.png); background-size: cover; background-repeat: no-repeat; margin: 0px;">
	<div class="window" id="welcome" style="top: calc(50% - 90px); left: calc(50% - 180px);">
		(window content)
	</div>
	<div style="position: absolute; window: 100%; display: flex; backdrop-filter: blur(10px); background-color: rgba(0, 0, 0, 0.125); color: #fff; justify-content: space-between; gap: 32px;">
		(topbar content)
	</div>
	<div id="desktopApps" style="padding-top: 64px; padding-left: 16px;">
		<p>Hacker Notes</p>
	</div>
</body>
```
#### Add Your Icon
##### Create an Icon
My app is going to be called Hacker Notes. 

Note: Want to also name your app Hacker Notes? Ha, no you cannot because you're not doing a workshop, you're doing a **JAM** and **JAMS** require that you do-ya-own-thing™. 

I took a photo of a friend's notebook *(note from Thomas's "friend", Sahiti: "WHY MY NOTEBOOK?!")* to use as the icon for the app. 

![notebook image](https://cdn.hackclub.com/01a2b496-1a4b-71f7-b171-36bb2bb6a0d1/HPLAlyP.md.png)

Take your own image that fits your app and send it to your computer using email or AirDrop and then drag it into the Codespaces file explorer (just as we did for the background). Make sure the file format is .png or .jpg (otherwise find an online file converter).

You can also you can icon you create or find online. I really don't mind, this is your operating system after all and you're the chief designing, so you make the call pal. 

##### Use Your Icon
Create an image tag, and apply some styles of your choice! I customized the width, height, border-radius, and added a drop-shadow. 

It's also probably a good idea to wrap your icon in a div so we can later tap on that icon to open the window. 

Here's what my code looks like:
```
  <div id="desktopApps" style="padding-top: 64px;">
    <div style="text-align: center; padding: 16px; filter: drop-shadow(0 0 8px black); width: fit-content">
      <img src="https://raw.githubusercontent.com/hackclub/jams/main/jams/batches/webOS/part-4/notebook.png" style="width: 64px; height: 64px; border-radius: 16px;">
      <p style="margin: 0px; color: #fff; ">Notes</p>
    </div>
  </div>
```

Note: PLEASE DO NOT COPY THIS CODE! Do your own app and style your icon in your own way. Want to make all the icons circles, go for it (increase that border-radius)! 

Here's what my icon is currently looking like inside my application


Currently when we tap on the icon... nothing happens. Let's select the icon when we tap on it! 

#### Making App Icon Tappable
Alright let's break this into parts.

1. Store what icon is selected
2. We need a way to communicate to the user whether the icon is selected or not selected
3. We need a way to change the icon's appearance to show that it is selected
4. We also need a way to change the appearance when deselected (tapped that second time) 
##### Store the State of the Selected Icon
Let's begin by storing what the selected icon is (by default, this will be undefined because there is no selected icon).

For that we will use a... you guessed it... variable 

```javascript
var selectedIcon = undefined
```
*(p.s. this is JavaScript code, so it's in our JavaScript file)*

Lovely, now let's make a function for changing the visual appearance of the icon. I challenge you to give it some thought & think hmmm "how can I change the style of an icon without using in-line styles".

<details>
<summary>Solution</summary>

Classes, wahooo!!!


</details>

##### Communicate whether an icon is selected
We're going to this using classes! 

Let's make a class for a selected icon. For testing purposes, you can go ahead and add the class to your icon div like so:

```html
<div class="selected" styles="(styles)">
	(content)
</div>
```

Here's what I added in my css file. Please DON'T TAKE THIS CODE. Communicate that it is selected in your own way. This may be through a curvy underline, a rounding of the corners, a green background, etc whatever you'd like!

##### Programmatically Adding/Removing a Class
Poke around this [geeksforgeeks site on classes](https://www.geeksforgeeks.org/javascript-adding-a-class-name-to-the-element/) and see if you can programmatically add a class to an element 

<details>
<summary>Solution</summary>

Use the `element.classList.add("newClass");`` to add a class


</details>

Let's go ahead and add some style properties for when the icon is selected. 

```javascript
function selectIcon(element) {
  element.classList.add("selected");
  selectedIcon = element
} 
```

& now try implementing a function for deselecting an icon

<details>
<summary>Solution for Deselecting Icon function</summary>

```javascript
function deselectIcon(element) {
  element.classList.remove("selected");
  selectedIcon = undefined
}
```


</details>



When I first introduced JavaScript, I described it as the logic of your program. 

I think we've already worked with if else statements, but just in case you were lost, here's a brief introduction.

If else statements check if a certain condition is true in which case a certain block of code runs & if that condition is not true a different block of code runs.

Try to write an if-then statement inside a `handleIconTap` function that selects the item if it's not selected, but deselects it if it is already selected.

Your code may look a little like this:
```javascript
function handleIconTap(element) {
  if (condition) {
    functionA(element)
  } else {
    functionB(element)
  }
}
```

*Hint: `element.classList.contains("selected")` exists and returns a Boolean value (either True or False)*
 
<details>
<summary>Solution Handling Icon Tap</summary>

```javascript
function handleIconTap(element) {
  if (element.classList.contains("selected")) {
    deselectIcon(element)
    openWindow(window)
  } else {
    selectIcon(element)
  }
}
```

</details>


### Making our App Window
#### Copying & customizing the old window
We can basically copy the code from our other window and remove the content. 

Once we copy that code, change the id to "theNameOfYourApp" (actually make it the name of your app). Then inside the div that contains the content of your app, you may want to adjust the height and width.  You can also change the header text. 

Here's what my code looks like (keep in mind if you copy this code it will probably break your site because it should have significantly different styling than what is here)

(don't copy)
```html
  <div class="window" id="notes" style="top: calc(50% - 240px); left: calc(50% - 260px); ">
    <div class="windowheader" id="notesheader">
      <div class="closebutton" id="notesclose">
      </div>

      <p class="headertext">Notes</p>
      <div style="width: 16px; margin-right: 6x; height: 16px;"></div>
    </div>
    <div style="background-color: #fff; margin: 6px; border-radius: 12px; width: 520px; height: 480px; padding: 16px;">
      <p>Hacker Notes</p>
    </div>
  </div>

```

#### Making our App Draggable

Also make sure to run in your script.js file the code 
```javascript
dragElement(document.querySelector("#notes"))
```
just as you did with your other window. 

Boommmm, we have our second window!

Now we're able to move it around, but we cannot yet close it. 


#### Making our App Closable

Let's look at the code we implemented for the welcome screen
```javascript
var welcomeScreen = document.querySelector("#welcome")

var notesScreenClose = document.querySelector("#welcomeclose")

notesScreenClose.addEventListener("click", () => closeWindow(welcomeScreen));
```

Now try editing your HTML code id (for the close button) and write a new set of code for making this screen closable

<details>
<summary>Solution For Closing The Window</summary>

```javascript
var notesScreen = document.querySelector("#notes")

var notesScreenClose = document.querySelector("#notesclose")

notesScreenClose.addEventListener("click", () => closeWindow(notesScreen));
```


</details>


Soo... this is quite annoying... repeating code that is...

When you repeat code, that's a good sign you should make it a function. Try turning it into a function and calling said function

<details>
<summary>Solution For Closable Window Function</summary>

```javascript
var notesScreen = document.querySelector("#notes")

var notesScreenClose = document.querySelector("#notesclose")

notesScreenClose.addEventListener("click", () => closeWindow(notesScreen));
```


</details>

#### Making Our Window Closed By Default
This is quite simple! Just add the `display: none;` style property inline to your notes div. 


#### Making our Rise To The Top
You'll notice on that last gif that when we tap on the notes window, it doesn't rise on top of the welcome screen. 

When we tap on a window, we should make it rise to the top. We can do this using the [z-index style property](https://developer.mozilla.org/en-US/docs/Web/CSS/z-index).

If you're feeling quite confident, try implementing this feature on your own! Otherwise, go through the notes below

##### Defining the largest index
We need to store the largest index so we can know what value we need to set the tapped on window to. We want the window we tap on to have an index greater than the one previously tapped on. 

```javascript
var biggestIndex = 1;
```
I initialized it at 1. You can initialize the variable at any value you'd like to initialize it at. 

##### Checking for a Tap on the window
We need a function to make the window listen for the user to click on it (we call this `"mousedown"`). When the user taps on the window, we then run the will run some block of code (`handleWindowTap`) to move it to the top

```javascript
function addWindowTapHandling(element) {
  element.addEventListener("mousedown", () =>
    handleWindowTap(element)
  )
}
```

Remember to call the addWindowTapHandling for each of your elements (so for example addWindowTapHandling(welcomeScreen) and addWindowTapHandling(notesScreen)
##### Making the Window to the Top On Move on Tap
We're now lifting the window up to the top by incrementing the biggestIndex and setting the zIndex to that new `biggestIndex`

```javascript
function handleWindowTap(element) {
  biggestIndex++;  // Increment biggestIndex by 1
  element.style.zIndex = biggestIndex;
}
```
##### Making Window Move To Top On Open
Awesome, we want to make it so when we open the window, it moves straight to the top immediately. 

```javascript
function openWindow(element) {
  element.style.display = "flex";
  biggestIndex++;  // Increment biggestIndex by 1
  element.style.zIndex = biggestIndex;
}
```

##### Protecting The Top Bar
An issue we encounter is that eventually the window goes on top of the topBar. To counter that, let's identify the top bar and then increment it's value each time we increment the window

```html
<div id="top"
    style="(styles)">
</div
```
(in HTML)

```javascript
var topBar = document.querySelector("#top")

function openWindow(element) {
  element.style.display = "flex";
  biggestIndex++;  // Increment biggestIndex by 1
  element.style.zIndex = biggestIndex;
  topBar.style.zIndex = biggestIndex + 1;
}

function handleWindowTap(element) {
  biggestIndex++;  // Increment biggestIndex by 1
  element.style.zIndex = biggestIndex;
  topBar.style.zIndex = biggestIndex + 1;
  deselectIcon(selectedIcon)
}
```
(in JavaScript) 

#### Celebrate it works
Awesome! Now we're able to tap on our windows and see them ov



#### Putting All Of This Into One Function to Initialize a Window
We're writing a bunch of functions to initialize the window, I challenge you to try putting it all into one window. This isn't necessary, but it will just be helpful later on. 

<details>
<summary>Solution</summary>

```
function initializeWindow(elementName) {
  var screen = document.querySelector("#" + elementName)
  addWindowTapHandling(screen)
  makeClosable(elementName)
  dragElement(screen)
}
```

</details>

#### Calling Our Function 
Make sure you call the function you create to ensure your window functions properly 
`initializeWindow("notes")`

### Making Our First App
The time has come young one. You're going to make the first app for your OS. It's going to be a text-based app about whatever you'd like. Mine will be my "Hacker Notes," but maybe yours will be your "Hiking Notes" or your "Favorite Recipes," or your "Random Inspirational Quotes."

It's totally up to you. There's only one app you cannot make (& that is Hacker Notes). You need to do your ownnnn thinggg my friend! Don't be a follower, be a leader!!!

#### Making Initial View
The initial view for my site will be introducing the concept of Hacker Notes. If you would like, you can make an initial view that represents your site well. I changed the font, added some text, and just generally had fun with it. I encourage you to do the same (& add your own unique style with images, awesome styles, etc).


#### Adding Content Selection
Having one piece of content on your app is sort of boring. We should make it so the user can select between multiple pieces of content.

##### Creating a side bar, bottom bar, top bar, or whatever you'd like 
You need a space to store your content selection options. I put this in a side bar. You can put this in whatever you'd like. 


I encourage you to create something other than a sidebar to display your content selection options. Get creative, and be unique.

Here are the steps I took to create this sidebar.
1. Wrapped my text content inside of a div 
2. Created a div inside of the window content div
3. Made the window content div use `display: flex;` and `flex-direction: row;`
4. Added some padding and some margin
5. Styled the sidebar to make it look nice and added the first entry (with a name and date)

If you're stuck and want to see my code, take a look (but please don't copy and paste)

```html
  <div class="window" id="notes" style="top: calc(50% - 240px); display: none; left: calc(50% - 260px); ">
    <div class="windowheader" id="notesheader">
      <div class="closebutton" id="notesclose">
      </div>

      <p class="headertext">Notes</p>
      <div style="width: 16px; margin-right: 6x; height: 16px;"></div>
    </div>
    <div
      style="background-color: #fff; margin: 6px; border-radius: 12px; width: 520px; height: 480px; padding: 16px; font-family: Courier; display: flex;">
      <div style="background-color: #F9F9F9; width: 520px; margin-right: 16px; padding: 16px; border-radius: 16px;">
        <p style="margin: 0px;">Welcome</p>
        <p style="font-size: 12px; margin: 0px;">06/28/2023</p>
      </div>

      <div style="overflow-y: scroll;">
        <p contenteditable="True">
          <span contenteditable="true">Welcome to <strong>Hacker Notes</strong>
            </br>
            </br>
            <img src=""
              style="width: 96px; border-radius: 16px" />
            </br>
            </br>

            This is a place where I store my thoughts as they come to mind. What exactly will you find when browsing
            through
            these notes? As I <del>once said</del> <ins>always say</ins>
          </span>
        <blockquote
          style="background-color: #F9F9F9; margin-top: 16x; margin-bottom: 16px; margin-left: 0px; margin-right: 0px; padding: 16px; border-radius: 16px;"
          contenteditable="true">
          <i>Time Will Tell
            </br>
            ~ Thomas
          </i>
        </blockquote>
        <span contenteditable="true">
          I suppose you may see a bit of content about technology. Perhaps some insights regarding recent projects.
          Maybe
          even some thoughts regarding nature & tea? Go and find out!
        </span>
        </p>
      </div>
    </div>
  </div>
```

##### Storing Our Content in JS
We're going to be storing our content in a JavaScript array of objects. What data you'll have inside of each object will vary depending on what you're making.

For example, your objects may have a property of music if your app will display different songs for piece of content selected. 

An object is a collection of properties (or smaller pieces of data) 
```javascript
{
	title: "Welcome",
	date: "06/28/2023",
	content: `(a bunch of html content in my case)`
}
```

`title` for example is a property and `"Welcome"` is the value of that property.

*Note: I used ` `` ` instead of ` " " `  to ensure that the quotations inside of my html code would not prematurely end the string*

##### Storing our content
We don't want to hard code the content, rather we want the content to be programmatically added to the screen so we can easily change it. 

Let's begin by commenting out our HTML code and pasting it into our Java Script object. We'll have an object for each post. 
```javascript
var content = [
  {
    title: "Welcome",
    date: "06/28/2023",
    content: `
              <p contenteditable="True">
          <span contenteditable="true">Welcome to <strong>Hacker Notes</strong>
            </br>
            </br>
            <img src=""
              style="width: 96px; border-radius: 16px" />
            </br>
            </br>

            This is a place where I store my thoughts as they come to mind. What exactly will you find when browsing
            through
            these notes? As I <del>once said</del> <ins>always say</ins>
          </span>
        <blockquote
          style="background-color: #F9F9F9; margin-top: 16x; margin-bottom: 16px; margin-left: 0px; margin-right: 0px; padding: 16px; border-radius: 16px;"
          contenteditable="true">
          <i>Time Will Tell
            </br>
            ~ Thomas
          </i>
        </blockquote>
        <span contenteditable="true">
          I suppose you may see a bit of content about technology. Perhaps some insights regarding recent projects.
          Maybe
          even some thoughts regarding nature & tea? Go and find out!
        </span>
        </p>
      `
  }
]
```
*(p.s. we're creating an object which is a group of properties and placing that object in an array which is a list of values)*


When we refresh the page, our notes page should now have no content. 

##### Programmatically displaying our content

Let's make a function for setting the content.

We need to 1) get where we are placing the content (and make that place identifiable), 2) get the content, and then 3) place the content where it needs to go.

Try implementing it on your own, and if you get lost check the solution below:

<details>
<summary>Solution (keep in mind I added an id onto the div where the note content goes)</summary>

```javascript
function setNotesContent(index) {

  var notesContent = document.querySelector("#notesContent")

  notesContent.innerHTML = content[index].content
}

setNotesContent(0)
```

</details>

##### Programmatically Populating our content selector
Currently our content selector is hard coded, but we want this to be dynamic so that it can respond to additional notes being added to the array. 

Let's take all of the content out of our sidebar in HTML (because we no longer need to hard code it in)

We need to create a function that accepts the parameter of index (we can use the index of the item to identify it because the index (its spot in the array) is unique)

```javascript
function addToSideBar(index) {
	(code goes here)
}
```

Try implementing it on your own, and if you get stuck consult the help below.

1. We need to get the div where we are placing the content by placing an id on it and then storing it using a querySelector

`var sidebar = document.querySelector("#sidebar");`

2. We then need to get the note content from our index

`var note = content[index];`

*note: index is being given to use by our for loop and we're using that index to select the piece of content*

3. We then need to create a new div using the document.createElement function and pass it in the element type of "div" (where we'll be storing our listening inside of)

`var newDiv = document.createElement("div");`


4. We need to set the content of this new div we created using the innerHTML property
```javascript
  newDiv.innerHTML = `
    <p style="margin: 0px;">
      ${note.title}
    </p>
    <p style="font-size: 12px; margin: 0px;">
      ${note.date}
    </p>
  `;
```

6.  We need to add an event listener to check if it has been tapped (& in which case we'll programmatically set the content)
```javascript
newDiv.addEventListener("click", function() {
    setNotesContent(index);
  });
```

7. & last but not least we need to append it to our div
```javascript
  sidebar.appendChild(newDiv);
```

8. & then finally we need to loop through the function to ensure it is done for every object in the array
```javascript
for (let i = 0; i < content.length; i++) {
  addToSideBar(i)
}
```
*(a for loop runs a segment of code a given number of times and passes in a number that increments each time the code segment runs)*

Woooo, it's working!!!

btw if you got confused, here's the complete set of code

##### Creating Content to Select
I am going to create a sample

Creating content is now quite easy. It actually doesn't involve any code, you can just add it to the array of content & it just automagically works!

Here's how I added to my array of objects (notice now there are two objects in the JavaScript array):
```javascript
var content = [
  {
    title: "Welcome",
    date: "06/28/2023",
    content: `
              <p contenteditable="True">
          <span contenteditable="true">Welcome to <strong>Hacker Notes</strong>
            </br>
            </br>
            <img src=""
              style="width: 96px; border-radius: 16px" />
            </br>
            </br>

            This is a place where I store my thoughts as they come to mind. What exactly will you find when browsing
            through
            these notes? As I <del>once said</del> <ins>always say</ins>
          </span>
        <blockquote
          style="background-color: #F9F9F9; margin-top: 16x; margin-bottom: 16px; margin-left: 0px; margin-right: 0px; padding: 16px; border-radius: 16px;"
          contenteditable="true">
          <i>Time Will Tell
            </br>
            ~ Thomas
          </i>
        </blockquote>
        <span contenteditable="true">
          I suppose you may see a bit of content about technology. Perhaps some insights regarding recent projects.
          Maybe
          even some thoughts regarding nature & tea? Go and find out!
        </span>
        </p>
      `
  },
    {
    title: "Sample Text",
    date: "06/28/2023",
    content: `
              <p contenteditable="True">
          Here's some sample text
        </p>
      `
  }
]
```


WAHOOOOOOOOOOOOO

OUR FIRST APP IS COMPLETE EXCEPT HA NO IT'S NOT! 

You saw this coming...

ADDITIONAL CHALLENGE TIMEEEEE

### Additional Challenges 
Pick some challenges that seem fun & add them to your App

1) Add a really unique background color and color for your text
2) Make the top bar of the application change depending on the notes currently open
3) Make some awesome content for your site 
4) Fix the bug where the menu gets trapped in the top bar when you pull it up too far (either by limiting how far you can pull it up or by making it possible to click through the top bar)

### Celebrate
I am so proud of you. I really did not think you would make it this far...

Next time you'll build your own App (based on your own idea). It's going to be a lot of fun. I'm sure you're a bit tired. 

Take some rest & return back ready to CONQUER THE WORLDDDD (& build an awesome App that will be fully determined by your own interests for your OS).

(Seriously though, great job!)


:::note[Join Stardance!]
Congratulations on making your very own WebOS — now ship it to Stardance and earn free prizes! [Open it](https://stardance.space)
:::

## Part 5: Create an Advanced App

You didn't know it, but you've been riding a bike with training wheels. It's time we take off those training wheels and let you ride into the wind...



Today you're going to be building an app for your personalOS and you'll be given pretty little guidance. **YOU GET TO DECIDE THE CONTENT AND FEATURES FOR THIS APP.** You're probably a bit nervous.

Don't worry, I'll be riding alongside you. I also don't know what app I am going to build. Fear not young one, we'll figure it out together. Be brave. You've been so brave up to this point and I am so proud of what you've built. Here's what I built, but I assure you that your final product will be nothing like this:



Make sure you have some paper! Let's do this!

**Outline:** 
1. **Ideation** *(figure out what we're going to build)*
2. **Wireframe** *(make some sketches)*
3. **Build Your App** *(build an awesome app for our OS)*

### Ideation
You finally get to create your own app. It could be an app to do whatever you'd like! Here are some ideas (but I encourage you to come up with your own ideas):
* **Contact App** *(helps people get in contact w/ you)*
* **Projects App** *(shows all projects you've been)*
* **Map App** *(shows your life story on a map)*
* **Weather App** *(shows your local weather?)*

#### Brainstorming on Paper
Let's begin by mind mapping on paper for ten minutes!

##### What is Mind Mapping?
A mind map is basically a visualization of a bunch of your ideas. It helps you be creative and explore ideas that would have otherwise never surfaced.

A question/prompt in the center of the map will provide us with some degree of direction and ideas will radiate from the center of our sheet. 

I found this example for you by browsing the internet:
image from an [IDEO article about Mind Maps](https://www.ideo.com/blog/build-your-creative-confidence-mindmaps)

Your Mind Map doesn't have to be quite as big and crazy. Let's put in the center of our sheet of paper "What do I want people who visit my site to walk away knowing about me?." 


When an answer comes to mind, draw it around the circle and then connect it to the center. Write down as many ideas as possible


Create a string of ideas & be sure to go for quantity over quality (no idea is too crazy for the mind map)


& then go wild with it!


(your answers should & will be quite different than mine, and that's good) (have fun with it)

[Here's a ten minute timer](https://www.google.com/search?q=10min+timer&rlz=1C5CHFA_enUS1062US1062&oq=10min+timer+&gs_lcrp=EgZjaHJvbWUqCggAEAAYsQMYgAQyCggAEAAYsQMYgAQyBwgBEAAYgAQyBwgCEAAYgAQyBwgDEAAYgAQyBwgEEAAYgAQyBwgFEAAYgAQyBwgGEAAYgAQyBwgHEAAYgAQyBwgIEAAYgAQyCggJEAAYhgMYigXSAQgxMjc4ajBqNKgCALACAA&sourceid=chrome&ie=UTF-8), good luck!

##### Turning Brain Dump into ~~Beautiful~~ App

You probably now have an idea in your mind for something you'd love to convey inside your site after making that Mind Map. You may also have an idea for what that app would look like (if not, take a moment to consider what you might build to achieve your desired effect on the user).

I decided to try to create an image that contains almost every element of my life and then make it interactive so the user can tap on sections of the image to learn a bit more about me. Please make an app that is totally different! This app will be your App and should not look like my App. 

To begin, let's map out what a typical user experience will look like in terms of how they will flow through your App (this will vary depending on your App)


Let's create a wireframe to flesh out our ideas a bit more.

### Wireframe
A wireframe is sort of a sketch of your app. You can sketch however you'd like, but the way I do it is by drawing shapes (like rectangles, circles, etc) that represent text, images, etc. 


Sketches are really just for you, so do whatever you like. Just make sure you can draw them as fast as possible.

I am also going to take a moment to ideate what items I would like to include in the image. This is a higher fidelity version of the initial wireframe. 


Because I am not currently at home (I am at a Cafe across from Hack Club HQ), I am going to work with a prototype image. This will also just make it much easier to build the first version & then scale from there. 


I hope your app is totally different. If your app requires a lot of content that you don't have, try making it placeholder content for the time being. 

#### Vision Secured
Awesome, hopefully you have secured your vision for the application. 

Next up, we'll be making the app icon & window (but it will be fast because of the work we did in our last Jam).

##### Creating App Icon
If we copy our previous icon and paste it beneath the previous icon...

wow, that was easy! Now we have our second icon on the screen!

Let's customize it to the name & image of our app! (import an image you'd like to use as your icon) (feel free to steal an image off the internet or create your own beautiful icon (or anything in-between))


```
    <div id="photoIcon"
      style="text-align: center; margin: 8px; padding: 8px; filter: drop-shadow(0 0 8px black); width: fit-content; cursor: pointer;">
      <img src="https://raw.githubusercontent.com/hackclub/jams/main/jams/batches/webOS/part-5/photo.png" style="width: 64px; height: 64px; border-radius: 16px;">
      <p style="margin: 0px; color: #fff; ">Life.png</p>
    </div>
```

Great, but now we're not able to tap on our icon! We need to initialize the icon.

Here's our old code:
```
var notesIcon = document.querySelector("#notesIcon")
var notesScreen = document.querySelector("#notes")

notesIcon.addEventListener("click", () => handleIconTap(notesIcon, notesScreen));

```

Let's try turning it into a function so we do not have to rewrite this code for our new icon. I challenge you to give it a shot! 

<details>
<summary>Solution</summary>

    ```//Replace Old Code with This New Code
function initializeIcon(name) {
  var icon = document.querySelector("#" + name + "Icon")
  var screen = document.querySelector("#" + name)
  icon.addEventListener("click", () => handleIconTap(icon, screen));
}
initializeIcon("notes")
```


</details>

Now if you want to be really *nifty*, try making it so we initialize the window, we initialize the icon too 

(hint: it's only a 2-3 line change)

<details>
<summary>Solution</summary>

    ```//Include initializeIcon function in initializeWindow for when it's not the welcome screen (because welcomeScreen has no icon)
function initializeWindow(elementName) {
  var screen = document.querySelector("#" + elementName)
  addWindowTapHandling(screen)
  makeClosable(elementName)
  dragElement(screen)
  if(elementName != "welcome") {
    initializeIcon(elementName)  
  }
}
initializeWindow("welcome")
initializeWindow("notes")
```

</details>

##### Creating Our App Window
Before we can initialize the window, we actually need to create it. Let's copy the code from the welcome window and then just delete the content and change the id of the application to the name of this app.

```

  <div class="window" id="photo" style="top: calc(50% - 90px); left: calc(50% - 180px); display: none; ">
    <div class="windowheader" id="photoheader">
      <div class="closebutton" id="photoclose">
      </div>

      <p class="headertext">Photo</p>
      <div style="width: 16px; margin-right: 6x; height: 16px;"></div>
    </div>
    <div style="background-color: #fff; margin: 6px; border-radius: 12px; width: 360px; padding: 16px;">
      <p>Hello World</p>
    </div>
  </div>
```

& then if in our javascript we call our initialize window function with our new app...

```
initializeWindow("photo")
```

BOOOYAHHHH, OUR SECOND WINDOW IS LIVEEEEEEEEEEEEE!!! WE'RE FULLY SETUP!

### Build Your App
Okay now for the fun part... build your app. No hand holding here, you've built an app before and I know you can do it again. I encourage you to have fun & try to make an amazing app for your personalOS!

### You Built It, Congrats! 
Thanks for coming along this journey. I honestly was not expecting you to make it this far. Here's what my app ended up looking like:



I hope you continue building apps for your personalOS & just generally have fun with it, but more importantly I hope you leave this batch with the urge to develop sites not just for yourself, but for other people! Building tools that help make the lives of others better is a task within reach given the fact that you made it all the way through this rigorous batch of Jams. I'm proud of you, and I hope you're proud of yourself. Have a great day, and keep Jamming!


:::note[Join Stardance!]
Congratulations on making your very own WebOS — now ship it to Stardance and earn free prizes! [Open it](https://stardance.space)
:::
