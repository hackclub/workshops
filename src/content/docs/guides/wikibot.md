---
title: "WikiBot"
description: "Build a WhatsApp bot with Twilio APIs, in an hour 🕐"
type: workshop
authors:
  - { name: "jajoosam", github: "jajoosam" }
source: "https://workshops.hackclub.com/wikibot/"
license: "CC BY-SA 4.0"
topics: [Bots]
languages: ["JavaScript"]
difficulty: intermediate
time: "1 hour"
imported: true
last_checked: "2026-12-27"
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a29d4e-22b6-786f-afb1-0b580c0d8f4b/4demo.png"
---
Let’s build a WhatsApp bot that looks up a topic and texts you back a short summary. Ask it about raccoons 🦝

![Text message describing the term Wikipedia](https://cdn.hackclub.com/01a29d4e-22b6-786f-afb1-0b580c0d8f4b/4demo.png)

## 🔑 Set up WhatsApp

You’ll need WhatsApp on a phone and a [Twilio account](https://www.twilio.com/try-twilio). Check the trial limits before you start. Test messages use your trial allowance or your account balance.

1. Follow Twilio’s [Try out WhatsApp](https://www.twilio.com/docs/usage/trials/try-out-whatsapp) steps to connect your verified number and send yourself the first test message.
2. On **Try out WhatsApp**, select **Inbound** and send a message from your phone to the number shown. Once you see it arrive, keep this tab open. The bot will reply through **Auto-Reply settings → Custom**.
3. If you have the legacy Console instead, use the [WhatsApp Sandbox](https://www.twilio.com/docs/whatsapp/sandbox) and send the displayed join code to its number. You’ll use **Sandbox settings → When a message comes in** for the same webhook step below.

## 🚀 Getting Started

[Set up a Node.js project](/docs/place-to-code/#nodejs) on your own computer, and add the two packages we need:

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

Twilio can't reach your computer directly, so we need a tunnel: a public address that passes everything on to your server. [cloudflared](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/) makes one for free, without an account. Install it, and run this in a second terminal while your server is running:

```sh
cloudflared tunnel --url http://localhost:3000
```

Copy the HTTPS address ending in `trycloudflare.com` and add `/incoming`. Paste that full URL into the custom webhook field you found earlier in Twilio. Select **POST** and save. Whenever you restart the tunnel, update the address in Twilio and in the next step.

Add `.env` to your project’s `.gitignore`. Create a private `.env` file with two lines, replacing the placeholders with your account’s Auth Token from the Twilio console and that exact webhook URL:

```text title=".env"
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WEBHOOK_URL=https://your-tunnel.trycloudflare.com/incoming
```

The tunnel is public. We’ll [check Twilio’s signature](https://www.twilio.com/docs/usage/webhooks/webhooks-security) before we accept each message. Replace the comment in `server.js` with this check and the echo handler below it:

```js
const { validateRequest } = require('twilio')
app.use('/incoming', (req, res, next) => {
  const valid = validateRequest(
    process.env.TWILIO_AUTH_TOKEN,
    req.get('X-Twilio-Signature') || '',
    process.env.TWILIO_WEBHOOK_URL,
    req.body
  )
  if (!valid) return res.sendStatus(403)
  next()
})
```


```js
app.post('/incoming', (req, res) => {
  const twiml = new MessagingResponse()
  twiml.message(req.body.Body)
  res.writeHead(200, { 'Content-Type': 'text/xml' })
  res.end(twiml.toString())
})
```

Restart the app with `node --env-file=.env server.js` and send `Hello` from your phone. It should reply `Hello`. Use this command from now on so Node loads both settings.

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
  const text = body.Abstract || body.RelatedTopics?.[0]?.Text
  if (!text) return "Sorry, I couldn't find anything about that."
  return body.Heading + '\n\n' + text
}

lookUp('Raccoon').then(console.log)
```

Pretty straight forward, right? 😄 `encodeURIComponent` makes sure that spaces and other special characters survive the trip. If there's no summary, we use the first related topic, and if there isn't one of those either, we say so.

## 🛠️ Putting it all together

Copy `base` and `lookUp` into `server.js`. Keep the signature check. Replace the echo `app.post` with this one. Twilio puts the incoming text in `req.body.Body`. The bot sends that text to DuckDuckGo, so try a public topic without personal details.

```js
app.post('/incoming', async (req, res) => {
  const twiml = new MessagingResponse()
  try {
    const answer = await lookUp(req.body.Body || '')
    twiml.message(answer.slice(0, 1500))
  } catch {
    twiml.message('I couldn’t reach the search service. Try again later.')
  }
  res.writeHead(200, { 'Content-Type': 'text/xml' })
  res.end(twiml.toString())
})
```

Restart `server.js` and send `Raccoon`. You should get a short description in WhatsApp. If you get a 403 response in the tunnel, make sure the full HTTPS URL in `.env` matches Twilio’s webhook exactly, including `/incoming`. Stop the server and the tunnel with Ctrl+C when you’re done.

## ⚡ What's next?

Now that you know how to build a bot on WhatsApp, try sending notifications to yourself, and use different JSON APIs to create bots 🤖

Here are some you can play with 👇

- [QOTD API](https://favqs.com/api/qotd) (Gives you a new quote everyday)
- [Jokes API](https://icanhazdadjoke.com/api) (Warning: jokes are **bad**)
- [Chuck Norris](https://api.chucknorris.io/jokes/random) (Jokes on _American Rajinikanth_)
- [Datamuse API](https://www.datamuse.com/api) (A super cool API to find meaningful/rhyming words with specific criteria)

The code for my own WikiBot, which is a little different, is on [GitHub](https://github.com/jajoosam/wikibot), feel free to refer to it ✨
