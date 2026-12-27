---
title: "Put your API online with Cloudflare Tunnel"
description: "Connect your selfhosted API to the internet with Cloudflare Tunnels."
type: guide
authors:
  - { name: "Sahil Deshmukh", github: "sadeshmukh" }
credits:
  - { name: "RaspAPI", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/raspapi" }
source: "https://github.com/hackclub/raspapi/blob/main/src/content/guides/hosting/cf-tunnels.md"
license: none
ysws: raspapi
topics: [Web, Terminal]
languages: ["Bash"]
difficulty: beginner
time: "30 minutes"
imported: true
---


:::note[First written for RaspAPI]
RaspAPI was a Hack Club program that has ended, so its points, tiers and prizes no longer apply. The guide itself still works.
:::

Your API works! Fantastic. Now let's get it online so the world can access it.

There are many ways to connect your API to the Internet. **Cloudflare Tunnel** lets you expose an API that is already running on your own computer or server without opening ports on your router. If you'd rather run your API on Hack Club's hosting platform, see [Host your API on Nest](/guides/nest/). For another tunnel service, compare this with [ngrok](/guides/ngrok-selfhosted/).

> However, you will need your own **domain** managed by Cloudflare. Flavortown offers domain grants, so [check it out](https://flavortown.hackclub.com) if you need one!

First, go to [Cloudflare Zero Trust](https://one.dash.cloudflare.com) in your Dashboard.

Navigate to **Networks** > **Connectors**.

Then, click Create a Tunnel and select Cloudflared.

There will be a few setup commands available to run for different operating systems.

## Cloudflared with Docker

I would highly recommend using Docker if you plan to run more than one tunnel on your computer. But... we'll need to make a few changes to the setup command.

> **Note:** Not using Docker? Skip this section!

Docker allows us to run things in containers - in this case, Cloudflared. This means we don't have to install Cloudflared directly on our computer, and we can run multiple tunnels easily. Install for [Mac](https://docs.docker.com/desktop/setup/install/mac-install/), [Windows](https://docs.docker.com/desktop/setup/install/windows-install/), or [Linux](https://docs.docker.com/desktop/setup/install/linux/).

The setup command Cloudflare provides for Docker looks something like this:

```bash
docker run cloudflare/cloudflared:latest tunnel --no-autoupdate run --token ey...
```

We want it to run in the background and have access to your computer's networking to see your app, so let's add the `-d` flag after `run` and the `--network="host"` flag before `cloudflare/cloudflared:latest`:

```bash
docker run -d --network="host" cloudflare/cloudflared:latest tunnel --no-autoupdate run --token ey...
```

Run that command in your terminal.

## Pulling it together

Now, whether you're using Docker or not, you should have Cloudflared running on your computer. Configure it from the UI as such:

![Cloudflare's tunnel settings with a hostname and the service set to HTTP on localhost:8000](https://cdn.hackclub.com/019c2569-83c6-73a5-8e01-6b9b07abea60/image.png)

Add your domain, pick a subdomain you like, and tada! Your API is now live on the internet. Give yourself a round of applause.

If the API is still a project you're building, try [PyCuriosity](/guides/pycuriosity/) for a Python API example. The [self-hosting guide](/guides/self-hosting/) covers the wider setup behind running services at home.
