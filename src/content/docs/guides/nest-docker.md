---
title: "Running a Project with Docker Compose"
description: "Install Docker on a Linux server and run your app with a compose file."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://guides.hackclub.app/index.php/Docker"
topics: [Terminal]
languages: ["YAML"]
difficulty: intermediate
time: "30 minutes"
finish: false
imported: true
license: "CC BY-SA 4.0"
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d788-7692-bde3-3fc0ef4dcf66/nest-docker.png"
---

Docker lets you run an app with its own runtime and libraries. We'll start a small web server with Docker Compose, check its logs and shut it down again.

### 1. Installation

On a Linux server you administer, run `docker compose version` first. If the plugin is already installed and your account has access to Docker, skip to step 2. On a managed host, check whether Docker is available to your account. Installing the engine needs administrator privileges.

Check your distribution with `cat /etc/os-release`. On a fresh server, follow Docker's apt repository instructions for [Debian](https://docs.docker.com/engine/install/debian/) or [Ubuntu](https://docs.docker.com/engine/install/ubuntu/). They read the release codename from that file. Install the engine and the Compose plugin, then test them.

```bash
sudo docker run --rm hello-world
sudo docker compose version
```

If you see “Hello from Docker!” and a Compose version, you're good. The examples below use `sudo`. Leave it off if your account already has Docker access.

### 2. Project setup

Make a fresh folder and open a terminal inside it. Create `public/index.html` with a line like `<h1>Hello from Docker!</h1>`. Alongside the `public` folder, save this as `compose.yaml`.

```yaml
services:
  web:
    image: python:3-slim
    working_dir: /app
    volumes:
      - ./public:/app:ro
    command: python -m http.server 8000
    ports:
      - "127.0.0.1:8080:8000"
    restart: unless-stopped
```

Compose downloads the Python image and starts the `web` service in `/app`. The volume makes just your `public` folder visible there, read-only. Port 8080 on the server loops back to port 8000 in the container, so this demo stays local to the server. `unless-stopped` restarts the service if it exits unexpectedly.

```bash
sudo docker compose up -d
sudo docker compose ps
curl http://127.0.0.1:8080/
```

`-d` runs the container in the background. Look for a running `web` service and the HTML you wrote. Change the heading, save and run `curl` again. A mounted file updates immediately. For changes to `compose.yaml`, run `sudo docker compose up -d` again to apply them.

For your own app, choose its runtime image, point `command` at your start command and match the container port to the one your app listens on. Serve only public files with the demo server. Never put secrets in `public/`.

### 3. Helpful Commands

| Command | What it does |
| --- | --- |
| `sudo docker compose ps` | List this project's containers |
| `sudo docker compose logs -f web` | Watch requests as they arrive. Ctrl+C leaves the log viewer. |
| `sudo docker compose restart web` | Restart the web service |
| `sudo docker compose exec web sh` | Open a shell in the running container |
| `sudo docker compose down` | Stop and remove this project's containers and default network |

Run `sudo docker compose down` when you're done. `sudo docker compose ps` should now show no running services.
