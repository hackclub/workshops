---
title: "Remote Viewing"
description: "Set up remote viewing with VNC on Pi"
type: workshop
authors:
  - { name: "1061999", github: "1061999" }
source: "https://workshops.hackclub.com/remote_viewing_raspi/"
license: "CC BY-SA 4.0"
topics: [Hardware, Terminal]
languages: ["Bash"]
difficulty: beginner
time: "45 minutes"
imported: true
last_checked: "2026-12-19"
---

![VNC Thumbnail](https://cdn.hackclub.com/rescue?url=https://cloud-cfy7t0wj8-hack-club-bot.vercel.app/3thumbnail.png)

While building a project with Raspberry Pi, a monitor may not always be accessible. VNC lets you view or control the Raspberry Pi OS desktop from another device on the same network. Avoid exposing VNC directly to the public internet; use a trusted local network or VPN.

## Setting Up a VNC server on Raspberry Pi

- Raspberry Pi setup with monitor, keyboard & mouse
- A PC or smartphone on the same local network as the Pi
- A VNC viewer on your computer or phone. The current Raspberry Pi documentation demonstrates [TigerVNC](https://tigervnc.org/).

:::note[Current Raspberry Pi OS]
Recent Raspberry Pi OS versions include the `wayvnc` server. The screenshots below are from an older setup and may not match the current menus.
:::

Open "Terminal" (usually located on the task bar of Raspberry Pi OS) and enter the following command:

```bash
sudo apt-get update
```

![Terminal with apt-get update](https://cdn.hackclub.com/rescue?url=https://cloud-cfy7t0wj8-hack-club-bot.vercel.app/2terminal.png)

This command makes sure Raspberry Pi OS and pieces of software installed are up to date. Wait until the command finishes executing.

After it is done, enter the command below.

```bash
sudo raspi-config
```

This command opens this configuration window in the terminal.

![raspi-config](https://cdn.hackclub.com/rescue?url=https://cloud-cfy7t0wj8-hack-club-bot.vercel.app/1raspi_config.png)

The VNC server is disabled by default. To enable it in the current Raspberry Pi OS desktop, open **Preferences > Control Centre**, select **Interfaces**, switch **VNC** on, and save the change. From a terminal, run `sudo raspi-config`, then select **Interface Options > VNC** and enable it.

The menu names in older releases differ:

- Navigate to Interfacing Options.

![raspi-config Options](https://cdn.hackclub.com/rescue?url=https://cloud-cfy7t0wj8-hack-club-bot.vercel.app/0raspi_config_options.png)

![raspi-config Interfacing](https://cdn.hackclub.com/rescue?url=https://cloud-czrwfg3up-hack-club-bot.vercel.app/7raspi_config_interfacing.png)

- Scroll down and select VNC > Yes, and select "finish" when done.

![Enable Graphical Remote](https://cdn.hackclub.com/rescue?url=https://cloud-czrwfg3up-hack-club-bot.vercel.app/5enable_graphical_remote.png)

![Confirm](https://cdn.hackclub.com/rescue?url=https://cloud-czrwfg3up-hack-club-bot.vercel.app/4confirm.png)

That's it! You have enabled the VNC server on your Pi.

## Find the IP address of your Pi

To connect to your Pi, you need to first find its IP address.

An Internet Protocol, or IP, is a set of rules that govern Internet activity and facilitate completion of a variety of actions on the World Wide Web. Therefore, an Internet Protocol address, or IP address, is basically your address on the world wide web.

Before we find the IP address, please make sure your ethernet cable is properly connected. If you would like to connect your Pi to a wireless network, please follow [this guide](https://www.raspberrypi.org/documentation/configuration/wireless/wireless-cli.md) from the Raspberry Pi documentation as it might require additional purchases of hardware as well as steps to set it up.

To list the IP addresses assigned to your Pi, open the terminal and run:

```bash
hostname -I
```

Choose the address for the same local network as your viewer. The output may contain more than one address, and it can change when the Pi reconnects to the network.

Remember! If your IP address starts with `192.168.` or `10.0.`, it's an internal address - that means you can get OUT to the Internet but you cannot have someone outside your home or network reach your Pi via the IP address. This is important if you want to have a webserver running on a Pi that outside people can reach. In general, its much safer to keep your Pi on an internal network.

## Setting up VNC viewer on a PC/smartphone

Install a VNC viewer on your computer or phone. The official Raspberry Pi instructions use [TigerVNC](https://tigervnc.org/); other viewers may use different screens.

We have provided a general example of the steps performed to connect from an Android device using RealVNC Viewer. Steps on other software or operating systems may be different, but they will ask for the same set of information.

_Note: Your PC/smartphone needs to be on the same network that you Pi is connected to._

1. Open the VNC app and click the **+** icon. Type in the IP address of your Pi.

![Android Connect Step 1](https://cdn.hackclub.com/rescue?url=https://cloud-czrwfg3up-hack-club-bot.vercel.app/0android_connect_1.png)

![Android Connect Step 2](https://cdn.hackclub.com/rescue?url=https://cloud-czrwfg3up-hack-club-bot.vercel.app/1android_connect_2.png)

![Android Connect Step 3](https://cdn.hackclub.com/rescue?url=https://cloud-czrwfg3up-hack-club-bot.vercel.app/2android_connect_3.png)

![Android Connect Step 4](https://cdn.hackclub.com/rescue?url=https://cloud-czrwfg3up-hack-club-bot.vercel.app/3android_connect_4.png)

2. Click connect, and you will be prompted to confirm your connection. After confirming, simply enter your identity to log into your Pi.

Use the username and password for the account you created during Raspberry Pi OS setup. Recent Raspberry Pi OS images do not use a shared default `pi` / `raspberry` login.

Then click "Continue".

![VNC View](https://cdn.hackclub.com/rescue?url=https://cloud-cfy7t0wj8-hack-club-bot.vercel.app/4vnc_view.png)

You will be welcomed with the fascinating UI of Raspberry Pi OS.

That's it! Time to explore your Pi from your own device!
