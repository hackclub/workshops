---
title: "Hello Bot"
description: "A Discord bot with a simple \"Hello World!\" command."
type: workshop
authors:
  - { name: "hickorysb", github: "hickorysb" }
source: "https://workshops.hackclub.com/hello_bot/"
license: "CC BY-SA 4.0"
topics: [Bots]
languages: ["JavaScript"]
difficulty: beginner
time: "30 minutes"
imported: true
---
If you've ever used Discord it's very likely you've come across a bot. This workshop will help guide you on how to create you're own.

# Setting Up

[Set up a Node.js project](/guides/place-to-code/#nodejs), in your browser or on your own computer. Then add `discord.js`, the package that talks to Discord, by running this in the terminal:

```sh
npm install discord.js
```

# Create a new Discord Application

Go to the [Discord Developers Page](https://discord.com/developers/applications/) and sign in. Click "New Application". Give your bot a name, and press "Create". 

![Create a new Discord Application](https://cdn.hackclub.com/01a29d47-e5d3-7fe8-930f-3e86a00c1961/0create_application.png)

Go to the bot tab, and click "Add Bot". Click the "Copy" button to copy the bot's token. Put it in a file called `.env` in your project, so it's never part of your code:

```sh title=".env"
DISCORD_TOKEN=paste-your-token-here
```

One switch to turn on before you leave the "Bot" tab: scroll down to "Privileged Gateway Intents" and turn on **Message Content Intent**. Without it, Discord won't let the bot read what people type.

![Create bot](https://cdn.hackclub.com/01a29d47-ed83-7fa6-b44c-bfd4b016ad53/1create_application2.png)
![Copy bot token](https://cdn.hackclub.com/01a29d47-f771-717d-8945-79dc88dfedb8/2create_application3.png)

Next, you will need to add permissions to your bot and invite it to a Discord server so it can do certain actions. In the "Scopes" section, select "bot". A URL will appear at the bottom which you should copy and paste into a new tab. This will allow you to invite the bot to your Discord server.

![Add bot scope](https://cdn.hackclub.com/01a29d48-01a3-7670-b890-c23e0ec05023/3create_application4.png)

Next, scroll down to the "Bot Permissions" section. You may add the following permissions:

![add bot permissions](https://cdn.hackclub.com/01a29d48-0a0e-791d-b7a6-245d3be1fdbf/4create_application5.png)

Now that we have created the bot user and invited it to a server for testing, we'll write some JavaScript code so the bot can do things.

# Discord.js Basics

The documentation for `discord.js` can be found [here](http://discord.js.org/). First, we need to require `discord.js` so that we can use it in `index.js`. We can do that using this code:

```js
const { Client, Events, GatewayIntentBits } = require('discord.js')
```

Now, `discord.js` needs to be initialized. The bot has to say what it wants to hear about: here that's servers, messages, and what those messages say. We can initialize it using the following code:

```js
const bot = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
})
```

After `discord.js` has been initialized we can log in with the bot, using the token from your `.env` file.

```js
bot.login(process.env.DISCORD_TOKEN)
```

Discord.js is event-based, meaning we set up listeners for the events that we want to respond to. The main one we're going to work with is `MessageCreate`, this event will be fired anytime a message is sent in a server your bot is a member of. As long as the bot has privileges to read the channel the message was sent in. To add a listener for the `message` event we can use the following code:

```js
bot.on(Events.MessageCreate, (message) => {
  console.log(message.content)
})
```

There's quite a bit going on in that bit of code. So let's break it down. `bot.on()` is the function that we use to set what function will be called when the specified event is fired. `Events.MessageCreate` tells `discord.js` which event that function is for. In this case, a new message. The `(message) => {}` bit is the lambda method for creating a function, you can read more about those [here](https://www.vinta.com.br/blog/2015/javascript-lambda-and-arrow-functions/). The final part of that block of code is `console.log(message.content)`; this logs the message that was sent to the console. At this point, your `index.js` file should look like the following:

```js
const { Client, Events, GatewayIntentBits } = require('discord.js')
const bot = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
})
bot.on(Events.MessageCreate, (message) => { 
  console.log(message.content)
  })
bot.login(process.env.DISCORD_TOKEN)
```

# The Hello World Command

Most Discord bots have a thing called a prefix. The prefix allows the bot to tell the difference between a regular message and a command it is meant to interpret. It is not recommended to use a prefix that is already largely popular, some examples are `!`, `?`, `/`, and `=`. Instead, combine some of those options or use something unique like `-`. For this workshop, we will use `h!` as our prefix. We want to declare a constant for our prefix, so we only have to change it in one place if we decide to update it later. We can do that using the following line:

```js
const prefix = 'h!'
```

Now, we will update our listener function to check that the message starts with our prefix. The following is what the updated listener should look like:

```js
bot.on(Events.MessageCreate, (message) => {
  if (!message.content.startsWith(prefix)) return
  console.log(message.content)
})
```

This code will check for the prefix, and if the message doesn't start with it it will exit. If it contains the prefix it will print the entire message to the console. However, to get the actual command we will need to remove the prefix from the message string:

```js
bot.on(Events.MessageCreate, (message) => {
  if (!message.content.startsWith(prefix)) return
  var command = message.content.slice(prefix.length)
  console.log(command)
})
```

This code will now only print the command from the message. Now we should actually have the bot send a message in Discord! For this workshop, the command will be `hello` and the response from the bot will be `world`. We can do that by updating the listener to the following:

```js
bot.on(Events.MessageCreate, (message) => {
  if (!message.content.startsWith(prefix)) return
  var command = message.content.slice(prefix.length)
  if (command == 'hello') {
    message.reply('world')
  }
})
```

Start the bot with `node --env-file=.env index.js`, then test it out by sending a message with `h!hello`. The bot should respond with `world`. 

![Bot command in channel](https://cdn.hackclub.com/01a29d4a-0321-7fb5-9dbb-2ab40818aec7/5createapplication6767.png)

# Final Source Code

If you followed the steps above, your code should look exactly like this:

```js
const { Client, Events, GatewayIntentBits } = require('discord.js')
const bot = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
})
const prefix = 'h!'

bot.on(Events.MessageCreate, (message) => {
  if (!message.content.startsWith(prefix)) return
  var command = message.content.slice(prefix.length)
  if (command == 'hello') {
    message.reply('world')
  }
})

bot.login(process.env.DISCORD_TOKEN)
```

# Keeping It Online

The bot is online for as long as your program runs, and stops when you close it. To keep it online, run it on a server that never sleeps, such as [Nest](/guides/nest/), Hack Club's free one.
