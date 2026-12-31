---
title: "Make a Slack Bot"
description: "Make a Slack bot that responds to custom slash commands."
type: guide
authors:
  - name: "Hack Club"
source: "https://stardance.hackclub.com/missions/slack-bot/guide"
license: none
ysws: stardance
topics: ["Bots"]
languages: ["JavaScript"]
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/019e4e08-044a-7577-995f-e135b03ca9a3/image.png"
---

## Introduction

Ever wanted to have your own Slack bot which responds to your commands, automates your tasks, and other stuff in Hack Club? In this guide, you will learn how to:

-   Create a Slack app
-   Build a Slack bot using JavaScript
-   Add slash commands such as `/ping`
-   Deploy your bot in [Hack Club Nest](https://nest.hackclub.com) for free
-   Keep your bot online 24/7

This guide assumes no JavaScript experience. If you want a short intro to JavaScript first, read MDN’s friendly overview: [MDN JavaScript Introduction](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction)

The stack we’ll use:

-   JavaScript (no prior coding required)
-   Node.js
-   Slack Bolt
-   Socket Mode
-   Nest @ Hack Club

By the end of this tutorial you’ll have your own fully hosted Slack bot.

* * *

## What you'll need

Before you start, gather these things:

-   A Hack Club Slack account
-   A GitHub account (for publishing your code)
-   An approved Hack Club Nest container for the optional hosting steps
-   Node.js and npm installed locally
-   A code editor — VS Code is recommended

> [!NOTE]
> **New to JS?** This [MDN intro](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Introduction) is a good quick primer.
>
> **What’s Nest?** It's Hack Club's hosting service for students. The [Nest quickstart](https://guides.hackclub.app/index.php/Quickstart) walks you through applying with Hack Club Auth and a public SSH key. You can run the bot locally while you wait for approval.

### What we’re building

A Slack bot that responds to slash commands. A slash command is a command you type starting with a slash — for example:

```
/mybot-ping
/mybot-hello
/mybot-status
```

When a user runs one of these commands, the bot can show information, send messages, run automations, hit APIs, run workflows, and more. If you make a command like `/mybot-joke`, you can have the bot fetch a joke from an API and send it in the channel.

* * *

## Set up your Slack app

First, let’s name your bot! Give it a unique name to ensure it doesn’t overlap with anything already on slack. This guide uses “My cool bot” as the example.

Before you can write any code, you need to register your bot with Slack and grab the tokens it’ll use to authenticate.

### 1\. Create the app

1.  Go to the Slack Apps dashboard: [https://api.slack.com/apps](https://api.slack.com/apps) and click **Create New App → From scratch**.
2.  Type your bot’s name and pick the Hack Club workspace.
3.  Click **Create App**.

### 2\. Enable Socket Mode

Socket Mode lets your bot talk to Slack over a WebSocket so you don’t need a public URL.

1.  Open the **Socket Mode** page in your app’s left sidebar.
2.  Toggle **Enable Socket Mode** on.

![Slack's Socket Mode page with an arrow to the Enable Socket Mode switch](https://cdn.hackclub.com/019e4e36-5cef-7730-8be8-f54a2a47abbe/image.png)

Socket Mode needs an *App-Level Token* with the `connections:write` scope. If Slack already had you create and copy one when you enabled Socket Mode, skip to step 3. Otherwise, create it below.

1.  Open **Basic Information** in the left sidebar.  
    ![Slack's Basic Information page](https://cdn.hackclub.com/019e4e38-33ce-7846-8297-9e673a78e80a/image.png)
2.  Scroll to **App-Level Tokens** and click **Generate Token and Scopes**.  
    ![An arrow to the Generate Token and Scopes button](https://cdn.hackclub.com/019e4e58-6018-7879-a809-11e783023b46/image.png)
3.  Give the token a name (e.g. `my-bot-socket`) and add the `connections:write` scope.  
    ![The window for a new token with its name, the connections:write scope and the Generate button outlined](https://cdn.hackclub.com/019e4e5a-5f07-71d8-9a9d-414521d23add/image.png)
4.  Click **Generate** and copy the token immediately. App-level tokens start with `xapp-`.  
    ![The new app-level token with a Copy button](https://cdn.hackclub.com/019e4e71-4726-7aff-a486-4620b141a10c/Screenshot%202026-05-22%20121630.png)

> [!WARNING]
> Slack has two token types — keep them straight:
>
> -   **Bot User OAuth Token** (starts with `xoxb-`) — used by your bot to perform actions like sending messages.
> -   **App-Level Token** (starts with `xapp-`) — used for Socket Mode and other app-level functionality.
>
> Treat both like passwords. Don’t share them, don’t commit them to GitHub.

### 3\. Set bot scopes

Scopes tell Slack what your bot is allowed to do.

1.  Open **OAuth & Permissions** in the left sidebar.  
    ![An arrow to OAuth & Permissions in Slack's left sidebar](https://cdn.hackclub.com/019e4e6a-853f-7557-abda-c1257a44dc1d/image.png)
    
2.  Under **Bot Token Scopes**, add:  
    ![An arrow to the Add an OAuth Scope button under Bot Token Scopes](https://cdn.hackclub.com/019e4e6c-dfde-7481-bb86-ab033e26b950/image.png)
    
    ```
    commands
    ```
    
    This lets the app register slash commands. The examples reply with `respond()`, so they don't need access to channel history or mentions.
    

### 4\. Install the app to your workspace

1.  Go to **Install App** in the left sidebar and click **Install to Workspace**.
2.  Grant permissions.  
    ![Slack's Install App page with an arrow to the install button](https://cdn.hackclub.com/019e4e75-1181-7a8b-be19-fc0b36c92ca6/image.png)
3.  Back on **OAuth & Permissions**, you’ll see the **Bot User OAuth Token** (starts with `xoxb-`). Copy and save it.  
    ![An arrow to the Copy button next to the Bot User OAuth Token](https://cdn.hackclub.com/019e4e7c-cbc7-7b84-b607-ec62d2f7bacf/image.png)

### 5\. Add a slash command

1.  Open **Slash Commands** in the left sidebar and click **Create New Command**.  
    ![An arrow to the Create New Command button on the Slash Commands page](https://cdn.hackclub.com/019e4e7d-f648-74bc-bbaa-15cea4f1ebb1/image.png)
2.  Enter a command name like `/my-cool-bot-ping` and provide a short description and usage hint.
3.  Click **Save**.

> [!NOTE]
> **Why `/my-cool-bot-` and not just `/ping`?** The Hack Club Slack workspace has many bots installed, and generic command names like `/ping` collide with other bots (which will prevent your bot from running properly!). Prefix yours with a short tag of your bot’s name (here `my-cool-bot` for “My cool bot”) so commands look like `/my-cool-bot-ping`, `/my-cool-bot-hello`, etc.
>
> Keep a note of the *exact* command name — it’s case-sensitive and you’ll reference it in your code.

### Where to find tokens later

If you lose a token, you can always go back:

-   **App-Level Token (`xapp-`)** — **Basic Information** → **App-Level Tokens** → click the token name.
-   **Bot User OAuth Token (`xoxb-`)** — **OAuth & Permissions** → look for **Bot User OAuth Token** after installing the app.

* * *

## Build the bot locally

Now we’ll create the Node project, drop in the bot code, and run it on your machine.

### 1\. Create the project

1.  Create a new folder for your project and open it in VS Code.
    
2.  Open the integrated terminal with **Terminal → New Terminal** so commands run inside the project folder.
    
3.  Initialize the project and install dependencies:
    
    ```shell
    npm init -y
    npm install @slack/bolt dotenv
    ```
    

> [!NOTE]
> **`npm: command not found` / `npm is not recognized`?** You don’t have Node.js installed. Download it from [nodejs.org/en/download](https://nodejs.org/en/download), then re-run the commands above.

> [!WARNING]
> Run all commands with the project folder as your terminal’s working directory. If your terminal is sitting somewhere else, `npm install` will create files in the wrong place.

### 2\. Store your tokens in `.env`

Create a `.env` file in the project folder and paste your two tokens:

```
SLACK_BOT_TOKEN=xoxb-...   # Bot User OAuth Token (from OAuth & Permissions)
SLACK_APP_TOKEN=xapp-...   # App-Level Token (from Basic Information → App-Level Tokens)
```

Then create a `.gitignore` so `.env` never gets committed:

```
node_modules
.env
```

> [!NOTE]
> **Why a `.env` file?** It keeps secrets out of your code, which means you can push your repo to GitHub without leaking tokens. Always add `.env` to `.gitignore`.

### 3\. Write the bot

Create `index.js` in the project folder and paste this:

```javascript
require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/my-cool-bot-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();
```

> [!WARNING]
> If you used a different slash command name in the Slack dashboard, change `/my-cool-bot-ping` here to match.

### 4\. Run the bot

```shell
node index.js
```

If it works, you’ll see:

```
bot is running!
```

Test your slash command in Slack — type `/my-cool-bot-ping` in a channel. The bot should reply with the time it took `ack()` to finish. This can be 0 ms, since it only measures the local call. You can test it out [in this channel](https://hackclub.enterprise.slack.com/archives/C0P5NE354)

> [!WARNING]
> Do **NOT** test your bot in busy channels. Test it in [#bot-spam](https://hackclub.enterprise.slack.com/archives/C0P5NE354) or create your own channel to test it out!

![The bot's answer in Slack: Pong! Latency: 1ms](https://cdn.hackclub.com/019e4e05-aef2-7b7c-8064-8599e2b8b368/image.png)

> [!TIP]
> **Nothing happens when you run the command?**
>
> -   Make sure your terminal is in the project folder (the one containing `index.js`).
> -   Double-check you copied the right token into the right variable. `xoxb-` goes in `SLACK_BOT_TOKEN`; `xapp-` goes in `SLACK_APP_TOKEN`.
> -   Watch the terminal where `node index.js` is running for errors.

### How the command code works

```javascript
app.command("/my-cool-bot-ping", async ({ ack, respond }) => {
  await ack();
  // your code here
});
```

| Part | What it does |
| --- | --- |
| `app.command()` | Handles a command you registered in Slack |
| `"/my-cool-bot-ping"` | The exact name you registered |
| `async` | Allows asynchronous operations like API calls |
| `ack()` | Acknowledges the command to Slack |
| `respond()` | Sends a message back to Slack |

> [!WARNING]
> `ack()` is required, and it needs to run within ~3 seconds. If you don’t acknowledge in time, Slack thinks the command failed and shows the user an error.

* * *

## Add more commands

Your bot is up. Now let’s extend it with a help command and a couple of API-backed commands.

### Help command

```javascript
app.command("/my-cool-bot-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text:
`Available Commands:
/my-cool-bot-ping - Check that the bot is running
/my-cool-bot-catfact - Get a cat fact`
  });
});
```

![Example](https://cdn.hackclub.com/019e4e08-044a-7577-995f-e135b03ca9a3/image.png)

### Cat fact command (using an API)

To make API requests, install `axios`:

```shell
npm install axios
```

At the top of `index.js`, add:

```javascript
const axios = require("axios");
```

Then add this command:

```javascript
app.command("/my-cool-bot-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});
```

![Example](https://cdn.hackclub.com/019e4e0a-7a33-7c16-9c38-53e620ff89af/image.png)

### Joke command (one more example)

```javascript
app.command("/my-cool-bot-joke", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart");
    await respond({
      text:
`${response.data.setup}

${response.data.delivery}`
    });
  } catch (err) {
    await respond({ text: "Failed to fetch a joke." });
  }
});
```

### The whole bot

Here's everything together, with the joke added to the help command. Change `my-cool-bot` to your own bot's name everywhere.

<details>
<summary>The whole index.js</summary>

```js
require("dotenv").config();

const { App } = require("@slack/bolt");
const axios = require("axios");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/my-cool-bot-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/my-cool-bot-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text:
`Available Commands:
/my-cool-bot-ping - Check that the bot is running
/my-cool-bot-catfact - Get a cat fact
/my-cool-bot-joke - Get a joke`
  });
});

app.command("/my-cool-bot-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});

app.command("/my-cool-bot-joke", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart");
    await respond({
      text:
`${response.data.setup}

${response.data.delivery}`
    });
  } catch (err) {
    await respond({ text: "Failed to fetch a joke." });
  }
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();
```

</details>

### How API commands work

Both the cat fact and joke commands follow the same flow:

1.  User runs a slash command
2.  The bot receives the command
3.  The bot sends a request to an API
4.  The API returns data
5.  The bot sends that data back into Slack

The common ingredients:

-   `axios` — to make API requests
-   `try/catch` — to prevent crashes if the API fails
-   `respond()` — to send messages back to Slack

You can repeat this pattern for as many commands as you want. Register each command in Slack, save your changes, then restart `node index.js`. Browse [free-apis.github.io](https://free-apis.github.io/#/browse) for free APIs to play with.

> [!NOTE]
> **API gotchas:**
>
> -   APIs have rate limits — always use `try/catch` so a failed request doesn’t crash your bot.
> -   Some APIs require authentication — put their API keys in `.env`, never in your code.

* * *

## Push to GitHub

Before deploying, get your code into a GitHub repository.

1.  Create a new (empty) repository on GitHub.
    
2.  In your project folder, run:
    
    ```shell
    git init
    git add index.js package.json package-lock.json .gitignore
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
    git push -u origin main
    ```
    

> [!WARNING]
> Double-check your `.gitignore` includes `.env` before you push. You can verify the file is being ignored by running `git status` — `.env` shouldn’t appear.

* * *

## Run it 24/7 on Nest

Right now your bot stops the moment you close your terminal. To keep it online 24/7, we’ll deploy it to [Nest](https://nest.hackclub.com) and run it as a systemd service.

### 1\. SSH into the server

1.  Make sure you have a Nest account (see the [Nest Quickstart Guide](https://guides.hackclub.app/index.php/Quickstart) if you’re unsure how to log in).
2.  Stop the bot on your computer with `Ctrl+C`. Use `ssh username@hackclub.app`, replacing `username` with your Nest username. The setup commands below assume you're root inside your container. Check with `whoami`.

### 2\. Install the prerequisites

`node`, `npm`, and `git` aren’t installed by default, so you have to install them if you havent before:

```shell
apt update
apt install -y git curl ca-certificates nano
curl -fsSL https://deb.nodesource.com/setup_lts.x | bash -
apt install -y nodejs
```

### 3\. Clone your repo

```shell
useradd --system --create-home slackbot
su -s /bin/bash slackbot
cd ~
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git bot
cd bot
npm ci
```

Replace `YOUR_USERNAME` and `YOUR_REPO` before cloning. The first two commands create and switch to a separate account for the bot. Run `pwd` and note its output for the service file below.

### 4\. Recreate the `.env` on the server

Your `.env` isn’t in the repo (we gitignored it), so create it here:

```shell
nano .env
```

Paste in the same `SLACK_BOT_TOKEN` and `SLACK_APP_TOKEN` you had locally. To save and exit in nano: press `Ctrl+O`, then `Enter`, then `Ctrl+X`.

Test it runs:

```shell
node index.js
```

Try a slash command in Slack. If the bot responds, kill the process (`Ctrl+C`). We’ll set it up to run on its own next.

### 5\. Run as a systemd service

Without systemd, your bot stops when you disconnect SSH, when the server restarts, or when the process crashes. systemd keeps it alive.

Type `exit` once to get back to the root shell. We'll create a system service that runs as `slackbot`.

1.  Create a service file:
    
    ```shell
    nano /etc/systemd/system/slackbot.service
    ```
    
2.  Paste this in (set `WorkingDirectory` to the path you got from `pwd`):
    
    ```ini
    [Unit]
    Description=Slack Bot
    After=network-online.target
    Wants=network-online.target
     
    [Service]
    Type=simple
    User=slackbot
    Restart=always
    RestartSec=5
    WorkingDirectory=/home/slackbot/bot
    ExecStart=/usr/bin/node index.js
     
    [Install]
    WantedBy=multi-user.target
    ```
    

Save and exit (`Ctrl+O`, `Enter`, `Ctrl+X`).

> [!NOTE]
> `ExecStart` assumes `node` lives at `/usr/bin/node`, which is where the NodeSource package puts it. Confirm with `which node` and update the path if it differs.

1.  Reload, enable, and start it:
    
    ```shell
       systemctl daemon-reload
       systemctl enable --now slackbot.service
    ```
    
2.  Confirm it’s up and watch the logs:
    
    ```shell
       systemctl status slackbot.service
       journalctl -u slackbot.service -f
    ```
    

Congratulations, your bot is now running 24/7!

## Troubleshooting & next steps

### Checking logs

If anything misbehaves on Nest, check the systemd logs:

```shell
        journalctl -u slackbot.service
```

### Common deployment issues

-   **Wrong token** — confirm `xoxb-` is in `SLACK_BOT_TOKEN` and `xapp-` is in `SLACK_APP_TOKEN`.
-   **Missing `.env`** — the file lives on the server now, not in your repo.
-   **Wrong working directory** — the `WorkingDirectory=` line in `slackbot.service` must point to the absolute path of your project on Nest.
-   **Missing dependencies** — re-run `npm install` inside the project folder on Nest.

### Lifecycle commands

Control the running bot from the Nest shell:

```shell
systemctl start slackbot.service     # start
systemctl stop slackbot.service      # stop
systemctl restart slackbot.service   # restart
```

### Further reading

-   [Slack Docs](https://docs.slack.dev)
-   [Slack Bolt JS Tutorial](https://docs.slack.dev/tools/bolt-js/getting-started/)
-   [Node.js Docs](https://nodejs.org/)
-   [Nest Quickstart Guide](https://guides.hackclub.app/index.php/Quickstart)

### Ideas to extend your bot

-   Daily standup reporter (posts a summary at 9am)
-   Fun facts bot (`/my-cool-bot-fact`)
-   Moderation: auto-flag messages with banned words
-   Games: trivia bot with score tracking
-   Integrations: post GitHub PR updates
