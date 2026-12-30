---
title: "Self-hosting basics"
description: "Set up a small home server with Docker Compose, reach it safely with Tailscale, and keep a separate backup."
type: guide
authors:
  - name: "Archer"
    github: "AD-Archer"
source: "https://sterndocs.hackclub.com/cloudfall/self-hosting-basics"
license: none
ysws: cloudfall
topics: ["Web"]
category: "Servers and self-hosting"
languages: ["Bash"]
difficulty: intermediate
time: "45 minutes"
changed: improved
---

Creating your own server isn't hard. A server is a computer that gives (serves) data to other computers (clients). So all you need is a computer that can stay on and share something. That can be a Raspberry Pi, an old desktop or even a Chromebook.

In this guide you start your first service, reach it from your phone and make a backup of it. You need to know the basics of a terminal. If you don't, start with [Linux basics](/guides/linux-basics/).

## The box

You probably already own it:

- A laptop with a cracked screen that still boots.
- A Raspberry Pi in a drawer.
- The desktop in the basement nobody uses.

If it turns on and stays on, it can serve your house. You don't need anything big or fancy. All you need is a device, power and internet, best with a cable.

The commands in this guide are for Ubuntu or Debian. On a laptop, this one stops it from going to sleep:

```sh
sudo systemctl mask sleep.target suspend.target hibernate.target
```

## Install Docker

Docker runs each service in its own box, called a container, so services don't get in each other's way. On Ubuntu or Debian, Docker's own script installs everything. Download it, have a look at it, and run it:

```sh
curl -fsSL https://get.docker.com -o get-docker.sh
less get-docker.sh
sudo sh get-docker.sh
```

Press `q` to leave `less`. Then let your own user run Docker, so you don't need `sudo` each time:

```sh
sudo usermod -aG docker $USER
```

Log out and in again. Now check that it works. This prints "Hello from Docker!":

```sh
docker run hello-world
```

On another system, use [Docker's own steps](https://docs.docker.com/get-started/get-docker/).

## One file starts the whole thing

Almost everything worth running uses a Docker Compose file. Our first service is Jellyfin, which streams your own films and music. It needs a folder for its settings and one for your media:

```sh
mkdir -p ~/jellyfin/media
cd ~/jellyfin
```

Put a video or two into the `media` folder. Then make a file called `docker-compose.yml` in the `jellyfin` folder:

```yaml title="docker-compose.yml"
services:
  jellyfin:
    image: jellyfin/jellyfin
    container_name: jellyfin
    ports:
      - "8096:8096"
    volumes:
      - ./config:/config
      - ./cache:/cache
      - ./media:/media
    restart: unless-stopped
```

And run it from the same folder:

```sh
docker compose up -d      # start it, in the background
docker compose logs -f    # watch it boot; ctrl-c to stop watching
docker compose down       # stop it
```

Find your server's address with `hostname -I`. It looks like `192.168.1.20`. On another computer at home, open `http://192.168.1.20:8096` with your own number, and Jellyfin says hello. [Host your own media server with Jellyfin](/guides/jellyfin/) shows how to set it up.

That file is the key to nearly every service you'll run. Learn to read that file and most of self-hosting stops being mysterious.

## Reach it from anywhere, safely

That address only works at home. Tailscale fixes that. It puts your phone and your server on the same private network, wherever they are, and you don't have to change anything on your router.

1. On the server, install Tailscale. The [download page](https://tailscale.com/download) shows the command for your system. On Ubuntu and Debian it's:

   ```sh
   curl -fsSL https://tailscale.com/install.sh | sh
   ```

2. Turn it on:

   ```sh
   sudo tailscale up
   ```

   It prints a link. Open it in a browser and sign in, or make an account.

3. Ask the server for its Tailscale address. It starts with `100.`:

   ```sh
   tailscale ip -4
   ```

4. Install the Tailscale app on your phone, sign in to the same account and turn it on.
5. Turn off the Wi-Fi on your phone and open `http://100.x.y.z:8096` with your own address. Jellyfin opens, from anywhere.

> [!WARNING]
> Port-forwarding a service straight onto the public internet exposes it to everyone who scans that port, which is everyone. If you do need a public URL, put a reverse proxy with HTTPS in front of it and keep the service itself private.

## Make a backup

No one wants to lose their family photos. The whole rule is two copies, with one of them somewhere else, and it's the part people skip until they lose something.

- **Copy one** is the drive the service runs on.
- **Copy two** is anywhere that isn't in the same building, like a drive at a friend's place or cloud storage.

Let's make copy two. Stop the service first, so nothing changes while you copy, and pack the folder into one file:

```sh
cd ~
docker compose -f jellyfin/docker-compose.yml stop
sudo tar -czf "jellyfin-$(date +%F).tar.gz" --exclude=jellyfin/cache jellyfin
docker compose -f jellyfin/docker-compose.yml start
```

You get a file like `jellyfin-2026-12-29.tar.gz`. We leave out the cache, because Jellyfin makes it again by itself. Now copy the file to a USB drive or another computer. From another computer at home, that's:

```sh
scp your-user@192.168.1.20:jellyfin-2026-12-29.tar.gz .
```

Test that you can get it back, not just that the file is there. This unpacks it into a new folder, so you can look inside:

```sh
mkdir restore-test
sudo tar -xzf jellyfin-2026-12-29.tar.gz -C restore-test
ls restore-test/jellyfin
```

Do you see `config` and `media`? Then your backup works. An untested backup is only a hope.

## Then what

You have a server, a way in and a backup. Every other service works the same way: a folder, a Compose file and `docker compose up -d`. Try [Pi-hole](/guides/pi-hole/) to block ads, or [Immich](/guides/immich/) for your photos.
