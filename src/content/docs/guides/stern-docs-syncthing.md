---
title: "Syncthing"
description: "Keep folders in sync across your devices with Syncthing, peer to peer."
topics: ["Tools"]
category: "Other"
difficulty: intermediate
time: "30 minutes"
source: https://github.com/hackclub/stern-docs/blob/main/content/cloudfall/guides/syncthing.md
license: none
ysws: cloudfall
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2cd53-00b2-779a-951c-9a00a43dba1f/stern-docs-syncthing.png"
---

[Syncthing](https://syncthing.net/) keeps a folder the same on two or more of your devices. Change a file on your laptop, and it changes on your desktop too. There is no company in the middle and no account to make: your devices talk straight to each other, and everything they send is encrypted.

By the end of this guide you'll have one folder that stays in sync between two devices.

**What you need**

- Two devices that can both be on at the same time. Windows, macOS, Linux and Android all work.
- About 30 minutes.

## 1. Install it on both devices

| Device | How to install it |
| ------ | ----------------- |
| Windows | Get it from the [downloads page](https://syncthing.net/downloads/), which also links to an installer that starts Syncthing for you |
| macOS | `brew install syncthing`, or the app on the [downloads page](https://syncthing.net/downloads/) |
| Debian or Ubuntu | `sudo apt install syncthing` |
| Fedora | `sudo dnf install syncthing` |
| Android | Syncthing-Fork, from [F-Droid](https://f-droid.org/). The official app is no longer updated |
| iPhone or iPad | Möbius Sync, a paid app made by someone else |

## 2. Start it

On a computer, run this in a terminal:

```sh
syncthing
```

Your browser opens [http://127.0.0.1:8384](http://127.0.0.1:8384), which is Syncthing's control page. Only your own computer can open that address. Keep the terminal open, because closing it stops Syncthing.

Do the same on the second device.

## 3. Introduce the devices to each other

Every device has its own **device ID**, a long code that is safe to share with the people you sync with.

1. On the second device, choose **Actions**, then **Show ID**, and copy the code. It also shows a QR code for phones.
2. On the first device, choose **Add Remote Device** and paste the code. Give the device a name you'll recognise, and save.
3. Within a minute, the second device asks whether you want to add the first one. Accept it.

Both pages now show the other device as **Connected**. Nothing is shared yet.

## 4. Share a folder

1. On the first device, choose **Add Folder**. Type a label, such as `Notes`, and the path of the folder you want to sync.
2. Open the **Sharing** tab and tick the other device. Save.
3. The second device asks whether you want to add the folder. Accept it and choose where it should live.

Put a file in the folder on one device. When both pages say **Up to Date**, look in the folder on the other device: the file is there.

## 5. Keep it running

Syncthing only syncs while it runs on both devices. On most Linux systems you can start it each time you log in. Stop the one in your terminal with Ctrl+C first, because only one can run at a time:

```sh
systemctl --user enable --now syncthing.service
```

On macOS with Homebrew, stop it the same way and use `brew services start syncthing`. For Windows, see [starting Syncthing automatically](https://docs.syncthing.net/users/autostart.html).

:::tip[Running it on a server]
A small server or Raspberry Pi that is always on makes a good third device, because your laptop and phone can then sync at different times. Keep the control page private: reach it through an SSH tunnel with `ssh -L 9090:127.0.0.1:8384 you@your-server`, then open `http://127.0.0.1:9090`.
:::

## Syncing is not a backup

If you delete a file on one device, Syncthing deletes it on the others too. To be able to get files back, open the folder's settings, go to **File Versioning**, and choose **Trash Can File Versioning**. Keep a real backup of anything you can't afford to lose.

## If something goes wrong

- **The devices stay disconnected.** Check that both are on, that Syncthing runs on both, and that each one has added the other. A firewall may have to allow port 22000.
- **There is a file with `sync-conflict` in its name.** You changed the same file on two devices before they could sync. Syncthing kept both versions, so compare them and delete the one you don't need.
- **Some files never arrive.** Click the folder on the control page: it lists the files it couldn't sync, and why. Often another program has the file open, or the name contains a character that Windows doesn't allow.

The [official documentation](https://docs.syncthing.net/) covers every setting.
