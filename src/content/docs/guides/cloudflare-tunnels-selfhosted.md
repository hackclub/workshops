---
title: "Put your API online with Cloudflare Tunnel"
description: "Give the API on your own computer a public address with Cloudflare Tunnel or ngrok, with or without a domain."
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
difficulty: intermediate
time: "30 minutes"
changed: improved
---


:::note[First written for RaspAPI]
RaspAPI was a Hack Club program that has ended, so its points, tiers and prizes no longer apply. The guide itself still works.
:::

Your API works! Fantastic. Now let's get it online so the world can access it.

**Cloudflare Tunnel** lets you expose an API that is already running on your own computer or server without opening ports on your router. A small program called `cloudflared` runs next to your API and connects it to Cloudflare, and Cloudflare gives it an address. If you'd rather run your API on Hack Club's hosting platform, see [Host your API on Nest](/guides/nest/).

There are three ways to do it. Pick one:

| | Address | You need |
| --- | --- | --- |
| [A quick tunnel](#the-quick-way-no-account) | A random one that changes each time | Nothing, no account |
| [Your own domain](#with-your-own-domain) | One you choose, and it stays | A domain that Cloudflare manages |
| [ngrok](#a-fixed-address-without-a-domain-ngrok) | A random one that stays | A free ngrok account |

First, start your API and check that it answers on your own computer. The examples below use port 8000, so your address would be `http://localhost:8000`. If yours runs on another port, change the number.

## Install cloudflared

On a Mac with [Homebrew](https://brew.sh):

```sh
brew install cloudflared
```

On Windows, in PowerShell:

```sh
winget install --id Cloudflare.cloudflared
```

On Linux, follow the steps for your system on [Cloudflare's download page](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/).

Check that it works. This prints a version number:

```sh
cloudflared --version
```

## The quick way: no account

This is the fastest way to show your API to a friend:

```sh
cloudflared tunnel --url http://localhost:8000
```

Look for an address that ends in `trycloudflare.com`, and open it on your phone. That's your API, online!

The address stops working when you close the terminal, and you get a new one next time. Cloudflare means it for testing, so use one of the other two for anything that should stay up.

## With your own domain

You need a domain that Cloudflare manages. If you own one already, [add it to a free Cloudflare account](https://developers.cloudflare.com/fundamentals/manage-domains/add-site/) first.

Go to [Cloudflare Zero Trust](https://one.dash.cloudflare.com) in your dashboard and navigate to **Networks** > **Connectors**. Then click **Create a tunnel** and select **Cloudflared**.

Cloudflare shows a command for each operating system, with a long token at the end. Keep that token to yourself, because anyone who has it can run your tunnel.

Without Docker, copy the command for your system and run it. It installs the tunnel as a service, so it starts again by itself after a restart.

### With Docker instead

I would highly recommend using Docker if you plan to run more than one tunnel on your computer. Install it for [Mac](https://docs.docker.com/desktop/setup/install/mac-install/), [Windows](https://docs.docker.com/desktop/setup/install/windows-install/), or [Linux](https://docs.docker.com/desktop/setup/install/linux/).

The setup command Cloudflare provides for Docker looks something like this:

```sh
docker run cloudflare/cloudflared:latest tunnel --no-autoupdate run --token ey...
```

Add `-d`, so it runs in the background, and `--restart unless-stopped`, so it comes back after a restart. On **Linux**, also add `--network host`, so the container can see your API:

```sh
docker run -d --restart unless-stopped --network host cloudflare/cloudflared:latest tunnel --no-autoupdate run --token ey...
```

On **Mac and Windows**, leave `--network host` out. Docker runs in its own small machine there, so `localhost` means that machine and not your computer:

```sh
docker run -d --restart unless-stopped cloudflare/cloudflared:latest tunnel --no-autoupdate run --token ey...
```

Your computer has a different name from inside the container: `host.docker.internal`. You need it in the next step.

### Pulling it together

Now, whether you're using Docker or not, you should have Cloudflared running on your computer. Tell Cloudflare where your API is:

![Cloudflare's tunnel settings with a hostname and the service set to HTTP on localhost:8000](https://cdn.hackclub.com/019c2569-83c6-73a5-8e01-6b9b07abea60/image.png)

Add your domain and pick a subdomain you like. The service is `HTTP` and `localhost:8000`, or `host.docker.internal:8000` if you use Docker on Mac or Windows.

And tada! Your API is now live on the internet. Give yourself a round of applause.

## A fixed address without a domain: ngrok

ngrok does the same job as Cloudflare Tunnel. It gives you one free address that stays the same, so it's handy when you don't have a domain.

1. Sign up at [ngrok.com](https://ngrok.com/) and install it with the steps it shows for your system.
2. Run `ngrok config add-authtoken YOUR_TOKEN` once, with the token from your ngrok dashboard, so it knows who you are.
3. Find your free address under **Domains** in the ngrok dashboard. It ends in `ngrok-free.app` or `ngrok-free.dev`.
4. Start the tunnel with that address:

```sh
ngrok http --url=your-address.ngrok-free.app 8000
```

People who open a free address in a browser first see a page from ngrok and have to click through. Code that calls your API can skip it by sending a header called `ngrok-skip-browser-warning` with any value.

## Test it

- **You see "Bad gateway" or error 502:** the tunnel works, but it can't find your API. Check that the API is running and that the port is right. With Docker on Mac or Windows, check that you used `host.docker.internal`.
- **It works at home but not for a friend:** make sure you sent the public address, not `localhost`.
- **It stopped overnight:** your computer went to sleep. The API only answers while your computer is on.

Your API is public now, so anyone with the address can call it. Don't let it delete things or show private data without a password.

If the API is still a project you're building, try [PyCuriosity](/guides/pycuriosity/) for a Python API example. [Self-hosting basics](/guides/cloudfall-self-hosting-basics/) covers the wider setup behind running services at home.
