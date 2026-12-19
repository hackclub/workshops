---
title: "Slack app guide"
description: "Build a Slack app that responds to your messages and commands."
topics: [Bots]
difficulty: intermediate
time: "3 hours"
source: https://github.com/hackclub/pixl/blob/main/docs/260-slack.md
license: MIT
ysws: pixl
credits:
  - { name: "Pixl", for: "original guide and MIT copyright holder (2026)", url: "https://github.com/hackclub/pixl" }
last_checked: "2026-12-19"
---

# Slack app guide

^ Hack Club runs on Slack, so a bot or integration is one of the more useful things you can build here. You'll actually use it.

## 1. Create your Slack app

1. Head to [api.slack.com/apps](https://api.slack.com/apps) and click **Create New App**.
2. Select **From scratch**.
3. Pick a workspace to develop against. Use a private test one, not the main Hack Club workspace.

## 2. Configure the app

Under **OAuth & Permissions**, add these bot token scopes:

- `chat:write`: post messages.
- `channels:history`: receive messages from public channels.

Under **Event Subscriptions**, enable events and subscribe to the bot event `message.channels`. Under **Basic Information**, enable **Socket Mode** and generate an app-level token with the `connections:write` scope.

Click **Install to Workspace** and copy the **Bot User OAuth Token** (`xoxb-...`). Keep the app-level token (`xapp-...`) too. If you change scopes or event subscriptions later, reinstall the app to the workspace.

Never commit Slack tokens to GitHub. Store them in a `.env` file and add `.env` to your `.gitignore`.

## 3. Set up the project

Install Node.js, then create a project and add Bolt and dotenv:

```bash
mkdir pixl-slack-bot
cd pixl-slack-bot
npm init -y
npm install @slack/bolt dotenv
```

Create `.env` in this folder:

```dotenv
SLACK_BOT_TOKEN=xoxb-your-bot-token
SLACK_APP_TOKEN=xapp-your-app-token
```

Add `.env` to `.gitignore` before committing your project.

## 4. Start the bot with `@slack/bolt`

Bolt in Socket Mode means you can develop locally without exposing a public port:

Save this code in `index.js`:

```javascript
require('dotenv').config();
const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN
});

// Responds when a user says "ping"
app.message('ping', async ({ message, say }) => {
  await say(`pong! 🏓 <@${message.user}>`);
});

(async () => {
  await app.start();
  console.log('⚡️ Slack bot is running!');
})();
```

Run it from the project folder with `node index.js`. Invite the bot to a public test channel, then send `ping` and check for `pong!`.

## 5. Deploying 24/7

This example runs locally. To keep it online, deploy the Node.js app to a host that supports persistent processes and set both token values as environment variables in that host's settings. Follow the host's deployment instructions and keep the tokens out of your source code.

Adapted from the original guide by Pixl ([source](https://github.com/hackclub/pixl/blob/main/docs/260-slack.md)), copyright (c) 2026 Pixl. The source [MIT License](/licenses/pixl-MIT.txt) is included here.
