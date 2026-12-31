---
title: "Host your own media server with Jellyfin"
description: "Put your films, shows and music on your own server, and watch them on any device at home."
type: guide
authors:
  - { name: "Ad-archer", github: "AD-Archer" }
credits:
  - { name: "CloudFALL", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/stern-docs" }
source: "https://github.com/hackclub/stern-docs/blob/main/content/cloudfall/guides/jellyfin.md"
license: none
ysws: cloudfall
topics: ["Web"]
category: "Servers and self-hosting"
languages: ["Bash"]
difficulty: intermediate
time: "1 hour"
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd52-fbf6-7da4-8468-2f618def8094/jellyfin.png"
---


:::note[First written for CloudFALL]
CloudFALL was a Hack Club program that has ended, so its points, tiers and prizes no longer apply. The guide itself still works.
:::

Jellyfin turns a computer at home into your own streaming service. You put your films, shows and music on it, and watch them on your phone, your TV or any browser in the house. It's free, it's open source, and nobody can take a film off it.

## What you need

- [ ] A computer that stays on, like an old laptop or a mini PC, with [Docker](https://docs.docker.com/get-started/get-docker/) on it
- [ ] A terminal, and the basics of using one
- [ ] A video file that's yours, such as one you filmed

New to Docker? Read [What is a container?](/guides/what-is-a-container/) first.

## Steps

### 1. Make the folders

Jellyfin needs one folder for its settings, one for its cache and one for your media. On Linux and macOS:

```sh
mkdir -p ~/jellyfin/config ~/jellyfin/cache ~/jellyfin/media/movies ~/jellyfin/media/shows
cd ~/jellyfin
```

On Windows, make the same folders in the File Explorer and open a terminal in the `jellyfin` folder.

### 2. Write the setup file

Make a file called `docker-compose.yml` in the `jellyfin` folder:

```yml title="docker-compose.yml"
services:
  jellyfin:
    image: jellyfin/jellyfin
    container_name: jellyfin
    ports:
      - 8096:8096/tcp
      - 7359:7359/udp
    volumes:
      - ./config:/config
      - ./cache:/cache
      - ./media:/media:ro
    restart: unless-stopped
```

It works as it is. Here's what you may want to change:

- **`./media`** is the folder with your films. Are they on another drive? Write that path instead, like `/mnt/films:/media:ro`. Leave the part after the colon alone. The `ro` means Jellyfin can read your files, but never change or delete them.
- **The first `8096`** is the port you open in your browser. Change it only if something else uses that port already.

### 3. Start it

In the same folder, run:

```sh
docker compose up -d
```

The first start downloads Jellyfin, so give it a few minutes. `-d` keeps it running in the background. If it doesn't start, `docker compose logs` tells you why.

### 4. Open Jellyfin and make your account

Open `http://localhost:8096` on the same computer. From another device in your home, use the computer's own address instead of `localhost`, like `http://192.168.1.20:8096`.

A setup wizard opens:

1. Pick your language.
2. Create the administrator account. Use a strong password, because this account can change everything.
3. Click **Next** when it asks for media libraries. We'll add one after the next step.
4. Pick the language and country for film titles and descriptions.
5. On the network page, leave automatic port mapping off, because it can open your server to the internet.
6. Finish the wizard and sign in with the account you just made.

### 5. Add your first movie

Make a folder for the movie inside `media/movies`, and put the video in it with the same name:

```txt
media
└── movies
    └── My Holiday (2026)
        └── My Holiday (2026).mp4
```

Then tell Jellyfin where to look:

1. Open the menu, go to **Dashboard** and then **Libraries**.
2. Add a media library and set **Content type** to **Movies**.
3. Click the **+** next to **Folders** and pick `/media/movies`.
4. Save it.

Jellyfin scans the folder, and your movie shows up on the home page. Click it and press play!

Do the same with **Shows** and `/media/shows` for TV shows.

## Test it

- **The page doesn't open:** run `docker compose ps`. If it doesn't say the container is up, look at `docker compose logs`.
- **It opens here but not on your phone:** both devices have to be on the same Wi-Fi, and your computer's firewall has to allow port 8096.
- **The library is empty:** check that the folder you picked starts with `/media`, and that the file is inside its own folder.

There are [Jellyfin apps](https://jellyfin.org/downloads) for phones and TVs too. Want to watch away from home? Don't open the port to the internet. [Self-hosting basics](/guides/cloudfall-self-hosting-basics/) shows a safer way with Tailscale.

The rest of this page is for looking things up: how Jellyfin wants your files to be named.

## Movies

Movies can be added to a Jellyfin server using the "Movies" library type.

### Organization

Movies should be organized into individual folders for each movie. The folder can optionally contain extra files.

```txt
Movies
├── Best_Movie_Ever (2019)
│   ├── Best_Movie_Ever (2019).mp4
│   ├── Best_Movie_Ever (2019).nfo
│   ├── Best_Movie_Ever (2019).en_us.srt
│   ├── cover.png
│   └── theme.mp3
└── Movie (2021) [imdbid-tt12801262]
    ├── backdrop.jpg
    └── VIDEO_TS
        ├── VIDEO_TS.BUP
        ├── VIDEO_TS.IFO
        ├── VIDEO_TS.VOB
        ├── VTS_01_0.BUP
        ├── VTS_01_0.IFO
        ├── VTS_01_0.VOB
        ├── VTS_01_1.VOB
        └── VTS_01_2.VOB
```

### Naming

The folder containing the movie should be named in the following format:

```txt
Movie Name (year) [metadata provider id]
```

The `year` and `metadata provider id` fields are optional, but they will help identify media more reliably.

The video files within the folder should have the same name as the folder. I.e. if the folder is named `Super Fun Movie`, the video file within should be named `Super Fun Movie.mp4` (or any other extension), optionally with tags defined below.

- Example with name only: `Jellyfin Documentary.mkv`
- Example with year: `Jellyfin Documentary (2030).mkv`
- Example with metadata provider id: `Jellyfin Documentary [imdbid-tt00000000].mkv`
- Example with both year and metadata provider id: `Jellyfin Documentary (2030) [imdbid-tt00000000].mkv`

## TV Shows

TV Shows can be added to Jellyfin using the "Shows" library type.

### Organization

Shows should be organized into series folders, then into season folders under each series.

```txt
Shows
├── Series Name A (2010)
│   ├── Season 00
│   │   ├── Some Special.mkv
│   │   ├── Series Name A S00E01.mkv
│   │   └── Series Name A S00E02.mkv
│   ├── Season 01
│   │   ├── Series Name A S01E01-E02.mkv
│   │   ├── Series Name A S01E03.mkv
│   │   └── Series Name A S01E04.mkv
│   └── Season 02
│       ├── Series Name A S02E01.mkv
│       ├── Series Name A S02E02.mkv
│       ├── Series Name A S02E03 Part 1.mkv
│       └── Series Name A S02E03 Part 2.mkv
└── Series Name B (2018)
    ├── Season 01
    |   ├── Series Name B S01E01.mkv
    |   └── Series Name B S01E02.mkv
    └── Season 02
        ├── Series Name B S02E01-E02.mkv
        └── Series Name B S02E03.mkv
```

Each video file may contain multiple episodes. However, they will be shown as a single entry containing metadata from multiple episodes. It is recommended that the video files be split into individual episodes using a tool like [MKVToolNix](https://mkvtoolnix.download)

### Naming

The series folder should be named in the following format:

```txt
Series Name (year) [metadata provider id]
```

The `year` and `metadata provider id` fields are optional, but they will help identify media more reliably.

- Example with name only: `Jellyfin Documentary`
- Example with year: `Jellyfin Documentary (2030)`
- Example with metadata provider id: `Jellyfin Documentary [imdbid-tt00000000]`
- Example with both year and metadata provider id: `Jellyfin Documentary (2030) [imdbid-tt00000000]`

The Season folders should be named `Season *`, with `*` being any number. Do not abbreviate the `Season` name to `S01` or `SE01`. For the best results, please pad the season number with `0`s at the front to make sure each entry has the same number of digits. For example: `Season 5` -> `Season 05`. Also do not mix Season folders with episodes in the Shows folder.
