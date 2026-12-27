---
title: "Oscillart: Create Sine Wave Music and Art"
description: "Build your own JavaScript web app! Use the Web Audio API to play music, Canvas to draw sine waves, and MediaRecorder to record your artwork. Add sliders and inputs so users can customize the art and music."
type: batch
authors:
  - { name: "celesteroselli", github: "celesteroselli" }
source: "https://jams.hackclub.com/batch/oscillart"
topics: [Web]
languages: ["JavaScript"]
difficulty: intermediate
time: "5 hours"
thumbnail: "https://cdn.hackclub.com/019d2aa3-7ee7-73e0-9120-3612498d8ee4/2026_03_26_0i5_Kleki%20(1).png"
video: "https://cdn.hackclub.com/019d2aa3-e91b-7db5-93c7-faf676655e41/DEMO.mov"
imported: true
parts:
  - part: 1
    slides: "https://docs.google.com/presentation/d/e/2PACX-1vQVB77QMGHL9rb9U_GC1ZJDIOv42UWwoKfk7Il-cd0qo098dYOIQHNxJmFjCCeoTJ5mGYr5oAkkRqvR/pub?start=true&loop=false&delayms=30000"
    slides_source: "https://docs.google.com/presentation/d/1Vr1id4Q2w1oz3aTjogHqKPceZ-94JW8d6SFVkeYbPZk/edit?usp=sharing"
    slides_pdf: "https://raw.githubusercontent.com/hackclub/jams/main/public/assets/oscillartfiles/1.pdf"
  - part: 2
    slides: "https://docs.google.com/presentation/d/e/2PACX-1vRW3b88SHrTuJbhvA4mc6eLQwTFVRUvQ5TihV-RMyS2CmJ65OOOe04AbEvDz6-SAZuDivct97Shcut_/pub?start=true&loop=false&delayms=30000"
    slides_source: "https://docs.google.com/presentation/d/1lsLhOlWDG8-TqOrePhdvSv6wSeo_Yy8gXMchTDO8NFc/edit?usp=sharing"
    slides_pdf: "https://raw.githubusercontent.com/hackclub/jams/main/public/assets/oscillartfiles/2.pdf"
  - part: 3
    slides: "https://docs.google.com/presentation/d/e/2PACX-1vRzBt1oDLSe8ypZVy82HSZqRk22NMIPNeSD5CU9odXhqz9wRBKllo2oIMpujmgS4ZUukBIvsJ6Fdx5X/pub?start=true&loop=false&delayms=30000"
    slides_source: "https://docs.google.com/presentation/d/13dTQ7iSx2wbZs541FnZ0gt3nSn_y_ao5FyoquPoJzcU/edit?usp=sharing"
    slides_pdf: "https://raw.githubusercontent.com/hackclub/jams/main/public/assets/oscillartfiles/3.pdf"
  - part: 4
    slides: "https://docs.google.com/presentation/d/e/2PACX-1vQaN2SI3I-VU8xkmmHZW-GFCfbKcBb41hES5A1X8GHNVzX8FuFgqmHGg8qByI9aHbXSI-zo9w7pN0mM/pub?start=true&loop=false&delayms=30000"
    slides_source: "https://docs.google.com/presentation/d/1Sk-eSM5_Zws0qJZhbt3SCYFH5sa1oJqrVOW7JmYgkm4/edit?usp=sharing"
    slides_pdf: "https://raw.githubusercontent.com/hackclub/jams/main/public/assets/oscillartfiles/4.pdf"
  - part: 5
    slides: "https://docs.google.com/presentation/d/e/2PACX-1vQpdcyvms7hpq8kA6UP_7bqGD0eN5IlTr_jZwuOufzI14TBCN-Xk-rQ3VvESoTlA0GEiZS4DPb6CZ8-/pub?start=true&loop=false&delayms=30000"
    slides_source: "https://docs.google.com/presentation/d/1WRlCvMdoDzEGJVhwT4rmlttOnyMA7LoUupTkIt_aJk8/edit?usp=sharing"
    slides_pdf: "https://raw.githubusercontent.com/hackclub/jams/main/public/assets/oscillartfiles/5.pdf"
  - part: 6
    slides: "https://docs.google.com/presentation/d/e/2PACX-1vQ-LWou5utq3u1FvZzBGJjP5fDLWCXAn8Oec_uJWN-FLuItkunRTNN-RLrgo1PMcw74ciulutWJn2RN/pub?start=true&loop=false&delayms=30000"
    slides_source: "https://docs.google.com/presentation/d/1zMGHjS1sUSZEhI7SAlY4shvY8p1a34Q124KN_rJQ2lM/edit?usp=sharing"
    slides_pdf: "https://raw.githubusercontent.com/hackclub/jams/main/public/assets/oscillartfiles/6.pdf"
  - part: 7
    slides: "https://docs.google.com/presentation/d/e/2PACX-1vQEpKgVJrdNELwuw0aKsybsVr3wqiwLfYXtCyF4UG6DgZNNvDQRQx21ArDxOezNMvz70wOvyul5jQkc/pub?start=true&loop=false&delayms=30000"
    slides_source: "https://docs.google.com/presentation/d/1RaRz1FgwdmI8gWgqsin43zvOVKRINS00O1hmpGoY6EA/edit?usp=sharing"
    slides_pdf: "https://raw.githubusercontent.com/hackclub/jams/main/public/assets/oscillartfiles/7.pdf"
---



## Part 1: Setup and Getting Started

### Introduction

Welcome to Oscillart! My name’s Celeste, and I’m a 16-year-old Hack Clubber from Atlanta, Georgia. I’m going to guide you through this project, which was created for the Athena Awards.

This project allows you to combine art, music, and computer science together to create your own web app using Javascript. When you type in the notes to your favorite song, your web app will create art and play music using the sine waves that depict the frequencies of those notes! You’ll make something that looks like this below:

