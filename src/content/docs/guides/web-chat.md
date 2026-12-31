---
title: "Web Chat"
description: "Make a personal chat server for you and your friends with WebSockets and Deno."
type: workshop
authors:
  - { name: "khrj", github: "khrj" }
source: "https://workshops.hackclub.com/web_chat/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript", "HTML", "CSS"]
difficulty: intermediate
time: "2 hours"
thumbnail: "https://cdn.hackclub.com/01a29d4e-6e91-7227-a4a1-9434e4be4b1b/2cover.png"
imported: true
last_checked: 2026-12-30
changed: improved
---

Today, most of us use tons of messaging apps. Whether it's Slack, WhatsApp, Discord or Signal, different friend circles will use different apps.

What if we create our *own chat*?!  
Today, we'll be creating a web chat using [WebSockets](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) and [Deno](https://deno.land/) (If you've previously used Node.js, check out [this talk](https://www.youtube.com/watch?v=M3BM9TB-8yA) on Deno)

Here's the [original code](https://github.com/khrj/hackclub-workshops/tree/main/showcase/DenoWebsocketChat). It was written for a very old version of Deno, so its server looks different from the one we'll make.

If you get stuck anywhere in this workshop, feel free to ask me questions! I'm @KhushrajRathod on the [Hack Club Slack](https://hackclub.com/slack/).

## Prerequisites

You must either:

- Know the basics of Javascript, HTML, and CSS  
OR
- Know how to Google  
OR
- Be willing to learn how to Google (This is not a joke, learning how to use google to get what you want fast is essential while coding. Check out this [workshop](/guides/personal-website/) to make a personal website and level up your google-fu!)

## Part 1: Preparing your environment
### Preparing Deno

1. [Install Deno](https://docs.deno.com/runtime/getting_started/installation/) on your own computer.
2. Make a folder for your chat, and open it in your code editor. If you don't have one yet, get [VS Code](https://code.visualstudio.com).
3. Create a file called `index.ts`. This will be your server.
4. Create a new file called `index.html`. This is what everyone will see when they visit your website.

You just finished Part 1!!

![Minions cheering](https://cdn.hackclub.com/01a2b5ca-9696-700c-9656-bac242d0597f/0cheer.gif)

## Part 2: Preparing your website
### Thinking about the website layout

The first step to making any UI is to think about how it'll look. Get some paper to start prototyping (or open your digital image editor if you're into that)

- First, we'll need a huge square to contain everything - This is our webpage body

- We'll need two rectangles, one large and one small - The large one will contain the messages sent and received (the message log) and the smaller one will contain controls and a space to type your message.

- Inside our smaller rectangle, we'll need 3 things
  - A field to type the user's name
  - A field to type their message
  - A button so they can send their message

- We won't add stuff to the larger rectangle right now -- that'll happen when someone sends a message. Each message will show the sender's name with their text.

### Adding the HTML

The HTML is the structure of the webpage. We won't be going into too much detail in this section -- to learn more about HTML and CSS, check out [this workshop on making your first website](/guides/personal-website/). Add the following code to your HTML file

```html
<!DOCTYPE html>
<html>

<head></head>

<body>
    <div id="messageLog"></div>
    <div id="controls">
        <input id="name" placeholder="Your name">
        <textarea id="message" placeholder="Type your message here"></textarea>
        <button id="send">
            Send
        </button>
    </div>
</body>

</html>
```

I'll quickly explain this code:

- The biggest rectangle that contains all other rectangles we spoke about is the `<body>` tag
  - The message log (Large rectangle present on top) is `<div id="messageLog"></div>` 
  - The controls (Small rectangle below) is `<div id="controls">`
    - The `<input>` is for the user to input their name
    - The `<textarea>` (a multi-line `<input>`) is for the user to type their message
    - The `<button>` will allow the user to send their message

### Adding the CSS

- Create a new file called `styles.css` - CSS contained in this file will style our web page
- Add a `<link rel="stylesheet" href="styles.css"/>` inside `<head></head>`

```html
<!DOCTYPE html>
<html>

<head>
    <link rel="stylesheet" href="styles.css" />
</head>

<body>
    <div id="messageLog"></div>
    <div id="controls">
        <input id="name" placeholder="Your name">
        <textarea id="message" placeholder="Type your message here"></textarea>
        <button id="send">
            Send
        </button>
    </div>
</body>

</html>
```

- Add the following CSS to the `styles.css` file

```css
* {
    box-sizing: border-box;
    font-family: sans-serif;
    padding: 5px;
    margin: 0px;
    border: 0px;
}

b {
    padding: 0px;
}

body,
html {
    width: 100%;
    height: 100%;
}

#messageLog {
    width: 100%;
    height: 90%;
    overflow: auto;
}

#controls {
    width: 100%;
    height: 10%;
    display: grid;
    grid-template-columns: 2fr 7fr 1fr;
    grid-gap: 10px;
}

#name {
    height: 100%;
    width: 100%;
    border: 1px solid gray;
    border-radius: 5px;
    text-align: center;
    word-wrap: break-word;
}

#message {
    height: 100%;
    width: 100%;
    border: 1px solid gray;
    border-radius: 5px;
}

#send {
    height: 100%;
    width: 100%;
    border-radius: 5px;
}
```

Explanation:
  - Here, we're adding CSS to make our HTML look like our prototype
    - `<body>` is made to take up the full page
    - The message box takes up 90% of body's height
    - The controls take up 10% of body's height
    - `<div id="controls">` is a grid, where 
      - 2/10 of the space is taken up by the name
      - 7/10 of the space is taken up by the message box
      - 1/10 of the space is taken up by the button 


### Adding Javascript

- Create a new file called `frontend.js` - This will be the code that runs on someone's device when they visit your webpage
- Add a `<script src="frontend.js"></script>` just before body ends

<details>
    <summary> This is how the <code>index.html</code> file should look now: </summary>

```html
<!DOCTYPE html>
<html>

<head>
    <link rel="stylesheet" href="styles.css" />
</head>

<body>
    <div id="messageLog"></div>
    <div id="controls">
        <input id="name" placeholder="Your name">
        <textarea id="message" placeholder="Type your message here"></textarea>
        <button id="send">
            Send
        </button>
    </div>
    <script src="frontend.js"></script>
</body>

</html>
```

</details>

Congratulations on making it so far!

![Hermione, Ron and Seamus cheering](https://cdn.hackclub.com/01a2b496-a79e-7635-9494-28261ce55df7/1cheer2.gif)

## Programming the server (and frontend Javascript)

Let's get started with the server!

- Head over to the `index.ts` file and input the following code

```ts title="index.ts"
Deno.serve({ port: 8080 }, (req) => {
    return new Response("Server test")
})
```

Explanation:
  - We're creating a http server here so we can serve files and text
  - The function runs for every request (i.e. everytime someone navigates to the server) that is sent to the server, and what it returns is the reply

Run it from your terminal:

```sh
deno run --allow-net --allow-read index.ts
```

Deno programs can't do much unless you let them. This one is allowed to use the network and to read files. Open `http://localhost:8080` in your browser and you should see "Server test". Whenever you change `index.ts`, stop the server with <kbd>Ctrl</kbd>+<kbd>C</kbd> and run it again.

 Next, let's actually serve the frontend we made.

```ts title="index.ts"
Deno.serve({ port: 8080 }, (req) => {
    return serveFile(new URL(req.url).pathname)
})

async function serveFile(path: string) {
    try {
        if (path === "/" || path === "/index.html") {
            const data = await Deno.readTextFile("index.html")
            return new Response(data, { headers: { "Content-Type": "text/html" } })
        } else if (path === "/styles.css") {
            const data = await Deno.readTextFile("styles.css")
            return new Response(data, { headers: { "Content-Type": "text/css" } })
        } else if (path === "/frontend.js") {
            const data = await Deno.readTextFile("frontend.js")
            return new Response(data, { headers: { "Content-Type": "text/javascript" } })
        }
    } catch (error) {
        console.error(error)
    }

    return new Response("Not found", { status: 404 })
}
```

Here's what's happening here:

- By default, all requests go to "/", and we want to serve the index.html when the request goes to "/"
- We read the requested file and set the Content-Type headers so the browser knows what to do with the file (i.e. Run the javascript and use the css to style the HTML)
- If that file does not exist, we send a 404 error.

You should see the UI created earlier. Let's create a websocket that a webpage can connect to:

```ts title="index.ts"
Deno.serve({ port: 8080 }, (req) => {
    if (req.headers.get("upgrade") === "websocket") {
        const { socket, response } = Deno.upgradeWebSocket(req)
        return response
    }

    return serveFile(new URL(req.url).pathname)
})

// serveFile stays the same
```

Every time someone visits our page, we'll want to send index.html to them. However, trying to connect to a websocket also counts as a request. We can tell them apart by the `upgrade` header: a browser sends it when it wants to turn its request into a websocket. `Deno.upgradeWebSocket` does that, and gives us the `socket` to talk through and a `response` to send back. All other requests get a file. If you run the server and refresh now, you should see... no changes. This is because we haven't added any code to connect to our websocket in the frontend yet! 

Add the following code to `frontend.js`:

```js
let ws

document.addEventListener("DOMContentLoaded", _ => {
    ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}`)
    ws.onopen = function (event) {
        console.log("Socket connection is open")
        ws.send(JSON.stringify({
            type: "open",
            data: {}
        }))
    }

    ws.onmessage = function (event) {
        console.log("Message received")
        const msg = JSON.parse(event.data)
        console.log(msg.data)
    }
})
```

The address starts with `wss` (the secure one) if the page itself is secure, and with `ws` if it isn't, like on your own computer.

If you try to run the code you should see... no changes (again 😑). The socket connects to the server but the server doesn't do anything. Add the following line just before `return response` in `index.ts`:

```ts
handleWs(socket)
```

At the end of `index.ts`, add:

```ts
function handleWs(socket: WebSocket) {
    socket.onmessage = (event) => {
        let parsedEvent
        try {
            parsedEvent = JSON.parse(event.data)
        } catch {
            return
        }
        if (!parsedEvent) return
        if (parsedEvent.type === "open") {
            console.log("Connection established with a client.")
        }
    }
}
```

Explanation:
Every time someone connects to our websocket, we pass it to `handleWs`, which waits for messages. Here, we're listening for an event of type "open" (which we're sending from `frontend.js`). If you try running your code now, you should see "Connection established with a client." in your terminal 🎉🎉

Next, let's store connections to users and send a welcome message to them. We'll create a new array, i.e. a list (add it at the very top of `index.ts`):

```ts
let users: WebSocket[] = []
```

Everytime a user connects to the websocket, we want to store the connection in the array. Add this below ``console.log("Connection established with a client.")``:

```js
users.push(socket)
```

We also want to send them a message when they connect (add below `users.push(socket)`):

```ts
socket.send(JSON.stringify({
    type: "message",
    data: {
        name: "SERVER",
        message: "Hello, welcome to the webchat!"
    }
}))
```


<details>
    <summary> This is how your <code>index.ts</code> file should look now: </summary>

```ts title="index.ts"
let users: WebSocket[] = []

