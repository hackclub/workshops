---
title: "Discord Custom Message Bot"
description: "Save your own custom messages with a Discord Bot!"
type: workshop
authors:
  - { name: "JakeGerber", github: "JakeGerber" }
source: "https://workshops.hackclub.com/discord_message_bot/"
license: "CC BY-SA 4.0"
topics: [Bots]
languages: ["JavaScript"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fea-0d89-7663-89a5-d347202d31b4/examplebot.png"
imported: true
changed: improved
---

In this workshop, we're going to create a Discord bot that allows users to save custom messages that they can have the bot send at any time. By the end you will have programmed a sweet bot to add to your Discord server!

<img src="https://cdn.hackclub.com/01a28fea-0d89-7663-89a5-d347202d31b4/examplebot.png" width="380" alt="Message Example">

## Bot Setup

Go to the [Discord Developer Portal](https://discord.com/developers/applications), click **New Application**, name your bot and create the app.

In the **Bot** tab, click **Reset Token** and copy the new token. Treat it like a password. If you share it by mistake, reset it again and replace the old one in your project.

Under **Privileged Gateway Intents**, turn on **Message Content Intent** and save. That lets your bot read commands in regular server messages.

## Project Setup

[Set up a Node.js project on your computer](/docs/place-to-code/#nodejs) with the current LTS release. Then add `discord.js`, the package that talks to Discord, by running this in the terminal:

```sh
npm install discord.js@14
```

The bot is online for as long as your program runs. To keep it online after you close your laptop, run it on a server that never sleeps, using a [systemd service](/guides/nest-systemd/).

Add `.env` to `.gitignore` before your first commit. Put the token in a file named `.env` next to `index.js`:

```sh title=".env"
DISCORD_TOKEN=paste-your-token-here
```

## Initial Setup

Let's start coding!

<img src="https://cdn.hackclub.com/01a2b487-fa68-7f43-8b73-263c2975a10f/tenor.gif" width="380" alt="Shawn Sheep Gif">

You should see a file called `index.js`. This is where you'll write the code for the bot.

But first, create a file called `msgs.json` next to it. This file is where your bot's messages will be stored.

JSON is a file format that allows you to store data as a JavaScript object (key/value pair). If you want to learn more, [check here](https://www.json.org/json-en.html).

Type `{}` into `msgs.json` and save it. Those braces give the bot an empty object to fill with messages.

### Writing JavaScript!

In your `index.js` file, start off by adding the following code. It will be explained below.

```js
const { Client, Events, GatewayIntentBits } = require('discord.js')
const client = new Client({
  allowedMentions: { parse: [] },
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
})
const fs = require('fs')
client.msgs = require('./msgs.json')
const prefix = '!'

client.once(Events.ClientReady, () => {
  console.log('Ready!')
})

client.on(Events.MessageCreate, (message) => {})

client.login(process.env.DISCORD_TOKEN) // the token from your .env file
```

`allowedMentions` prevents a saved message from pinging people. The intents list what it's allowed to hear about: servers, messages, and what those messages say.

Next, the prefix. It allows you to use an exclamation mark to call the bot! Some people have other prefixes such as a dash or pound symbol. It is up to you!

```js
const prefix = '!'
```

Now let's explain these lines.

```js
const fs = require('fs')
client.msgs = require('./msgs.json')
```

[fs](https://nodejs.org/api/fs.html#fs_file_system) is a file system node module. It allows you to interact with file systems, which we will need later when writing to your JSON file.

We then specify that our JSON file will have messages written to it.

The last part of the setup listens for the bot logging in:

```js
client.once(Events.ClientReady, () => {
  console.log('Ready!')
})
```

This code lets you know the bot is on when you run it.

## Write Command

Yay! We've successfully completed our initial setup!

<img src="https://cdn.hackclub.com/01a2b487-fc95-755d-9a91-29c65b4ba1f3/ca38b8f7e096956f258d406a7820c7ba.gif" width="380" alt="Snoopy Gif">

Now let's start with a command that allows you to add your own custom messages. The user will provide a key that the message will be saved to and the message itself.

<img src="https://cdn.hackclub.com/01a28fea-2485-7e78-ad76-166d5de71ec6/write_message.png" width="380" alt="Write Command Example">

We'll want the bot to respond to `!write {messageKey} {message}`.

Replace the empty `client.on(Events.MessageCreate, ...)` line in `index.js` with this listener. Keep it above `client.login(...)`. Each example below expands the same listener. Keep just one copy of it and replace the placeholder comments with your earlier code.

```js
client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return
  if (message.content.startsWith(`${prefix}write `)) {
  
  }
})
```

We ignore messages from bots so a saved command can’t trigger another command. Then we check that the message starts with `!write`. The `message.content` part of this just looks at the message that the user typed.

Here’s the same listener with three lines added inside the `if` statement:

```js
client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return
  if (message.content.startsWith(`${prefix}write `)) {
    const tempSplits = message.content.split(' ', 2)
    const keyVal = tempSplits[1]
    const messageVal = message.content.slice(tempSplits[0].length + tempSplits[1].length + 2)
  }
})
```

For `!write greeting Hey there!`, `split(" ", 2)` gives us the first two words, `!write` and `greeting`. The second is our key. We skip both words and the two spaces with `slice` to save the rest, `Hey there!`, as the message.

Now, let's add the user to the json file.

```js
client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return
  if (message.content.startsWith(`${prefix}write `)) {
  // Code we already wrote previously would be here
    if (client.msgs[message.author.id] == undefined) {
      client.msgs[message.author.id] = {}
    }
    client.msgs[message.author.id][keyVal] = messageVal
  }
})
```

If the user does not exist in the json, we are adding them. We are doing this based on ID rather than username because every ID is unique.

Then, we are adding the message under the user ID in the json.

```js
client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return
  if (message.content.startsWith(`${prefix}write `)) {
  //Code we already wrote previously would be here
    if (client.msgs[message.author.id] == undefined) {
      client.msgs[message.author.id] = {}
    }
    client.msgs[message.author.id][keyVal] = messageVal
    //New Stuff!
    fs.writeFile('./msgs.json', JSON.stringify(client.msgs, null, 4), (err) => {
      if (err) throw err
      message.channel.send('message written')
    })
  }
})
```

This writes the message to a JSON and sends a message to the Discord channel to confirm that you saved your message.

Your entire command should look like this!

```js
client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return
  if (message.content.startsWith(`${prefix}write `)) {
    const tempSplits = message.content.split(' ', 2)
    const keyVal = tempSplits[1]
    const messageVal = message.content.slice(tempSplits[0].length + tempSplits[1].length + 2)

    if (client.msgs[message.author.id] == undefined) {
      client.msgs[message.author.id] = {}
    }
    client.msgs[message.author.id][keyVal] = messageVal

    fs.writeFile('./msgs.json', JSON.stringify(client.msgs, null, 4), (err) => {
      if (err) throw err
      message.channel.send('message written')
    })
  }
})
```

Yay! The `!write` command is done!

## Get Command

<img src="https://cdn.hackclub.com/01a2b487-fd12-7c4b-8795-cc96fce0736c/giphy.gif" width="380" alt="Spongebob Gif">

Now let's do the `!get` command. This allows you to get the message you saved!

<img src="https://cdn.hackclub.com/01a28fea-26fa-75ea-b0a6-5e0460d88093/get_message.png" width="380" alt="Get Command Example">

```js
client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return
  // The !write command we previously wrote would be here
  if (message.content.startsWith(`${prefix}get `)) {
    let getMessage = message.content.slice(5)
    const saved = client.msgs[message.author.id] || {}
    const _msg = Object.hasOwn(saved, getMessage) && saved[getMessage]
    message.channel.send(_msg || 'No message saved under that name.')
  }
})
```

- The if statement checks if the message starts with `!get`
- The first line in the if statement gets rid of the `!get` part of the message to isolate the message
- The next two lines look for a message saved under that name by this user.
- The last line has the bot send the message in the Discord channel, or a note if there isn't one.

## Delete Command

<img src="https://cdn.hackclub.com/01a2b488-00c9-7e70-83c2-7302df3c69ae/source.gif" width="380" alt="Delete Gif">

Now, let's write a command to delete a message.

<img src="https://cdn.hackclub.com/01a28fea-29a4-7d7c-b813-3fc9fa781322/delete_message.png" width="380" alt="Delete Command Example">

```js
client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return
  // The Write & Get Commands we wrote would be here
  if (message.content.startsWith(`${prefix}delete `)) {
    let getMessage = message.content.slice(8)
    if (!client.msgs[message.author.id]) return message.channel.send('You have no saved messages.')
    delete client.msgs[message.author.id][getMessage]
    fs.writeFileSync('./msgs.json', JSON.stringify(client.msgs))
    message.channel.send(getMessage + ' has been deleted.')
  }
})
```

- As usual, the if statement makes sure the message starts with `!delete`
- The first line in the if statement isolates the message
- The second line stops there if the user hasn't saved anything yet
- The third line deletes the message
- The fourth line updates the JSON file with the message now deleted
- The last line sends a message to let the user know the message was deleted

## List Command

<img src="https://cdn.hackclub.com/01a2b488-027d-7108-8af8-2a51105f0757/giphy-downsized-medium.gif" width="380" alt="List Gif">

Now let's allow the user to get the list of all their saved messages.

<img src="https://cdn.hackclub.com/01a28fea-2d0e-74f0-ac18-5f1370ef9a92/list_message.png" width="380" alt="List Command Example">

```js
client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return
  // The other commands we wrote would be here!
  if (message.content == `${prefix}list`) {
    let messageList = ''

    for (const key in client.msgs[message.author.id]) {
      messageList += key + ', '
    }

    message.channel.send(messageList || 'You have no saved messages.')
  }
})
```

- The if statement just makes sure the message starts with `!list`
- The first line inside the if statement creates an empty string named messageList
- The for loop cycles through all the key value pairs messages that the user has saved.
- The inside of the loop adds the messageKey to the messageList.
- The final line sends the messageList string to the Discord channel. Discord refuses empty messages, so it sends a note instead if there's nothing in the list.

## Help Command

![Help Gif](https://cdn.hackclub.com/01a2b487-ec14-708a-aa33-c2f009b08eaf/tenor.gif)

Finally, let's create a help command that allows the user to see all the available commands.

<img src="https://cdn.hackclub.com/01a28fea-301c-796a-beb8-f0741a80bc53/help_message.png" width="380" alt="Help Command Example">

```js
client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return
  // The other commands we wrote would be here
  if (message.content == `${prefix}help`) {
    message.channel.send("To send a message do: !write {messageKey} {message}\nTo get a message do: !get {messageKey}\nTo delete a message !delete {messageKey}\nTo view your messages !list");
  }
})
```

This message just sends a message to Discord with all the available commands. You can add to it if you create more!

## Final Source Code

```js
const { Client, Events, GatewayIntentBits } = require('discord.js')
const client = new Client({
  allowedMentions: { parse: [] },
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
})
const fs = require('fs')
client.msgs = require('./msgs.json')
const prefix = '!'

client.once(Events.ClientReady, () => {
  console.log('Ready!')
})

client.on(Events.MessageCreate, (message) => {
  if (message.author.bot) return
  if (message.content.startsWith(`${prefix}write `)) {
    const tempSplits = message.content.split(' ', 2)
    const keyVal = tempSplits[1]
    const messageVal = message.content.slice(tempSplits[0].length + tempSplits[1].length + 2)


    if (client.msgs[message.author.id] == undefined) {
      client.msgs[message.author.id] = {}
    }
    client.msgs[message.author.id][keyVal] = messageVal

    fs.writeFile('./msgs.json', JSON.stringify(client.msgs, null, 4), (err) => {
      if (err) throw err
      message.channel.send('message written')
    })
  }

  if (message.content.startsWith(`${prefix}get `)) {
    let getMessage = message.content.slice(5)
    const saved = client.msgs[message.author.id] || {}
    const _msg = Object.hasOwn(saved, getMessage) && saved[getMessage]
    message.channel.send(_msg || 'No message saved under that name.')
  }

  if (message.content.startsWith(`${prefix}delete `)) {
    let getMessage = message.content.slice(8)
    if (!client.msgs[message.author.id]) return message.channel.send('You have no saved messages.')
    delete client.msgs[message.author.id][getMessage]
    fs.writeFileSync('./msgs.json', JSON.stringify(client.msgs))
    message.channel.send(getMessage + ' has been deleted.')
  }

  if (message.content == `${prefix}list`) {
    let messageList = ''

    for (const key in client.msgs[message.author.id]) {
      messageList += key + ', '
    }

    message.channel.send(messageList || 'You have no saved messages.')
  }

  if (message.content == `${prefix}help`) {
    message.channel.send("To send a message do: !write {messageKey} {message}\nTo get a message do: !get {messageKey}\nTo delete a message !delete {messageKey}\nTo view your messages !list");
  }
})

client.login(process.env.DISCORD_TOKEN)
```

## Add the bot to your server

Now that we've written all of the code, it's time to add this bot to your Discord server!

First start it, with `node --env-file=.env index.js`. You should see `Ready!` in the terminal.

Open **Installation** in the [Discord Developer Portal](https://discord.com/developers/applications) for your app. Enable **Guild Install** and choose **Discord Provided Link** under **Install Link**. Under **Default Install Settings → Guild Install**, select the `bot` scope and give it **View Channels** and **Send Messages**. Save your changes.

Copy the install link and open it in a new tab. Discord has already filled in your app's client ID. Choose **Add to server**, select a test server you manage, and authorize the bot. You should see it in the member list.

Try `!write greeting Hey there!` and then `!get greeting` in a text channel. You should see `Hey there!`. Stop the bot with Ctrl+C, start it again and try `!get greeting` once more. Your message should still be there in `msgs.json`.

## More that you can make

- Community messages, which anyone on the server can use
- A limit on how many messages each person can save
- A command that sends one of your messages at random
