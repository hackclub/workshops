---
title: "Host your API on Nest"
description: "Put your API online with Nest, Hack Club's free hosting."
type: guide
authors:
  - { name: "Nihaal" }
  - { name: "Sahil Deshmukh", github: "sadeshmukh" }
credits:
  - { name: "RaspAPI", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/raspapi" }
source: "https://github.com/hackclub/raspapi/blob/main/src/content/guides/hosting/nest.md"
license: none
ysws: raspapi
topics: [Web, Terminal]
languages: ["Bash", "Python"]
difficulty: intermediate
time: "1 hour plus the wait to get in"
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/019d8938-d579-73ee-b439-7311d6a1c441/arewedeadasspng.png"
---

> **Note:** Nest is free and doesn't promise that it will always be up. If something seems broken, check the [Nest status page](https://status.hackclub.app/). Read the [Acceptable Use Policy](https://guides.hackclub.app/index.php/Acceptable_Use_Policy) before you start.

Let's get your API online with Hack Club's very own hosting platform, **Nest**! It's 100% free for teenagers and can teach you a ton about how hosting works under the hood. You get your own small Linux server (a "container") that you control from the terminal, and you can point your own domain at it.

Before we start with Nest, you'll want to make sure you have an SSH client and a keypair generated. I use my terminal for this, but you can also use a variety of other dedicated SSH clients, like Termius (cross-platform). Quick shoutout here to ShhShell, an SSH client for iOS made by Nihaal, another Hack Clubber.

For now, I'll be using the terminal for this walkthrough, but feel free to use whatever you're comfortable with! If you haven't already, in your terminal, run `ssh-keygen -t ed25519`. It'll prompt you to enter a file to save the key, and you can just hit enter to use the default. Add a passphrase, or don't; a passphrase is optional but protects the key if someone gets into your computer. After this, you'll want to get the public key it just generated. Run `cat ~/.ssh/id_ed25519.pub` on Mac/Linux or `type $env:USERPROFILE\.ssh\id_ed25519.pub` on Windows (PowerShell) to get the contents of your public key. It'll look something like the below:

```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOrbeJygKoGcrBHx0MxeBKF2KcdB2PQd1HH36aVzTPWP demo@raspapi
```

> **Note:** DO NOT EVER SHARE YOUR PRIVATE KEY. Only share your PUBLIC key (the one ending in `.pub`). The private key is effectively your password, so sharing it is the same as sharing your password.

Keep that handy for when you're asked for your public SSH key in a moment.

## Apply for Nest

To get started, head over to [dashboard.hackclub.app](https://dashboard.hackclub.app) and sign in. You'll be asked to verify your age through Hack Club Auth, then to fill in an application: a server location, an operating system (pick Ubuntu or Debian, since the commands below use `apt-get`), a username, your public key, and what you plan to host. This username will be something you type a lot, and will also be the automatic subdomain you receive. For example, I can get anything.sahil.hackclub.app.

![Nest application form asking for a server location, operating system, username, SSH public key and intended usage](https://cdn.hackclub.com/019d8936-5d03-7f1b-bc5e-041277216e9e/NESTY.png)

An admin reviews each application, which can take up to 72 hours. Once you're in, you'll see a screen that looks something like the below.

![Nest dashboard showing the container's details, its SSH command and Stop, Reboot and Delete buttons](https://cdn.hackclub.com/019d8938-d579-73ee-b439-7311d6a1c441/arewedeadasspng.png)

You will need to come back here once your API is running. To connect to your container, run the command shown there, e.g. `ssh sahil@hackclub.app`, and type `yes` the first time it asks whether to trust the server. You should be dropped in a terminal that says something like:

```
root@sahil:~#
```

If you get `Permission denied (publickey)` instead, check that the key in your dashboard matches the public key on your computer and that your SSH client is using its matching private key.

## Get your code running

Run the following commands to install the tools we need:

```bash
apt-get update
apt-get install -y git curl nano
```

Awesome sauce! Now let's get our app running. For the purposes of this guide, we'll be deploying a FastAPI Python app like the one in [Build an API in Python with FastAPI](/guides/python-with-fastapi-and-uv/), but it should work for others as well. Do note that for other languages, your startup commands will be different.

First, push your project to GitHub, then clone it on the server. If your repository is public, then it's as simple as `git clone <your-repository-url>`. Now, `cd` into that folder (e.g. `cd jellybeans`). For Python, using `uv` makes everything super simple, so let's install it:

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

Now disconnect (ctrl-d), reconnect to refresh the environment, and `cd` back into your folder. To test, run:

```bash
uv run uvicorn main:app --host 0.0.0.0 --port 8000
```

`uv run` installs your project's dependencies the first time. You should then see something like:

```
INFO:     Started server process [1234]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

The `--host 0.0.0.0` part matters. By default, uvicorn only accepts connections from the server itself (`127.0.0.1`), and then Nest can't pass visitors through to it. `0.0.0.0` means "listen on every network connection".

## Keep it running

We've got to do a *bit* more work to get this publicly accessible, however. Let's exit this with ctrl-c. We don't want it to run only while we're connected, so let's use systemd to set it up as a service that will automatically restart itself and will start when the server boots. First, let's create a new service file (call it whatever you want):

```bash
nano /etc/systemd/system/jellybeans.service
```

```ini
[Unit]
Description=Jellybeans
Wants=network-online.target
After=network-online.target

[Service]
Type=simple
User=root
WorkingDirectory=/root/jellybeans
ExecStart=/root/.local/bin/uv run uvicorn main:app --host 0.0.0.0 --port 8000
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Check `pwd` in the project folder and `command -v uv`. Use those paths for `WorkingDirectory` and the first part of `ExecStart`. `WorkingDirectory` is where the command runs, `ExecStart` is the command itself (systemd needs the full path to `uv`), `Restart=always` starts it again if it crashes, and `WantedBy` is what lets it start at boot. Save with ctrl-o then enter, and exit with ctrl-x.

Then run:

```bash
systemctl daemon-reload
systemctl enable jellybeans
systemctl start jellybeans
```

You can check the status with `systemctl status jellybeans`. Now, it should be running, so run `curl localhost:8000/hello` to see if it's there. If it shows something like `curl: (7) Failed to connect to localhost port 8000`, give it a few seconds and try again. If it still fails, check the logs with `journalctl -u jellybeans` to see any errors.

If you need to make changes to the code, push them to GitHub, run `git pull` in your project folder, and then `systemctl restart jellybeans` to see your changes.

## Connect it to the internet

In the [Nest dashboard](https://dashboard.hackclub.app), head to [**Domains**](https://guides.hackclub.app/index.php/Dashboard). In the domain box, put your desired subdomain. I'll put `jellybeans.sahil.hackclub.app`. In the **Target Port** box, put only the port your app is running on, which here is `8000`. Click **Add Domain**, and after a moment you should be able to visit your API at the subdomain you just set up, e.g. `https://jellybeans.sahil.hackclub.app/hello`. If the dashboard says "unauthorized", reload the page and try again.

If the page errors out, check that the service is running, that it uses `--host 0.0.0.0`, and that the target port matches.

And that's it! Your API is now live on the internet. Give yourself a round of applause.

## Custom Domains

Do you have your own domain you want to connect? Let's set this up. In your DNS provider, create a CNAME record for your desired domain (e.g. `jellybeans.dino.icu`) pointing to `username.hackclub.app`, with any proxying turned off (Cloudflare calls this "DNS only"). Then add the domain in the Nest dashboard the same way you added the subdomain above. DNS changes can take up to 48 hours to spread, so if it doesn't work immediately, give it some time and try again.

For a bare domain like `example.com`, check which record types your DNS provider supports at the root. You can always use a subdomain like `api.example.com` for the CNAME.

For more, see the [Nest guides](https://guides.hackclub.app/index.php/Main_Page). If you prefer to run your API on your own computer or server, look at [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/) or [ngrok](https://ngrok.com/docs/start).