Deno.serve({ port: 8080 }, (req) => {
    if (req.headers.get("upgrade") === "websocket") {
        const { socket, response } = Deno.upgradeWebSocket(req)
        handleWs(socket)
        return response
    }

    return serveFile(new URL(req.url).pathname)
})

async function serveFile(path: string) {
    try {
        if (path === "/" || path === "/index.html") {
            const data = await Deno.readTextFile("index.html")
            return new Response(data, { headers: { "Content-Type": "text/html" } })
        } else if (path === "/styles.css") {
            const data = await Deno.readTextFile("styles.css")
            return new Response(data, { headers: { "Content-Type": "text/css" } })
        } else if (path === "/frontend.js") {
            const data = await Deno.readTextFile("frontend.js")
            return new Response(data, { headers: { "Content-Type": "text/javascript" } })
        }
    } catch (error) {
        console.error(error)
    }

    return new Response("Not found", { status: 404 })
}

function handleWs(socket: WebSocket) {
    socket.onmessage = (event) => {
        let parsedEvent
        try {
            parsedEvent = JSON.parse(event.data)
        } catch {
            return
        }
        if (!parsedEvent) return
        if (parsedEvent.type === "open") {
            console.log("Connection established with a client.")
            users.push(socket)

            socket.send(JSON.stringify({
                type: "message",
                data: {
                    name: "SERVER",
                    message: "Hello, welcome to the webchat!"
                }
            }))
        }
    }
}
```

</details>

We need references to the current message and name of the user in `frontend.js`. Add the following just after `document.addEventListener("DOMContentLoaded", _ => {`:

```js
const name = document.getElementById("name")
const message = document.getElementById("message")
```

After the `ws.onmessage` block in `frontend.js`, add a function to add messages received to the screen:

```js
function addMessages(message) {
    const line = document.createElement("p")
    const name = document.createElement("b")
    name.textContent = message.name
    line.append(name, ": " + message.message)
    document.getElementById("messageLog").append(line)
}
```

We use `textContent` and `append` because they treat everything as plain text. If we put messages into the page as HTML, anybody in the chat could send a message with a `<script>` or a picture in it and run their own code on everyone's screen.

Below the last line inside `ws.onmessage`, add:

```js
addMessages(msg.data)
```

<details>
    <summary> Here's how <code>frontend.js</code> should look now </summary>

```js
let ws

document.addEventListener("DOMContentLoaded", _ => {
    ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}`)

    const name = document.getElementById("name")
    const message = document.getElementById("message")

    ws.onopen = function (event) {
        console.log("Socket connection is open")
        ws.send(JSON.stringify({ type: "open", data: {} }))
    }

    ws.onmessage = function (event) {
        console.log("Message received")
        const msg = JSON.parse(event.data)
        console.log(msg.data)
        addMessages(msg.data)
    }

    function addMessages(message) {
        const line = document.createElement("p")
        const name = document.createElement("b")
        name.textContent = message.name
        line.append(name, ": " + message.message)
        document.getElementById("messageLog").append(line)
    }
})
```

</details>

If you run it now, you should see "SERVER: Hello, welcome to the webchat!". 

Great! But there's still one important feature to go. You can't send messages yet. In `frontend.js`, put `sendMessage` below `addMessages`, **inside** the `DOMContentLoaded` callback, just before the closing `})`. That way it can read `name` and `message`.

```js
function sendMessage() {
    if (ws.readyState !== WebSocket.OPEN) {
        alert("Chat is disconnected. Try refreshing the page.")
        return
    }
    if (name.value.trim() === "") {
        alert("Please enter your name")
    } else if (message.value.trim() === "") {
        alert("Please enter your message")
    } else {
        ws.send(JSON.stringify({
            type: "message",
            data: {
                name: name.value,
                message: message.value
            }
        }))
        message.value = ""
    }
}
```

Explanation: 
- After checking the connection, we make sure the user entered their name and message, i.e. their message is not empty or just spaces
- If both are not empty, then we send the message to the server.
- After sending the message, we clear the message textarea's value so the user can send their next message without having to remove the message manually -- Note that we don't clear the name.

We want to call this function when the user either
- Clicks on the send button
- Presses enter on the keyboard

Add the following listeners below `sendMessage`, still inside the same `DOMContentLoaded` callback.

```js
document.getElementById("send").addEventListener("click", sendMessage)
message.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && !event.isComposing) {
        event.preventDefault() // don't start a new line
        sendMessage()
    }
})
```

Next, we'll add some code to the server so that for each message it receives, it'll send it to all users present.

After

```js
if (parsedEvent.type === "open") {
  // ...
}
```

add the following: 

```ts
else if (parsedEvent.type === "message") {
    if (typeof parsedEvent.data?.name !== "string" ||
        typeof parsedEvent.data?.message !== "string") return
    users = users.filter(user => user.readyState === WebSocket.OPEN)
    for (const user of users) {
        user.send(JSON.stringify(parsedEvent))
    }
    console.log(`There ${users.length === 1 ? "is" : "are"} ${users.length} ${users.length === 1 ? "user" : "users"} online`)
}
```

Here's what `users.filter()` does:

- For every user (we stored the connection to each user in the array users, remember?), it will run some code. 
- Depending on what that code returns (either true or false), it will choose whether to keep the user in the list of users or to remove it

Here, we only keep the users whose connection is still open. If the user closed the tab/window, `readyState` has another value and the user is removed from the list. Then we send the message to everyone who's left.

---

<details>
<summary>The whole index.ts</summary>

```ts
let users: WebSocket[] = []

Deno.serve({ port: 8080 }, (req) => {
    if (req.headers.get("upgrade") === "websocket") {
        const { socket, response } = Deno.upgradeWebSocket(req)
        handleWs(socket)
        return response
    }

    return serveFile(new URL(req.url).pathname)
})

async function serveFile(path: string) {
    try {
        if (path === "/" || path === "/index.html") {
            const data = await Deno.readTextFile("index.html")
            return new Response(data, { headers: { "Content-Type": "text/html" } })
        } else if (path === "/styles.css") {
            const data = await Deno.readTextFile("styles.css")
            return new Response(data, { headers: { "Content-Type": "text/css" } })
        } else if (path === "/frontend.js") {
            const data = await Deno.readTextFile("frontend.js")
            return new Response(data, { headers: { "Content-Type": "text/javascript" } })
        }
    } catch (error) {
        console.error(error)
    }

    return new Response("Not found", { status: 404 })
}

function handleWs(socket: WebSocket) {
    socket.onmessage = (event) => {
        let parsedEvent
        try {
            parsedEvent = JSON.parse(event.data)
        } catch {
            return
        }
        if (!parsedEvent) return
        if (parsedEvent.type === "open") {
            console.log("Connection established with a client.")
            users.push(socket)

            socket.send(JSON.stringify({
                type: "message",
                data: {
                    name: "SERVER",
                    message: "Hello, welcome to the webchat!"
                }
            }))
        } else if (parsedEvent.type === "message") {
            if (typeof parsedEvent.data?.name !== "string" ||
                typeof parsedEvent.data?.message !== "string") return
            users = users.filter(user => user.readyState === WebSocket.OPEN)
            for (const user of users) {
                user.send(JSON.stringify(parsedEvent))
            }
            console.log(`There ${users.length === 1 ? "is" : "are"} ${users.length} ${users.length === 1 ? "user" : "users"} online`)
        }
    }
}
```

</details>

<details>
<summary>The whole frontend.js</summary>

```js
let ws

document.addEventListener("DOMContentLoaded", _ => {
    ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}`)

    const name = document.getElementById("name")
    const message = document.getElementById("message")

    ws.onopen = function (event) {
        console.log("Socket connection is open")
        ws.send(JSON.stringify({ type: "open", data: {} }))
    }

    ws.onmessage = function (event) {
        console.log("Message received")
        const msg = JSON.parse(event.data)
        console.log(msg.data)
        addMessages(msg.data)
    }

    function addMessages(message) {
        const line = document.createElement("p")
        const name = document.createElement("b")
        name.textContent = message.name
        line.append(name, ": " + message.message)
        document.getElementById("messageLog").append(line)
    }

    function sendMessage() {
        if (ws.readyState !== WebSocket.OPEN) {
            alert("Chat is disconnected. Try refreshing the page.")
            return
        }
        if (name.value.trim() === "") {
            alert("Please enter your name")
        } else if (message.value.trim() === "") {
            alert("Please enter your message")
        } else {
            ws.send(JSON.stringify({
                type: "message",
                data: {
                    name: name.value,
                    message: message.value
                }
            }))
            message.value = ""
        }
    }

    document.getElementById("send").addEventListener("click", sendMessage)
    message.addEventListener("keydown", function (event) {
        if (event.key === "Enter" && !event.isComposing) {
            event.preventDefault() // don't start a new line
            sendMessage()
        }
    })
})
```

</details>

Try running the code and sending the message. You should see your message show up in the chat. 

WE'VE DONE IT! Now let's test the app.

Open `http://localhost:8080` in multiple tabs.

