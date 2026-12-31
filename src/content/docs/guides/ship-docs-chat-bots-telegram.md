---
title: "Build and Host a Telegram Bot"
description: "Register a bot with BotFather, write it in Python or JavaScript and keep it online."
type: guide
authors:
  - { name: "ObayM" }
  - { name: "Eric Zilvytis" }
source: "https://github.com/hackclub/ship/blob/main/content/docs/chat-bots/telegram.mdx"
topics: [Bots]
languages: ["Python", "JavaScript"]
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
changed: improved
---

Telegram bots are automated accounts on Telegram that can respond to messages, handle commands, send media, run inline queries, and interact with users through buttons and menus. 

## Creating a Telegram Bot

Telegram bot creation is done entirely through a special bot called **BotFather**.

### Talk to BotFather

Open Telegram and search for [@BotFather](https://t.me/BotFather) (or click the link). Start a conversation and send the `/newbot` command.

### Name your bot

BotFather will ask you for two things:

1. **A display name** for your bot (e.g., "My Awesome Bot") - this can be anything.
2. **A username** for your bot (e.g., `my_awesome_bot`) - this must end in `bot` and be unique across all of Telegram.

### Copy your bot token

After creating the bot, BotFather will give you an **API token** (a long string like `123456789:ABCDefGHIjklMNOpqrsTUVwxyz`). Copy it - you'll need this in your code.

:::danger[Never share your bot token!]
Your bot token gives full control over your bot. Anyone with the token can read messages, send messages, and modify your bot. Never commit it to GitHub. Use environment variables instead. If your token is ever leaked, send `/revoke` to BotFather immediately to generate a new one.
:::

### Set up bot commands (recommended)

Send `/setcommands` to BotFather, select your bot, and send a list of commands in this format:

```
start - Start the bot and get a welcome message
help - List all available commands
ping - Check if the bot is alive
```

This makes your commands appear in Telegram's command menu when users type `/`, giving your bot a much more polished feel.

### Set a description and about text

Use `/setdescription` and `/setabouttext` with BotFather to give your bot a description that appears when users first discover it. This makes your bot look professional!

---

## Building Your Bot

Pick **one** version below. For JavaScript, install the current LTS release of [Node.js](https://nodejs.org/). For Python, install [Python 3](/docs/place-to-code/#python). The terminal commands use Bash.

After creating the `my-telegram-bot` directory, add `.env` to its `.gitignore` file. Create a private `.env` file in that directory and replace the placeholders:

```text title=".env"
TELEGRAM_BOT_TOKEN=your_token
```

### python-telegram-bot (Python)

**Set up your project**

```bash
mkdir my-telegram-bot && cd my-telegram-bot
python3 -m venv .venv
source .venv/bin/activate
pip install python-telegram-bot
```

Or with `uv`:

```bash
uv init my-telegram-bot
cd my-telegram-bot
uv add python-telegram-bot
```

**Create your bot file**

Create a `bot.py` file:

```python title="bot.py"
import os
from telegram import Update
from telegram.ext import Application, CommandHandler, MessageHandler, filters, ContextTypes

TOKEN = os.environ["TELEGRAM_BOT_TOKEN"]

async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(
        "Hey there! I'm alive and ready to go!\n\n"
        "Use /help to see what I can do."
    )

async def help_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(
        "Here's what I can do:\n\n"
        "• /start - Start the bot\n"
        "• /help - Show this message\n"
        "• /ping - Check if I'm alive\n"
        "• Send me any text - I'll echo it back!"
    )

async def ping(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text("Ping pong")

async def echo(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(f"You said: {update.message.text}")

def main():
    app = Application.builder().token(TOKEN).build()

    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("help", help_command))
    app.add_handler(CommandHandler("ping", ping))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, echo))

    print("Bot is running!")
    app.run_polling()

if __name__ == "__main__":
    main()
```

**Run the bot**

```bash
set -a
source .env
set +a
python bot.py
```

Or with `uv`:

```bash
uv run --env-file .env bot.py
```

### grammY (JavaScript)

**Initialize your project**

```bash
mkdir my-telegram-bot && cd my-telegram-bot
npm init -y
npm install grammy
```

**Create your bot file**

Create an `index.js` file:

```javascript title="index.js"
const { Bot } = require('grammy');

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);

bot.command('start', (ctx) =>
  ctx.reply('Hey there! I\'m alive and ready to go!\n\nUse /help to see what I can do.')
);

bot.command('help', (ctx) =>
  ctx.reply(
    'Here\'s what I can do:\n\n' +
    '• /start - Start the bot\n' +
    '• /help - Show this message\n' +
    '• /ping - Check if I\'m alive\n' +
    '• Send me any text - I\'ll echo it back!'
  )
);

bot.command('ping', (ctx) => ctx.reply('Ping pong'));

bot.on('message:text', (ctx) => ctx.reply(`You said: ${ctx.message.text}`));

bot.start();
console.log('Bot is running!');
```

**Run the bot**

```bash
node --env-file=.env index.js
```

:::note[Other languages and frameworks]
Telegram has excellent bot libraries for virtually every language:

- **Go:** [telebot](https://github.com/tucnak/telebot) or [gotgbot](https://github.com/PaulSonOfLars/gotgbot)
- **Rust:** [teloxide](https://github.com/teloxide/teloxide)
- **Java/Kotlin:** [TelegramBots](https://github.com/rubenlagus/TelegramBots)
- **C#:** [Telegram.Bot](https://github.com/TelegramBots/Telegram.Bot)

The concepts are the same across all libraries - use whatever you're most comfortable with!
:::

---

## Polling vs. Webhooks

Telegram bots can receive updates in two ways:

| | Polling | Webhooks |
|---|---|---|
| **How it works** | Your bot constantly asks Telegram "any new messages?" | Telegram pushes new messages to your server |
| **Requires public URL?** | No | Yes (HTTPS) |
| **Best for** | Development, simple deployments | Production, high-traffic bots |
| **Setup difficulty** | Easy | Moderate |

:::note
For a small bot, **polling mode is perfectly fine** and is much simpler to set up. All the code examples above use polling. Only switch to webhooks if you need better performance for a high-traffic bot.
:::

---

## Hosting Your Bot

Test in a private chat with your bot. Send `/ping` and look for `Ping pong`. Stop the local bot with Ctrl+C before moving it to a server. Telegram only allows one polling process per bot.

1. On a Linux server with systemd, copy your project files or clone your repository. Install the same runtime you used locally. From the project directory, run `npm ci` for JavaScript or repeat the virtual environment and package installation steps for Python.
2. Create a fresh `.env` on the server with `TELEGRAM_BOT_TOKEN`. Keep it private with `chmod 600 .env`.
3. Follow [Keeping Apps Running with systemd](/guides/nest-systemd/). Use your project’s absolute path for `WorkingDirectory` and uncomment `EnvironmentFile` with the full path to `.env`. For `ExecStart`, use the full path from `which node` followed by `index.js`, or the full path to `.venv/bin/python` followed by `bot.py`.
4. Enable and start the service. Disconnect from the server and send `/ping` again. If there’s no reply, check the service logs as shown in the systemd guide.

---

## Making Your Bot Stand Out

Here are some features that make a Telegram bot really shine:

- **Inline keyboards** - Add interactive buttons to messages instead of requiring typed commands.
- **Inline mode** - Let users type `@YourBot query` in any chat to use your bot without opening a DM.
- **Rich media** - Send photos, GIFs, stickers, documents, or formatted text with Markdown/HTML.
- **Conversation flows** - Use `ConversationHandler` (python-telegram-bot) or `conversations` (grammy) to build multi-step interactions.
- **Persistent data** - Store user preferences or data using a database so the bot remembers users between restarts.

---

## Troubleshooting

:::caution[Bot is not responding at all?]
Make sure your bot process is actually running on your server. Check logs for any crash errors. Verify that your `TELEGRAM_BOT_TOKEN` environment variable is set correctly. Try sending `/start` as the very first message.
:::

:::caution[Getting 'Conflict: terminated by other getUpdates request'?]
This means two instances of your bot are running at the same time and both are trying to poll for updates. Stop any duplicate processes. Only one instance should be polling at a time.
:::

:::danger[Bot token revoked or invalid?]
If you accidentally leaked your token, BotFather may have revoked it, or you may have revoked it yourself. Go to BotFather, use `/mybots`, select your bot, and generate a new token with "API Token" → "Revoke current token".
:::

:::note[Commands not showing in the menu?]
You need to register your commands with BotFather using `/setcommands`, or programmatically via the `setMyCommands` API method. The command menu won't appear until commands are registered.
:::
