---
title: "Intro to Raspberry Pi: meet it and set it up"
description: "What a Raspberry Pi is, which model to pick, and how to install Raspberry Pi OS and boot it for the first time."
type: workshop
authors:
  - { name: "1061999", github: "1061999" }
source: "https://workshops.hackclub.com/intro_to_raspi/"
license: "CC BY-SA 4.0"
topics: [Hardware]
tags: ["raspberry pi"]
category: "Raspberry Pi"
order: 1
difficulty: beginner
time: "1 hour"
imported: true
changed: rewritten
---

![Raspberry Pi](https://cdn.hackclub.com/01a2b49a-578c-716e-ba64-bd979071a659/pi.png)

## What is Raspberry Pi?

A Raspberry Pi is a computer on a single board. It has a processor, graphics and memory. Put Raspberry Pi OS on a microSD card and connect a screen, keyboard and mouse, and you've got a little Linux desktop. The GPIO header also lets you connect projects such as a greenhouse sensor or a robot.

## Choosing a Pi model

For this workshop, use a board that can run the Raspberry Pi OS desktop. A Raspberry Pi 4 Model B or Raspberry Pi 5 is a convenient choice for a desk. Both have full-size USB ports for a keyboard and mouse, Ethernet and Wi-Fi, and micro-HDMI for the screen. If your club already has a Pi 3 Model B, you can use that too. It has a full-size HDMI socket.

![The Raspberry Pi 3 Model B with a label for every port](https://cdn.hackclub.com/01a2b49a-7263-7bcf-b5cb-2933f7cedb98/pi_3_model_b.png)

A Pi Zero 2 W is handy if the finished project has to fit into a small space. Budget for a mini-HDMI adapter and a powered USB hub with a micro-USB OTG adapter if you're connecting a wired keyboard and mouse. Compare the whole setup, including those cables, before choosing.

## What you need

- Your Pi and a power supply [recommended for that model](https://www.raspberrypi.com/documentation/computers/getting-started.html#power-supply).
- A blank microSD card with at least 32 GB for the desktop.
- A monitor and the HDMI cable or adapter that fits your board.
- A keyboard and mouse.
- Another computer with a microSD reader or adapter.

## Prepare the SD card

Use **Raspberry Pi Imager**, the official tool from the Raspberry Pi Foundation, to write the operating system onto your SD card. Download it from [raspberrypi.com/software](https://www.raspberrypi.com/software/) and install it on your computer.

Using an SD card adapter connect the SD card to your computer.

![An SD card in an adapter, plugged into a laptop](https://cdn.hackclub.com/01a28ff0-9fb5-73e9-8258-a3f1d885c3b4/7sd_to_computer.jpg)

Work through [Imager's setup screens](https://www.raspberrypi.com/documentation/computers/getting-started.html#install-using-imager), selecting **Next** after each choice.

1. In **Device**, choose the exact model printed on your board.
2. In **OS**, select the recommended Raspberry Pi OS with a desktop. Lite only gives you a command line.
3. In **Storage**, select your microSD card. Leave system drives excluded. **Writing erases everything on the selected drive**, so check its name and capacity.
4. In **Customisation**, pick a hostname, location, username and password. Enter your Wi-Fi details if you want wireless access. You can leave remote access off.
5. Review the choices in **Writing**, choose **Write**, and confirm only when you're sure it's the correct card. Wait for verification to finish, then eject the card.

## Boot it up

With the Pi unplugged, insert the microSD card. Connect the keyboard, mouse and monitor. If there are two HDMI ports, use the one marked HDMI0. Select the matching input on your monitor. Connect the power supply last.

![The underside of a Raspberry Pi with the SD card in](https://cdn.hackclub.com/01a28ff0-a448-74c9-9513-53de35599fc4/4pi_underbelly.jpg)

![The top of a Raspberry Pi with its cables plugged in](https://cdn.hackclub.com/01a28ff0-a72c-7f6a-8012-b7102c9eea69/3pi_topside.jpg)

Give the Pi a few minutes to start up. If you skipped customisation, finish the setup wizard. Once the desktop appears, open a terminal and type `hostname`. You should see the name you chose in Imager. If the display stays blank, check its input, cable and power supply against the [desktop setup instructions](https://www.raspberrypi.com/documentation/computers/getting-started.html).

When you're finished, shut down from the desktop menu and wait for the Pi to finish before unplugging it.

## Raspberry Pi GPIO pinout

![The GPIO pinout of the Raspberry Pi](https://cdn.hackclub.com/01a2b49a-8414-7969-b248-ab1f239a32d3/raspberry_pi_pinout.png)

> Credits: [https://pinout.xyz](https://pinout.xyz)

This guide combines “Choosing your Pi” and “Set Up a Pi” by 1061999, both licensed CC BY-SA 4.0.
