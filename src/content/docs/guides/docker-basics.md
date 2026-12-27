---
title: "Docker Basics"
description: "What containers are and how to run one with Docker Compose or docker run."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://dockerize.hackclub.com/guide/docker-basics"
topics: ["Web", "Terminal"]
category: "Servers and self-hosting"
languages: ["YAML"]
difficulty: beginner
time: "15 minutes"
finish: false
imported: true
---

### What is Docker?

Docker is a platform that allows you to easily deploy your projects in
something called a container. A container is similar to a virtual
machine as it allows you to run your project in an isolated
replicatable environment. Where is differs from a virtual machine is
that it is much more lightweight and uses low-level mechanics of your
operating system. This makes it so much faster to deploy your
projects. It also gets rid of the "it works on my machine" problem
since the container will run the same way on any machine that has
Docker installed. If you want to learn more check out the
[Docker documentation](https://docs.docker.com/get-started/docker-overview/).

### How can I run a Docker application?

The first step is to install Docker if you haven't already:
<https://docs.docker.com/get-started/get-docker/>. After that, there are two methods to run a Docker container: Docker
Compose and Docker Run.

#### Docker Compose (Highly recommended and far superior)

Docker Compose is a tool that allows you to define and run multiple or
multi-container Docker applications in a single .yaml file. In the
docker-compose.yaml file, you define your application with things like
the image to use, ports, environment variables, and more. After you
have defined your containers, you can run then all with the simple
command "docker-compose up" in the same directory as your
docker-compose.yaml file. You are also able to do "docker-compose up
-d" to run it in the background. There are many other helpful commands
like "docker-compose down" to stop and remove the containers and
"docker-compose pull" to update the images that the containers are
based off of.

#### Docker Run

The Docker Run command is an alternative to Docker Compose. It allows
to run a container in the command line with only a single command. To
set things like ports and environment variables, you use flags like
"-p" for ports and "-e" for environment variables. After setting up
lots of containers with Docker Run, it can get messy and much harder
to manage compared to Docker Compose. I also find it useful since
sometimes I need to edit something like the port and it's so much
quicker to just edit the file instead of trying to find the command I
used to run the container.
