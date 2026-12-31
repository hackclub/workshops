---
title: "Host your own photo library with Immich"
description: "Start your own photo library with Docker, upload a first photo and back it up."
type: guide
authors:
  - { name: "Ad-archer", github: "AD-Archer" }
credits:
  - { name: "CloudFALL", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/stern-docs" }
source: "https://github.com/hackclub/stern-docs/blob/main/content/cloudfall/guides/immich.md"
license: none
ysws: cloudfall
topics: ["Web"]
category: "Servers and self-hosting"
languages: ["Bash"]
difficulty: intermediate
time: "45 minutes"
imported: true
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd52-fb20-7596-b161-f4888fa18163/immich.png"
---

[Immich](https://immich.app) is a photo library like Google Photos, but it runs on your own computer, so your pictures stay with you. In this guide you'll start it with Docker, make your account and upload a first photo.

## What you need

- A computer that can stay on, with at least 6 GB of RAM and 2 CPU cores. Linux works best. On Windows or a Mac it's fine for trying it out.
- [Docker](https://docs.docker.com/engine/install/) with the Compose plugin. On Windows and Mac that's [Docker Desktop](https://docs.docker.com/desktop/). Type `docker compose version` in a terminal to check. The command has a space in it, because the old `docker-compose` doesn't work with Immich.
- Enough free space for your photos, plus 10 to 20% extra for the small previews that Immich makes.

Only 4 GB of RAM, an older processor or something else that's unusual? Immich's [requirements page](https://docs.immich.app/install/requirements) says what still works.

## 1. Download two files

Make a folder for Immich and go into it:

```bash
mkdir immich-app
cd immich-app
```

You need `docker-compose.yml`, which tells Docker what to start, and `.env`, which holds your settings:

```bash
wget -O docker-compose.yml https://github.com/immich-app/immich/releases/latest/download/docker-compose.yml
wget -O .env https://github.com/immich-app/immich/releases/latest/download/example.env
```

No `wget`? Open both links in your browser, save the files in the folder and rename `example.env` to `.env`.

## 2. Change your settings

Open `.env` in an editor. It looks about like this:

```bash title=".env"
# You can find documentation for all the supported env variables at https://docs.immich.app/install/environment-variables

# The location where your uploaded files are stored
UPLOAD_LOCATION=./library

# The location where your database files are stored. Network shares are not supported for the database
DB_DATA_LOCATION=./postgres

# To set a timezone, uncomment the next line and change Etc/UTC to a TZ identifier from this list: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones#List
# TZ=Etc/UTC

# The Immich version to use. You can pin this to a specific version like "v2.1.0"
IMMICH_VERSION=v4

# Connection secret for postgres. You should change it to a random password
# Please use only the characters `A-Za-z0-9`, without special characters or spaces
DB_PASSWORD=postgres

# The values below this line do not need to be changed
###################################################################################
DB_USERNAME=postgres
DB_DATABASE_NAME=immich
```

Change these:

- **`UPLOAD_LOCATION`**: the folder your photos go into. Pick one on a disk with enough space.
- **`DB_PASSWORD`**: a password of your own. Use only letters and numbers, because Docker can trip over other signs.
- **`TZ`**: take away the `#` and put in your time zone, like `Europe/Berlin`.

Leave `DB_DATA_LOCATION` on a disk inside this computer, best an SSD. The database breaks on a network drive.

## 3. Start it

In the same folder, run:

```bash
docker compose up -d
```

The first start takes a while, because Docker downloads everything. Then type `docker compose ps`. All containers should say `Up`.

## 4. Upload your first photo

1. Open `http://localhost:2283` on the same computer. From your phone or another computer, use that computer's address instead of `localhost`, like `http://192.168.1.20:2283`.
2. Click **Getting Started** and make an account. The first account is the admin, who can add other people later.
3. Upload a photo. After a moment it shows up on your timeline.

Close the browser and open the page again. Your photo should still be there.

## 5. Make a backup

Immich backs up its own database, but that only holds the names, dates and accounts. Your photos in `UPLOAD_LOCATION` are not in it, so copy that folder somewhere else too.

A good rule is 3-2-1: three copies, on two different kinds of storage, and one of them in another place. Until you have that, don't delete the photos from your phone. Immich's [backup page](https://docs.immich.app/administration/backup-and-restore) shows how to back up and restore everything.

## Next steps

- Install the Immich app on your phone and turn on automatic uploads.
- Read [Persisting container data](/guides/persisting-container-data/) to see where Docker keeps all this.
- Host your music too, with [Navidrome](/guides/navidrome/).
