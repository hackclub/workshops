---
title: "Tamagotchi console: the full build"
description: Build a handheld Tamagotchi-style game console, from schematic and PCB to enclosure.
topics: [Hardware, Games, CAD]
tags: ["xiao esp32-c3"]
category: "Tamagotchi"
order: 20
difficulty: advanced
time: "15 hours total"
source: https://github.com/hackclub/jolts/blob/main/content/guides/tamagotchi/index.mdx
license: "No license in the source repo"
build_next: [jolts-guides-tamagotchi-01-getting-started]
finish: false
---
A Tamagotchi you designed yourself: your own circuit board with a screen,
three buttons, and a buzzer, in a case you modeled and printed. This guide
walks the whole journey - schematic → PCB → fabrication → enclosure - and
by the end you'll know KiCad well enough to design boards that don't exist
yet.

This project uses a Seeed XIAO ESP32-C3.

For another beginner-friendly Tamagotchi PCB walkthrough, see the [Fallen Tamagotchi tutorial](/guides/fallen-tamagotchi-tutorial/). The two guides are separate projects with different designs.

## Follow the build

1. [Get started with KiCad](../jolts-guides-tamagotchi-01-getting-started/)
2. [Draw the schematic](../jolts-guides-tamagotchi-02-schematic/)
3. [Lay out the PCB](../jolts-guides-tamagotchi-03-pcb-layout/)
4. [Fix footprints](../jolts-guides-tamagotchi-04-footprint-fixes/)
5. [Route and check the board](../jolts-guides-tamagotchi-05-routing/)
6. [Order the board](../jolts-guides-tamagotchi-06-order-your-board/)
7. [Design the enclosure](../jolts-guides-tamagotchi-07-enclosure/)

:::caution[Make it yours]
Your board should NOT look like this one at the end. This is the base
Tamagotchi - you're expected to add your own components and switch it up
to personalize it. Spice it up! Add some flavor!
:::

The XIAO-ESP32-C3 is the MCU - the tiny computer that runs your code and
drives everything else. It wins here because it's affordable, has WiFi and
BLE built in, and includes onboard LiPo charging, so no external charger
chip is needed. (If you don't need wireless, the RP2040 is a great pick
with excellent documentation; the nRF52840 is the go-to for low-power BLE.)

Design is an iterative process - the original build took 20+ hours of
adjusting to look this pretty. That's normal, and you're not alone:
the #fallout channel on the Hack Club Slack is there when you're stuck.
