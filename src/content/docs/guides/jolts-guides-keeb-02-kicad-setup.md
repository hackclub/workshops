---
title: "Mechanical Keyboard: KiCad setup"
description: Install KiCad and set up a new project for your keyboard PCB.
build_next: [jolts-guides-keeb-03-schematic]
topics: ["Hardware"]
category: "Keyboards and macropads"
order: 2
difficulty: beginner
time: "30 minutes"
source: https://github.com/hackclub/jolts/blob/main/content/guides/keeb/02-kicad-setup.mdx
license: none
changed: rewritten
---

This series uses a Raspberry Pi Pico (RP2040) as its controller.

### Install KiCad

- Download and install the latest version of KiCad from
  [kicad.org](https://www.kicad.org/). KiCad comes with the Pico, diode
  and ordinary push button parts built in.

## Installing marbastlib

marbastlib is a KiCad library with pre-made symbols and footprints for
keyboard components. Without it, you won't have access to the switch,
stabilizer, or LED parts you need. A keyboard switch has to sit at
exactly the right spot with the right holes, so it is much safer to use
a library that keyboard builders already share than to draw your own.

[Marbastlib](https://github.com/ebastler/marbastlib) is kept up to date
for the newest KiCad. Its README lists which older versions still get a
release.

### Add the marbastlib repository

- Open KiCad and go to **Plugin and Content Manager** in the main window.
- Click **Manage** next to Repositories, then hit the **+** button.
- Paste this URL into the field:
  `https://raw.githubusercontent.com/ebastler/ebastler-KiCad-repository/main/repository.json`

  ![KiCad plugin manager](https://cdn.hackclub.com/019ea7dc-7ca1-71d0-bf87-ffbbb29ef360/kicadlibrary.png)

### Install and restart

- Choose the **ebastler KiCad repository** in the repository selector,
  find marbastlib under **Libraries** and click **Install**.
- Click **Apply Pending Changes**, then close and fully reopen KiCad for
  the libraries to load.

## Create the project

### New project

- In the KiCad main window, go to **File → New Project**.
- Choose a folder and give your project a name (e.g. `my-keeb`).
- KiCad creates two main files: a `.kicad_sch` (schematic) and a
  `.kicad_pcb` (board layout). You'll work in both.

- Save the project. Keeping everything in this one folder makes it easy
  to back up or put on GitHub later.

## Check the library loaded

- Double-click the `.kicad_sch` file to open the schematic editor.
- Press **A** and search for `MX_stab`. It should appear under
  `marbastlib-mx` (often prefixed with `PCM_`). Press **Escape** to close the chooser without placing
  anything.

If nothing shows up, check in the **Plugin and Content Manager** that
marbastlib is listed as installed, then close every KiCad window and open
it again.
