---
title: "Run your own Minecraft server"
description: "Host your own Minecraft server with Paper and Docker Compose, and manage updates, backups, access, and plugins."
type: guide
authors:
  - { name: "Ad-archer", github: "AD-Archer" }
credits:
  - { name: "CloudFALL", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/stern-docs" }
source: "https://github.com/hackclub/stern-docs/blob/main/content/cloudfall/guides/minecraft-server.md"
license: none
ysws: cloudfall
topics: ["Web", "Games"]
category: "Servers and self-hosting"
languages: ["Bash"]
difficulty: intermediate
time: "1 hour"
changed: rewritten
---

:::note[First written for CloudFALL]
CloudFALL was a Hack Club program that has ended, so its points, tiers and prizes no longer apply. The guide itself still works.
:::

Want a Minecraft world that's still there when you log off, where only your friends can get in, with your own rules? Run the server yourself. You need one file and one command to start it, and then you make it yours.

This guide is for Minecraft: Java Edition.

## What you need

- [ ] A computer that stays on while people play, with at least 4 GB of free memory
- [ ] [Docker](https://docs.docker.com/get-started/get-docker/) on that computer
- [ ] A terminal, and the basics of using one
- [ ] Minecraft: Java Edition, to join your server

Docker runs the server in its own box, so you don't have to install Java or download server files. New to it? Read [What is a container?](/guides/what-is-a-container/) first.

## Steps

### 1. Write the setup file

Make a new folder called `minecraft`, and in it a file called `compose.yaml`:

```yaml title="compose.yaml"
services:
  mc:
    image: itzg/minecraft-server:latest
    tty: true
    stdin_open: true
    ports:
      - "25565:25565"
    environment:
      EULA: "TRUE"
      TYPE: "PAPER"
      MEMORY: "2G"
    volumes:
      - ./data:/data
    restart: unless-stopped
```

What do the lines mean?

- **`EULA`** says that you accept [Minecraft's terms for servers](https://www.minecraft.net/en-us/eula). Read them first. The server doesn't start without this line.
- **`TYPE`** picks the server software. Paper is a faster version of the normal server, and it can load plugins.
- **`MEMORY`** is how much memory the server may use. 2 GB is enough for a few friends. Give it more for more players or many plugins.
- **`./data:/data`** keeps your world in a folder called `data`, next to this file. Without it, your world is gone when the container is removed.

### 2. Start it

Open a terminal in the `minecraft` folder and run:

```sh
docker compose up -d
```

The first start takes a few minutes, because it downloads everything and builds the world. Watch it with:

```sh
docker compose logs -f
```

When you see a line with `Done` and `For help, type "help"`, the server is ready. Press Ctrl+C to stop watching. The server keeps running.

### 3. Join your own server

1. Open Minecraft and choose **Multiplayer**, then **Add Server**.
2. If you play on the same computer, use the address `localhost`.
3. If you play on another device at home, use the server computer's own address, like `192.168.1.20`.
4. Join, and place your first block!

If Minecraft says the versions don't match, pick the same version in both places. In the launcher you can choose which version you play, and `VERSION: "1.21.11"` under `environment` sets the server's version.

### 4. Make yourself the operator

An operator can use commands, like changing the time or the game mode. Commands go in the server's console:

```sh
docker compose exec mc rcon-cli op YourMinecraftName
```

Now try `/time set day` in the game.

### 5. Choose who can join

Do this before you give anyone the address. A whitelist is a list of the players who may join, and everyone else is turned away. Add two lines under `environment`:

```yaml title="compose.yaml"
      WHITELIST: "YourMinecraftName,AFriendsName"
      ENFORCE_WHITELIST: "TRUE"
```

Run `docker compose up -d` again to apply the change. You can also add someone while the server runs:

```sh
docker compose exec mc rcon-cli whitelist add AnotherFriend
```

### 6. Let friends join from their home

Your friends can't use an address like `192.168.1.20`, because it only works in your home. There are two ways to let them in:

- **Tailscale, the safer way.** It makes a private network between your devices. You and your friends install [Tailscale](https://tailscale.com/download), you share the server computer with them, and they join with its Tailscale address. Nothing is open to the internet. [Self-hosting basics](/guides/cloudfall-self-hosting-basics/) shows the setup.
- **Port forwarding.** You tell your router to send port 25565 to the server computer. Then anyone who has your home's internet address can try to join, so keep the whitelist on. Ask whoever looks after the internet at home first.

### 7. Add a plugin

Plugins add things to the server, like home points or land that others can't break. Friends don't have to install anything.

1. Find one on [Hangar](https://hangar.papermc.io) or [Modrinth](https://modrinth.com/discover/plugins?g=categories:paper). Check that it's for Paper and for your version.
2. Download the `.jar` file and put it in `data/plugins`.
3. Restart the server with `docker compose restart`.
4. Type `/plugins` in the game. Your plugin is in the list, in green. Red means it couldn't start, and the logs say why.

:::caution
A plugin can do anything the server can do, and read all its files. Only install plugins from people you trust.
:::

### 8. Make a backup

One bad plugin or a full disk can break a world, so keep a copy. Stop the server first, so nothing changes while you copy. On Linux and macOS:

```sh
docker compose stop
tar -czf "backup-$(date +%F).tar.gz" data
docker compose start
```

That makes a file like `backup-2026-12-29.tar.gz`. On Windows, stop the server, make a ZIP of the `data` folder in the File Explorer, and start it again.

Copy the backup to another drive or computer. To go back to it, stop the server, rename the broken `data` folder and unpack the backup in its place.

### 9. Update

Make a backup, then run:

```sh
docker compose pull
docker compose up -d
```

New versions of Minecraft can break plugins, so check that yours support the new version before you update.

## Test it

- **The server stops right after it starts:** look at `docker compose logs`. Often the `EULA` line is missing, or there isn't enough memory.
- **"Connection refused" at home:** check that the logs say `Done`, and that the computer's firewall allows port 25565.
- **A friend gets "You are not whitelisted":** add their exact Minecraft name, with capital letters in the same places.

## What this doesn't cover

This guide doesn't cover mods that change the game itself, or players on Bedrock Edition. [The image's own docs](https://docker-minecraft-server.readthedocs.io/) list every setting, and [Paper's docs](https://docs.papermc.io/paper/) explain the server files.
