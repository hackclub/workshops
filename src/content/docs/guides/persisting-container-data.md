---
title: "Persisting container data"
description: "Keep a container's data when the container is deleted: Docker volumes, bind mounts, Docker Compose, backups, and which one to use."
type: guide
authors:
  - { name: "Ad-archer", github: "AD-Archer" }
credits:
  - { name: "CloudFALL", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/stern-docs" }
source: "https://github.com/hackclub/stern-docs/blob/main/content/cloudfall/guides/persisting-container-data.md"
license: none
ysws: cloudfall
topics: [Web, Terminal]
languages: ["Bash", "YAML"]
difficulty: intermediate
time: "30 minutes"
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-db70-7ebe-9ebc-dee95e4077e4/persisting-container-data.png"
---

When a container starts, it uses the files and configuration provided by its image. Each container can create, change and delete files without affecting any other container. But when the container is deleted, those changes are deleted with it.

That's great for keeping things clean, and a problem as soon as your container holds something you care about. Restart a database container and you don't want an empty database. Update your music server and you don't want to lose your playlists. This guide shows how to keep that data safe.

If containers are new to you, read [What is a container?](/guides/what-is-a-container/) first. You'll need [Docker](https://docs.docker.com/get-started/get-docker/) installed to follow along.

## See the problem for yourself

Start a small Linux container, write a file in it, and leave:

```console
$ docker run --name test -it alpine sh
/ # echo "hello" > /notes.txt
/ # cat /notes.txt
hello
/ # exit
```

Now delete the container and start a new one from the same image:

```console
$ docker rm test
$ docker run --rm -it alpine cat /notes.txt
cat: can't open '/notes.txt': No such file or directory
```

The file is gone. Every new container starts fresh from its image.

## Container volumes

A **volume** is storage that Docker keeps outside of any one container, so it lasts after the container is deleted. Think of it as a shortcut from a folder inside the container to a place outside it.

Make a volume named `log-data`:

```console
$ docker volume create log-data
```

Then start a container with the volume attached (Docker calls it **mounted**) at `/logs` inside the container:

```console
$ docker run -d -p 80:80 -v log-data:/logs docker/welcome-to-docker
```

The `-v log-data:/logs` part reads as "volume name, colon, folder inside the container". If the volume `log-data` doesn't exist yet, Docker makes it for you.

Everything the container writes into `/logs` is saved in the volume. Delete the container, start a new one with the same `-v` option, and the files are still there.

Try it with the example from before:

```console
$ docker run --rm -v notes:/data alpine sh -c 'echo "hello" > /data/notes.txt'
$ docker run --rm -v notes:/data alpine cat /data/notes.txt
hello
```

Two different containers, both deleted straight after they ran (that's what `--rm` does), and the note survived in the `notes` volume.

> **Sharing files using volumes**
>
> You can attach the same volume to several containers to share files between them. This helps with things like collecting logs from many services in one place, or handing files from one step of a pipeline to the next.

## Bind mounts: use a folder you can see

A volume lives somewhere Docker manages. A **bind mount** uses a folder on your own computer instead, so you can open the files directly. Give `-v` a full path, starting with `/` (or `./` for a folder next to you), instead of a name:

```console
$ mkdir music
$ docker run -d -v "$(pwd)/music:/music" navidrome/navidrome
```

Now anything in your `music` folder shows up in the container at `/music`, and anything the container writes there appears in your folder.

| | Volume | Bind mount |
|---|---|---|
| Where the data lives | A place Docker manages | A folder you choose |
| How you write it | `-v name:/path` | `-v /full/path:/path` |
| Good for | Databases and app data you don't edit by hand | Config files, media libraries, code you're working on |
| Works the same on every computer | Yes | Only if the folder exists there too |

A common setup uses both: a bind mount for your media or config, and a volume for the app's own database.

## Volumes in Docker Compose

Most self-hosted apps come with a `compose.yaml` file instead of a long `docker run` command. Volumes go in it like this:

```yaml
services:
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: change-me
    volumes:
      - db-data:/var/lib/postgresql/data   # a named volume
      - ./init:/docker-entrypoint-initdb.d # a bind mount from the folder next to this file

volumes:
  db-data:
```

Here is the same idea in a small music-server setup. The named volume keeps Navidrome's database and settings when you replace the container, while the bind mount lets the app read music files from a folder beside `compose.yaml`:

```yaml
services:
  navidrome:
    image: navidrome/navidrome:latest
    user: "1000:1000" # replace with the UID:GID that can read music and write app data
    ports:
      - "4533:4533"
    volumes:
      - navidrome-data:/data
      - ./music:/music:ro

volumes:
  navidrome-data:
```

The `:ro` makes the music library read-only inside the container. Replace `1000:1000` with the IDs from `id -u` and `id -g` for an account that can read the music and write to the data volume. A newly created named volume may need its ownership adjusted before a non-root process can write to it.

Named volumes also need listing under the top-level `volumes:` key, as `db-data` is here. Run `docker compose up -d` to start it, and `docker compose down` to stop it. `down` keeps your volumes. Only `docker compose down -v` deletes them, so be careful with `-v`.

## Managing volumes

Volumes have their own life, separate from containers, and they can grow large. These commands help:

- `docker volume ls`: list all volumes
- `docker volume inspect <name>`: see where a volume lives and when it was made
- `docker volume rm <name>`: remove a volume (only works when no container is using it)
- `docker volume prune`: delete unused anonymous volumes. The [`--all` option](https://docs.docker.com/reference/cli/docker/volume/prune/) includes unused named volumes too. Check what you need to keep first.

## Back up a volume

Try backing up the `notes` volume from the first exercise. Both containers have exited, so nothing is writing to it. Mount it read-only and save the archive in the current directory:

```console
$ docker run --rm -v notes:/data:ro -v "$(pwd):/backup" alpine tar czf /backup/notes.tar.gz -C /data .
```

Restore into a new, empty volume. Pick a different name if `restored-notes` already exists. Read the file back to check the backup:

```console
$ docker run --rm -v restored-notes:/data -v "$(pwd):/backup:ro" alpine tar xzf /backup/notes.tar.gz -C /data
$ docker run --rm -v restored-notes:/data:ro alpine cat /data/notes.txt
hello
```

For a Compose project, check `docker volume ls` for the actual volume name. Compose normally adds the project name, so `db-data` might be called `myproject_db-data`. Using the wrong name can create an empty volume. Stop writers before copying files and follow the database’s own backup procedure for live data.

## When things go wrong

- **My data disappeared after an update.** Check the new container uses exactly the same `-v` name or path as the old one. A typo makes a brand new, empty volume.
- **Permission denied.** The app inside the container runs as a particular user, and may not be allowed to write to your bind-mounted folder. Many images take `PUID` and `PGID` settings for this; check the image's page.
- **Which folder should I mount?** It's different for each app. The image's documentation (on [Docker Hub](https://hub.docker.com) or the project's site) says which folders hold its data.

## Next steps

- Put this to use with a real app: [Immich](/guides/immich/) and [Navidrome](/guides/navidrome/) keep their data this way.
- Read Docker's own guide to [persisting container data](https://docs.docker.com/get-started/docker-concepts/running-containers/persisting-container-data/).
