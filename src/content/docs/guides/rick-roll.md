---
title: "Rickroll"
description: "Use the Nexmo API to call a phone and rickroll whoever picks up."
type: workshop
authors:
  - { name: "MatthewStanciu", github: "MatthewStanciu" }
source: "https://workshops.hackclub.com/rick_roll/"
license: "CC BY-SA 4.0"
topics: [Web]
category: "Web apps"
languages: ["JavaScript"]
difficulty: beginner
time: "45 minutes"
imported: true
---

_This workshop requires advance preparation by a club leader. If you are a club leader, [click here](/guides/rick-roll-leader/) to view the preparation steps._

[![Person with an open mouth, singing](https://cdn.hackclub.com/01a2b495-1874-72bc-b229-07d7df97e3f6/0.jpg)](https://www.youtube.com/watch?v=dQw4w9WgXcQ)

Rickrolling has been around since the early days of the Internet. But have you ever wanted to take rickrolling to the next level, into the realm of phones? That’s what you’re going to do today. In this workshop, you’re going to build a Node.js web app that calls your phone and rickrolls you.

## Getting started

Nexmo is a service that provides easy-to-use phone APIs: SMS, voice, and so on. If you've ever heard of Twilio, it's a lot like that. It's called [Vonage](https://developer.vonage.com) these days, so that's the name you'll see in the code. We're going to use its Voice API to place a call and play an audio stream of Never Gonna Give You Up.

[Set up a Node.js project](/guides/place-to-code/#nodejs) on your own computer, then add the package that talks to Vonage, by running this in the terminal:

```sh
npm install @vonage/server-sdk
```

The first thing we need to do is authenticate with the Nexmo API. Your club leader should have created an account for your club and generated an API key, API secret, Application ID, and a private key stored as a file.

We use environment variables to make sensitive details in our code private. Environment variables are essentially “secret” variables: the server knows what they are, but they’re not in the code for anyone to see.

Environment variables are stored in a `.env` file. In order to keep the contents of the file private, never share it or put it on GitHub. We use `process.env.ENV_VARIABLE_NAME` to refer to environment variables in code.

Let’s create a `.env` file and store the credentials we need for authenticating with Nexmo. Once you’ve created a new `.env` file, get the API key, API secret, and Application ID from your club leader and add them to the file:

```
API_KEY=aPIkEyFrOmYouRcLuBLeaDEr
API_SECRET=aPisECReTfROmyOURcluBLeAdER
APP_ID=application-id-from-your-club-leader
```

## Setting up Nexmo

Navigate back to the `index.js` file and import the Vonage package:

```js
const { Vonage } = require('@vonage/server-sdk')
```

Next, let’s create a new instance of Vonage and pass in the API credentials we stored in the `.env` file.

```js
const { Vonage } = require('@vonage/server-sdk')

const vonage = new Vonage({
  apiKey: process.env.API_KEY,
  apiSecret: process.env.API_SECRET,
  applicationId: process.env.APP_ID,
  privateKey: './private.key'
})
```

We're almost done. The last thing Vonage needs is the private key.

Instead of offering a private key in plain text, Nexmo saves it in a file called `private.key`.

Obtain the `private.key` file from your club leader and put it in your project folder, next to `index.js`. Like `.env`, it stays off GitHub.

Once your `private.key` file is there, you’re all set to start making calls!

## Making a call

Interaction with the Nexmo Voice API happens via Nexmo Call Control Objects (NCCOs). NCCOs exist as [JSON arrays](https://www.w3schools.com/js/js_json_arrays.asp), so you can include one action, or you can chain actions together to create an interactive flow in your call. Check out the [full list of NCCOs in Nexmo’s documentation](https://developer.nexmo.com/voice/voice-api/ncco-reference) to see what you can do with Nexmo's Voice API.

For now, all we want is a single `stream` NCCO to play a stream of audio from an mp3 file. In Nexmo, this looks like:

```json
[
  {
    "action": "stream",
    "streamUrl": ["https://acme.com/streams/music.mp3"]
  }
]
```

The `streamUrl` is also stored as an array, which means you can either pass in one URL, or you can chain URLs together to play synchronously. Note that you must pass in a link to an mp3 file online; you can’t upload your own mp3 file and link to the local file.

Let’s create a NCCO in our project. At the end of the `index.js` file, add:

```js
const ncco = [
  {
    action: 'stream',
    streamUrl: ['']
  }
]
```

Finally, let’s pass in a link to Never Gonna Give You Up:

```js
const ncco = [
  {
    action: 'stream',
    streamUrl: [
      'https://raw.githubusercontent.com/hackclub/hackclub/master/workshops/rick_roll/never-gonna-give-you-up.mp3'
    ]
  }
]
```

Awesome! Now that we’ve given Nexmo instructions for a call, it’s time to place a call.

Calls are created with `vonage.voice.createOutboundCall`. Here’s what creating a call with Nexmo looks like:

```js
vonage.voice.createOutboundCall({
  to: [{ type: 'phone', number: 'PHONE_NUMBER' }],
  from: { type: 'phone', number: 'NEXMO_PHONE_NUMBER' },
  ncco
})
  .then((call) => console.log(call))
  .catch((error) => console.error(error))
```

We’re ready to rickroll! Add the above code block at the bottom of your `index.js` file. Replace `PHONE_NUMBER` with your phone number and `NEXMO_PHONE_NUMBER` with the number your club leader provides you with.

Your entire `index.js` file should now look like this:

```js
const { Vonage } = require('@vonage/server-sdk')

const vonage = new Vonage({
  apiKey: process.env.API_KEY,
  apiSecret: process.env.API_SECRET,
  applicationId: process.env.APP_ID,
  privateKey: './private.key'
})

const ncco = [
  {
    action: 'stream',
    streamUrl: [
      'https://raw.githubusercontent.com/hackclub/hackclub/master/workshops/rick_roll/never-gonna-give-you-up.mp3'
    ]
  }
]

vonage.voice.createOutboundCall({
  to: [{ type: 'phone', number: 'PHONE_NUMBER' }],
  from: { type: 'phone', number: 'NEXMO_PHONE_NUMBER' },
  ncco
})
  .then((call) => console.log(call))
  .catch((error) => console.error(error))
```

Run it with `node --env-file=.env index.js`. You should receive a call from Nexmo, and Never Gonna Give You Up should start playing!

## Hacking

Rickrolling yourself is just the beginning. Take a look at [Nexmo’s documentation](https://developer.nexmo.com/documentation) to see all of the different APIs they offer. You can chain multiple audio streams together, program an entire conversation, chain multiple events together based on user input, and the list goes on. Now is your time to get wild and push the limits of interacting with phones.
