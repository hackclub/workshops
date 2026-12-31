---
title: "What is a container?"
description: "Run a web server in a Docker container, open it in your browser and stop it from the terminal."
type: guide
authors:
  - { name: "Ad-archer", github: "AD-Archer" }
credits:
  - { name: "CloudFALL", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/stern-docs" }
source: "https://github.com/hackclub/stern-docs/blob/main/content/cloudfall/guides/what-is-a-container.md"
license: none
ysws: cloudfall
topics: ["Web"]
category: "Servers and self-hosting"
languages: ["Bash"]
difficulty: beginner
time: "30 minutes"
imported: true
finish: false
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-ec43-71dc-b416-113eb0eca93b/what-is-a-container.png"
---


Imagine you're developing a killer web app that has three main components - a React frontend, a Python API, and a PostgreSQL database. If you wanted to work on this project, you'd have to install Node, Python, and PostgreSQL.

How do you make sure you have the same versions as the other developers on your team? Or your CI/CD system? Or what's used in production?

How do you ensure the version of Python (or Node or the database) your app needs isn't affected by what's already on your machine? How do you manage potential conflicts?

Enter containers!

A container is an isolated process with the files it needs to run. You could give the frontend, API and database their own containers.

- Each image packages an application and its dependencies, so your team can start with the same versions.
- Each container has its own view of files and processes. You choose what to share, like a folder or a network port.
- You can stop the frontend while the database keeps running. The website will still need both to work.

### Containers versus virtual machines (VMs)

Without getting too deep, a VM is an entire operating system with its own kernel, hardware drivers, programs, and applications. Spinning up a VM only to isolate a single application is a lot of overhead.

A container is simply an isolated process with all of the files it needs to run. If you run multiple containers, they all share the same kernel, allowing you to run more applications on less infrastructure.

> **Using VMs and containers together**
>
> Quite often, you will see containers and VMs used together. As an example, in a cloud environment, the provisioned machines are typically VMs. However, instead of provisioning one machine to run one application, a VM with a container runtime can run multiple containerized applications, increasing resource utilization and reducing costs.

## Try it out

[Install Docker](https://docs.docker.com/get-started/get-docker/) for your operating system and start Docker Desktop or Docker Engine. Open a terminal and run `docker version`. Check that you see both **Client** and **Server** before continuing.

Start a small web server with [`docker run`](https://docs.docker.com/reference/cli/docker/container/run/).

```sh
docker run -d --name first-web -p 127.0.0.1:8080:80 docker/welcome-to-docker
```

Docker downloads the image if needed, starts a container named `first-web` and prints its ID. The `-d` runs it in the background so you can keep using the terminal.

Congratulations! You just fired up your first container! 🎉

### View your running containers

You can verify if the container is up and running by using the [`docker ps`](https://docs.docker.com/reference/cli/docker/container/ls/) command:

```console
docker ps
```

You will see output like the following:

```console
 CONTAINER ID   IMAGE                      COMMAND                  CREATED          STATUS          PORTS                      NAMES
 a1f7a4bb3a27   docker/welcome-to-docker   "/docker-entrypoint.…"   11 seconds ago   Up 11 seconds   127.0.0.1:8080->80/tcp     first-web
```

This container runs a web server that displays a simple website. When working with more complex projects, you'll run different parts in different containers. For example, a different container for the `frontend`, `backend`, and `database`.

> [!TIP]
>
> The `docker ps` command will show you _only_ running containers. To view stopped containers, add the `-a` flag to list all containers: `docker ps -a`

### Access the frontend

The `PORTS` entry in the terminal shows how Docker connects port 8080 on your computer to port 80 in the container. Open [http://127.0.0.1:8080](http://127.0.0.1:8080) in your browser. You should see Docker's welcome page.

If 8080 is already in use, remove the failed container with `docker rm first-web`, change 8080 to 8081 in the run command and visit port 8081 instead.

### Stop your container

Use [`docker stop`](https://docs.docker.com/reference/cli/docker/container/stop/) with the name you chose.

```sh
docker stop first-web
docker ps -a
```

Look for `Exited` next to `first-web`. Try refreshing the page. Start it again with `docker start first-web`, or remove the stopped demo with `docker rm first-web`.
