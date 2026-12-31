---
title: "Remote Viewing on a Pi"
description: "Use VNC to view or control a Raspberry Pi OS desktop from another device on your network."
type: workshop
authors:
  - { name: "1061999", github: "1061999" }
source: "https://workshops.hackclub.com/remote_viewing_raspi/"
license: "CC BY-SA 4.0"
topics: ["Hardware"]
tags: ["raspberry pi"]
category: "Raspberry Pi"
languages: ["Bash"]
difficulty: beginner
time: "30 minutes"
imported: true
last_checked: "2026-12-19"
changed: rewritten
---

![VNC Thumbnail](https://cdn.hackclub.com/01a28ff0-024b-70b0-bad1-3eca168f67d1/3thumbnail.png)

A project might end up across the room from your keyboard. VNC lets you see the Raspberry Pi desktop and use it from a second computer. We'll set it up on a trusted local network. Keep VNC off the public internet.

## Set up the Pi

Use a Pi running [Raspberry Pi OS with a desktop](/guides/intro-to-raspi/). The Lite image doesn't include a desktop to share. Keep a monitor, mouse and keyboard connected for this first test.

1. Connect the Pi and your computer to the same local network. Use Ethernet or choose your Wi-Fi network from the network icon on the Pi’s desktop.
2. Open the Raspberry Pi menu and choose **Preferences → Control Centre → Interfaces**.
3. Turn on **VNC** and select **OK** to save. This enables the built-in server. The [Raspberry Pi remote access guide](https://www.raspberrypi.com/documentation/computers/remote-access.html#vnc) also includes screenshots and a terminal method.

## Find the IP address of your Pi

To list the IP addresses assigned to your Pi, open the terminal and run:

```bash
hostname -I
```

Choose the address for the same local network as your viewer. The output may contain more than one address, and it can change when the Pi reconnects to the network.

For example, if the Pi reports `192.168.1.23`, that's the address to enter on the other computer. Use the value from your Pi.

## Connect from the other computer

1. Install [TigerVNC Viewer](https://tigervnc.org/) on your computer. The Pi already has the server.
2. Open the viewer, enter the Pi’s local IP address in the server field and choose **Connect**. Verify the address against the Pi before signing in. If you see an unexpected identity or certificate change, stop and check which device you reached.
3. Enter the username and password you set up on the Pi. Open a text editor in the viewer and type a few words. You should see them on the Pi's monitor too.

If the connection times out, check `hostname -I` again and make sure VNC is still enabled. Some guest Wi-Fi networks isolate devices from one another. Try a trusted network where the two computers can communicate.

Close the viewer when you're finished. To stop sharing the desktop, switch **VNC** off again in **Control Centre**.
