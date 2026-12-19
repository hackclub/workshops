---
title: "Set Up a Pi"
description: "Installing Raspberry Pi OS on your dessert of choice"
type: workshop
authors:
  - { name: "1061999", github: "1061999" }
source: "https://workshops.hackclub.com/set_up_raspi/"
license: "CC BY-SA 4.0"
topics: [Hardware, Web]
difficulty: beginner
time: "45 minutes"
imported: true
last_checked: 2026-12-18
---

Updated for current tools (checked 2026-12-18).

Setting up a Raspberry Pi is very easy. This workshop will walk you through most of the steps, however procedures may differ, depending on your specific model!

## Things Needed:

1. Raspberry Pi
1. Micro SD card 8 GB and above
1. Keyboard
1. Mouse
1. Monitor
1. HDMI cable
1. 5V smartphone charger (2A)
1. A computer with an SD card slot (or an SD card adapter)

## Video tutorial

_Credits: [Raspberry Pi Foundation](http://www.raspberrypi.org) & MagPi team_

[youtu.be/FoFruCqjDHU](https://youtu.be/FoFruCqjDHU)

## Preparing the SD card

Use **Raspberry Pi Imager**, the official tool from the Raspberry Pi Foundation, to write the operating system onto your SD card. Download it from [raspberrypi.com/software](https://www.raspberrypi.com/software/) and install it on your computer.

Using an SD card adapter connect the SD card to your computer.

![SD to Computer](https://cdn.hackclub.com/01a28ff0-9fb5-73e9-8258-a3f1d885c3b4/7sd_to_computer.jpg)

Open Raspberry Pi Imager and:

1. Click **Choose Device** and pick your Raspberry Pi model.
2. Click **Choose OS** and select **Raspberry Pi OS**.
3. Click **Choose Storage** and select your SD card. Double-check you picked the right drive, since everything on it will be erased.
4. Click **Next**. Imager will ask for a **username**, a **password** and your **Wi-Fi** network during setup. Write these down, since you'll need the username and password to log in.
5. Click **Write** and wait for it to finish.

Put the SD card in the Raspberry Pi once Imager is done.

## Booting Up

![Plug in](https://cdn.hackclub.com/01a28ff0-a1e8-74a6-b144-c642046906ec/5plug_in.gif)

Insert the micro SD card inside the Raspberry Pi. Connect the Raspberry Pi to a monitor using an HDMI cable. Connect a 5v adapter to the power port.

![Pi Underbelly](https://cdn.hackclub.com/01a28ff0-a448-74c9-9513-53de35599fc4/4pi_underbelly.jpg)

![Pi Topside](https://cdn.hackclub.com/01a28ff0-a72c-7f6a-8012-b7102c9eea69/3pi_topside.jpg)

Power up the Pi. You should see the two indicator LEDs blinking and then the Raspberry Pi OS desktop will appear.

![Raspbian](https://cdn.hackclub.com/01a28ff0-a9c3-73c0-ab6d-3f0c2436b9f1/6raspbian.png)

Log in with the username and password you set in Imager. Your Wi-Fi should already be connected from the setup step.

That’s it! You have set up your Raspberry Pi. Try out the different software available in Raspberry Pi OS.
