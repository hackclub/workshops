---
title: "Write a Dockerfile for React and Express"
description: "A line by line Dockerfile for a React and Express app with SQLite, and how to build and run it."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://dockerize.hackclub.com/guide/dockerfile-guide"
topics: [Web]
languages: ["Dockerfile", "JavaScript"]
ysws: dockerize
difficulty: intermediate
time: "45 minutes"
changed: improved
---

Your app works on your computer, with a React frontend, an Express backend and a SQLite database. But will it work on a server, or on a friend's laptop? A Dockerfile makes sure it does, because it describes the whole setup, step by step.

Is Docker new to you? Read [What is a container?](/guides/what-is-a-container/) first. It explains images and containers in a few minutes.

## What is a Dockerfile?

A Dockerfile is the set of instructions that Docker uses to build an image of your app. It starts from a base image, something like Node or Python, and adds your app on top of it, one step at a time: copy files, install packages, build, and say how to start.

## What you need

- [ ] [Docker](https://docs.docker.com/get-started/get-docker/)
- [ ] An app with this layout, where `npm run build` makes the frontend and Express listens on port 3000:

```txt
my-app
├── frontend
│   ├── package.json
│   └── src
├── backend
│   ├── package.json
│   └── index.js
└── Dockerfile
```

Two things have to fit in your backend:

- Express serves the built frontend from a folder called `public`, with `app.use(express.static('public'))`.
- The database file is in `/data`, like `/data/app.db`. We'll see why in a moment.

## The whole file

Create a file named `Dockerfile`, without an ending, next to the two folders:

```dockerfile title="Dockerfile"
FROM node:22 AS frontend
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM node:22
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm ci --omit=dev
COPY backend/ ./
COPY --from=frontend /app/frontend/dist ./public
RUN mkdir -p /data && chown -R node:node /data
USER node
EXPOSE 3000
CMD ["node", "index.js"]
```

Next to it, create a file called `.dockerignore`. It lists what Docker should leave out, so it doesn't copy the packages from your own computer or your secrets:

```txt title=".dockerignore"
**/node_modules
**/dist
**/.env
.git
```

## Line by line

The file has two parts, called stages. The first one builds the frontend. The second one is the app that really runs, and it only takes the finished frontend from the first.

### Stage 1: build the frontend

```dockerfile
FROM node:22 AS frontend
WORKDIR /app/frontend
```

`FROM` picks the base image, which is Linux with Node.js 22 on it. `AS frontend` gives this stage a name, so we can take files from it later. `WORKDIR` makes a folder in the image and moves into it, like `mkdir` and `cd` in one. Everything after it happens there.

```dockerfile
COPY frontend/package*.json ./
RUN npm ci
```

`COPY` copies files from your computer into the image. Here it's only `package.json` and `package-lock.json`. `RUN` runs a command while the image is built. `npm ci` installs exactly the versions from your lock file.

Why not copy everything at once? Docker remembers each step and skips it next time if nothing in it changed. You change your code all the time, but your packages only now and then. This way, Docker only installs them again when it has to.

```dockerfile
COPY frontend/ ./
RUN npm run build
```

Now the rest of the frontend goes in, and gets built. With Vite, the result is in a folder called `dist`. If your tool uses another name, like `build`, change it further down too.

### Stage 2: the app

```dockerfile
FROM node:22
WORKDIR /app/backend
COPY backend/package*.json ./
RUN npm ci --omit=dev
COPY backend/ ./
```

A second `FROM` starts a fresh image. These lines do the same for the backend. `--omit=dev` leaves out packages that you only need while you write code, such as test tools.

```dockerfile
COPY --from=frontend /app/frontend/dist ./public
```

This is where `AS frontend` comes into play. It copies the built frontend out of the first stage and puts it into the backend's `public` folder. The source code and packages of the frontend stay behind, so your image is smaller.

```dockerfile
RUN mkdir -p /data && chown -R node:node /data
USER node
```

The first line makes a folder for the database and gives it to a user called `node`, who comes with the base image. `USER node` runs the app as that user. Without it, your app would run as root, and a bug could do more damage.

```dockerfile
EXPOSE 3000
CMD ["node", "index.js"]
```

`EXPOSE` is a note that says which port the app listens on. It doesn't open anything by itself. `CMD` is the command that starts the app, once the container runs.

## Build it

Open a terminal in the folder with the Dockerfile:

```sh
docker build -t my-app .
```

`-t my-app` names the image, and the dot means "use this folder". The first build takes a few minutes. Run it a second time to see how much Docker skips.

## Run it

```sh
docker run -d --name my-app -p 3000:3000 -v my-app-data:/data my-app
```

- `-d` runs it in the background.
- `--name my-app` gives the container a name, so you can stop it by name.
- `-p 3000:3000` connects port 3000 on your computer to port 3000 in the container.
- `-v my-app-data:/data` keeps the `/data` folder in a volume. A container forgets everything when you remove it, but a volume stays. That's why the database has to be in `/data`.

Open `http://localhost:3000`. There's your app, frontend and all!

To see what it prints, and to stop and remove it:

```sh
docker logs my-app
docker stop my-app
docker rm my-app
```

Changed your code? Build the image again, remove the old container and run a new one. Your data is still there.

## Test it

- **"npm ci can only install with an existing package-lock.json":** run `npm install` once in that folder on your computer, so the file exists.
- **The page is empty or says "Cannot GET /":** check that Express serves `public`, and that your build folder is called `dist`.
- **"port is already allocated":** something else uses port 3000. Use `-p 8080:3000` and open `http://localhost:8080`.
- **The database can't be opened:** check that your code opens the file in `/data`.

## What's next

[Persisting container data](/guides/persisting-container-data/) explains volumes in more detail. The [Dockerfile reference](https://docs.docker.com/reference/dockerfile/) lists every instruction.
