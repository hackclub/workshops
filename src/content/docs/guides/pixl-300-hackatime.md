---
title: "Hackatime setup"
description: "Set up Hackatime so your coding hours are tracked automatically while you build."
topics: ["Tools"]
category: "Software"
difficulty: beginner
time: "10 minutes"
source: https://github.com/hackclub/pixl/blob/main/docs/300-hackatime.md
license: MIT
ysws: pixl
credits:
  - { name: "Pixl", for: "original guide and MIT copyright holder (2026)", url: "https://github.com/hackclub/pixl" }
changed: rewritten
---

Curious how long you've spent coding a project? Hackatime records activity in your editor. Let's connect it and check that your edits show up.

## Installing it

1. Sign in or make an account at [Hackatime](https://hackatime.hackclub.com). Open the [setup wizard](https://hackatime.hackclub.com/setup) on the computer you code on and follow the steps for your editor. Keep your API key private.
2. In VS Code, open **Extensions** (the squares in the sidebar). If the wizard hasn't installed it, search for **Hackatime Time Tracker** and click **Install**. Check the full name. The similarly named “Hackatime” extension is unofficial. [Hackatime's VS Code instructions](https://hackatime.hackclub.com/docs/editors/vs-code) cover both installation methods.
3. Using another editor? Find it in [Hackatime's editor guides](https://hackatime.hackclub.com/docs) and install the plugin listed there. Some editors use a WakaTime plugin configured to send activity to Hackatime.
4. Restart your editor and open the whole folder for one of your projects.

## Checking it works

Edit and save a file, then spend a few minutes coding. Open your [Hackatime dashboard](https://hackatime.hackclub.com) and check today's activity. Look for your project and the language you used. If you have several projects, keeping each in its own folder with a distinct name helps tell them apart.

If the dashboard stays empty, check that the extension is enabled in the editor you're using. Run setup again with the same account and restart your editor. Make a fresh edit before checking again. If you need help, share the editor name and error message in **#hackatime-help** on Hack Club Slack. Leave out API keys and private file paths.

Adapted from the original guide by Pixl ([source](https://github.com/hackclub/pixl/blob/main/docs/300-hackatime.md)), copyright (c) 2026 Pixl. The source [MIT License](/licenses/pixl-MIT.txt) is included here.
