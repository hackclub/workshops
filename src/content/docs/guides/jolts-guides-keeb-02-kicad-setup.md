---
title: "Mechanical Keyboard: KiCAD setup"
description: Install KiCad and set up a new project for your keyboard PCB.
build_next: [jolts-guides-keeb-03-schematic]
topics: [Hardware, CAD]
category: "Keyboards and macropads"
order: 2
difficulty: beginner
time: "30 minutes"
source: https://github.com/hackclub/jolts/blob/main/content/guides/keeb/02-kicad-setup.mdx
license: "No license in the source repo"
---

This series uses a Raspberry Pi Pico (RP2040) as its controller.

### Install KiCAD

- Download and install the latest version of KiCAD from
  [kicad.org](https://www.kicad.org/).

## Installing marbastlib

marbastlib is a KiCAD library with pre-made symbols and footprints for
keyboard components. Without it, you won't have access to the switch,
stabilizer, or LED parts you need.

[Marbastlib](https://github.com/ebastler/marbastlib)

### Add the marbastlib repository

- Open KiCAD and go to **Plugin and Content Manager** in the main window.
- Click **Manage** next to Repositories, then hit the **+** button.
- Paste this URL into the field:
  `https://raw.githubusercontent.com/ebastler/ebastler-KiCad-repository/main/repository.json`

  ![KiCAD plugin manager](https://cdn.hackclub.com/019ea7dc-7ca1-71d0-bf87-ffbbb29ef360/kicadlibrary.png)

### Install and restart

- Switch to the **ebastler KiCAD Repository** tab, find the marbastlib
  library, and click **Install**.
- Click **Apply Pending Changes**, then close and fully reopen KiCAD for
  the libraries to load.

## Create the project

### New project

- In the KiCAD main window, go to **File → New Project**.
- Choose a folder and give your project a name (e.g. `my-keeb`).
- KiCAD creates two main files: a `.kicad_sch` (schematic) and a
  `.kicad_pcb` (board layout). You'll work in both.

