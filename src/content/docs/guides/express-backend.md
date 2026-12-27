---
title: "Build a backend with Express"
description: "Learn how a server answers requests, run your first Node.js server and put it online."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://express.athena.hackclub.com/home"
topics: [Web]
languages: ["JavaScript"]
difficulty: beginner
time: "1 hour"
finish: false
imported: true
---

## How a backend works

### Here's a break down on how the home\_page/demo/api works. Checkout the full code [here](https://github.com/hackclub/express)!

Let's explore together the backend of this app. _In this particular case, something we're gonna break down what we call an API._

  

This app uses the [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) which defines how network requests(GET,PUT, POST, DELETE) are handled by an application.

While you go through this demo, we highly encourage you to open your console (f12) and go to the network tab:3

![network tab gif](https://cdn.hackclub.com/01a29d45-9941-719e-adc0-69d08b3ff2d9/networktab.gif)  

### 1. The frontend side is just a simple html form:

(srry it doesn't display great on mobile)

```
// home.html

<form id="message-form">
  <label for="nickname">Nickname:</label><br/>
  <input required type="text" id="nickname" name="nickname" placeholder="Your nickname" maxlength="50">

  <label for="message">Send a message to other space explorers viewing this page</label><br/>
  <textarea placeholder="Your message" maxlength="256" id="message" cols="30" required></textarea><br/>

  <button id="send-button" type="submit">
    <img src="/public/click.gif" alt="Send">
  </button>
</form>
```

  

Write you message here  

  
  

### 2. This form is connected with the backend through a simple script:

```
//script.js

[....] the rest of the code

fetch('/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message, nickname }),
})
.then(response => response.json())
.then(() => {
  loadMessages();
  messageInput.value = '';
})
.catch(error => {
  console.error('Error submitting message:', error);
});
```

This script is executed when the form is submitted. It makes a **POST** request to the backend **/messages** endpoint

  

### 3. The backend & the /message endpoint.

```
// app.js

const app = express(); // initializing an app with express

[....] the rest of the code

// Add a new message
app.post('/messages', async (req, res) => {
    let { message, nickname } = req.body;

    if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Invalid message' });
    }

    // Default nickname to "Untitled" if missing or not a string
    if (!nickname || typeof nickname !== 'string' || nickname.trim() === '') {
        nickname = 'Untitled';
    }

    try {
        const data = await loadMessages();
        const messages = data.messages || [];

        // Ensure no more than 5 messages
        if (messages.length >= 5) {
            messages.shift(); // Remove the oldest message
        }

        // Add new message object
        messages.push({ nickname, message });

        await saveMessages(messages);
        res.json({ messages });
    } catch (err) {
        console.error('Error adding message:', err);
        res.status(500).json({ error: 'Error adding message' });
    }
});
```

In this code, when making a **POST** request to the **/messages** endpoint the `'app.post'` method (fancy word for built in function) is called and saves the message in a json file.

  

### 4. Here is what the _.json_ file looks like!

```
// messages.json

{
    "messages": [
      {
        "nickname": "mynickname",
        "message": "my gr8 message"
      }
    ]
  }
```

  
  

### 5. Finally, a GET request is made on the /messages endpoint, which returns the messages contained in our .json file!

```
// script.js

[...] the rest of your code

// The function that loads messages 
function loadMessages(){
    fetch('/messages',
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    })
}

// calling the function when the page loads
loadMessages()

---------

// app.js

[...] the rest of your code

// Get all messages
app.get('/messages', async (req, res) => {
    try {
        const data = await loadMessages();
        res.json(data);
    } catch (err) {
        console.error('Error reading messages:', err);
        res.status(500).json({ error: 'Error reading messages' });
    }
});
```

Click to make a **GET** request is made to the **/messages endoint** our backend (aka API) sends all the saved messages back.

  
  

### Messages

i dare you to press the GET request button :3

  
  

### Don't know what to build or the concept of backend is still blurry for you? Here are some examples/use cases!

-   Weather app where people leave commenst on how they are feeling! The backend will use this [free weather API](https://www.weatherapi.com/) and save comments and usernames!
-   A calendar app to share events happening in you area. People can use the backend to update and add their own events!
-   A shopping list app that you can easily update with what you're craving! MAke a frontend that makes a GET request and renders it!
-   A slackbot that sends you a message everyday! You can change the message the slack bot send you using a UI or directly through a POST request!
-   An application for you grand parents to post some family pictures to! Bonus points if you add an auto translate feature!!

  
  

Don't like any of these? Write down three ideas of your own and start on one!

  
  

That's it! you should definitely send a message in the [#athena-award](https://hackclub.slack.com/archives/C06T17NQB0B) channel if you have questions OR check out the [resources](https://github.com/hackclub/express) page for additional details :3

## Start your first server

Not everyone has access to a developer environment so we recommend that you use [Github codespaces](https://github.com/features/codespaces)!

_A codespace is an online IDE (Integrated development environment) where you can write and execute code!_

  

First off, if you don't have a Github account, checkout [Tribute](https://tribute.athena.hackclub.com)!

  

To start using Node.js in a codespace, navigate to [this repo](https://github.com/hackclub/express_node_template) and follow the instructions in the readMe.

Once you've done that, you should have a 'codespace' that looks like this:

![The project open in a GitHub codespace](https://cdn.hackclub.com/01a29d45-9a09-76b1-83d2-b45c79045bf5/codespace.png)

Once you are there, navigate to the terminal and run the following command:

```
node server.js
```

You should see a blank Hello World! appear!

![A terminal that says Server is running on http://localhost:3000](https://cdn.hackclub.com/01a29d45-9aa9-71fa-b394-01a1341c8c27/terminal.gif)

Congrats! You're now a backend developer!

  
  

### Here is some more information you probably should know!

-   To stop you node application, press ctrl+c in the terminal!
-   Changes made to your code will only reflect if you stop and start is again!
-   That's annoying and takes time, so consider adding [nodemon](https://www.npmjs.com/package/nodemon) to your code! p.s this will probably be your first npm package install!!
-   NPM stands for _Node Package Manager_, its like a plugin library for javascript!
-   Some people prefer [Yarn](https://yarnpkg.com/) to [NPM](https://www.npmjs.com/), to each is their own!
-   If you write `ls` in the terminal you will see all your files in the folder!

## More to know

### Info, Requirements, Prizes

### Requirements

1.  Build a CRUD app using Node.js and Express. Users should be able to **create, read, update, and delete content = CRUD.**
  
3.  **Your app must relate to the word “express”—your voice; your style and aesthetic; the experiences that you would like to share; something you want to say to the world <3**
  
5.  You must use the [HackaTime](https://hackatime.hackclub.com) extension for time tracking, share your experience building this app in the [#athena-award](https://hackclub.slack.com/archives/C06T17NQB0B) channel.

  
  

### Who?

This YSWS is for participants of the [Athena Award](https://athena.award.hackclub.com). It’s a great beginner project if you're looking to start learning backend development.

  
  

### What is Backend Development?

Backend development refers to coding the _server-side_ of an application. In contrast, frontend development focuses on the _client-side_, which users interact with directly in their browsers.

Wrtiting backend code allows you to do stuff with databases, run websites and all those fun things!

  
  

### What?

For this YSWS, you're going to build a backend (CRUD) application using [Node.js](https://nodejs.org/en) and [Express](https://expressjs.com/) that fits the theme "express"— to communicate clearly, operating at high speed, a programing API, to squeeze out a scent

  
  

### Prizes

You earn artifacts that will go towards the Athena Award and some stickers (possibly a space themed one):3

## Put it online

### Here is how to deploy your node app using railway (it's free)

1.  Create an account for railway app using your github
2.  Go to [the railway app](https://railway.com/)
3.  Click 'Deploy a new project'
4.  Select the Node.js app you want to deploy
5.  Wait for the deployement flow to be done
6.  Navigate to the settings section
7.  Find the networking tab
8.  Click generate a domain
9.  Poof! You've got a backend in production!
10.  Now you have a link that will be your deployement link that you'll share with us when u submit!
11.  p.s you may need to setup custom build commands in the settings tabs. For example if you use `node server.js` to launch your app, you'll need to double check that this command is used!

## Resources

### Technical Guide and Resources

### What is CRUD?

CRUD stands for:

-   **Create**
-   **Read**
-   **Update**
-   **Delete**

For example, when you send a message in Slack, it _creates_ a message that others can _read_. You can later _edit_ or _delete_ it. In a TODO app, you _create_ tasks, _read_ them, _update_ them as done, or _delete_ them.

  
  

### What is Node.js?

Node.js is a tool that lets you write backend code using JavaScript. Normally, JavaScript runs only in browsers. But Node.js allows it to run on your computer or server.

Some of the things you can do with Node.js:

-   Store data and send it to the frontend
-   Talk to other services (like Slack bots)
-   Build APIs

Think of Node.js as the engine that powers your backend with JavaScript.

  
  

### What is Express?

Express is a helper library built on top of Node.js that makes it much easier to build web servers and APIs. If Node.js is like a car engine, Express adds the steering wheel, pedals, and doors so you can drive it.

With Express, you can do things like:

-   “When someone visits /profile, show their info.”
-   “When a user submits a form, save the data.”
-   “When someone accesses /home, return the homepage.”

Example code using Express:

```
const express = require('express');  
const app = express();    

app.get('/hello_world', (req, res) => {
    res.send('Hello, world!');
})
```

### What is an API?

API stands for _Application Programming Interface_. an API defines how data/information is exchanged between different parts of a program—or even between different programs.

For this YSWS, you'll use the _Fetch API_ to send requests like GET, POST, PUT, and DELETE from the frontend to your backend server.

It might seem tricky at first, but by the end, you'll understand how it all connects!

  
  

### How do I deploy my application?

There are many ways you can deploy a node application. One of these ways is through selfhosting, but you'll probably learn more about that later! for now, we recommend using [railway app (free)!](https://alphasec.io/how-to-deploy-a-nodejs-app-on-railway/)

  
  

### Where can I find more information?

-   [MDN: Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
-   [MDN: HTTP Guide](https://developer.mozilla.org/en-US/docs/Web/HTTP)
-   [MDN: Express + Node.js](https://developer.mozilla.org/en-US/docs/Learn/Server-side/Express_Nodejs)
-   [Fetch request types](https://medium.com/@9cv9official/what-are-get-post-put-patch-delete-a-walkthrough-with-javascripts-fetch-api-17be31755d28)
-   [Fetch API tutorial (GitHub)](https://github.com/dalisc/fetch-api-tutorial)
-   [FreeCodeCamp: Backend Developer Overview](https://www.freecodecamp.org/news/back-end-developer/)
-   [Your First Backend with Node.js](https://medium.com/@ibrahimhz/creating-your-first-backend-with-node-js-step-by-step-guide-892769af4cb0)
-   [Using Express.js with Vercel](https://vercel.com/guides/using-express-with-vercel)
-   [How to Deploy a Node.js App on Railway](https://alphasec.io/how-to-deploy-a-nodejs-app-on-railway/)
