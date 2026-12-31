---
title: "Keeping Apps Running with systemd"
description: "Run a project around the clock on a Linux server as a systemd service."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://guides.hackclub.app/index.php/Systemd"
topics: [Terminal]
languages: []
difficulty: intermediate
time: "20 minutes"
finish: false
imported: true
license: "CC BY-SA 4.0"
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d8a2-7205-9eff-9c736883c896/nest-systemd.png"
---

The (generally) best way to run your apps 24/7 in the background on nest is through the use of systemd. It runs as PID 1 and is the first thing that starts in any nest container. For more information check out https://wiki.archlinux.org/title/Systemd (one of the best systemd docs in my opinion).

### Tutorial

Run these commands inside your Nest container as its administrator. The example uses a system service in `/etc/systemd/system/`. We'll call it `cool-slack-bot.service`. Pick a unique name for yours and use it throughout.

1. Find out how you are running your project **exactly**. If you are running with node, run `which node` and note down the full path you get (for example `/usr/local/bin/node`). For another runtime, try `which python3` or `which bun`. Run `pwd` in your project folder to get its full path.
1. Create the service with `systemctl edit --full --force cool-slack-bot.service`.
1. Paste this file, replace `/root/<project>` with the path from `pwd` throughout, then save and exit. This example runs as the container's root user. On a shared server, set `User=` to an unprivileged account and put the project somewhere it can read.

```systemd
[Unit]
Description=Cool Slack Bot
Wants=network-online.target
After=network-online.target

[Service]
# If you are not using node, replace /usr/local/bin/node
# Also make sure to replace <project>, and index.js if necessary
ExecStart=/usr/local/bin/node /root/<project>/index.js
# Make sure to replace <project>
WorkingDirectory=/root/<project>
Restart=always
RestartSec=5
# Uncomment this if you have a .env file, change the path if needed:
# EnvironmentFile=/root/<project>/.env

[Install]
WantedBy=multi-user.target
```

4. Enable and start your project using `systemctl enable --now cool-slack-bot.service`, then check if it's running with `systemctl status cool-slack-bot.service`.
5. If you need to view the latest logs for the service, use `journalctl -eu cool-slack-bot.service`.
