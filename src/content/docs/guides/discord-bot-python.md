---
title: Build a Discord bot
description: Write a bot in Python that answers commands, and host it for free.
author: Hack Club
topics: [Bots]
languages: [Python]
difficulty: beginner
time: 90 minutes
last_checked: 2026-09-20
banner:
  content: Sample guide for the design preview. Real guides replace it during the move.
---

You'll make a bot that replies to a slash command, then keep it running online.

## Set up

```sh
pip install discord.py
```

## Answer a command

```python
import discord
from discord import app_commands

client = discord.Client(intents=discord.Intents.default())
tree = app_commands.CommandTree(client)

@tree.command(description="Say hi")
async def hello(interaction: discord.Interaction):
    await interaction.response.send_message("Hi from Hack Club!")
```
