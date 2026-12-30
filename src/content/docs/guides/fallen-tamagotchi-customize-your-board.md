---
title: "Tamagotchi: Customize your board"
description: "Add your own name and art to your Tamagotchi board, then look at it in 3D."
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/fallen/blob/main/platform/app/frontend/guides/tamagotchi/finish.mdx"
license: none
ysws: fallen
topics: ["Hardware"]
tags: ["xiao esp32-c3"]
category: "Tamagotchi"
order: 5
languages: []
difficulty: beginner
time: "15 minutes"
build_next: [fallen-firmware-set-up-the-arduino-ide]
imported: true
changed: rewritten
---

These finishing steps apply to the Seeed XIAO ESP32-C3 Tamagotchi PCB. Do them after [designing the board](/guides/fallen-tamagotchi-design-the-board/). They are optional for the electronics, but they make the board yours.

The **silkscreen** is the ink printed on top of the board. It is not copper, so text and art there do not connect anything. Keep it off the pads you will solder to, because board makers normally remove ink that lands on exposed pads.

## Add your name

1. In the PCB Editor, click the **F.Silkscreen** layer in the list on the right so new items go there.
2. Use the **text** tool to add your name, a title or a message, then click to place it on the board.

## Add a picture (optional)

The Image Converter is a separate tool, opened from the KiCad **project manager** (the window where you open your project), not from the PCB Editor. It turns every pixel into either ink or no ink, so a simple black and white image works best.

1. In the project manager, open **Image Converter**.
2. Click **Load Source Image** and pick your picture.
3. Set the output size so it fits your board, and adjust the black/white threshold until the preview looks right.
4. Choose **Footprint** as the output and **F.Silkscreen** as the layer, then click **Export to Clipboard**.
5. Go back to the PCB Editor, press **Ctrl+V** and click to place the art. If a reference label comes with it, hide the label in its properties.

If the art is the wrong size, delete it, change the size in the Image Converter and export again.

## See your board in 3D

1. Click **View → 3D Viewer**. Drag with the mouse to turn the board and check that your text and art are readable and not hidden under a part.
2. Press **Ctrl+S** in the PCB Editor to save.
3. Run **Inspect → Design Rules Checker** again. Move any text or art that overlaps an exposed pad or crosses the board edge and recheck it.

Next, [set up the Arduino IDE](/guides/fallen-firmware-set-up-the-arduino-ide/) so you can write the pet's code.
