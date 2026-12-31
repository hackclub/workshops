---
title: "Keeping Bots Running with PM2"
description: "Keep a bot or script alive in the background and across reboots with PM2."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://guides.hackclub.app/index.php/PM2"
topics: [Terminal]
languages: ["JavaScript", "Python"]
difficulty: beginner
time: "15 minutes"
finish: false
imported: true
license: "CC BY-SA 4.0"
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d7fa-7890-a586-2c4c26c286ac/nest-pm2.png"
---

Building a Discord or Slack bot? PM2 can keep it running after you close the terminal, restart it if it crashes and restore it when your Linux server boots.

### 1. Installation

Use the same account that normally runs your project. Install a current [Node.js LTS release](https://nodejs.org/en/download/) with npm if `node -v` or `npm -v` is missing. A user-level Node version manager lets you install PM2 without root.

Now, install PM2:

```bash
npm install -g pm2
```

### 2. Start Your Bot

Open your project folder and check that the bot runs normally, then stop that copy with Ctrl+C. Pick **one** command below. Use your actual entry file and choose a name in place of `my-bot`. That name is how you'll find the process again.

**Node.js:**

```bash
pm2 start index.js --name "my-bot"
```

Python:

```bash
pm2 start app.py --name "my-bot" --interpreter python3
```

Bun:

```bash
pm2 start "bun run index.ts" --name "my-bot"
```

If your Python bot uses a virtual environment, use its interpreter path, for example `--interpreter .venv/bin/python`.

```bash
pm2 list
pm2 logs my-bot --lines 100
```

Look for `online` in the process list. The second command shows the latest output and keeps watching for new lines. If the restart count keeps climbing, check the first error in those logs. Press Ctrl+C to leave the log viewer. The bot keeps running.

### 3. Make it survive reboots

Run `pm2 startup` as your regular user. On a supported system, PM2 prints a command for an administrator to run. Check that the username, home directory and Node path are yours, then run that generated command if you have permission. On a managed server you may need the administrator to do this part.

Once that [startup service](https://pm2.keymetrics.io/docs/usage/startup/) is installed, run `pm2 save` as the bot's user. This records the current list of apps to restore at boot. Check `pm2 list` after the next reboot.

### 4. Manage your bot

- `pm2 restart my-bot` picks up changes to your code.
- `pm2 stop my-bot` pauses the bot. Use `pm2 restart my-bot` to bring it back.
- `pm2 delete my-bot` removes it from PM2 without deleting your project files. Save the updated list with `pm2 save`. If the list is empty, use `pm2 save --force` to clear the saved list too.
