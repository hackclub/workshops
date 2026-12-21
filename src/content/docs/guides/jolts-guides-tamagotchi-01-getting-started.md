---
title: "Tamagotchi console: Getting started"
description: Set up your tools and project for building a handheld Tamagotchi-style game.
topics: [Hardware, Games, CAD]
category: "Tamagotchi"
order: 21
difficulty: beginner
time: "1 hour"
source: https://github.com/hackclub/jolts/blob/main/content/guides/tamagotchi/01-getting-started.mdx
license: "No license in the source repo"
build_next: [jolts-guides-tamagotchi-02-schematic]
---

This project uses a Seeed XIAO ESP32-C3.

### Install KiCad

- Download KiCad from [kicad.org/download](https://www.kicad.org/download/)
  and pick your operating system.
- Grab the latest **stable release** (KiCad 10.x) and run the installer - the defaults are fine.
- When prompted, make sure the **default libraries** install (they're
  selected by default). KiCad ships with a large set of schematic symbols,
  PCB footprints, and 3D models covering common components - resistors,
  capacitors, connectors - so you only import specialty parts like the
  XIAO or the OLED.
- Launch KiCad and create a new project (**File → New Project** or
  **Ctrl+N**).

## Keybinds you'll live in

The schematic editor is fast once these are muscle memory:

| Key        | Action                                       |
| ---------- | -------------------------------------------- |
| **A**      | Add a symbol (component)                     |
| **W**      | Draw a wire                                  |
| **P**      | Add a power symbol (VCC, GND, 3V3, etc.)     |
| **L**      | Add a net label                              |
| **M**      | Move a component                             |
| **R**      | Rotate a component                           |
| **G**      | Grab/drag a component (keeps wires attached) |
| **E**      | Edit component properties                    |
| **C**      | Copy a component                             |
| **Delete** | Delete selected item                         |
| **Ctrl+Z** | Undo                                         |
| **Ctrl+S** | Save                                         |

**Read more**

- [KiCad 10.0: Getting Started](https://docs.kicad.org/10.0/en/getting_started_in_kicad/getting_started_in_kicad.html): New to KiCad? Read the official getting-started guide before continuing.

