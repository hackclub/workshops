---
title: "Build and Host a Discord Bot"
description: "Create a Discord application, write a bot in JavaScript or Python and keep it online."
type: guide
authors:
  - { name: "ObayM" }
  - { name: "Eric Zilvytis" }
source: "https://github.com/hackclub/ship/blob/main/content/docs/chat-bots/discord.mdx"
topics: [Bots]
languages: ["JavaScript", "Python"]
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
changed: rewritten
---

Discord bots are automated programs that run inside Discord servers, responding to commands, moderating chats, playing music, or doing just about anything you can imagine. 

## Creating a Discord Bot Application

Before writing any code, you need to register a bot on Discord's Developer Portal.

### Create an application

Go to the [Discord Developer Portal](https://discord.com/developers/applications) and click **"New Application"**. Give it a name and accept the terms of service.

On **General Information**, copy the **Application ID**. The JavaScript example calls it `CLIENT_ID`. You’ll use it to tell Discord which app owns your commands.

### Copy your bot token

On the Bot page, click **"Reset Token"** to generate a new token, then copy it. You will need this in your code to log in as the bot.

:::danger[Never share your bot token!]
Your bot token is like a password. Anyone with your token can control your bot. Never commit it to GitHub, paste it in chat, or include it in your source code. Use environment variables instead.
:::

### Invite the bot

Open **Installation** in the [Discord Developer Portal](https://discord.com/developers/applications) for your app. Enable **Guild Install** and choose **Discord Provided Link** under **Install Link**. Under **Default Install Settings → Guild Install**, select the `bot` and `applications.commands` scopes and give it **View Channels** and **Send Messages**. Save your changes.

Copy the install link and open it in a new tab. Discord has already filled in your app's client ID. Choose **Add to server**, select a test server you manage, and authorize the bot. You should see it in the member list.

Both examples respond to slash commands, so you can leave the privileged intents switched off.

---

## Building Your Bot

Pick **one** version below. For JavaScript, install the current LTS release of [Node.js](https://nodejs.org/). For Python, install [Python 3](/docs/place-to-code/#python). The terminal commands use Bash.

After creating the `my-discord-bot` directory, add `.env` to its `.gitignore` file. Create a private `.env` file in that directory and replace the placeholders:

```text title=".env"
DISCORD_TOKEN=your_token
CLIENT_ID=your_application_id
```

### discord.js (JavaScript)

**Initialize your project**

```bash
mkdir my-discord-bot && cd my-discord-bot
npm init -y
npm install discord.js@14
```

**Create your bot file**

Create an `index.js` file with a basic bot that responds to a slash command:

```javascript title="index.js"
const { Client, GatewayIntentBits, Events } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once(Events.ClientReady, () => {
  console.log(`Logged in as ${client.user.tag}!`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping') {
    await interaction.reply('Ping pong!');
  }

  if (interaction.commandName === 'help') {
    await interaction.reply('Available commands:\n• `/ping` - Check if the bot is alive\n• `/help` - Show this message');
  }
});

client.login(process.env.DISCORD_TOKEN);
```

**Register slash commands**

Create a `deploy-commands.js` file to register your commands with Discord:

```javascript title="deploy-commands.js"
const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
  new SlashCommandBuilder().setName('ping').setDescription('Check if the bot is alive'),
  new SlashCommandBuilder().setName('help').setDescription('List all available commands'),
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  await rest.put(
    Routes.applicationCommands(process.env.CLIENT_ID),
    { body: commands },
  );
  console.log('Slash commands registered!');
})();
```

Run it once to register your commands:

```bash
node --env-file=.env deploy-commands.js
```

**Run the bot**

```bash
node --env-file=.env index.js
```

### discord.py (Python)

**Set up your project**

```bash
mkdir my-discord-bot && cd my-discord-bot
python3 -m venv .venv
source .venv/bin/activate
pip install discord.py
```

Or if you use `uv`:

```bash
uv init my-discord-bot
cd my-discord-bot
uv add discord.py
```

**Create your bot file**

Create a `bot.py` file with a basic slash command bot:

```python title="bot.py"
import os
import discord
from discord import app_commands

intents = discord.Intents.default()
client = discord.Client(intents=intents)
tree = app_commands.CommandTree(client)

@tree.command(name="ping", description="Check if the bot is alive")
async def ping(interaction: discord.Interaction):
    await interaction.response.send_message("Ping pong!")

@tree.command(name="help", description="List all available commands")
async def help_command(interaction: discord.Interaction):
    await interaction.response.send_message(
        "Available commands:\n• `/ping` - Check if the bot is alive\n• `/help` - Show this message"
    )

@client.event
async def on_ready():
    await tree.sync()
    print(f"Logged in as {client.user}!")

client.run(os.environ["DISCORD_TOKEN"])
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

:::note[Other languages]
Discord has community libraries for almost every language - Rust ([serenity](https://github.com/serenity-rs/serenity)), Go ([discordgo](https://github.com/bwmarrin/discordgo)), Java ([JDA](https://github.com/discord-jda/JDA)), and more. The concepts are the same: create an application, get a token, connect, and handle events. Use whichever language you're most comfortable with!
:::

---

## Hosting Your Bot

Test in a channel in your test server. Send `/ping` and look for `Ping pong!`. Stop the local bot with Ctrl+C before moving it to a server.

1. On a Linux server with systemd, copy your project files or clone your repository. Install the same runtime you used locally. From the project directory, run `npm ci` for JavaScript or repeat the virtual environment and package installation steps for Python.
2. Create a fresh `.env` on the server with `DISCORD_TOKEN`. Keep it private with `chmod 600 .env`.
3. Follow [Keeping Apps Running with systemd](/guides/nest-systemd/). Use your project’s absolute path for `WorkingDirectory` and uncomment `EnvironmentFile` with the full path to `.env`. For `ExecStart`, use the full path from `which node` followed by `index.js`, or the full path to `.venv/bin/python` followed by `bot.py`.
4. Enable and start the service. Disconnect from the server and send `/ping` again. If there’s no reply, check the service logs as shown in the systemd guide.

---

## Troubleshooting

If `/ping` is missing, check that you installed the app on the right server. The JavaScript version needs `deploy-commands.js` to run before the bot starts. The Python version registers the commands with `tree.sync()` when it connects. Look in the terminal for errors before trying again.
