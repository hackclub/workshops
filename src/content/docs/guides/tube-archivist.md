---
title: "Archive YouTube videos with Tube Archivist"
description: "Run your own searchable archive of YouTube videos and channels with Tube Archivist and Docker."
type: guide
authors:
  - { name: "Ad-archer", github: "AD-Archer" }
credits:
  - { name: "CloudFALL", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/stern-docs" }
source: "https://github.com/hackclub/stern-docs/blob/main/content/cloudfall/guides/tubearchivist.md"
license: none
ysws: cloudfall
topics: [Web]
category: "Servers and self-hosting"
difficulty: intermediate
time: "45 minutes"
changed: rewritten
---

:::note[First written for CloudFALL]
CloudFALL was a Hack Club program that has ended, so its points, tiers and prizes no longer apply. The guide itself still works.
:::

[Tube Archivist](https://www.tubearchivist.com/) downloads the YouTube videos you choose, keeps them on your own computer or server, and gives you a page to search and watch them. In this guide you start it with Docker and add your first channel.

Only download videos you have permission to keep, such as your own.

**What you need**

- A computer or server with [Docker](https://docs.docker.com/get-started/get-docker/) that has Docker Compose. New to Docker? Read [Docker for beginners](https://docs.tubearchivist.com/installation/docker-for-beginners/) first.
- About 2 GB of free memory for a small archive, or 4 GB for a larger one.
- Enough disk space for the videos.

## 1. Get the compose file

Tube Archivist is made of three containers that work together:

| Container | What it does |
| --------- | ------------ |
| `tubearchivist` | The app itself: the page you open, and the downloads |
| `archivist-redis` | Remembers the queue and the app's messages |
| `archivist-es` | Elasticsearch, which stores the details of every video and makes them searchable |

The project has one file that describes all three. Make a folder for it and download it:

```sh
mkdir tubearchivist
cd tubearchivist
curl -O https://raw.githubusercontent.com/tubearchivist/tubearchivist/master/docker-compose.yml
```

## 2. Change the settings

Open `docker-compose.yml` in an editor and change these lines:

| Setting | What to fill in |
| ------- | --------------- |
| `TA_HOST` | The address you'll type in your browser. Use `http://localhost:8000` on your own computer, or `http://` with your server's IP address and `:8000` |
| `TA_USERNAME` and `TA_PASSWORD` | The name and password you want to log in with |
| `ELASTIC_PASSWORD` | A long random password. It's in the file **twice**, and both have to be the same |
| `TZ` | Your time zone, such as `Europe/Berlin` |

:::caution[Change the passwords]
The file comes with example passwords that everyone can read. Change them before you start the containers.
:::

On an arm64 computer, such as a Raspberry Pi, also replace the image `bbilly1/tubearchivist-es` with the official Elasticsearch image. The comment next to that line says which version to use.

## 3. Start it

```sh
docker compose up -d
```

The first start takes a few minutes, because Docker has to download the images. Check how it's doing with:

```sh
docker compose ps
```

When `tubearchivist` says **healthy**, open the address you chose for `TA_HOST` and log in.

## 4. Add your first videos

1. [Subscribe](https://docs.tubearchivist.com/channels/#channels-overview) to a channel on the **Channels** page.
2. [Rescan your subscriptions](https://docs.tubearchivist.com/downloads/#rescan-subscriptions) on the **Downloads** page, which puts the latest videos in the queue.
3. [Add](https://docs.tubearchivist.com/downloads/#add-to-download-queue) single videos, channels or playlists by their link, and ignore the ones you don't want.
4. [Start the download](https://docs.tubearchivist.com/downloads/#download-queue).

When a video is done, it shows up on the home page, where you can play it and search for it.

## Where your files are

Docker keeps everything in four volumes, so it's still there after a restart:

| Volume | What's in it |
| ------ | ------------ |
| `media` | The videos |
| `cache` | Pictures and other files the app needs. Despite its name, don't delete it |
| `redis` | The queue and settings |
| `es` | The details of every video |

To keep the videos in a normal folder instead, replace `media:/youtube` with a path, such as `/home/you/videos:/youtube`.

## Update it

```sh
docker compose pull
docker compose up -d
```

Read the [release notes](https://github.com/tubearchivist/tubearchivist/releases) first, because some updates need an extra step.

## If something goes wrong

- **The page doesn't open.** Run `docker compose logs tubearchivist` and read the last lines. Another program may already use port 8000. If so, change `8000:8000` to `8001:8000`, and change the port in `TA_HOST` too.
- **Elasticsearch keeps restarting.** Look at `docker compose logs archivist-es`. The usual causes are too little memory, or a folder that the container isn't allowed to write to.
- **The login page rejects everything.** `TA_HOST` has to match the address in your browser exactly, including `http://` and the port.

The [official documentation](https://docs.tubearchivist.com/) lists [every setting](https://docs.tubearchivist.com/installation/env-vars/).
