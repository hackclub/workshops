---
title: "WikiBot"
description: "Build a WhatsApp bot with Twilio APIs, in 30 minutes 🕐"
type: workshop
authors:
  - { name: "jajoosam", github: "jajoosam" }
source: "https://workshops.hackclub.com/wikibot/"
license: "CC BY-SA 4.0"
topics: [Bots]
languages: ["JavaScript"]
difficulty: beginner
time: "30 minutes"
imported: true
last_checked: "2026-12-27"
---
A few months ago, I'd started making chatbots on [Telegram](https://t.me)—I'd seen APIs for WhatsApp but they were unofficial and there was a chance for getting your number blocked 📱 ❌

A week ago, I saw that [Twilio](https://twilio.com) had an official WhatsApp API. 30 minutes later, I made a [Wikipedia bot on WhatsApp](https://wikibot.4ty2.fun) 👇

![Text message describing the term Wikipedia](https://cdn.hackclub.com/01a29d4e-22b6-786f-afb1-0b580c0d8f4b/4demo.png)

This is a workshop to help you make a something like this, and make your own chatbots on WhatsApp, in just 30 minutes 🎓

## 🔑 Accounts and Keys

First, Sign up for [Twilio](https://www.twilio.com/try-twilio)—it's free and you won't need a credit card 💳

![Input fields for signing up for an account](https://cdn.hackclub.com/01a29d4e-2a7f-7ce4-918b-17fcf40e3d47/0twilio_signup.png)

Once you're done verifying your phone number, select Products > Programmable SMS and then continue to name your project.

![Project creation interface showing 4 boxes](https://cdn.hackclub.com/01a29d4e-321e-7ad5-82c6-a33d3b44fda1/1twilio_products.png)

Feel free to skip steps for adding teammates—you won't need that for now.

Your project has an Account SID and an Auth Token. You don't need them for this bot, because it only answers messages. If you want it to send messages on its own later, this is where they are. Never share the token 👇

![Project dashbaord with authorization tokens highlighted](https://cdn.hackclub.com/01a29d4e-396c-7a78-aa98-e44109f72c7c/5auth_token.png)

The final step—[set up your WhatsApp Sandbox](https://www.twilio.com/console/sms/whatsapp/sandbox)—choose any number, and join your sandbox following instructions on the page.

![Settings page with information on setting up](https://cdn.hackclub.com/01a29d4e-2342-7e67-9b78-4780fb677d39/0image.png)

…and you're done with credential setup! Don't worry, that was the toughest part of this tutorial 😛

## 🚀 Getting Started

[Set up a Node.js project](/guides/place-to-code/#nodejs) on your own computer, and add the two packages we need:

```sh
npm install express twilio
```

Then create a file called `server.js`:

```js title="server.js"
const express = require('express')
const { MessagingResponse } = require('twilio').twiml

const app = express()
app.use(express.urlencoded({ extended: false }))

// Our webhook handler goes here

app.listen(3000, () => console.log('Listening on port 3000'))
```

This is an `express` server, and it can read the messages Twilio sends. Run it with `node server.js`. When you change your code, stop it with <kbd>Ctrl</kbd>+<kbd>C</kbd> and run it again.

We still need to give Twilio a URL to send incoming messages to, though 🔗

Let's go back to the [WhatsApp Sandbox](https://www.twilio.com/console/sms/whatsapp/sandbox), and put in a webhook URL for incoming messages.

![Image of a webhook URL](https://cdn.hackclub.com/01a29d4e-4506-7c8d-9eb5-81db05476ed1/2sandbox_webhook_url.png)

Twilio can't reach your computer directly, so we need a tunnel: a public address that passes everything on to your server. [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/) makes one for free, without an account. Install it, and run this in a second terminal while your server is running:

```sh
cloudflared tunnel --url http://localhost:3000
```

It prints an address that ends in `trycloudflare.com`. The webhook URL is that address + `/incoming`. You get a new address every time you start the tunnel, so update it in the sandbox when that happens.

We can now finally read messages that are sent to the bot. Add a webhook handler with a simple `console.log()` 👇

```js
app.post('/incoming', (req, res) => {
  console.log(req.body)
})
```

When you send a message to your bot, you should be able to see something like this in your terminal 👨‍💻

![Console output of a program running](https://cdn.hackclub.com/01a29d4e-56cb-7534-99c8-927167a43f4a/6app_running.png)

Building an Echo bot would look something like this, using `twiml` to write a message 👇

```js
app.post('/incoming', (req, res) => {
  const twiml = new MessagingResponse()
  twiml.message(req.body.Body)
  res.writeHead(200, { 'Content-Type': 'text/xml' })
  res.end(twiml.toString())
})
```

But, since we're actually trying to build a useful bot—let's use informative APIs!

## 🌐 Fetching Information

DuckDuckGo has an amazing, free instant answer API. It takes in a query and returns back a summary from Wikipedia and more.

A few examples 👉 [Wikipedia](https://api.duckduckgo.com/?skip_disambig=1&format=json&pretty=1&q=Wikipedia), [MacBook Pro](https://api.duckduckgo.com/?skip_disambig=1&format=json&pretty=1&q=MacBook%20Pro), [Twilio](https://api.duckduckgo.com/?skip_disambig=1&format=json&pretty=1&q=Twilio)

I spent some time creating a decent parser which usually returns information from this API. Try saving this code as `test.js` and run it with `node test.js`. Your terminal should tell you about raccoons 😛

```js title="test.js"
const base =
  'https://api.duckduckgo.com/?skip_disambig=1&format=json&q='

async function lookUp(query) {
  const response = await fetch(base + encodeURIComponent(query))
  const body = await response.json()
  const text = body.Abstract || body.RelatedTopics[0]?.Text
  if (!text) return "Sorry, I couldn't find anything about that."
  return body.Heading + '\n\n' + text
}

lookUp('Raccoon').then(console.log)
```

Pretty straight forward, right? 😄 `encodeURIComponent` makes sure that spaces and other special characters survive the trip. If there's no summary, we use the first related topic, and if there isn't one of those either, we say so.

## 🛠️ Putting it all together

To make our actual bot, copy `base` and the `lookUp` function into `server.js`. All we need to do now is get the query from our request, which we can get as `req.body.Body`, and use `twiml` to send back what `lookUp` found

```js
app.post('/incoming', async (req, res) => {
  const twiml = new MessagingResponse()
  twiml.message(await lookUp(req.body.Body))
  res.writeHead(200, { 'Content-Type': 'text/xml' })
  res.end(twiml.toString())
})
```

You now have a fully-functioning WhatsApp bot! Send anything you want to know about your bot 🤖 and you should see it respond super fast 💬 ⚡

Adding welcome messages and a little formatting is quite simple, look at [my own bot](https://github.com/jajoosam/wikibot) to see how I did it 👨‍💻

## 🔗 Sharing the bot

For others to use this bot, they'll need to join your sandbox first—and send a message just like you did earlier 👉 `join <two-words>`

You can create links with this text too. For example, this link lets you join my bot 👇

    https://wa.me/14155238886?text=join ultramarine-tapir

`14155238886` is my bot's number, while `ultramarine-tapir` is the sandbox phrase.

Now, go ahead and share your bot on the `#ship` channel on the [Hack Club Slack](https://slack.hackclub.com)!

## ⚡ What's next?

Now that you know how to build a bot on WhatsApp, try sending notifications to yourself, and use different JSON APIs to create bots 🤖

Here are some you can play with 👇

- [QOTD API](https://favqs.com/api/qotd) (Gives you a new quote everyday)
- [Jokes API](https://icanhazdadjoke.com/api) (Warning: jokes are **bad**)
- [Chuck Norris](https://api.chucknorris.io/jokes/random) (Jokes on _American Rajinikanth_)
- [Datamuse API](https://www.datamuse.com/api) (A super cool API to find meaningful/rhyming words with specific criteria)

The code for my own WikiBot, which is a little different, is on [GitHub](https://github.com/jajoosam/wikibot), feel free to refer to it ✨
