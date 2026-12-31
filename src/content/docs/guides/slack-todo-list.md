---
title: "Slack Todo List"
description: "Make a todo list Slack bot with Node.js and Bolt."
type: workshop
authors:
  - { name: "khrj", github: "khrj" }
source: "https://workshops.hackclub.com/slack_todo_list/"
license: "CC BY-SA 4.0"
topics: [Bots]
languages: ["JavaScript"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a29d4e-5b70-791f-a0ec-a5420ee5d546/0screenshot_2020-11-16_at_1.00.14_pm.png"
imported: true
changed: improved
---
Ever wanted a todo list that's simple, easy, and integrated into your favorite messaging service? Well, today, we're building one!

Today, we'll be creating a Slack bot that maintains a todo list using [Bolt.js](https://docs.slack.dev/tools/bolt-js/) and [Node.js](https://nodejs.org/)

## Part 1: Preparing your environment
### Part 1.1: Preparing Node.js

[Set up a Node.js project](/docs/place-to-code/#nodejs) on your own computer. Then add Bolt, by running this in the terminal:

```sh
npm install @slack/bolt
```

### Part 1.2: Getting Slack tokens

- First, go to [Slack's sign in page](https://slack.com/signin) and sign in to your workspace. If you don't have an existing workspace to use, you can simply create a new one [here](https://slack.com/get-started)

- Next, go to https://api.slack.com/apps and choose **Create New App > From scratch**.

![Arrow pointing to "Create New App"](https://cdn.hackclub.com/01a2b495-bafd-776c-bf57-02774bb54c9f/1createnewapp.png)

- Give your app a name, select your workspace, and click "Create App".

![Arrow pointing to "Create App"](https://cdn.hackclub.com/01a2b495-dac7-7219-8b15-d9a9c8f17e20/0createslackappdetails.png)

- Go to "Socket Mode" in the sidebar and turn it on. Give the app-level token a name and check that it has the `connections:write` scope. Copy the token you get, it starts with `xapp-`. We'll need this later.

Socket Mode lets your bot connect to Slack, instead of Slack having to find your computer on the internet.

- Choose **Slash Commands** in the app's sidebar.

- Click "Create new command" and fill in the details for your command:
    - Command: /todolist (Note: If you're using the Hack Club workspace, you'll need to use a different name for your command, such as /yournametodolist)
    - Short Description: Show your todo list

The picture also has a Request URL. You won't see that field, because Socket Mode doesn't need one.

![Filled in details](https://cdn.hackclub.com/01a2b495-fcf2-7d0d-89e7-546aa368f1cb/4createnewcommand.png)

- Click save.

#### Challenge

Create two more commands, `/todolistadd` and `/todolistremove`. If you picked your own prefix, use it in all three command names and in the code below. You may add a description and usage hint as you please.

---

- This is how your Slack API page should look now

![Three commands shown, /todolist, /todolistadd and /todolistremove](https://cdn.hackclub.com/01a2b496-0960-7f81-b7ad-953d158c4aa7/5finalslashcommands.png)

- On **OAuth & Permissions**, check that **Bot Token Scopes** includes `commands`. We'll reply to each command with `respond()` so only the person who typed it sees their list.

- Scroll back to the top of "OAuth & Permissions" and click "Install to Workspace". Slack will ask you to authenticate with your workspace, once you're done with that you should be able to see a Bot User OAuth Token that starts with `xoxb-`, copy that -- we'll need this later.

We've finished setting up the Slack API side of our app!

![Minions cheering](https://cdn.hackclub.com/01a2b5ca-9696-700c-9656-bac242d0597f/0cheer.gif)

## Part 2: Programming the bot backend

Head back to your project so we can get started! First, create a new file named `.env`. This file will contain your two tokens. Add `.env` to your `.gitignore`, so it never ends up on GitHub: anyone with these tokens can control your bot.

Inside `.env`, define your variables as follows (replace yourbottoken and yourapptoken with the tokens you copied above):

```ini title=".env"
SLACK_BOT_TOKEN=yourbottoken
SLACK_APP_TOKEN=yourapptoken
```

Open the `index.js` file, and add the following:

```js
const { App } = require('@slack/bolt')

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    appToken: process.env.SLACK_APP_TOKEN,
    socketMode: true,
})

async function main () {
    await app.start()

    app.command('/todolist', async ({ command, ack, respond }) => {
        await ack()
        await respond(`Hello!`)
    })

    console.log('⚡️ Server ready')
}

main()
```

Explanation:

- First, we're importing Slack's [Bolt library](https://docs.slack.dev/tools/bolt-js/concepts/commands/) for Node.js, and using it to create a new instance of `App`.

- Next, we're starting the app and listening for the `/todolist` command.

- When someone calls `/todolist`, we want to 
    1. Acknowledge that command (Slack requires you to acknowledge all requests - otherwise it displays a "Timed out" error to the user)
    2. Reply with "Hello!"

Run your bot. The first part of this command puts your tokens into `process.env`:

```sh
node --env-file=.env index.js
```

Then open a channel in your Slack workspace. Try running `/todolist` -- You should see "Hello!" as a response from the bot.

### Challenge

Create similar commands for `/todolistadd` and `/todolistremove` - They just need to make the bot reply with "Hello!".

--- 

Here's how your code should look now:

```js
const { App } = require('@slack/bolt')

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    appToken: process.env.SLACK_APP_TOKEN,
    socketMode: true,
})

async function main () {
    await app.start()

    app.command('/todolist', async ({ command, ack, respond }) => {
        await ack()
        await respond(`Hello!`)
    })

    app.command('/todolistadd', async ({ command, ack, respond }) => {
        await ack()
        await respond(`Hello!`)
    })

    app.command('/todolistremove', async ({ command, ack, respond }) => {
        await ack()
        await respond(`Hello!`)
    })

    console.log('⚡️ Server ready')
}

main()
```

To store users' todo lists, we'll be using a file called `todos.json`. Your bot makes it the first time somebody adds something. Put `todos.json` on its own line in `.gitignore` too. It contains everyone's lists.

- First, add two functions that read and write the file (at the very top of your `index.js`)

```js
const fs = require('fs')

function getTodos (user) {
    if (!fs.existsSync('todos.json')) return []
    const all = JSON.parse(fs.readFileSync('todos.json', 'utf8'))
    return all[user] || []
}

function setTodos (user, todos) {
    const all = fs.existsSync('todos.json')
        ? JSON.parse(fs.readFileSync('todos.json', 'utf8'))
        : {}
    all[user] = todos
    fs.writeFileSync('todos.json', JSON.stringify(all, null, 2))
}
```

Our file works like a key-value database. We'll set the keys as the users' ids and the values as arrays containing their todo lists.

```js
user1 = [Todo1, Todo2, Todo3, Todo4...]
user2 = [Todo1, Todo2...]
user3 = [Todo1...]
// and so on
```

Every time a user requests their todo list, we'll get their array from the file, and display it formatted nicely. For updating, we'll follow the same procedure, except instead of displaying the array, we'll make the changes and save it.

Replace the three `Hello!` handlers in `main()` with the ones below.

- Now, for the `/todolist` command we want to get the user's array and display it.

```js
app.command('/todolist', async ({ command, ack, respond }) => {
    await ack()

    let currentUserTodo = getTodos(command.user_id) // Get the user's array, and if the user has never used this todo list before, use an empty array

    // Nicely format the array as a list with numbers
    let response = ""
    currentUserTodo.forEach((todo, index) => {
        response += `\n${index + 1}. ${todo}`
    })

    // If the user has items in the todo list, respond with it. Otherwise, send a message stating the list is empty
    if (response) {
        await respond("Your todo list:" + response)
    } else {
        await respond(`Your todo list is currently empty!`)
    }
})
```

- Next, for the `/todolistadd` command, we want to get the user's array, add the item to the list, and save the array.

```js
app.command('/todolistadd', async ({ command, ack, respond }) => {
    await ack()
    let currentUserTodo = getTodos(command.user_id) // Same as previous command, get the array, if it doesn't exist, use an empty one
    if (!command.text.trim()) return respond('Type an item to add.')
    currentUserTodo.push(command.text) // Add the new item to the array
    setTodos(command.user_id, currentUserTodo) // Save the array
    await respond(`Added\n• ${command.text}\n to your todo list`) // Confirm adding the item to the user
})
```

- For the `/todolistremove` command, we want to remove the item from the array and then save it.

```js
app.command('/todolistremove', async ({ command, ack, respond }) => {
    await ack()
    let currentUserTodo = getTodos(command.user_id) // Same as previous command
    const number = Number(command.text)
    if (!Number.isInteger(number) || number < 1 || number > currentUserTodo.length) {
        return respond('Enter an item number from your list.')
    }
    const [removed] = currentUserTodo.splice(number - 1, 1)
    setTodos(command.user_id, currentUserTodo) // Save the array
    await respond(`Removed\n• ${removed}\n from your todo list`)
})
```

We're done setting up the bot! Stop it with <kbd>Ctrl</kbd>+<kbd>C</kbd>, run it again and go to your Slack workspace, you should be able to run `/todolist`, `/todolistadd` and `/todolistremove`!

Something off? Compare your file with this one.

<details>
<summary>The whole index.js</summary>

```js
const { App } = require('@slack/bolt')
const fs = require('fs')

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    appToken: process.env.SLACK_APP_TOKEN,
    socketMode: true,
})

function getTodos (user) {
    if (!fs.existsSync('todos.json')) return []
    const all = JSON.parse(fs.readFileSync('todos.json', 'utf8'))
    return all[user] || []
}

function setTodos (user, todos) {
    const all = fs.existsSync('todos.json')
        ? JSON.parse(fs.readFileSync('todos.json', 'utf8'))
        : {}
    all[user] = todos
    fs.writeFileSync('todos.json', JSON.stringify(all, null, 2))
}

async function main () {
    await app.start()

    app.command('/todolist', async ({ command, ack, respond }) => {
        await ack()

        let currentUserTodo = getTodos(command.user_id) // Get the user's array, and if the user has never used this todo list before, use an empty array

        // Nicely format the array as a list with numbers
        let response = ""
        currentUserTodo.forEach((todo, index) => {
            response += `\n${index + 1}. ${todo}`
        })

        // If the user has items in the todo list, respond with it. Otherwise, send a message stating the list is empty
        if (response) {
            await respond("Your todo list:" + response)
        } else {
            await respond(`Your todo list is currently empty!`)
        }
    })

    app.command('/todolistadd', async ({ command, ack, respond }) => {
        await ack()
        let currentUserTodo = getTodos(command.user_id) // Same as previous command, get the array, if it doesn't exist, use an empty one
        if (!command.text.trim()) return respond('Type an item to add.')
        currentUserTodo.push(command.text) // Add the new item to the array
        setTodos(command.user_id, currentUserTodo) // Save the array
        await respond(`Added\n• ${command.text}\n to your todo list`) // Confirm adding the item to the user
    })

    app.command('/todolistremove', async ({ command, ack, respond }) => {
        await ack()
        let currentUserTodo = getTodos(command.user_id) // Same as previous command
        const number = Number(command.text)
        if (!Number.isInteger(number) || number < 1 || number > currentUserTodo.length) {
            return respond('Enter an item number from your list.')
        }
        const [removed] = currentUserTodo.splice(number - 1, 1)
        setTodos(command.user_id, currentUserTodo) // Save the array
        await respond(`Removed\n• ${removed}\n from your todo list`)
    })

    console.log('⚡️ Server ready')
}

main()
```

</details>

## Keeping it online

At the moment, your bot goes offline when you close the terminal or your laptop. To keep it running, put it on a server that never sleeps. [Nest](/guides/nest/) is Hack Club's free one. Copy your files there, except `node_modules`, run `npm install`, and start the bot the same way.

![Dumbledore and Snape partying](https://cdn.hackclub.com/01a2b496-8fcc-7928-b0af-bfd5692ddf2d/3dumbledoreparty.gif)

## What's next?

Now that you've managed to build a simple Todo list bot, build upon it and MAKE IT EXTREMELY USEFUL! This is for you to hack on, but here's some inspiration:

- **Tick things off:** let people mark an item as done, and show it crossed out instead of removing it. In Slack, text between two `~` is crossed out.
- **A list with a mind of its own:** a bot that doesn't like listening to its users and sometimes replies with a random message.
- **One list for everyone:** a shared list that everyone in a channel can add to and remove from.
