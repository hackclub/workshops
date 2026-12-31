---
title: "Host your own music server with Navidrome"
description: "Browse and play your local music collection in a browser with Navidrome and Docker."
type: guide
authors:
  - { name: "Ad-archer", github: "AD-Archer" }
credits:
  - { name: "CloudFALL", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/stern-docs" }
source: "https://github.com/hackclub/stern-docs/blob/main/content/cloudfall/guides/navidrome.md"
license: none
ysws: cloudfall
topics: [Web, Terminal]
languages: ["Bash", "YAML"]
difficulty: intermediate
time: "30 minutes"
imported: true
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd52-fca2-7fb5-b1a0-d515aed7eac7/navidrome.png"
---


We'll run Navidrome on a Linux computer and listen to a track from our own music library. Navidrome organizes tracks by their tags, so check the artist and album tags if an album appears in the wrong place.

## Installing with Docker

Install [Docker with Compose](https://docs.docker.com/compose/install/) and check that `docker compose version` works. In a new folder, run `mkdir data` for Navidrome's database and cache. Run `id -u` and `id -g` to get your numeric user and group IDs.

Create `compose.yaml` in that folder. Replace `1000:1000` with those IDs and `/path/to/your/music/folder` with the absolute path to a folder containing at least one of your own audio files. The `:ro` mount lets Navidrome read that folder without changing it.

```yaml
services:
  navidrome:
    image: navidrome/navidrome:latest
    user: "1000:1000"
    ports:
      - "127.0.0.1:4533:4533"
    restart: unless-stopped
    volumes:
      - "./data:/data"
      - "/path/to/your/music/folder:/music:ro"
```

Start the server in the same folder.

```sh
docker compose up -d
docker compose ps
```

## Listen to your first track

On the computer running Docker, open [http://127.0.0.1:4533](http://127.0.0.1:4533). The first visit lets you [create the administrator account](https://www.navidrome.org/docs/getting-started/). Pick a username and a unique password. Let the library scan finish, open an album and press play.

This example publishes port 4533 on the local computer only. For a remote Linux host, run `ssh -L 4533:127.0.0.1:4533 user@host` on your computer with your own SSH login. Keep the connection open and use the same browser address.

If the page won't load or your library stays empty, check `docker compose logs navidrome` for the messages below. After changing the configuration, run `docker compose up -d` again.

## Check folder permissions

The IDs in the example may differ from yours. Adjust them before you start the container.

Navidrome needs:

- read **and write** access to `/data`, where it creates its database and cache
- read access to `/music`

Both must be granted to the `UID:GID` you put in the `user` directive. Run `id -u` and `id -g` to see the
IDs of your own account, and `ls -n /path/to/your/music/folder` to see which IDs own your music. Whatever
numbers you pick, use the same ones in the `user` directive and in the commands below.

The two folders fail in different ways, so the logs tell you which one is wrong.

#### The data folder is not writable

Navidrome cannot create its database, and the container stops at startup:

```
level=error msg="Error applying PRAGMA optimize" error="unable to open database file: no such file or directory"
panic: runtime error: invalid memory address or nil pointer dereference
```

Check `ls -ldn ./data` from the folder containing `compose.yaml`. For a fresh install, create this folder as the user whose IDs you entered above. If Docker already made an empty folder owned by root, change just that folder's owner with `sudo chown "$(id -u):$(id -g)" ./data`.

#### The music folder is not readable

Navidrome starts and the web interface works, but your library stays empty. The logs show:

```
level=error msg="Error starting watcher" error="open /music: permission denied" lib=/music/...
level=warning msg="Scanner: Target folder does not exist." error="open .: permission denied" path=.
```

The folder does exist, despite what the second message says. The container user just cannot open it.
Check that the selected account can enter the music directory and its subdirectories and read the files. To narrow down the problem, try a folder you own containing a single track. If that works, review access to the original folder with its owner.

Two things to remember when fixing permissions.

- **`PUID` and `PGID` have no effect.** Those variables are a [linuxserver.io](https://docs.linuxserver.io/general/understanding-puid-and-pgid/)
  convention. Navidrome's image ignores them. Use the `user` directive instead.
- **Keep the `user` setting.** Running with elevated privileges can mask a folder permissions problem.

## What's next?

Try [configuration options](https://www.navidrome.org/docs/usage/configuration/options/) under the service's `environment` key. Keep the `data` folder when you replace the container so you keep your library information and accounts. For more, see [Navidrome's Docker instructions](https://www.navidrome.org/docs/installation/docker/).