![Demo gif](https://cdn.hackclub.com/019d2aa6-2619-7da5-a536-fc7855d5f73f/demo%20(1).gif)

What’s more? You’ll be able to add unique user inputs that allow you to customize your art and music every time you run it! You’re like your own technological DJ. Then, when you’ve created a song you love, you can record it straight from the web app (and upload it to the gallery on [oscillart.athena.hackclub.com](https://oscillart.athena.hackclub.com/)).

### Context

But hold on, what even are sine waves? And why are we using them to write songs? Let’s go full physics-mode for a sec (bear with me 😁).

![Gif of sine waves](https://cdn.hackclub.com/019d2aa5-e54c-7ab7-bf40-35ad333a20f8/gif.gif)

So, you see the waves above? When sound waves travel through the air, a pure tone moves the air in the same way that this sine wave travels: air vibrating, and thus compressing. At the top of the wave, that’s when the air pressure is highest. At the bottom of the wave, that’s when the air pressure is lowest. How high/low the wave goes - that’s called the amplitude. It controls how loud or soft the sound is.

There’s way more to learn about acoustics, but all you really need to understand is that **a sine wave is the mathematical depiction of a pure tone**. Thus, when we tell our computer to play that pure tone, we’re telling it to activate the speakers according to a sine wave!

<details>
<summary>Pssst: wanna know more about acoustics and harmonics? Check out these sites linked below:</summary>


1. [Encyclopedia Britannica: Harmonics](https://www.britannica.com/science/harmonic)
2. [Physics Classroom](https://www.physicsclassroom.com/class/sound/lesson-4/fundamental-frequency-and-harmonics)
3. [Fun little app to play around with waves :)](https://musiclab.chromeexperiments.com/Harmonics/)


</details>

### Workshop Layout

This workshop is laid out in **6 main parts (excluding intro)** (including deployment). Each part should take about an hour to complete, meaning if you’re running this through a Hack Club, you’ll probably wanna dedicate at least 6 club meetings to this project. If you’re doing this on your own, this YSWS should take about 6 hours. The parts will include:

1. Using sine-wave frequencies to play sounds from our computer
2. Drawing those sine-waves on the Javascript canvas
3. Going through multiple notes and writing songs
4. Adding in user input to customize your music
5. Recording your submissions
6. Deploying the app (and earning artifacts for the Athena Award!)

Throughout this whole workshop, I want to give as much help as possible while still letting you be creative! This workshop expects you to have a **beginner knowledge of programming itself** (for example: you know what an if-statement is, you know what a loop is, etc.) but doesn’t require any knowledge of Javascript or any of the APIs we're gonna be using. In addition, a basic knowledge of music might be helpful (like knowing what the notes on the scale are) but is not required. :)

If you get stuck, that’s totally fine!! Check out **#athena-award**, **#oscillart**, **#code**, or even dm me at **@thegrammarpolice**. I’d be happy to hop on a call or message with you while you figure it out.

That said, if you have some more coding or Javascript experience, I totally encourage you to do this workshop - and go above and beyond! 🚀 Throughout the workshop, there will be dropdowns with extra challenges. These challenges were often inspired by you all asking questions during **#oscillart** calls or slack parties, so if the challenge was inspired by someone’s question or exploration, I’ll give them credit.

Remember, to get your submission approved, your site must do the following:

1. Play music based on user-inputted notes
2. Create art based on user-inputted notes
3. Allow for user input in addition to typing in notes (think… changing volume, changing color of the waves, etc.) for both music *and* art elements
4. Add at least one personal touch that is not in this tutorial :)

And that’s it! Let’s get started, shall we?

### Setup

We’re going to be coding our site in GitHub Codespaces, which is completely free and completely online - so no downloading software required. To do this, you need a GitHub account. If you don’t have one yet, go to [Github.com](https://github.com/) and create one! It’s super easy.

Now that you’re logged into your GitHub account, let’s create a repository. A repository is where you can store code online, so that other people can view it (and/or make changes to it if you’re collaborating on a project.)

![Github landing screen](https://cdn.hackclub.com/019d2aa8-206f-7c8f-9892-ccde5d16c825/Screenshot%202025-06-06%20at%2011.51.12%E2%80%AFAM%20(1).png)

Click the button on the top left of your screen that says “New Repository”.

![Create repository](https://cdn.hackclub.com/019d2aa8-17a8-7d7c-9b72-4e463729fdbf/Screenshot%202025-06-06%20at%2011.51.50%E2%80%AFAM%20(1).png)

Enter a name, description, make sure it’s a public repo, click the “Add a ReadMe” checkbox (we’ll deal with that later), and you don’t need a license for now.

![New blank repository with codespace button](https://cdn.hackclub.com/019d2aa7-e00c-7df2-a35a-f6842fee92cd/Screenshot%202025-06-06%20at%2011.52.24%E2%80%AFAM%20(1).png)

Congrats on creating your repository! Now, click the green button on the left that says “Code”, click to the rightmost tab that pops up that says “Codespaces”, and finally hit the plus button.

![Codespaces blank open](https://cdn.hackclub.com/019d2aa8-0f49-7317-8322-12da07a04f0b/Screenshot%202025-06-06%20at%2011.52.56%E2%80%AFAM%20(1).png)

Then, click on the name of your codespace. This is where you’re gonna do all your programming!

One last thing: to edit your site in real-time, before you’ve fully deployed it, we’re going to use an extension called **Live Server**. In Codespaces, go to the left and click the extensions button.

![Live server extension selected](https://cdn.hackclub.com/019d2aa8-05d2-7993-af63-e060800e7324/Screenshot%202025-06-06%20at%2011.53.17%E2%80%AFAM%20(1).png)

Then, search for Live Server, click on it, and hit install

Now, at the bottom right of your screen, you should see a button in your toolbar that says “Go Live”. Don’t press it yet, but when you have some code, you’ll press it to be redirected to a preview of your site!

### Athena Awards and Hackatime

If you are doing this project for the **Athena Awards**, you have to set up **Hackatime** on your Codespaces environment, so that you can earn artifacts for each hour you spend coding. Luckily, Codespaces is identical to Visual Studio Code, so I will link [the instructions for installing Hackatime for VSCode](https://hackatime.hackclub.com/docs/editors/vs-code) and you should be able to follow those exactly.

Note - because Codespaces is online, after you install Hackatime and the Wakatime extension, you may have to wait a few minutes, and then refresh the Codespaces browser. When you see a clock in the bottom left corner of your toolbar, like this:

![Hackatime-ready toolbar in VSCode](https://cdn.hackclub.com/019d2aa9-9665-7e32-95d1-f42c4c14deda/Screenshot%202025-06-06%20at%2011.48.28%E2%80%AFAM%20(1).png)

Even if the clock says 0 minutes or “start coding to get started”, then you have successfully installed Hackatime!

## Part 2: Playing Sounds with Sine Waves

<br />

### Table of Contents
Now that we’re in our programming environment, let’s do a quick rundown on what we’re gonna do in this section. We are going to:

1. Create an HTML page, a CSS stylesheet, and JS script for running our site
2. Add a text input and a button to our HTML site and run a function when the button clicked
3. When that function is clicked, get the frequency of the note based on what the user has typed into the text box
4. Use the Web Audio API to play a sound with that frequency and stop it after 1 second

<br />

### Section 1: Creating our site’s pages

First, let’s create our HTML page. HTML is a **tag-based language**, which means that you’ll usually see the following process for adding elements to our webpage:

All HTML pages have a specific template with elements such as a body for content that the user sees (`<body>...</body>`), and a head for info that the user doesn’t have to see, like the title (`<head>...</head>`). Luckily, Codespaces can create this template for you! 

First, go to the left side of the codespaces environment, where all your project files are listed (there are none right now). Hover over your title and hit the button that looks like a sheet of paper and a plus. Then name it “index.html” - this tells the browser that this is the main page of our website, the one it should start with every time. Finally, when you create the file, you should see some text on your file editor. Hit “fill with template”, and then choose “html doc”, and there you go!

Pssst, here’s a quick screenshare if you missed any of that:

<video src="https://cdn.hackclub.com/019c2582-88a8-7f50-a8e8-0b78053f7cee/129d6de090147b0813e4fb4f8b8fe516fe43e984_screen_recording_2025-06-06_at_3.40.17___pm.mov.mp4" width="100%" controls></video>

Yay!! You have an HTML file! Let’s start adding some elements to it. First, add the following code inside of the `<body>...</body>` tags:

```
<div id=”container”>

</div>
```

This code creates a container (known in HTML as a **div**) that will hold more code later on. We’ve given it the ID “container” so that we can select it with CSS and JS later.

Now, let’s create our JS and CSS files. Name them **“main.js”** and **“style.css”** respectively, and you don’t need to add any templates. If you need some help creating files, scroll back up to when we created the HTML file and rewatch the screenshare.

Perfecto. But the thing is, right now, these files are all standing apart. We want to combine them so that the CSS and JS code we write can be accessed from the main HTML file. So go to the top of your HTML file, inside of the head tags, and add the following code:

```
<link href="style.css" rel="stylesheet"/>
```

Then, at the bottom of your page, inside the body tags but at the very bottom so that it’s the last piece of code before the body closing tag, add the following code:

```
<script src="main.js"></script>
```

Great job!

<br />

### Section 2: Adding the inputs

Ok, so right now you may be noticing that our site looks a little bland. A little boring. Well, let’s go ahead and change that, shall we?

Within your body tags in the HTML file, go ahead and add code for creating a button and a text input. I’ll show you how to do it now, but try and learn how to do it on your own, because we’ll be creating a few more of these later…

```
<input type="text" id="input">
<button id="submit">Submit me why dontcha</button>
```

Great job! So, what we want to happen is that the user types notes into our text box, which has the ID “input”, and then when we click the button with the ID “submit”, it plays whatever note they typed (right now it’s singular, but eventually they’ll be able to type in multiple) through our speakers. First, let’s reference our HTML input element in our code by adding the following code at the top of our main.js page:

```
const input = document.getElementById('input');
```

The reason we’re not referencing our button is that we’re gonna use another JS method, called **onClick** to do something whenever we click it. That’s coming later.

Now, to have our app do the action of playing a note, we’re gonna use a **function**. If you have some coding experience, you know this just means **a collection of code that we can call whenever we want**. 

Let’s go into JS and create functions called **handle** and **frequency**. If you have some experience with JS, do this on your own! 

But if not, here’s how you declare a function. I am going to pass a **parameter** into the frequency function, which basically means we can customize some info about how it’s run everytime we call it. I’m going to call this parameter **pitch**, so we can pass in the pitch of what we’re playing each time we run it.

```
function frequency(pitch) {

}

function handle() {
   frequency(input.value);
}
```
<br />

### Section 3: Let’s play some music

Awesome! But now we need to fill in the frequency function with the code to actually… you know... play sounds. This is gonna be a lot of syntax, but *bear with me, because I’ll be explaining it all as I go*.

First, add in this section of code above your functions but below where you declared input:

```
// create web audio api elements
const audioCtx = new AudioContext();
const gainNode = audioCtx.createGain();


// create Oscillator node
const oscillator = audioCtx.createOscillator();
oscillator.connect(gainNode);
gainNode.connect(audioCtx.destination);
oscillator.type = "sine";
```

What this code does is create an object called an **AudioContext**, which is just an object we use to control playing and pausing our computer’s speakers. Then, we create an object called a **GainNode**, which controls the volume of the AudioContext object. Finally, we create an **Oscillator** object, which will play frequencies based on oscillating mathematical graphs - this is how our computer can play pure tones, since they are represented by an oscillating sine wave. Then we add some code to connect them together, and set the oscillator’s type to “sine”.

Phew! That was a lot! Before we keep going, let’s look at the main code snippets we’re going to be using to control the sound using those AudioContext and GainNode objects:

`gainNode.gain.setValueAtTime(value, time)`
> we’re gonna use this method to start our volume at 100%, and then bring it back to 0% when we’re done playing the sound. **In JS, you don’t turn “on” and “off” sound, you simply bring the volume up and down, and change the frequency whenever you want to change notes.**

`oscillator.frequency.setValueAtTime(pitch, time)`
> just like using it on gainNode.gain, this sets the **frequency** of our audio oscillator, which in turn makes the sound higher or lower. High sounds have high frequencies, and low sounds have low frequencies.

`audioCtx.currentTime`
> this property just returns the current time. If we add things to it, that’s the same as saying “in _ seconds from now”. 

<details>
<summary>What code could we write to represent the time in 3 seconds from when the code runs?</summary>


Answer: 
```
audioCtx.currentTime + 3
```


</details>

<br />

Ok, so right now in our frequency function, we want to:
1. set the volume to 100%,
2. set the frequency to the pitch parameter we passed into the function, and
3. set the volume back down to 0% after one second.

<details>
<summary>Since I gave you the methods above, try and do this on your own in the function! Check my answer after you’re done.</summary>


Answer:
```
gainNode.gain.setValueAtTime(100, audioCtx.currentTime);
oscillator.frequency.setValueAtTime(pitch, audioCtx.currentTime);
gainNode.gain.setValueAtTime(0, audioCtx.currentTime + 1);
```


</details>

<br />

Yay! Good job!! One last thing: remember how I said that the sound in JS never “starts or stops”, it just turns up and down the volume? Well, that means that we have to start it and silence it at the beginning of our code - before we even run a function. So, under where we initialize all of our audio nodes, add in:

```
oscillator.start();
gainNode.gain.value = 0;
```


*Psst… because of autoplay rules, because we’re starting the oscillator before the user presses anything on the site, you need to add this code to the top of handle()...*

```
audioCtx.resume();
gainNode.gain.value = 0;
```


…to resume our sound when our user clicks a button, but keep it silent.

Now, all we have to do is call the handle function whenever the button is pressed. We can do this by adding a HTML property to the button element we created called **onClick** - this property tells the element what Javascript code to run whenever we click it on the screen. So, go ahead and add `onclick="handle()"` to your button element on the index.html page:

```
<button id="submit" onclick="handle()">Submit me why dontcha</button>
```


Now, press the **Live Server** button at the bottom toolbar. And now, in your site, type in the number of hertz in a note (aka the frequency) into your textbox. For example, to play the note A in the middle of your piano, you use the frequency of 440 Hz. So type that into your textbox, and hit the button. You should hear that note played coming out of your browser for one second! Now, change the number so it’s higher, maybe 600 or so. Hit the button again. Is the tone that got played higher-pitched than the last one? It should be! Here's what mine looks like:

<video src="https://cdn.hackclub.com/019c2582-9c9c-74cd-8041-d298473a8d7e/020eee5f6f011c8875ac2adc5f3fabae75093591_part1.mp4" width="100%" controls></video>

<br />
<br />

### Section 4: No one wants to memorize numbers

You have a working audio machine! But, it would be kind of hard for our users to have to look up the exact frequencies of all the notes they want to play… so, we’re going to create something called a **Map** - this allows our users to type in a key, basically a shorthand for the frequencies, like the musical letter name (C,D,E,F,G,A, or B) or even just numbers from 1-8. Then, when they type that in, we’ll replace whatever their input is with the corresponding frequency.

To do this, above your functions in your main.js page (but below where you declared your variables, declare a new Map. I’m gonna call it **notenames**.

```
notenames = new Map();
```
 
Now, using this syntax:

```
mapName.set(key, value);
```
 
<details>
<summary>Try and add in note names for the following musical notes: C = 261.6, D = 293.7, E = 329.6, F = 349.2, G = 392.0, A = 440, B = 493.9. You can use the note names as the key, but if you don’t study music and that’s hard to remember, feel free to use other letters, or even numbers. Just make sure each key is unique!</summary>


Answer: 

```
notenames = new Map();
notenames.set("C", 261.6);
notenames.set("D", 293.7);
notenames.set("E", 329.6);
notenames.set("F", 349.2);
notenames.set("G", 392.0);
notenames.set("A", 440);
notenames.set("B", 493.9);
```


</details>

<br />

Now, in our handle function, instead of simply passing the input value as a parameter into the frequency function, we’re going to create a new **variable** that represents the corresponding frequency to the user input, and pass that along instead. Here are some methods we’re gonna use:

`String(integer value)`
> this creates a string, or text value, with whatever we pass inside of it. For example, String(123) would return “123”

`mapName.get(key)`
> this returns the corresponding value to the key that you’ve passed into the method


<details>
<summary>Can you use these methods to change your handle function so that it first, creates a variable to represent the user’s input as a String, and second, passes the corresponding frequency of that string into the frequency function?</summary>


Answer: 

```
var usernotes = String(input.value);
frequency(notenames.get(usernotes)); 
```


</details>

<br />

Yay!! You’ve done it! If you add a note name into your textbox (or whatever your key are), and then press the submit button, you should hear the corresponding frequency play from your computer!! So proud of you for getting through this first part of the workshop. 

Here's my result:

<video src="https://cdn.hackclub.com/019c2582-828a-7e39-a662-6ad3bacb932f/31ed37a81aea5cafc7c37b593612265685a3e102_scale1.mp4" width="100%" controls></video>

<br />

See you at the next one!

<br />

## Part 3: Drawing Sine Waves on the JS Canvas

<br />

### Table of Contents
Let’s do a quick rundown on what we’re gonna do in this section. We are going to:

1. Create and style a Javascript Canvas to draw on
2. Make a function to draw lines on the canvas to create sine waves
3. Run the function periodically to get a full drawing

<br />

### Section 1: A blank canvas (literally)

So, we’ve only gotten sound out of our app. Which is, you know, fine… but I think we’re cooler than that. So let’s start adding some visuals! The way we’re going to do this is by using the **Javascript canvas**, an element that has x and y coordinates (like from math class… I know, there’s *so much math*, sorry) and allows you to draw points, lines, and designs. Let’s start by adding the canvas HTML element into our index.html file inside of our container div.
```
   <canvas id="canvas">


   </canvas>
```

Perfect. Now, so that we can see the edges of this canvas, and keep it a reasonable size, let’s do a little styling in **CSS**. I added the ID “canvas” so that in our CSS stylesheet, we can refer to it as `#canvas`. If you’re not familiar with CSS, that’s ok! It’s a language we use to style and design our HTML code. 

Copy the following into your style.css file:

```
#canvas {
   border: 5px solid black;
   height: 500px;
   width: 900px;
   margin-bottom: 2em;
}
```

Now, what this does is add a black border around our canvas, keep it at a stable height and width, and add a little margin underneath it, so that it doesn’t run into our button (em is a unit of thickness by the way). Here's what mine looks like:

![image of canvas](https://cdn.hackclub.com/01a29051-d530-72fe-b7d3-3ff6a3dede8c/rescue)

So you know for the future, we use `#<id-name>` to add styles to an element with a unique ID, `.<class-name>` to refer to elements with shared classes, and simply the element name to add styles to all elements of that type.

<br />

### Section 2: Let’s do the (sine) wave

Well, there we go! We have our canvas and we shall now begin to paint on it. Well, not really paint but… close enough.

To draw the sine waves, we are going to use an **interval function**, which means we call it periodically at a specific interval until we stop it. The function we’re about to code will be taking the x-value of where the pointer on the canvas is (think of this invisible pointer as our paintbrush), setting its y-value to **sin(x)**, drawing a line from its past point to its new point, and then moving forward one x-value to repeat the whole thing!

First, let’s define some important elements and variables near the top of main.js:

```
//define canvas variables
var canvas = document.getElementById("canvas");
var ctx = canvas.getContext("2d"); -> the “ctx” is just the part of the canvas that we draw on. Think of it like the “screen”, or the first sheet of paper in a stack. It’s just the face of the whole canvas.
var width = ctx.canvas.width;
var height = ctx.canvas.height;
```

Then, we’re going to be using the following methods:

`ctx.beginPath();`
> starts a path at its current x and y coordinates

`ctx.moveTo(x, y);`
> the pointer moves to those x and y coordinates without drawing a line

`ctx.lineTo(x, y);`
> the pointer draws a line from its current position to the x and y coordinates given in the method

`ctx.stroke();`
> the line made is filled it

`Math.sin(x);`
> returns sin(x)

`Math.PI;`
> returns the value for pi (3.14159…)


And, this isn’t a coding method, but here’s a helpful math equation when creating your function:

![equation of sine waves](https://cdn.hackclub.com/01a29051-df1f-7465-a9b7-9414eee41835/rescue)

<details>
<summary>Here’s a MEGA challenge: can you code this function all on your own? I believe in you! Don’t worry about including any loops or trying to call it as an interval; we’ll do that later. Just try and create a function that, if called intervally, would draw a sine wave. Make sure to use that equation I gave you!! And, call it line(). Pssst… Make sure to increase x by 1 at the end!</summary>


Answer:

```
function line() {
   y = height/2 + (amplitude * Math.sin(x * 2 * Math.PI * freq));
   ctx.lineTo(x, y);
   ctx.stroke();
   x = x + 1;
}
```


</details>

The only thing is: I used two variables up here, called amplitude and freq (for frequency), which we haven’t declared yet. So let’s do that now! Since we want freq to be **relative to the pitch that we’re playing in the frequency function**, let’s add this to the top of that function, using the parameter we pass into it:

```
freq = pitch / 10000;
```

Why did I divide it by 10,000? Well, showing a frequency of 440 on one screen is a lot… we have to divide by a big number so we can zoom in and actually check out the waves! And all the frequencies will still be relatively representative of all the pitches we’re playing.


And, for now, you can just assign amplitude a random value at the top of main.js:

```
var amplitude = 40;
```

<br />

### Section 3: On the clock - aka, using intervals to do things repeatedly


Nice job! Now, let’s talk about how the interval function works. We’re going to use the **setInterval(function, interval);** method to call a specific function every number of seconds. To do this, let’s make another function - a handler function for drawing the sine wave - and call it function drawWave. Let’s put it above our line function.

```
function drawWave() {
}
```

Great! Now, to keep track of how long our interval has been running (because we don’t want to keep drawing one sine wave for all of eternity, no matter how cool that would look), we’re going to initialize a counter variable **outside of both functions**, and set it equal to 0 again in our drawWave function (so everytime we run drawWave the counter is back at 0.)

```
var counter = 0;
function drawWave() {
	counter = 0;
}
```

Then, in our periodic function, line, we are going to increase counter by 1, so we know how many times our periodic function has been run.

```
function line() {
   ...
   //increase counter by 1 to show how long interval has been run
   counter++;
}
```

Now, let’s start periodically calling line when we first run drawWave. First, define a null variable (that means it doesn’t have a value yet) called interval at the top of main.js:

```
var interval = null;
```

Then, at the bottom of drawWave(), call:

```
interval = setInterval(line, 20);
```

**This code runs line every 20 seconds**, and will also give us an interval ID attached to the variable interval, which we will need to stop the interval. We will do that by running `clearInterval(interval);`

<details>
<summary>Here’s a challenge! Given that last method I gave you, can you figure out what to add to our line function so that once it has been called 50 times, it stops running?</summary>


Answer: 

```
if(counter > 50) {
       clearInterval(interval);
  }
```


</details>

<br />

Now we need to add a few lines of code at the *beginning* of drawWave to start up our pointer/paint-brush. The reason we're adding this code at the beginning is because we need to clear our screen and "start the ctx paintrbush" before we start drawing our line in the line function:

```
ctx.clearRect(0, 0, width, height);  -> clears everything inside of our canvas, so that we get rid of any past sine waves
x = 0;
y = height/2;
ctx.moveTo(x, y);  -> move our pointer to the left-most middle of our canvas, so we always start drawing a new wave from here
ctx.beginPath(); -> this method tells our computer that we’re ready to start painting!
```

Now, let’s add drawWave to our handle function, so that when we press our submit button, we not only play music, but we draw our wave too! **Make sure to add it *after* we call frequency, because we access freq - the variable that we set there - in drawWave.**

You should have a working web app that plays both music and art when you press a button!! Here's my result:

<video src="https://cdn.hackclub.com/019c2582-939a-792b-b035-b72171cb8de5/16a23c6547279ae957baa2712b7e4e0e796ec602_drawscale.mp4" width="100%" controls></video>

<br />

Freaking awesome job!! See you in the next one.

<br />

## Part 4: Write Full Songs and Melodies

<br />

### Table of Contents
Let’s do a quick rundown on what we’re gonna do in this section. We are going to:

1. Go through user’s input by characters, get frequencies from each character, and add to a list
2. Do the steps for each element in the list
3. Spacing out the waves

<br />

### Section 1: Looping through the Lists

So, where we left off, we had an app that could play a note and draw a sine wave when a user inputted a note. But the thing is… not too many songs have just one note. I mean, try to name even *one* in the comments. So why don’t we work on making our app so the user can type in multiple notes - as many notes are in their favorite melodies or songs - and we’ll have our app draw and play all of them in a row! That’ll create some cooler art in music in my opinion :)

Let’s start by going over how to break down a user’s input to get all the notes. Right now, the top of our our handle function looks like this:

```
var usernotes = String(input.value);
frequency(notenames.get(usernotes);  
```

We’re assuming that the user is only typing in one note, so we’re treating the **entire input** as a key for our notenames map, and then only returning that one frequency. Instead, let’s start by using a **for loop** to break down our input. Remove the last line of code above, and replace it with the following code: 

```
for (i = 0; i < usernotes.length; i++) {
}
```

Now, what this does is create a loop that uses the variable i to **iterate** through the numbers 0 until the note before the end of your list length. The way indexes work in javascript is that the last number’s (let's declare the nunmber as n) index will be **n-1**. Here’s a diagram to help explain it:

![javascript index diagram](https://cdn.hackclub.com/01a29051-e7ed-7291-9653-04e60b4a4cbe/rescue)

Now, to keep track of all of the notes that users have in their input, let’s create an **array** to hold the notes, called **noteslist**. Make sure to do this *before* your for-loop. Here are the following methods regarding arrays you should know:

`var array = [];`
> initializes a blank array

`array.push(item);`
> adds an item to the end of the array

`array.length`
>returns the number of items in the array

And here are the following methods regarding strings that you should know:

`string.charAt(i)`
> returns the character at index i in the string (see diagram above for a refresher on indexes)

<details>
<summary>Here’s another challenge: how do you think we should make it so that the corresponding frequency (look back at our code regarding Maps if you forgot) of each character of the user’s input is added as a separate item into the array of notes?</summary>


Answer: 

```
var usernotes = String(input.value);
var noteslist = [];

for (i = 0; i < usernotes.length; i++) {
   noteslist.push(notenames.get(usernotes.charAt(i)));
}
```


</details>

<br />

### Section 2: repeat, repeat, repeat

So, now that we have a list of the frequencies that the user has inputted, we need to adjust our code to repeat the frequency function and the drawWave function for each. Now, you might think we use another **for-loop** here - and you could do that! But because we want to cycle through the elements of the list on a **timeout**, i.e. every 1 second we move onto the next frequency in the list, we’re instead going to use the **setInterval** method we used earlier.

However, instead of running a single function at an interval, we’re gonna run a section of code. Let’s look back at how we use setInterval:

```
setInterval(function, interval);
```

Now, instead of one function, we’re going to use this syntax: `() => { //code }` to signal that we’re writing *many* lines of code, not just one function.

Add the following code *after your first for-loop* in your handle() function. For now, I’ve just added a placeholder value of waiting 2000 ms, or 2 seconds.

```
   let j = 0;
   repeat = setInterval(() => {
       if (j < noteslist.length) {
           frequency(parseInt(noteslist[j]));
           drawWave();
       j++
       } else {
           clearInterval(repeat)
       }


   }, 1000)
```

Some methods you should take away from this:

`parseInt(String)`
> returns the integers found in a string. For example, parseInt(“123”) would return 123. It acts as the opposite of the String() command we used earlier.

`array[j]`
> returns the array item at index j.

Now, this code means that every 2 seconds, frequency will play a new note and drawWave will draw a new sine wave with the updated frequency! Since we’re now calling frequency and drawWave in our loops, make sure to delete any other calls you have to those functions in the handle function.

But if we run our code, we run into a few issues…

<video src="https://cdn.hackclub.com/019c2582-7d90-7585-8e7b-4f3bf2ec9b31/306036ad306181fa751fc2a42a53ad363686ea17_notesissue.mp4" width="100%" controls></video>

<br />

First, everytime we run drawWave, it starts at the left again! This is because we have `ctx.moveTo(0, height/2);` at the beginning of drawWave. We need this when we start a new song, i.e. when someone presses the restart button, but not when we’re just calling drawWave multiple times during the same song.

To fix this, at the top of main.js, initialize a variable called **reset** to false. If you forget how to do this, check how we did it for started in Pt. 1. Then, at the top of the handle function, which is called when the button is pressed, set **reset** to true. 

<details>
<summary>Now, in the drawWave function, try to wrap all of the “screen clearing” commands in an if statement, that makes sure it only gets called when the button is pressed. Pssst… use the reset variable we just declared for this.</summary>


Answer: 

```
   if (reset) {
       ctx.clearRect(0, 0, width, height);
       x = 0;
       y = height/2;
       ctx.moveTo(x, y);
       ctx.beginPath();
   }
```


</details>

<br />

Finally, at the bottom of drawWave, set reset to false so that when drawWave() runs for the first time, reset is set to false and won’t be set to true again until the button is pressed.

Second issue: when we call multiple waves, it seems to start calling the intervals at weird times, which means the waves go faster than they should… this is because right now, sometimes we have **multiple intervals going at the same time!** This happens if we call drawWave before counter has reached 50, so then it hasn’t cleared. To fix this, let’s add `clearInterval(interval);` to the top of drawWave so it *always* resets the old interval before starting a new one.

Third issue: your audio might be cutting out, or not playing some notes at all. This is because, our frequencies are set to last 1 second, but we’re also calling frequency every 1 second in our interval function! There’s some overlap which makes it hard for Javascript to figure out when to play what note. To fix this, let’s change this line:

```
gainNode.gain.setValueAtTime(0, audioCtx.currentTime + 1);
```

To 0.9 instead of 1:

```
gainNode.gain.setValueAtTime(0, audioCtx.currentTime + 0.9);
```

Now, if you type in multiple note names into the text box, and run your code, you should see all of those notes be played and be drawn on your canvas, and you should hear them all too! Here's my example:

<video src="https://cdn.hackclub.com/019c2582-7853-78b1-af6b-2c60f91b3028/2e25f09c3bdbe0660d0a11b4de41499b83536169_4waves.mp4" width="100%" controls></video>

<br />

### Section 3: Space ‘em out

So this is great! And functionally, we have most of the stuff here. But we should realize that it doesn’t look exactly… perfect. Like, if you add more than 7 notes, they go off the canvas into the ether and you can never see them again. Sad. And no matter how many notes you have, they’re all the same size and play for the same amount of time. 

The reason this is happening is because both the length of the note being played is constant, and the width of the note is *only* changing with frequency, not due to *how many notes there are*.

So, let’s start by adding two variables at the top of main.js and initializing them at 0:

```
var timepernote = 0;
var length = 0;
```

We’ll set the second variable to the **length of the noteslist**, i.e. how many notes we have to go through, and we’ll set the second variable to be how **long the note should play and be drawn** based on the length.

First, in the handle function, add in this code near the top where you assign values to other variables (but make sure you add this under where you assign usernotes):

```
length = usernotes.length;
timepernote = (6000 / length);
```

6000 is arbitrary, but I’ve found that that’s the constant that works best for the size of our canvas. 

*Take a look at some current lines in our code:*

```
frequency(pitch)…
gainNode.gain.setValueAtTime(0, audioCtx.currentTime + 0.9);
…
repeat = setInterval(() => {
...
   }, 1000)
```

<details>
<summary>Now that we’ve added these variables what do you think we should replace the numbers '0.9' and '1000' above with?</summary>


Answer: 
`(timepernote/1000) - 0.1` for the first one (because again, timepernote is in milliseconds, and it needs to be a little shorter than our interval time to avoid overlap) and `timepernote` for the second one!


</details>

<br />

This is because those two values control both how long we wait before drawing a new note, and how long the current note is played. If we set them to the same value, they’ll always sync up!

Next, we have to fix this equation:
```
y = height/2 + (amplitude * Math.sin(x * 2 * Math.P I* freq));
```

To include the variable **length**, which will change based on how many notes there are. 

<details>
<summary> Do some experimenting and think about where length should go in the equation so that the period, how far one wave travels, is shorter when there’s more notes and longer when there’s fewer notes</summary>


Answer: 

```
y = height/2 + amplitude * Math.sin(x * 2  * Math.PI * freq * (0.5 * length));
```


</details>

<br />

After some trial and error, I discovered that multiplying my x-equation by **0.5 * length** seems to do the trick! This makes sense because if we multiply the x-value we’re feeding into the sine function by a larger number (as we increase notes), we’ll get to each associated y-value faster. Yeah, even the math is getting a little complex for me, haha. 😅 Wanna learn more? Watch this [video](https://www.youtube.com/watch?v=Vw-RwPBWS8g)!

Finally, to make sure that we’re ending the interval after the correct amount of time, no matter how many notes there are, go down to our counter if-statement at the bottom of line() and change `counter > 50` to `counter > (timepernote/20)`. Why divide by 20? Well, we’re calling the line function every 20 milliseconds, and timepernote is in milliseconds, so that means we need to call counter **(timepernote/20) times** to make it last for that long!

Now, if we press our button after inputting a lot more notes, like 4 or 5…

<video src="https://cdn.hackclub.com/019c2582-7ff7-75fb-a716-ac1af73ad2a1/246c5f953ebfca718787658e6fbcef7bcb869725_spacedout.mp4" width="100%" controls></video>

<br />

There we go! We’ve sized out our sine waves so they’ll always fit within our canvas!! Go and find some note combinations you like, or go to [https://www.mintmusic.co.uk/](https://www.mintmusic.co.uk/) to find the melodies to your favorite songs. Type them in, and watch your creations go! Nice job!

#### Advanced Challenge: becuase of the way our setInterval function works, the user has to wait the length of timepernote until the first wave is drawn... is there a way we could change the code to fix this? <br/><br/> I'm leaving you to play with that on your own right now, but ask around on the #oscillart channel for help if you take it on!

<br />

## Part 5: Add in User Input and Customization

<br />

### Table of Contents
Let’s do a quick rundown on what we’re gonna do in this section. We are going to:

1. Creating a slider for changing color
2. Challenge = gradient
3. Creating a slider for changing volume and amplitude
4. Write a list of things to fiddle with... :3

### Section 1: Let’s make a RAVE

Ok, we’re not really gonna make a rave. But we are gonna add some color today! One requirement of your Oscillart project is that **you allow the user to make a different art/music project every time;** the way we’re gonna do that is with customization! Every time you run your project, your user should be able to change at least one thing about the art produced, and one thing about the music produced.

First, let’s go into our index.html file, and under our submit button, add the following code:

```
<input type="color" id="color" value="#ff0000">
```

This input element will produce a color picker, which means the user can tap on it to select a color, and its **value** property will change to be that hex index. Now that we have this element in our code, let’s add it to our main.js so we can reference it there.

<details>
<summary>Look back at how we added HTML elements to JS in the past. Can you add this one?</summary>


Answer: 

```
   const color_picker = document.getElementById('color');
```


</details>

<br />

Great! Now, let’s look at the methods we’re going to be using here:

`ctx.strokeStyle = #00000;`
> this sets the color of the line that we’re drawing in the line() function

`color_picker.value`
> this returns the value of the color that the user has picked. Pssst, notice there’s no () bc this is a property not a method

<details>
<summary>Using those commands, how do we think we should periodically set the color of the line that we’re drawing, so the user can change the color while the program is running?</summary>


Answer: 

```
   function line() {
  …
   ctx.strokeStyle = color_picker.value;
   …
   ctx.stroke();
}
```


</details>

<br />

Yay!! If you run your code now, while adjusting the color picker, you should notice something… 

<video src="https://cdn.hackclub.com/019c2583-aae8-7877-ab93-842130077a04/c7ba76ec303f75c9dccab2cb0fcca713aedd807f_color.mp4" width="100%" controls></video>

<br />

That’s right! Your line is changing color! You’re one step closer to an awesome artistic experience!!

**Here is an optional challenge for our extra artistically inclined… instead of setting the line to one color, how can we set it to a gradient (where the user picks both/multiple colors) over time?**

### Section 2: drop that beat

**Ok, we’ve gotten it all artsy up in here with our majestic palettes of customizable colors.**

![art-orpheus](https://cdn.hackclub.com/01a29051-eef4-74aa-92f9-b97c7f401d3b/rescue)

Credit to @Jordi (Jordan)

**But let’s get it funky up in here.**

![dj-1](https://cdn.hackclub.com/01a29051-f8de-793c-ae6e-0f716904c06d/rescue)

Credit to @Space_Duck (Navya M)

![dj-2](https://cdn.hackclub.com/01a29052-0147-7d65-835f-fdd01306fb48/rescue)

Credit to @Jordi (Jordan)

In this section, we’re going to be giving users the ability to change the volume of the sound that comes out of their laptop. In addition, this change will **also affect the drawn sine waves**, because in real-life, waves with higher volumes have higher **amplitudes**! So, when the user increases volume on a slider, not only will the sound come out louder, but their waves will be taller.

![diagram of volume and amplitude](https://cdn.hackclub.com/01a29052-0d65-7d32-b7e1-076a4d0eff2e/rescue)

Let’s start by adding a slider input, which is gonna control the volume/amplitude. Add this to your index.html around where you added the color picker:

```
<input type="range" min="1" max="100" value="100" id="vol-slider">
```

<details>
<summary>Now, like last time, can you reference this HTML element in your JS all on your own? Look back at previous code if you need to!</summary>


Answer: 

```
const vol_slider = document.getElementById('vol-slider');
```

</details>

<br />

Awesome! So we get the value that the user has picked on the volume slider the same way we got the hex code from the color picker: `vol_slider.value`

What we need to remember is that this input is controlling both the drawing and the music, so we need to include it in **both areas**. Let’s start with the frequency function.

```
gainNode.gain.setValueAtTime(100, audioCtx.currentTime);
oscillator.frequency.setValueAtTime(pitch, audioCtx.currentTime);
gainNode.gain.setValueAtTime(0, audioCtx.currentTime + ((timepernote/1000)-0.1));
```

So this is the code currently in our frequency function; this code means that at the beginning, when the function starts, we set the volume to 100% and set the frequency to our pitch. Then, after timepernote, we change the volume back down to 0%. **Because remember, we don’t turn our audio source “on” and “off” in JS, we simply turn the volume up and down.**

So, whenever we’re *not* playing a note, i.e. when we set the volume to 0%, the user should *not* have control over changing the volume of the pitch. We only want them to have control when the frequency is playing. We're gonna do this by using another **setInterval** method, and this time changing the value of `gainNode.gain.value` every millisecond until the sound is over, at which point we'll set it to 0 again. We should also *start* the volume at `vol_slider.value` instead of 100%.

Let’s start by initializing the setInterval method in frequency, right after we first set the volume to `vol_slider.value` - what used to be 100:

```
gainNode.gain.setValueAtTime(vol_slider.value, audioCtx.currentTime);
setting = setInterval(() => {gainNode.gain.value = vol_slider.value}, 1);
oscillator.frequency.setValueAtTime(pitch, audioCtx.currentTime);
...
```

The issue is, if we simply put `clearInterval(setting);` at the end of the function, then we’ll never be able to control volume. That’s because this section of code…

```
gainNode.gain.setValueAtTime(vol_slider.value, audioCtx.currentTime);
setting = setInterval(() => {gainNode.gain.value = vol_slider.value}, 1);
oscillator.frequency.setValueAtTime(pitch, audioCtx.currentTime);
gainNode.gain.setValueAtTime(0, audioCtx.currentTime + ((timepernote/1000)-0.1));
```

…**doesn’t wait until the time is over to move on**. So, we’d end up calling **setInterval** and **clearInterval** within milliseconds of each other, which is not what we want. Instead, we’re going to use this method:

`setTimeout(() => { //code }, timetowait);`
>this command, called setTimeout, will run whatever code is inside it (denoted by my comment //code) after timetowait (in milliseconds) has been run.

Luckily, because we’re using the `setValueAtTime` method, we know exactly how long the frequency is playing! Specifically, `(timepernote/1000)-0.1)` seconds!

<details>
<summary>Now that you know what method we’ll be using to set a timeout, you know how long it has to wait, and how to cancel an interval, try to write this timeout method. You change the volume % by setting gainNode.gain.value to its percentage. Psssst… remember that (timepernote/1000)-0.1) is in seconds, but we want to get it back to milliseconds. Timepernote is in milliseconds, and a millisecond is 1/1000 of a second. Psssst Psssst... make sure to get gainNode.gain.value to 0 after you cancel the interval, so it doesn't end on the last slider value forever.</summary>


Answer: 

```
gainNode.gain.setValueAtTime(vol_slider.value, audioCtx.currentTime);
setting = setInterval(() => {gainNode.gain.value = vol_slider.value}, 1);
oscillator.frequency.setValueAtTime(pitch, audioCtx.currentTime);
setTimeout(() => { clearInterval(setting); gainNode.gain.value = 0; }, ((timepernote)-10));
```

</details>

<br />

You may notice that I got rid of the line `gainNode.gain.setValueAtTime(0, audioCtx.currentTime + ((timepernote/1000)-0.1));` This is because, since we set the volume to 0 at the end of the timeout, we don't need it anymore.

<br />

### Section 3: drop that beat (but make it visual)

Ok, so we’ve already done the hard part of getting volumeset to reflect whether the user can change the volume. Now, all we have to do is let them change the amplitude of the wave when we’re drawing it!

Remember, we’re using this code to make our sine wave, which is found in our line() function:

```
y = height/2 + amplitude * Math.sin(x * ((2 * Math.PI * freq * (0.5*length))));
```

<details>
<summary>So, what should we replace the amplitude variable with?</summary>

Answer: 
`vol_slider.value;`

</details>

<br />

Now, to clean up your code, go ahead and get rid of the amplitude value wherever you initialized it.

If you run your code…

<video src="https://cdn.hackclub.com/019c2583-ab7a-743b-bf73-b5d0b544094e/5d78eec3ceb31ab8560ad174ff87640fc512c881_realvolume.mp4" width="100%" controls></video>

<br />

Voila! Our slider controls both the volume of the sound outputted, and the amplitude of the waves! Look at you, DJ! Only thing is, when volume is at 100%, it’s a little high. Let’s make our max amplitude 40. To do this, instead of making your y-amplitude `vol_slider.value`, make it `(vol_slider.value/100)*40` so that you minimum is 0 and your max is 40.

### Section 4: your turn!

Look. I’ve been with you for a while, but it’s been fun. 

But in order to get your project approved, you have to **change one thing about your program that is *not* in this tutorial.**

One cool way to do this? Add a new user input! Here’s a list of things you could experiment with your user being able to change about the art/music, and some links to do some research on your own:

**Beginner:**
- Line thickness
- ype of sound coming out (sine, triangle, square, sawtooth)

**Intermediate:**
- Rotating your drawing
- Use closePath() and fill() to have some filled-in sine waves

**Advanced:**
- Add MULTIPLE sine waves!!!
- Add MULTIPLE streams of audio coming out!!
- Make it 3D! - inspired by @Space_Duck

<br />

## Part 6: Recording your Art

### Table of Contents

Let’s do a quick rundown on what we’re gonna do in this section. We are going to:

1. Recording the canvas
2. Recording audio
3. Combining them and downloading the file

### Section 1: A webm’s worth a thousand words

You’ve done all this work of creating **incredible, customizable sine-wave art**. Don’t you want to share it with the world? In this part of the workshop, you’re going to add in a feature to record your art work and music in one file, so that you can share it with all your friends!

Plus, whether you’re doing this workshop during Athena or not, when you submit your project, you can share your favorite clip of your artwork/music that you downloaded, and it’ll be featured in the gallery! Learn more at [oscillart.athena.hackclub.com](https://oscillart.athena.hackclub.com/).

Now, to record both the JS canvas and the audio we’re producing, we’re going to be using the **Javascript Media Recording API**. Again, there will be a lot of complex syntax in this workshop. Don’t worry, don’t stress - I’ll be here the whole time explaining what all the code means. Just crack your knuckles and get ready to code! First, let’s initialize some blank variables outside of a function. You can put this anywhere before the function starts.

```js
var blob, recorder = null;
var chunks = [];
```

I will explain what all of these variables are in just a second. Then, let’s initialize a **startRecording** function with a few variables:

```js
function startRecording(){
  const canvasStream = canvas.captureStream(20); // Frame rate of canvas
  const combinedStream = new MediaStream();
}
```

The **canvasStream** is an object that will capture the frames of our canvas every 20 frames (which is why we passed 20 into the function). The **combinedStream** object is where we will hold both audio and video data. Under where we initialize them, we’re going to call the method **.getVideoTracks()** on canvasStream.

```js
// Add in video data

canvasStream.getVideoTracks().forEach(track => combinedStream.addTrack(track));
```

This method adds all the canvas video data to one **MediaStream**, which is the combinedStream variable.

### Section 2: let’s hear it

First, just like we added the canvasStream object to record the canvas, let’s add the **audioDestination** object to record the audio. Add this code right under where you initialize canvasStream:

```js
function startRecording(){
  const canvasStream = canvas.captureStream(20); // Frame rate of canvas
  const audioDestination = audioCtx.createMediaStreamDestination();
...
}
```

The audioDestination is a new object that we use to redirect our audio to our recording device instead of just our speakers. To do all of that, we’re going to use the **.connect()**  method:

```js
gainNode.connect(audioDestination);
```

Don’t worry, since we ran `gainNode.connect(audioctx.destination);` earlier, we’re still getting audio from our computer!

And now, we have to connect our audio track to the combined stream - just like we did for the canvas! Add in this code right after our .getVideoTracks() call:

```js
audioDestination.stream.getAudioTracks().forEach(track => combinedStream.addTrack(track));
```

### Section 3: let’s logic it up

Next, I’m gonna set the **recorder** variable, and initalize it to a **MediaRecorder** object, which just records combinedStream so we can download it to our computers. Put this at the bottom of your startRecording function:

```js
recorder = new MediaRecorder(combinedStream, { mimeType: 'video/webm' });
```

Now, this is a little section of code that I’m going to have you *copy and paste*. It’s a little confusing and we don’t need to fully understand it at this point in our coding journies. However, if you want to learn more about it (especially if you want to improve and tweak your project; maybe add some voice recordings too? 😎🎤), I 100% suggest you read more about MediaRecording [here](https://developer.mozilla.org/en-US/docs/Web/API/MediaStream_Recording_API)! Put this code at the bottom of your startRecording() function:

```js
recorder.ondataavailable = e => {
  if (e.data.size > 0) {
    chunks.push(e.data);
  }
};

recorder.onstop = () => {
  const blob = new Blob(chunks, { type: 'video/webm' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'recording.webm';
  a.click();
  URL.revokeObjectURL(url);
};
```

Quick summary: the code under `recorder.ondataavailable` pushes all of the data that it’s recording throughout to an array that we initialized, called **chunks**. This holds, well, chunks of data. The code under `recorder.onstop` adds all of those chunks to an object called a **blob**, which it then turns into a file, and automatically downloads it! Phew! That’s a lot of weird names. Let’s move onto some logic for getting recording to work.

At the very very end of your startRecording() function, you need to add one important line of code:

```js
recorder.start();
```

Yep! We actually have to, you know, start the object recording. :)

We’re eventually going to create a button that starts and stops recording, similar to how we created our submit button, but until then, let’s create a function that, upon being called, would handle it.

Let’s call the function toggle(), and also initialize a variable before it called **is_recording**, which will be true when we’re, well, recording, and false when we’re not.

```js
var is_recording = false;
function toggle(){

}
```

One method we need to know before we start is:

`recorder.stop();`
> this stops the recorder, which will run all of our code after recorder.onstop

`element.innerHTML = "";`
> this sets the “text” inside of our HTML element, like the text we put inside of a button. We’re gonna use this to change the toggle button text so it says “stop recording” when we’re currently recording, and “start recording” when we’re not

<details>
<summary>Haha! You thought you got away from the pesky dropdowns, didn’t you? Well, you didn’t. Here’s a challenge for you: can you use if-statements, our variable is_recording, the startRecording() function we created, the .innerHTML method, and the recorder.stop() method to fill in our toggle() method.</summary>


Answer:

```js
function toggle() {
  is_recording = !is_recording; 
  if(is_recording){
    recording_toggle.innerHTML = "Stop Recording";
    startRecording(); 
  } else {
    recording_toggle.innerHTML = "Start Recording";
    recorder.stop();
  }
}
```


</details>

Yay! Now all we have to do is create a toggle button, and call toggle() when it’s clicked.

<details>
<summary>Remember how we did this with the submit button? Try that on your own!</summary>


Answer: `<button id="record" onclick="toggle()">Start recording</button>`

</details>

Now, let’s reference it in our main.js file like we do all our other buttons:

```js
const recording_toggle = document.getElementById('record');
```

Congrats!! You’ve added a feature to record your beautiful music and art! Check out what my website looks like:

<video src="https://cdn.hackclub.com/019d2aad-0938-74c2-a428-281b9179e471/recording.mp4" width="100%" controls></video>

Here’s your challenge (don’t worry, this one’s all fun and games, no work):

***Go record some awesome art, and keep it on your computer, so you can add it to the Oscillart gallery when you submit your project!!***

## Part 7: Styling and Shipping

<br />

### Table of Contents:
Let’s do a quick rundown on what we’re gonna do in this section. We are going to:

1. Go through some style choices, and how to make your project unique
2. Centering your divs, changing fonts, adding a colorful background
3. Go through how to submit your project on the form to earn artifacts

<br />

### Section 1: fancy schmancy

I am so proud of you, acolyte. You are AL. MOST. THERE! Now that you have most of the requirements for your app, we’ve approached the super fun part, with **very little instruction from me: design**.

Your app needs to **be your own.** I’m gonna go through how to:
1. Make the content on your app centered
2. Add a title and change fonts and colors

First, we’re going to center all of our elements by changing CSS on our container div - remember that from Part 1? All of your elements (canvas, buttons, inputs, etc.) should be inside that div:

```
<div id=”container”>
… //all of your HTML elements!!
</div>
```

To line them up, go into your styles.css file, and a section to edit the container div (which has an ID of container).

<details>
<summary>Go into styles.css. How did we add CSS to an HTML element based on an ID? Do the same thing for the container div!</summary>

Answer: 

```
#container {

}
```

</details>

<br />

Now, inside of that section, we’re going to use the following methods:

`display: flex;`
> this sets up the div using CSS’s flex framework. It’s a layout module for arranging things in columns or grids.

`height: 100vh;`
> sets the height of the div to 100% of the screen height

`justify-content: center;`
> centers objects horizontally

`align-items: center;`
> centers objects vertically

`text-align: center;`
> makes all of the text inside the div centered

`flex-direction: column;`
> aligns all the objects in the div in one column, instead of one row

`gap: 10px;`
>puts a gap in between all of our elements so they’re not squished together

I’m not going to give you the exact CSS code to use here… think of this as a challenge to use the methods I’ve given you and play around. Learn the Hack Club way: by figuring it out.

Next, we’re going to add a title for our app and change its font and color to something cool. First, add the title in HTML, inside of our container div (so it gets centered). You can add a heading using the `<h1></h1>` tag, putting the title text inside.

To refer to an entire type of element in CSS, not just the ID or class, you’ll just add the element's name in styles.css, and then {} with your style code inside.

The styles you might want to use use here: 

`color: blue;`
> this sets text color to whatever you want it to be. You can use a hex code, rgb(), or a common color string like “red”, “blue”, etc.

`font-family: Arial, Helvetica, sans-serif;`
> use this to choose fonts for elements on your site. To figure out what fonts come automatic with your browser, check here. You can also choose general font-types such as sans-serif, serif, monospace, etc

I used all of the methods above in my stylesheet to customize my site. Here’s my end result!

![oscillart demo picture](https://cdn.hackclub.com/01a29052-15bc-71c0-b259-c7787701337b/rescue)

Now that I’ve gone through my suggestions, here are some ideas on what you could customize on your own. W3Schools is my favorite site for finding CSS inspiration. Go off and explore!
- Background images
- Canvas background colors
- Types of text/headings

<br />

### Section 2: time to ship!

![dancing-orpheus-gif](https://cdn.hackclub.com/01a29052-22c9-7547-ae68-ae5644fce607/rescue)

🎉🥳 ***WHOOP WHOOP WHOOP PARTY TIME PARTY PARTY TIME*** 🥳🎉

(full credit to @msw for the gif)

You’ve done it! You’ve made an amazing web app, customized it, and now you’re about to ship it! If you’re new to Hack Club, **shipping is a term for when you don’t just code a project, but you publish it on the internet for all the world to see!**

In addition, if you’re completing this project for the Athena awards, by shipping this project, you’ll earn **artifacts** (which you can redeem for laptops, iPads, etc…) not to mention hours towards your certificate and flight to NYC 🛩️🏙️

We’re going to publish our sites to a URL using **GitHub Pages**. To do so, follow these steps:

![instructions #1](https://cdn.hackclub.com/01a29052-2b87-7dec-8ad1-25fe636e7da6/rescue)

1. Go to your GitHub repository

![instructions #2](https://cdn.hackclub.com/01a29052-3424-7edd-84c0-c198e2bc86af/rescue)

2. Go to Settings

![instructions #3](https://cdn.hackclub.com/01a29052-3d6d-750d-91b5-7b7d8e3d13bd/rescue)

3. On the left menu bar, click on Pages

![instructions #4](https://cdn.hackclub.com/01a29052-485f-7d62-b303-b59fc91c8edc/rescue)

4. Under Build and Deployment, then under Branch, click on None and in the dropdown, select Main

![instructions #5](https://cdn.hackclub.com/01a29052-51ab-7151-8899-52cf0dc0a692/rescue)

5. Refresh the page, then click the URL after “Your site is live at…” at the top

6. Congrats! You have successfully shipped your very-own web app!!

<br />

### Section 3: Pick Me. Choose Me. ReadMe.

Remember that pesky README file we created when we initialized our repository? Now's our time to use it!

Go back to your GitHub repository, and click on the file README.md.

![readme file](https://cdn.hackclub.com/01a29052-5b97-7804-8fee-00df4592afdc/rescue)

Inside it, include some info about your project! README's are written in Markdown, so you can include plain text here, but if you want some extra features (like headers, bolding text, links, etc.) check out this [link](https://www.markdownguide.org/). Here are some ideas to get started:

1. a creative title for your project
2. how long it took you to create the project
3. what languages/tools you used to create your project
4. how a user should use your web app
5. contact information in case someone has questions about your project
6. why this project interested you
7. specific features that you want to highlight

Then, when you're done, don't forget to click the green "Commit Changes" button in the top righthand corner!

![readme file open](https://cdn.hackclub.com/01a29052-6279-737d-9de4-5577775276dc/rescue)

<br />

### Section 4: Athena Awards

If you have done this project as on the Athena Awards guided track, go to [oscillart.athena.hackclub.com](https://oscillart.athena.hackclub.com/) to find the form to submit your project for artifacts!

<br />
