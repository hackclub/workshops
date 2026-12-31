---
title: "Kahoot Clone — Kuizzy"
description: "Make a Kahoot clone with SweetAlert, WebSockets, and Node.js."
type: workshop
authors:
  - { name: "khrj", github: "khrj" }
source: "https://workshops.hackclub.com/kuizzy/"
license: "CC BY-SA 4.0"
topics: [Web]
languages: ["JavaScript"]
difficulty: intermediate
time: "2-3 hours"
last_checked: 2026-12-30
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d3a0-7c4b-8b27-bb49ce9e19c4/kuizzy.png"
---

Love [Kahoot](https://kahoot.com/)? I do! Today we're making a Kahoot clone—Kuizzy—using :

- [SweetAlert](https://sweetalert.js.org/), a beautiful JS alert library which serves as a replacement for the default [JavaScript alert](https://developer.mozilla.org/en-US/docs/Web/API/Window/alert), 
- [Socket.io](https://socket.io/), a [WebSocket protocol](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) library which lets our webpage maintain a persistent connection with the server, 
- and [Node.js](https://nodejs.org/).

To try the [original Kuizzy demo](https://github.com/khrj/hackclub-workshops/tree/main/showcase/Kuizzy) locally, download that folder, run `npm install` and then `node app.js` in it, and open `http://localhost:3000`. The workshop below adds a host password. Start with the starter code in Part 2 to follow along.

If you get stuck anywhere in this workshop, I'm @KhushrajRathod -- feel free to ping me.

## Prerequisites

Difficulty: Moderate

This workshop requires a fairly good understanding of Node.js and JavaScript (Functions, Objects, Promises, EventEmitters). 
Although you should still be able to follow along even with no / little understanding, you might get confused throughout.

## Part 1: Preparing Node.js

Install Node.js on your own computer and get a code editor: [Set up a Node.js project](/docs/place-to-code/#nodejs) has the steps. Come back when you have both. The starter code is already a project, so you can skip `npm init`.

## Part 2: The Starter Code

We'll be focusing on JavaScript for this workshop, so I've already done the HTML and CSS for you.
Download the [starter code](https://github.com/khrj/hackclub-workshops/tree/main/showcase/Kuizzy-starter): open the [whole repository](https://github.com/khrj/hackclub-workshops), choose **Code > Download ZIP**, unzip it and open the `showcase/Kuizzy-starter` folder in your editor. Open a terminal in that folder and run `npm install socket.io@4`. That installs the dependencies and updates the starter to the version that provides `socket.data`.

If you take a look at the starter code, you'll see the following:

* `app.js` -- Your app's server (I'll be referring to this as "Server JavaScript" further in the workshop)
* a `public` directory, containing:
    - an `index.html` file -- This is what anyone will see when they visit your Kuizzy, at `http://localhost:3000`
    - a `styles.css` file -- Styles for the `index.html` above
    - an `index.js` file -- This is the JavaScript that'll run when someone joins your Kuizzy (I'll be referring to this as "Client JavaScript for `/`")
    - a `host` directory, containing:
        - an `index.html` file -- This is what you will see when hosting your Kuizzy at `http://localhost:3000/host`
        - a `styles.css` file -- Styles for your `/host` page
        - an `index.js` file -- JavaScript that'll run when you host your Kuizzy (I'll be referring to this as "Client JavaScript for `/host`")

## Part 3: Code


In your Server JavaScript file (from the previous section), enter:

``` js
const express = require('express')
const app = express()
const http = require('http').createServer(app)
const io = require('socket.io')(http)

const crypto = require('crypto')
const hostPassword = process.env.KUIZZY_HOST_PASSWORD
let hostSocketId = null

const events = require('events')
const timeUpEvent = new events.EventEmitter()
```

Explanation:

* First, we're importing [express](https://expressjs.com/), which lets us easily create a HTTP server in Node.js
* Next, we create an express instance and initialize the http server
* Following that we start socket.io which allows us to connect to our frontend using WebSockets
* After that we import the built in events and create a new EventEmitter which we'll use later

Set `KUIZZY_HOST_PASSWORD` as a server environment variable in a `.env` file on your own computer (one line next to `app.js`, like `KUIZZY_HOST_PASSWORD=your-long-password`, then run the server with `node --env-file=.env app.js`), or in your hosting provider's environment settings. Use a long, unique password and never put its value in client JavaScript, a committed `.env` file, or source control. The host enters it at runtime, and Socket.IO sends that input to the server for verification. Public hosting must use HTTPS/WSS so the password is encrypted in transit. If the variable is missing, host login stays disabled.

Next, enter

``` js
io.on('connection', (socket) => {
    console.log("A user connected!")

    socket.data.hostLoginAttempts = 0
    socket.on("hostLogin", (candidate) => {
        if (socket.data.isHost === true) {
            socket.emit("hostAuthenticated")
            return
        }
        if (socket.data.hostLoginAttempts >= 5) {
            socket.disconnect(true)
            return
        }
        socket.data.hostLoginAttempts++

        let authenticated = false
        if (typeof candidate === "string" && candidate.length <= 256 && hostPassword) {
            const provided = Buffer.from(candidate, "utf8")
            const expected = Buffer.from(hostPassword, "utf8")
            authenticated = provided.length === expected.length &&
                crypto.timingSafeEqual(provided, expected)
        }

        if (!authenticated || (hostSocketId && hostSocketId !== socket.id)) {
            socket.emit("hostAuthFailed")
            return
        }

        hostSocketId = socket.id
        socket.data.isHost = true
        socket.emit("hostAuthenticated")
    })

    socket.on("disconnect", () => {
        if (hostSocketId === socket.id) hostSocketId = null
    })
})

app.use(express.static('public'))
http.listen(3000, () => {
    console.log('listening on *:3000')
})
```

Explanation:

* We're printing "A user connected!" every time a user connects to our WebSocket.
* `app.use(express.static('public'))` serves all files in the public directory. This automatically sends the `index.html` file to whoever visits your Kuizzy, and sends the `index.html` inside `host` to whoever visits `http://localhost:3000/host/`. It also serves the CSS and JS files present inside public which are referenced by the `index.html` files.

Next, let's setup the data. Below the `require` statements, add your questions (The one's you'll use for your Kuizzy) in the following format:

``` js
const questions = [{
    text: "Hello! What time of the day is it right now?",
    time: 10, // In seconds
    answers: [
        "Morning",
        "Afternoon",
        "Evening",
        "Night"
    ],
    correctAnswer: "Afternoon"
}, ]
```

<details>
<summary>
If you don't have any good questions at the moment, or need an example, I've prepared 10 new-year themed questions here (click to expand):
</summary>

``` js
const questions = [{
        text: "In Spain, people eat 12 ____ right before midnight. One for each bell strike.",
        time: 10,
        answers: [
            "olives",
            "tapas",
            "grapes",
            "pieces of bread"
        ],
        correctAnswer: "grapes"
    },
    {
        text: "Which country has a giant hour glass wheel that needs to be turned on its head at midnight?",
        time: 10,
        answers: [
            "Hungary",
            "Romania",
            "Belgium",
            "Switzerland"
        ],
        correctAnswer: "Hungary"
    },
    {
        text: "In Belgium, kids prepare ______ in school for their grandparents and godparents.",
        time: 10,
        answers: [
            "small gifts",
            "party crowns and hats",
            "songs",
            "New Year's letters"
        ],
        correctAnswer: "New Year's letters"
    },
    {
        text: "Which country calls New Year's Eve Hogmanay?",
        time: 10,
        answers: [
            "Ireland",
            "Scotland",
            "Greenland",
            "England"
        ],
        correctAnswer: "Scotland"
    },
    {
        text: "People in Finland predict what'll happen in the new year by _______.",
        time: 10,
        answers: [
            "reading tea leaves",
            "reading palms",
            "casting molten tin into water and interpreting the shape",
            "visiting fortune tellers"
        ],
        correctAnswer: "casting molten tin into water and interpreting the shape"
    },
    {
        text: "What is baked into sweets as a good luck token in Bolivia?",
        time: 10,
        answers: [
            "Pomegranate seeds",
            "Grapes",
            "Almonds",
            "Coins"
        ],
        correctAnswer: "Coins"
    },
    {
        text: "In which city in the U.S. do millions of people gather to watch the ball drop at midnight?",
        time: 10,
        answers: [
            "New York City, NY",
            "Washington, D.C.",
            "Austin, TX",
            "Dallas, TX"
        ],
        correctAnswer: "New York City, NY"
    },
    {
        text: "In Russia, people write down wishes on paper. What do they do with them afterwards?",
        time: 10,
        answers: [
            "Put them in a jar and keep it closed for a year.",
            "Burn them, throw it in a Champagne glass and drink it.",
            "Burn them in the fire place.",
            "Tie them to balloons and let them fly away."
        ],
        correctAnswer: "Burn them, throw it in a Champagne glass and drink it."
    },
    {
        text: "People in Colombia believe that _____ will increase their chances to travel in the new year.",
        time: 10,
        answers: [
            "packing their suitcases by midnight",
            "making a wish on their passports",
            "buying a new suitcase by midnight",
            "running around the block with their suitcases"
        ],
        correctAnswer: "running around the block with their suitcases"
    },
    {
        text: "Why do Ecuadorians burn homemade puppets at midnight?",
        time: 10,
        answers: [
            "It's a replacement for fireworks, as those are illegal.",
            "To burn away the old year and start with a clean slate.",
            "They believe puppets are evil.",
            "To protect themselves against spirits."
        ],
        correctAnswer: "To burn away the old year and start with a clean slate."
    },
]
```

</details>

Next, in your Client JavaScript for `/` , add

``` js
const socket = io()
```

Run `node --env-file=.env app.js` and open `http://localhost:3000/` to see "A user connected!" in your terminal. Restart the server and reload the page after each server change. In your Server Javascript in `io.on('connection', (socket) => {` , add

``` js
socket.emit('connected')
```

Explanation:

* When a client connects to the server, it will emit "connected"

and in your Client JavaScript for `/` add

``` js
let loader = document.createElement("div")
loader.classList.add("loader")

socket.on('connected', async _ => {
    const name = await swal("Your name:", {
        content: "input",
        button: "Join",
        closeOnClickOutside: false,
        closeOnEsc: false
    })
    socket.emit("name", name)
    swal({
        title: "Waiting for host",
        buttons: false,
        content: loader,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})
```

Explanation: 

* We're creating an element called loader
* We add the `loader` class to the loader element which makes it appear to spin (Although we won't cover CSS during this workshop, you can take a look at the CSS file)
* Whenever a client connects to your server, a SweetAlert will pop up asking the user for their name. Once the user responds, the client will send the name back to the server. The [SweetAlert Documentation](https://sweetalert.js.org/guides/) is a great place to learn how to customize SweetAlerts.

We're going to store the points for every player on the server side. We'll create an [object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects) for this (add below the `const questions = ...` ):

``` js
let userPointsMap = {
    /*
    The keys will be the socket IDs, and the values will be arrays. 
    The first element of the array will be the Player's name,
    and the second will be the amount of points they currently have.

    <SOCKETID>: ["<PLAYERNAME>", <POINTS>]

    Example: 
    
    dfwaogruhdslfsdljf: ["Khushraj", 0]
    */
}
```

When a player sends their name, we want to add an entry for them in the `userPointsMap` object. We'll also be showing connected players to the host, so we want to emit the name to the host. Below the `socket.emit('connected')` in your server, add

``` js
socket.once("name", (name) => {
    if (typeof name !== "string") return
    const playerName = name.trim().slice(0, 30)
    if (!playerName) return
    userPointsMap[socket.id] = [playerName, 0]
    io.emit("name", playerName)
})
```

Now, go to your Client JavaScript for `/host` and add the following:

``` js
const socket = io()

let players = document.createElement("ul")
let loader = document.createElement("div")
loader.classList.add("loader")

socket.on('connected', async () => {
    const password = await swal({
        title: "Host password",
        content: {
            element: "input",
            attributes: { type: "password", autocomplete: "current-password" }
        },
        button: "Sign in",
        closeOnClickOutside: false,
        closeOnEsc: false
    })
    if (typeof password !== "string" || !password) {
        socket.disconnect()
        return
    }
    socket.emit("hostLogin", password)
})

socket.on("hostAuthFailed", async () => {
    await swal("Host login failed", "Check the password or try again later.", "error")
    socket.disconnect()
})

socket.on("hostAuthenticated", () => {
    swal({
        title: "Players:",
        button: "Start",
        content: players,
        closeOnClickOutside: false,
        closeOnEsc: false
    }).then(_ => {
        socket.emit("start")
        swal({
            title: "Waiting for players to answer",
            buttons: false,
            content: loader,
            closeOnClickOutside: false,
            closeOnEsc: false
        })
    })
})
```

Explanation:

* First, we connect to the server with socket.io
* Next, we create two HTML elements which we'll use as content for the SweetAlerts
* We add the loader class to the loader element like above
* The host enters the server-configured password; the server verifies it and marks that socket as the authenticated host.
* Only after the server sends `hostAuthenticated` does the page show the player list and start button.
* Once the authenticated host clicks "start", the page sends the event and shows a waiting message.

Just below the previous code, add

``` js
socket.on('name', (name) => {
    const player = document.createElement('li')
    player.textContent = name
    players.appendChild(player)
})
```

* Every time the server sends us the name of a player, we add it to the content of the `players` div created above. This lets the host see all the players currently waiting for the game to start

The server-side login handler sets `socket.data.isHost` only after checking the environment-variable password. This event also checks that flag, so another connected client cannot start the game. Never set the flag from a client-supplied role or merely because someone opened `/host`.

Next, before the end of the `io.on("connection", ...)` in the Server JavaScript, add:

``` js
socket.once("start", async () => {
    if (socket.data.isHost !== true) return

    for (const question of questions) {
    }

    const sortedValues = Object.values(userPointsMap).sort(([, a], [, b]) => b - a)
    io.emit("gameover", sortedValues)
})
```

Explanation:

* When the host starts the game:
    - We loop over every question, one by one. We'll add code to send the questions below
    - Once every question is done, we sort the players according to their ranks like before and emit "gameover" with the sorted values
    - Leave the server running so the clients receive the final scores. Stop it with Ctrl+C when you're done.

Inside the for loop in the previous code block, add

``` js
await new Promise(async (resolve) => {
    const toSend = {
        ...question
    } // Duplicate the question

    setTimeout(() => {
        timeUpEvent.emit("timeUp", question.correctAnswer)
        const sortedValues = Object.values(userPointsMap).sort(([, a], [, b]) => b - a)
        const top5 = sortedValues.slice(0, 5)

        io.emit("timeUp", top5)

        socket.once("next", () => {
            resolve()
        })
    }, question.time * 1000)

    delete toSend.correctAnswer
    io.emit('question', toSend)
})
```

Explanation: For every question that we looped over above, 

* Duplicate the question
* Set a timer according to the time specified for the question, which will:
    - Emit "timeUp" using the emitter we created at the start of the workshop and emit the correct answer for question
    - Convert `userPointsMap` into an array and sort it according to the points every person has
    - Slice the top 5 people out of the sorted array
    - Emit "timeUp" using socket.io and send the top 5
    - Wait for the host to send "next", after which it'll move on to the next question
* Delete the correct answer from the duplicate of the question
* Send the duplicate of the question (without the correct answer) to the clients as "question"

Next, lets display the questions sent from the server on the client. Open your Client JavaScript for `/` , and add:

``` js
socket.on('question', (question) => {
    swal({
        title: question.text,
        buttons: {
            1: {
                text: question.answers[0],
                value: 1,
            },
            2: {
                text: question.answers[1],
                value: 2,
            },
            3: {
                text: question.answers[2],
                value: 3,
            },
            4: {
                text: question.answers[3],
                value: 4,
            }
        },
        closeOnClickOutside: false,
        closeOnEsc: false
    }).then(answer => {
        socket.emit("answer", question.answers[answer - 1]) // We subtract 1 because arrays start at 0 and not 1
        swal({
            title: "Waiting for others",
            buttons: false,
            content: loader,
            closeOnClickOutside: false,
            closeOnEsc: false
        })
    })
})
```

Explanation:

* Every time the server sends a question, we open a SweetAlert containing the question and its answers.
* Once the player answers, we emit the answer to the server, and show another SweetAlert which says "Waiting for others" (to answer the question)

At the beginning of the `io.on("connection", ...` in the Server JavaScript, add

``` js
let attempt = ""
```

And before the end of `io.on("connection", ...` , add

``` js
socket.on("answer", answer => {
    attempt = answer
})

function scoreAttempt(correctAnswer) {
    if (!userPointsMap[socket.id]) return
    if (attempt) {
        if (attempt === correctAnswer) {
            userPointsMap[socket.id][1]++
            socket.emit("correct")
        } else {
            socket.emit("incorrect")
        }
        attempt = ""
    } else {
        socket.emit("noAnswer")
    }
}

timeUpEvent.on("timeUp", scoreAttempt)
socket.on("disconnect", () => {
    timeUpEvent.off("timeUp", scoreAttempt)
    delete userPointsMap[socket.id]
})
```

Explanation:

* When a client sends an answer, we store the answer in the attempt variable
* When a question times out (we set up the emitter earlier), we check if there is an attempt.
    - If there is no attempt, we emit "noAnswer"
    - If there is an attempt,
        - We check if the answer is correct
            - If yes, then we increase the clients score in our leaderboard and emit "correct"
            - If no, then we emit "incorrect"

Now, at the end of the Client JavaScript, add

``` js
socket.on("correct", async _ => {
    swal({
        title: "Correct!",
        text: "Keep it up :)",
        icon: "success",
        buttons: false,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})
```

* When the event `correct` is sent from the server, we display a SweetAlert that shows "Correct! Keep it up :)".

*Challenge: Add similar alerts for `incorrect` and `noAnswer`*

<details>
    <summary>Here's how the challenge solution looks</summary>

``` js
socket.on("correct", async _ => {
    swal({
        title: "Correct!",
        text: "Keep it up :)",
        icon: "success",
        buttons: false,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})

socket.on("incorrect", async _ => {
    swal({
        title: "Incorrect!",
        text: "Better luck next time :(",
        icon: "error",
        buttons: false,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})

socket.on("noAnswer", async _ => {
    swal({
        title: "Time's up!",
        text: "You need to be quicker",
        icon: "error",
        buttons: false,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})
```

</details>

Next, in the Client JavaScript for `/host` , add 

``` js
socket.on("timeUp", async (scores) => {
    let scoreDisplay = document.createElement("ul")

    swal({
        title: "Leaderboard:",
        button: "Next",
        content: scoreDisplay,
        closeOnClickOutside: false,
        closeOnEsc: false
    }).then(_ => {
        socket.emit("next")
        swal({
            title: "Waiting for players to answer",
            buttons: false,
            content: loader,
            closeOnClickOutside: false,
            closeOnEsc: false
        })
    })

    for (const [player, score] of scores) {
        const item = document.createElement("li")
        item.textContent = `${player}: ${score}`
        scoreDisplay.appendChild(item)
    }
})
```

Explanation:

* Create an Element to display the leaderboard in
* Display the element with SweetAlert
* Using a for loop, display the scores sent from the server on the leaderboard
* When the host clicks "next", emit "next" to the server and show a "Waiting for players to answer" for the next question. The server listens to the next event before moving on to the next question (see above)

If you run the code now, you should see that it works! But, there's still one problem. The game doesn't end once the questions are over, even though the server emits "gameover". This is because we're not listening for the "gameover" event anywhere.

In the Client JavaScript for `/` , add:

``` js
socket.on("gameover", async (leaderboard) => {
    let leaderboardDisplay = document.createElement("ul")
    for (const [player, score] of leaderboard) {
        const item = document.createElement("li")
        item.textContent = `${player}: ${score}`
        leaderboardDisplay.appendChild(item)
    }
    swal({
        title: "Game over!",
        icon: "info",
        content: leaderboardDisplay,
        buttons: false,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})
```

Explanation: Like done above, we create a new element and populate it with the leaderboard, which we then display using SweetAlert

Finally, in the Client JavaScript for `/host`, add:

``` js
socket.on("gameover", async (leaderboard) => {
    let leaderboardDisplay = document.createElement("ul")
    for (const [player, score] of leaderboard) {
        const item = document.createElement("li")
        item.textContent = `${player}: ${score}`
        leaderboardDisplay.appendChild(item)
    }
    swal({
        title: "Game over!",
        icon: "info",
        content: leaderboardDisplay,
        buttons: false,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})
```

Ready to try Kuizzy? Restart the server, open `http://localhost:3000/host/` first and sign in. Then open `http://localhost:3000/` in another tab and enter a name. Click **Start** in the host tab, answer in the player tab, and click **Next** on each leaderboard. Restart the server and reload both tabs for another game.


Something missing? Here are the three finished files.

<details>
<summary>The whole app.js</summary>

```js
const express = require('express')
const app = express()
const http = require('http').createServer(app)
const io = require('socket.io')(http)

const crypto = require('crypto')
const hostPassword = process.env.KUIZZY_HOST_PASSWORD
let hostSocketId = null

const events = require('events')
const timeUpEvent = new events.EventEmitter()

const questions = [{
    text: "Hello! What time of the day is it right now?",
    time: 10, // In seconds
    answers: [
        "Morning",
        "Afternoon",
        "Evening",
        "Night"
    ],
    correctAnswer: "Afternoon"
}, ]

// socket id: [player name, points]
let userPointsMap = {}

io.on('connection', (socket) => {
    let attempt = ""
    console.log("A user connected!")

    socket.data.hostLoginAttempts = 0
    socket.on("hostLogin", (candidate) => {
        if (socket.data.isHost === true) {
            socket.emit("hostAuthenticated")
            return
        }
        if (socket.data.hostLoginAttempts >= 5) {
            socket.disconnect(true)
            return
        }
        socket.data.hostLoginAttempts++

        let authenticated = false
        if (typeof candidate === "string" && candidate.length <= 256 && hostPassword) {
            const provided = Buffer.from(candidate, "utf8")
            const expected = Buffer.from(hostPassword, "utf8")
            authenticated = provided.length === expected.length &&
                crypto.timingSafeEqual(provided, expected)
        }

        if (!authenticated || (hostSocketId && hostSocketId !== socket.id)) {
            socket.emit("hostAuthFailed")
            return
        }

        hostSocketId = socket.id
        socket.data.isHost = true
        socket.emit("hostAuthenticated")
    })

    socket.on("disconnect", () => {
        if (hostSocketId === socket.id) hostSocketId = null
    })

    socket.emit('connected')

    socket.once("name", (name) => {
        if (typeof name !== "string") return
        const playerName = name.trim().slice(0, 30)
        if (!playerName) return
        userPointsMap[socket.id] = [playerName, 0]
        io.emit("name", playerName)
    })

    socket.once("start", async () => {
        if (socket.data.isHost !== true) return

        for (const question of questions) {
            await new Promise(async (resolve) => {
                const toSend = {
                    ...question
                } // Duplicate the question

                setTimeout(() => {
                    timeUpEvent.emit("timeUp", question.correctAnswer)
                    const sortedValues = Object.values(userPointsMap).sort(([, a], [, b]) => b - a)
                    const top5 = sortedValues.slice(0, 5)

                    io.emit("timeUp", top5)

                    socket.once("next", () => {
                        resolve()
                    })
                }, question.time * 1000)

                delete toSend.correctAnswer
                io.emit('question', toSend)
            })
        }

        const sortedValues = Object.values(userPointsMap).sort(([, a], [, b]) => b - a)
        io.emit("gameover", sortedValues)
    })

    socket.on("answer", answer => {
        attempt = answer
    })

    function scoreAttempt(correctAnswer) {
        if (!userPointsMap[socket.id]) return
        if (attempt) {
            if (attempt === correctAnswer) {
                userPointsMap[socket.id][1]++
                socket.emit("correct")
            } else {
                socket.emit("incorrect")
            }
            attempt = ""
        } else {
            socket.emit("noAnswer")
        }
    }

    timeUpEvent.on("timeUp", scoreAttempt)
    socket.on("disconnect", () => {
        timeUpEvent.off("timeUp", scoreAttempt)
        delete userPointsMap[socket.id]
    })
})

app.use(express.static('public'))
http.listen(3000, () => {
    console.log('listening on *:3000')
})
```

</details>

<details>
<summary>The whole public/index.js</summary>

```js
const socket = io()

let loader = document.createElement("div")
loader.classList.add("loader")

socket.on('connected', async _ => {
    const name = await swal("Your name:", {
        content: "input",
        button: "Join",
        closeOnClickOutside: false,
        closeOnEsc: false
    })
    socket.emit("name", name)
    swal({
        title: "Waiting for host",
        buttons: false,
        content: loader,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})

socket.on('question', (question) => {
    swal({
        title: question.text,
        buttons: {
            1: {
                text: question.answers[0],
                value: 1,
            },
            2: {
                text: question.answers[1],
                value: 2,
            },
            3: {
                text: question.answers[2],
                value: 3,
            },
            4: {
                text: question.answers[3],
                value: 4,
            }
        },
        closeOnClickOutside: false,
        closeOnEsc: false
    }).then(answer => {
        socket.emit("answer", question.answers[answer - 1]) // We subtract 1 because arrays start at 0 and not 1
        swal({
            title: "Waiting for others",
            buttons: false,
            content: loader,
            closeOnClickOutside: false,
            closeOnEsc: false
        })
    })
})

socket.on("correct", async _ => {
    swal({
        title: "Correct!",
        text: "Keep it up :)",
        icon: "success",
        buttons: false,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})

socket.on("incorrect", async _ => {
    swal({
        title: "Incorrect!",
        text: "Better luck next time :(",
        icon: "error",
        buttons: false,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})

socket.on("noAnswer", async _ => {
    swal({
        title: "Time's up!",
        text: "You need to be quicker",
        icon: "error",
        buttons: false,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})

socket.on("gameover", async (leaderboard) => {
    let leaderboardDisplay = document.createElement("ul")
    for (const [player, score] of leaderboard) {
        const item = document.createElement("li")
        item.textContent = `${player}: ${score}`
        leaderboardDisplay.appendChild(item)
    }
    swal({
        title: "Game over!",
        icon: "info",
        content: leaderboardDisplay,
        buttons: false,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})
```

</details>

<details>
<summary>The whole public/host/index.js</summary>

```js
const socket = io()

let players = document.createElement("ul")
let loader = document.createElement("div")
loader.classList.add("loader")

socket.on('connected', async () => {
    const password = await swal({
        title: "Host password",
        content: {
            element: "input",
            attributes: { type: "password", autocomplete: "current-password" }
        },
        button: "Sign in",
        closeOnClickOutside: false,
        closeOnEsc: false
    })
    if (typeof password !== "string" || !password) {
        socket.disconnect()
        return
    }
    socket.emit("hostLogin", password)
})

socket.on("hostAuthFailed", async () => {
    await swal("Host login failed", "Check the password or try again later.", "error")
    socket.disconnect()
})

socket.on("hostAuthenticated", () => {
    swal({
        title: "Players:",
        button: "Start",
        content: players,
        closeOnClickOutside: false,
        closeOnEsc: false
    }).then(_ => {
        socket.emit("start")
        swal({
            title: "Waiting for players to answer",
            buttons: false,
            content: loader,
            closeOnClickOutside: false,
            closeOnEsc: false
        })
    })
})

socket.on('name', (name) => {
    const player = document.createElement('li')
    player.textContent = name
    players.appendChild(player)
})

socket.on("timeUp", async (scores) => {
    let scoreDisplay = document.createElement("ul")

    swal({
        title: "Leaderboard:",
        button: "Next",
        content: scoreDisplay,
        closeOnClickOutside: false,
        closeOnEsc: false
    }).then(_ => {
        socket.emit("next")
        swal({
            title: "Waiting for players to answer",
            buttons: false,
            content: loader,
            closeOnClickOutside: false,
            closeOnEsc: false
        })
    })

    for (const [player, score] of scores) {
        const item = document.createElement("li")
        item.textContent = `${player}: ${score}`
        scoreDisplay.appendChild(item)
    }
})

socket.on("gameover", async (leaderboard) => {
    let leaderboardDisplay = document.createElement("ul")
    for (const [player, score] of leaderboard) {
        const item = document.createElement("li")
        item.textContent = `${player}: ${score}`
        leaderboardDisplay.appendChild(item)
    }
    swal({
        title: "Game over!",
        icon: "info",
        content: leaderboardDisplay,
        buttons: false,
        closeOnClickOutside: false,
        closeOnEsc: false
    })
})
```

</details>

## What's next?

Now that you've managed to build a simple Kahoot clone, add some more functionality to make it EXTREMELY USEFUL. This is for you to hack on, but here are ideas (ascending difficulty -- I've done 3 for you to be used as reference).

01. [Add custom waiting messages ("Were you tooooooo fast?")](https://github.com/khrj/hackclub-workshops/tree/main/showcase/Kuizzy-custom-messages)
02. [Give points based on time](https://github.com/khrj/hackclub-workshops/tree/main/showcase/Kuizzy-time-points)
03. [Add an option to skip questions](https://github.com/khrj/hackclub-workshops/tree/main/showcase/Kuizzy-skippable-questions)
04. Add a way for the host to see the number of answers while the question is in progress
05. Add music with the HTML5 AudioElement
06. Add options for True/false questions
07. Add a timer to show time remaining to host and players
08. Add a podium when the game ends for the top 3 players
09. Automatically end the round if every player has answered
10. Allow questions with multiple correct answers
11. Let players not in the top 5 see their position in the leaderboard, who they're behind, and how far behind they are from them.
12. Add a dashboard that lets the host see who got which questions wrong
13. Add a way for multiple games to be on at the same time

Did you make something awesome? Share it on [#ship](https://hackclub.slack.com/archives/C0M8PUPU6) in the Hack Club Slack and tag me with [@KhushrajRathod](https://hackclub.slack.com/team/U01C21G88QM)!
