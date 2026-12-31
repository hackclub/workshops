---
title: "API Canvas"
description: "Make a web API that wreaks havoc on your website."
type: workshop
authors:
  - { name: "MatthewStanciu", github: "MatthewStanciu" }
source: "https://workshops.hackclub.com/api_canvas/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "JSON"]
difficulty: intermediate
time: "1 hour"
imported: true
last_checked: 2026-12-30
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-c465-761e-a6e7-85b0a6a71b1a/api-canvas.png"
---
![15-second gif of a simple website being changed beyond recognition](https://cdn.hackclub.com/01a29d45-c954-7569-869a-782de5b15ded/hc-api-workshop-demo.gif)

You know the scenes in those home renovation reality shows where they knock down all the walls and gut the house, and they're having so much fun, and you think "wow that looks so fun I wish I could do that"? Well it turns out you can do the same thing to a website! And it feels just as cathartic!

In this workshop, we're going to learn about web APIs—specifically, how they work, and how to write one that allows anyone to wreak havoc on your website. Ready to get started?

# What's a web API?

![Drawing of a robot that says it will accept hello and changecolor api endpoints](https://cdn.hackclub.com/01a29d45-cb99-7f80-8d11-23f32aee8478/image_from_ios.jpg)

Imagine a robot. The robot is programmed to do a few certain tasks, but only when it receives the signal to do so. The robot has multiple triggers on its body that run each specific action, and it's constantly listening for when those triggers are hit.

![The robot receives the hello endpoint, and says hello](https://cdn.hackclub.com/01a29d45-ce39-7b30-8d95-a806775f4106/image_from_ios.jpg)

The triggers can be as simple as a button that does one set task every time you push it, or it could be a dropbox that only triggers the action if the necessary items are deposited in the dropbox.

![The robot hears changecolor with the parameter coral, and its color changes to color](https://cdn.hackclub.com/01a29d45-ce97-7d29-8813-83d05662e719/img_0509.jpg)

In reality, the "robot" is a server connected to the internet, and the triggers, known as **API endpoints**, are points on the server that are triggered by **HTTP requests** that are sent over the internet.

If this doesn't quite make sense to you right now, don't worry about it—you'll see all of this in action when you start building your own API!

# Getting started

Start with an empty project: [Set up a Node.js project](/docs/place-to-code/#nodejs), in your browser or on your own computer. Then add the two packages we'll use, by running this in the terminal:

```sh
npm install express socket.io
```

Now make the website you're about to wreak havoc on. It needs two folders, `views` and `public`, with these files in them:

```html title="views/index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>API canvas</title>
    <link rel="stylesheet" href="/style.css" />
    <script src="/socket.io/socket.io.js"></script>
  </head>
  <body>
    <h1>My website</h1>
    <p>What a nice, quiet website. It would be a shame if something happened to it.</p>
    <script src="/emojis.js"></script>
    <script src="/script.js"></script>
  </body>
</html>
```

```css title="public/style.css"
body {
  text-align: center;
  font-family: sans-serif;
  overflow: hidden;
}

h1 {
  color: #338eda;
}

.emoji {
  position: fixed;
  top: -60px;
  font-size: 40px;
  animation: fall 4s linear forwards;
}

@keyframes fall {
  to {
    transform: translateY(calc(100vh + 120px)) rotate(360deg);
  }
}
```

```js title="public/emojis.js"
const emojis = ['🎉', '🦕', '🌈', '🍕', '✨']

function makeItRain() {
  for (let i = 0; i < 60; i++) {
    const emoji = document.createElement('div')
    emoji.className = 'emoji'
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)]
    emoji.style.left = Math.random() * 100 + 'vw'
    emoji.style.animationDelay = Math.random() * 3 + 's'
    emoji.addEventListener('animationend', () => emoji.remove())
    document.body.append(emoji)
  }
}
```

Add an empty file called `public/script.js` too. That's where your own code goes later.

## Starting a webserver with Express

Express is a very powerful JavaScript framework that allows you to easily create webservers and API endpoints. Let's set up a webserver using Express.

Start by importing Express. In the `index.js` file, type:

```js
const express = require('express')
const app = express()
```

Next, let's create and start an http server.

```js
const express = require('express')
const app = express()
const http = require('http').Server(app)

http.listen(3000)
```

In the terminal, run `node index.js`. The server starts up. If you open `http://localhost:3000` in your browser, though, all it says is `Cannot GET /`. There's nothing to show yet!

## Serving HTML

Between `const http` and `http.listen`, add the following.

```js
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html')
})
```

Restart the server: press <kbd>Ctrl</kbd>+<kbd>C</kbd> in the terminal to stop it, and run `node index.js` again. Then reload the page. You'll do this after every change to `index.js`.

![A website with some HTML now loads](https://cdn.hackclub.com/01a29d45-d2cd-710c-b8b0-253a264af083/screen_shot_2020-09-29_at_4.23.24_pm.png)

You should see that some HTML loads. So, what is the code that you just typed, and why does it make a website appear?

![The sidebar contains a folder called views, with an html file, and public, with a css file and a javascript file](https://cdn.hackclub.com/01a29d45-d382-7bdb-8c46-db13f346cba6/screen_shot_2020-09-29_at_4.27.54_pm.png)

If you take a look at your sidebar, you'll see that your project contains a folder called `views`, which contains an HTML file; and a folder called `public`, which contains a CSS file, a JavaScript file called `script.js`, and another JavaScript file called `emojis.js`. This is the way Express apps are commonly set up: HTML files are served from a `views` folder, and other files are served from a `public` folder.

Here's where things get a little bit confusing: while all of these files look like they're in the same place, they're actually running in different places at different times. All of the code in `index.js` runs on a server, while all of the code in the files in `views` and `public` run in your browser. It may look like we're making a website here, but we're actually making a web app running on a server that loads a website. When you visit the website where your server is hosted, your web browser sends a web request to the server, and in response the server sends back HTML and CSS that your browser loads.

This is a difficult concept to wrap your head around initially, so if you don't understand, _you're not alone._ The short version: `index.js` runs on the server, everything in `views` and `public` runs in the browser. Keep that in mind, because the rest builds on it.

## Serving CSS and JavaScript

So far, we wrote some code that serves the `index.html` file in the `views` folder. Loading the CSS and other content in the `public` folder is even easier.

Just after the line where you import `http` but before the line that starts with `app.get('/')`, add:

```js
app.use(express.static('public'))
```

![CSS now loads in](https://cdn.hackclub.com/01a29d45-d3f1-7b39-837e-7b6bfa0c5b74/screen_shot_2020-09-29_at_4.54.18_pm.png)

If you restart the server and reload the page, you should notice that the heading is blue and the text is centered. Good news! The CSS loaded in, and any code we write in the client-side `script.js` file will take effect.

# Building an API

Woohoo!!! That was a lot of confusing work, but now we've got our Express server up and running, and our website is being loaded by the browser, which means we're officially ready to start building our API!

## Some more background info

First, a little more background info on how APIs work:

There are 9 types of HTTP requests. If you're curious, you can [see a list of them](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods), but we're not going to be using all 9. The most common HTTP requests are `GET`, `POST`, `PUT`, AND `PATCH`. The 2 most common HTTP requests by far, and the only ones we're going to use in this workshop, are `GET` and `POST`.

- `GET` is used to "get"—view, download, etc—some data without changing it
- `POST` is used to submit new data

Try using an API yourself! Visit [api.adviceslip.com/advice](https://api.adviceslip.com/advice) in your browser and keep refreshing your browser. You should see some random data from the server being sent back to you every time you refresh.

The server that powers this API is hosted on `api.adviceslip.com`. When you visit `api.adviceslip.com/advice`, your browser is sending a `GET` request to its `advice` endpoint. When this endpoint is hit, it runs code that gets a random piece of advice and sends it back to your browser. Cool, right?

## Writing your first API endpoint

Let's write your first API endpoint. Head back over to the `index.js` file. Between the line that starts with `app.use` and the line that starts with `app.get`, add:

```js
app.get('/hello', (req, res) => {
  res.status(200).send('Hi there!')
})
```

HTTP requests must return a **status code**. `200` means `OK`. But there are a _lot_. [Learn more about status codes if you're interested!](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)

Stop and restart your server. Then open a new tab and go to `http://localhost:3000/hello`.

![A website that's entirely blank except for a Hi there, at the api endpoint you just wrote](https://cdn.hackclub.com/01a29d45-d596-77b5-be11-df4081612af6/screen_shot_2020-09-29_at_5.25.21_pm.png)

If you see a website that's entirely blank except for the words `Hi there!`, then congratulations! You've just successfully written your first API endpoint! 🎉🎉🎉

## Making it rain (emojis)

Let's write an API endpoint that actually changes some content on your browser.

There's a problem, though. Remember how I said that the code in `index.js` runs on the server and everything else runs in the browser? Changing content that's loaded in your browser needs to be done _client-side_—but we won't know to make our changes client-side unless we receive an HTTP request on the _server-side_, and right now there's no way for the server and the client to communicate.

We need to open a line of communication between the server and the client. Luckily, an awesome library called `socket.io` does just that.

This workshop won't be diving deep into how websockets work—that's for a whole other workshop!—but basically, websockets open a wormhole between the server and the client, making it easy to quickly send data between them.

Start by importing `socket.io`. Replace the first three lines of `index.js` with these four.

```js
const express = require('express')
const app = express()
const http = require('http').Server(app)
const io = require('socket.io')(http)
```

Then, under the function that starts with `app.get('/hello')`, add:

```js
app.get('/emojis', (req, res) => {
  io.emit('emojis')
  res.status(200).send('Emojis are raining!')
})
```

Next, open the `public` folder and navigate to the `script.js` file inside of it. Once you open the file, type:

```js
let socket = io()
```

_FYI: in order for socket.io to work, you also have to import the library on the client side, but we've skipped that step for this workshop. If you check out your `index.html` file, you should see socket.io imported near the beginning._

Then, under what you just wrote in `script.js`, add:

```js
socket.on('emojis', () => {
  makeItRain()
})
```

`makeItRain()` is a function inside `emojis.js` that makes emojis fall on your screen.

Let's see it in action! Restart your server and reload the page. Then, in a new tab, visit `http://localhost:3000/emojis`.

After you do that, go back to the first tab. You should see it raining emojis now!

![script code with emojis raining in the website preview](https://cdn.hackclub.com/01a29d45-d65d-77a7-9057-38a5eedd8fdd/screen_shot_2020-09-29_at_5.58.28_pm.png)

## Changing the background color (& accepting POST requests)

Let's add one more API endpoint that changes the background color.

Head back over to the `index.js` file. After the last endpoint that you wrote, add:

```js
app.post('/background', (req, res) => {})
```

Because we're going to send a POST request to this endpoint, we'll need to provide data, and we'll need a way to be able to extract and use that data. Express can do that for us.

Just under the line that starts with `app.use`, add:

```js
app.use(express.json())
```

Without this, the server would receive the POST request, but it wouldn't be able to see any of the data.

Replace that empty endpoint with:

```js
app.post('/background', (req, res) => {
  io.emit('background', {
    color: req.body.color
  })
  res.type('text').send('Background color changed to ' + req.body.color)
})
```

Finally, let's write the client-side code that changes the background color. Navigate to `script.js` in the `public` folder. At the end of the file, add:

```js
socket.on('background', (data) => {
  document.body.style.backgroundColor = data.color
})
```

Restart your server, and reload the page.

We've been hitting our API endpoints from our browser so far because the browser easily sends GET requests. But in order to hit this endpoint, we'll need something that can send POST requests too.

Every browser has one built in: the console. Open your page, press <kbd>F12</kbd> (<kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>I</kbd> on a Mac), choose **Console**, and paste this in:

```js
fetch('/background', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ color: '#f34569' })
})
```

Press <kbd>Enter</kbd>, and you should notice that the background of your website is a pinkish color!

![Website with a pink background](https://cdn.hackclub.com/01a29d45-d88f-71da-b5b7-5ae0ba1955ad/screen_shot_2020-09-29_at_6.53.11_pm.png)

_Try some other colors! Google "random html color" and swap the "color" value out._

Something doesn't work? Compare your files with these.

<details>
<summary>The whole index.js</summary>

```js
const express = require('express')
const app = express()
const http = require('http').Server(app)
const io = require('socket.io')(http)

app.use(express.static('public'))
app.use(express.json())

app.get('/hello', (req, res) => {
  res.status(200).send('Hi there!')
})

app.get('/emojis', (req, res) => {
  io.emit('emojis')
  res.status(200).send('Emojis are raining!')
})

app.post('/background', (req, res) => {
  io.emit('background', {
    color: req.body.color
  })
  res.type('text').send('Background color changed to ' + req.body.color)
})

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html')
})

http.listen(3000)
```

</details>

<details>
<summary>The whole public/script.js</summary>

```js
let socket = io()

socket.on('emojis', () => {
  makeItRain()
})

socket.on('background', (data) => {
  document.body.style.backgroundColor = data.color
})
```

</details>

# Next Steps

This is a great start! But your website is still in one piece! It's up to you to figure that out, and make this entirely your own!

Write your own unique API endpoints that do crazy things: flip the page, make the heading grow, swap the text for something silly. When you're done, your website should look totally different than how it looks right now.

Ready? Go!