Enter different names on separate tabs and send messages as if you're having a conversation.

CONGRATULATIONS ON MAKING IT! YOU'VE SUCCESSFULLY MADE A WEB CHAT.

Let's test the application with some friends! On a trusted Wi-Fi network, they can open `http://` followed by your computer's local IP address and `:8080` if your firewall allows it. Anyone who can reach the server can join and pick any name, so keep this version local.
 
![Dumbledore and Snape partying](https://cdn.hackclub.com/01a2b496-8fcc-7928-b0af-bfd5692ddf2d/3dumbledoreparty.gif)

## What's next?

We've managed to build a basic web chat, now let's build upon it and MAKE IT EXTREMELY USEFUL! This is for you to hack on, but here's some inspiration:

- [Web chat with server response automation](https://github.com/khrj/hackclub-workshops/tree/main/showcase/DenoWebsocketChat-AutomatedResponses) In this web chat, entering some messages will trigger responses from the server - Try "Hello", "Hi", "Bye", or "Creeper"

- [Web chat but clients spam randomly](https://github.com/khrj/hackclub-workshops/tree/main/showcase/DenoWebsocketChat-Spam) In this web chat...There's spam. Once you join, you automatically start spamming and have no control!

- [Web chat with authentication](https://github.com/khrj/hackclub-workshops/tree/main/showcase/DenoWebsocketChat-Auth) People using others' names to send messages? This web chat implements cookie-based authentication and allows you to use only your ID to sign in

## Cool Web Chats made by Hack clubbers

- [@faisalsayed10](https://github.com/khrj/hackclub-workshops/tree/main/showcase/DenoWebsocketChat-Fayd-Demo)
- [@aaryanporwal](https://github.com/khrj/hackclub-workshops/tree/main/showcase/DenoWebsocketChat-Aaryan-Demo)
