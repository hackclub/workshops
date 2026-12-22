---
title: "Make an App That Runs over SSH"
description: "Build a terminal app people can reach with ssh, then host it on your own server."
type: guide
authors:
  - { name: "aqua" }
source: "https://shush.hackclub.com/guide/beginning"
topics: [Terminal]
languages: []
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
---

## the idea

### what is even happening

Before you read any further, open your Terminal or Command Prompt and paste the following text in:

`ssh shush.hackclub.com -p 5555`

*That's part of what SSH can do! This guide will teach you how to make something similar.*

This guide is beginner friendly, I promise!

Even if you’ve never touched a server before you should be able to follow the steps here and gain some familiarity with the command line. If that applies to you, by the end of this you’ll know enough to be able to deploy your own web apps and projects on a Linux server.

### why should i do this if i can just deploy my apps on [service]?

Because Vercel, Render, Railway etc all have limitations as to what they can deploy. Sometimes your websites go down or are deleted if they haven’t been used in a while. Sometimes they stop your apps if they’re too intensive. Oftentimes, major benefits are blocked by paywalls, and there’s no guarantee they won’t just rugpull you and leave you and your projects hanging.

Having access to your very own server that you can run in your room gives you more freedom in the projects you chooes to deploy. Besides, owning your shit is cool.

---

previous [next](https://shush.hackclub.com/guide/creating)

## creating your app

### basics

It’s cool and fun! I promise! This guide is by no means a comprehensive one, but I hope it helps nonetheless.

### how

First of all, pick a language which has an SSH server library. This is how you make your app accessible over SSH. Here are some examples.

- Go: [github.com/gliderlabs/ssh](https://github.com/gliderlabs/ssh) *(simplest)*
- Python: [github.com/paramiko/paramiko](https://github.com/paramiko/paramiko)
- JavaScript (Node.js): [github.com/mscdex/ssh2](https://github.com/mscdex/ssh2)
- Rust: [github.com/Eugeny/russh](https://github.com/Eugeny/russh)

For more cool links, check [here](https://github.com/moul/awesome-ssh) (and specifically [here](https://github.com/moul/awesome-ssh?tab=readme-ov-file#libraries) for libraries). In my experience, gliderlab’s SSH package in Go is a higher-level wrapper around another package which makes it super simple to use.

You don’t have to go super low-level - for instance [Wish](https://github.com/charmbracelet/wish) is a framework made specifically for creating SSH apps! - but if you choose not to, don’t just make an app which just prints stuff. A more complex and feature-rich SSH app is expected. Here’s some examples/fun ideas of what I’m looking for in submissions.

| yes! | no |
| --- | --- |
| App that you can journal in to leave notes for the next person who SSHes in | App that prints a bit of text and has no interactivity |
| App that acts like you have root access to the server running it | A clone of charmbracelet/wish or charmbracelet/bubbletea’s tutorial |
| [App that you can use to order coffee](https://www.terminal.shop/) | Basic calculator/to-do list/terminal apps (come on you can do better than that!) |
| A game (CYOA, RPG, roguelike, anything works!) over SSH, bonus points if it’s multiplayer |  |
| A secret way for people to leave comments on your website/customise something about it |  |
| Port an existing thing to SSH (like Slack/Discord/Twitter/your website/#meta) so that people can browse it in their terminal |  |
| One of those fake hacker typer dashboards |  |

### interfaces

TUI libraries can make your programs look great, particularly if you want to handle user interactions.

- Go: [github.com/charmbracelet/bubbletea](https://github.com/charmbracelet/bubbletea)
- Python: [github.com/Textualize/textual](https://github.com/Textualize/textual)
- JavaScript (Node.js): [github.com/chjj/blessed](https://github.com/chjj/blessed)
- Rust: [github.com/ratatui/ratatui](https://github.com/ratatui/ratatui)

### what to make?

Literally anything! Don’t restrict yourself to basic CLI apps. You can get a lot of information about the user simply from them SSH’ing (a good example of this is `ssh whoami.filippo.io`). You can make:

- Games ([`ssh -p 8080 -l magnetic magneticscrolls.net`](https://magneticscrolls.net), [`ssh sshtron.zachlatta.com`](https://github.com/zachlatta/sshtron))
- Chatrooms ([`ssh devzat.hackclub.com`](https://github.com/quackduck/devzat), [`ssh ssh.chat`](https://github.com/shazow/ssh-chat))
- CTF-style challenges ([`ssh [email protected] -p 2220`](https://overthewire.org/wargames/))
- Other things ([`ssh guestbook.phthallo.com -p 2222`](https://github.com/phthallo/guestbook), [`Sylviettee/ssh-llm`](https://codeberg.org/Sylviettee/ssh-llm))

Remember that your final app will be something that’s online all (ish) of the time, so think about how this can be used to create cool interactive, multiplayer/multi-user experiences for others.

Also, consider how you’ll be handling user inputs and interactions (in a typical app you’ll want to redirect stdin and stdout from the server and to the client) and other functionality like window resizing, which may be covered by the library you’re using.

### need a database?

A lot of the more complex app ideas will need some kind of database to persist data. You can set up a Postgres database with Nest.

### notes

- If you intend on using colours to theme your app, note that some terminals can’t render them correctly at all. Try printing `\u001b[32mfoobar\u001b[39m` to your console to see if your terminal does. If it’s green, it does support colours. When SSHing, you may also need to run `export TERM=xterm-256color`/otherwise set the environment variable TERM to force colours in your session.
- If you are Dockerising your app, you’ll probably need to set `tty: true` in your `docker-compose.yml` file for the app to work as intended.
- You may come across `REMOTE HOST IDENTIFICATION` errors after you SSH for the first time, when testing locally. This is because your SSH server does not have a set host key of its own and will keep regenerating it every time it restarts, confusing SSH clients. To alleviate this, you can generate a SSH key in the directory of your SSH server (make sure that these are included in your .gitignore) and instruct your SSH server to use that, or use an existing SSH key.

### other resources

- [a guide on making an ssh server with python](https://github.com/ramonmeza/PythonSSHServerTutorial)


## hosting it

### intro

First of all - do you have access to your own server? If not, sign up for [Nest](https://guides.hackclub.app), which is a shared Linux server for Hack Clubbers. (I’m a very big Nest fan, if you can’t tell)

You can do that by checking out [Quetzal](https://hackclub.slack.com/archives/D078JDWQ0RY), the Nest app on the Hack Club Slack. Make sure your identity has been verified as a high schooler on [identity.hackclub.com](https://identity.hackclub.com)

When you set up **Quetzal** for using nest, it’ll ask you for your SSH public key. This is the one with the `.pub` extension.

In the future, you’ll come across a bunch of services which ask you for your SSH public key. This is safe to give out. What you should be keeping private is your aptly named private key, which is the other file.

### ssh keys

*note: the [nest quickstart](https://guides.hackclub.app/index.php/Quickstart) will walk you through this.*

Ordinarily, servers don’t just let random people connect whenever they want, particularly if this is a server you’re hosting cool important and top secret things on. So, how do we recognise that the person connecting is someone who’s actually allowed to?

We use something called **SSH keys**!

1. Open a **Terminal or Command Prompt** and run `ssh-keygen -t ed25519`.
2. Follow the prompts - for this tutorial, you don’t need to set a passphrase.
3. Check out the .ssh folder. There should be two new files in there. Congrats, you’ve just generated your first (or maybe not) SSH key.

You’ve just generated two files in the ~/.ssh folder - collectively, they are an SSH key pair. One will have a `.pub` file extension and the other will not have anything (if you don’t see this, you might need to enable viewing file extensions in file explorer/finder/whatever else).

Behind the scenes, Nest is adding your public key to the ~/.ssh/authorized\_keys file in your user directory. This way, the server knows that if it detects an incoming connection and recognises your ssh key from that, that it should be allowing the connection. waow.

### how 2 ssh

when you first try out Nest, you’re able to SSH with the command `ssh <username>@hackclub.app`. The username obviously represents you! If you do *not* specify a username when you SSH, it will default to the username of the user you’re logged in with. It’s possible to customise (and lots of apps do) the behaviour of SSH apps when certain usernames are used - for instance, running `ssh [email protected] -p 5555` will show the guide you’re reading right now, but swapping out the username for `creating` will show (presumably) the guide you just read. Other apps may render other custom behaviour, use the username that was specified in the app somewhere, or just block connections that don’t come from a certain username.

The domain hackclub.app resolves to an IP address (IPv4 - 37.27.51.34 and IPv6 - 2a01:4f9:3081:399c::4 if you’re curious). The SSH server by default is on port 22, but you can specify a specific port by appending `-p <port>` to the command. This is what we’re going to use for Shush.

### things to know about nest

Nest is a shared server and it sometimes has downtime. Also, only the admins have sudo access. More relevant to Shush, though, is the fact that correspondingly, ports are also shared among all of Nest’s users. You will not be able to run any services on port 8000, 3000, 4321 or whatever common options there are out there. Instead, run `nest get_port` to be allocated a free port to run your services on.

Because of this and the fact that Nest only has 1 IP, you won’t be able to run your services on a really nice looking single URL. Instead you’ll have to have a port specified for your SSH app.

This *can* be avoided by getting your own server, changing the default SSH port to something other than 22, then running your SSH app on port 22 so that users implicitly connect to it when they SSH to your public URL. But alas.

### hosting your app!

Clone your app’s repository to Nest.

Now, I do not know the specifics of your app. But somewhere in there you’ve definitely specified a port that your SSH server runs on. Run `nest get_port` to get a free port, then update your variables/code/whatever to this port.

Start your app. Just because you started the process on a server doesn’t mean it’ll stay up all the time - in fact, it’ll close after you end your session.

In order to keep it online all the time, use [Systemd](https://guides.hackclub.app/index.php/Systemd) - alternatively, you can set up [Docker](https://guides.hackclub.app/index.php/Docker) on Nest and create a Dockerfile. These run in the background and can be set to automatically restart when the system restarts.

Once your app is online, you can access it by SSHing into `hackclub.app -p <yourport>`. Why just that domain, and not a subdomain or something more specific? Simply because Nest is accessible at hackclub.app. If you really wanted to have your app accessible only by SSHing into subdomain.domain.com, and only that subdomain, you could get a separate IP address and point your chosen subdomain to only that specific IP address, then do the aforementioned messing around with the default SSH port.

For posterity’s sake though (and also because it’s hard to demo without one :/) make sure you make a website for your SSH app. It could be an informative one (explaining the content of your app, like [whoami](https://whoami.filippo.io/)) or it could be something that’s actually linked to and displays data from your app - whatever works! To get a subdomain for your website on Nest, run `nest caddy add <subdomain>.<username>.hackclub.app`. You can read more about the Caddy webserver and Nest here.

### how does a raspberry pi tie into all of this?

Raspberry Pis are essentially mini computers that you can have running inside your house. This is a very brief overview of the steps you’ll need to follow to host your service on a Raspberry Pi:

- Flash an operating system (Raspberry Pi OS by default) to your Raspberry Pi's SD card. Make sure - particularly if you don't have a monitor and keyboard lying around - that you enable SSH through the settings on the Raspberry Pi Imager, and configure it to use your Wi-Fi network. This will enable you to use the Raspberry Pi headless.
- Once plugged in and accessible over SSH, clone your project's repository. Note that you will have to install Git first. Start the service using Systemd.
- To get it accessible on the internet via a domain, the easiest way is to use [Cloudflare Tunnels](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/).

