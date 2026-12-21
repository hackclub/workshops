---
title: "Assemble your Sprig"
description: "Put a Sprig handheld console together from its PCB, screen, buttons and clear backings, for board revision 1.1 or 1.0."
topics: [Hardware]
tags: ["raspberry pi pico"]
category: "Projects"
difficulty: intermediate
time: "1 hour"
source: https://github.com/hackclub/sprig/blob/main/docs/assembly/v1.1.md
credits:
  - { name: "Sprig's revision 1.0 assembly guide", for: "the photos and the revision 1.0 steps", url: "https://github.com/hackclub/sprig/blob/main/docs/assembly/v1.0.md" }
license: "No license in the source repo"
---

Your Sprig console is a piece of open source hardware and can also be used as a hardware development kit (all the unused GPIO pins are broken out!). We made it into a game console and invite you to enjoy it as such. But we encourage you to make it something else! Feel free to use your Sprig or any of its components to make anything you can dream of!

These steps are for hardware revision 1.1, the newest board. Revision 1.0 is almost the same: the few steps that differ are in [Got a revision 1.0 board?](#got-a-revision-10-board) at the end.

## What's in the box

![Parts of game console laid out on a wooden table](https://cdn.hackclub.com/01a28ff1-7045-7c55-8e59-33cbdbefcb96/4everything.jpg)

| Quantity | Item |
| -------- | ---- |
| 1 | Sprig PCB |
| 1 | LCD screen |
| 1 | Raspberry Pi Pico |
| 4 | clear backings (2 with D-pad cutouts, 2 solid) |
| 8 | Tactile button switches\* |
| 1 | bag of hardware for backings (8 M2\*10mm screws, 8 hex nuts, allen key)\* |
| 1 | adapter or micro-USB cable |
| 2 | AAA batteries |
| ??? | Oodles of our world-famous Hack Club stickers!! |

\* May include extra hardware.

## Instructions

1. Connect the LCD screen to the pins on the top of the board.

![Photo of a PCB with LCD attached](https://cdn.hackclub.com/01a28ff1-728a-7ad6-ac01-e3a87b6dc58e/2lcd-no-spacers.jpg)

2. Put 4 buttons in corresponding holes on each side of the board.

![Photo of a single button on a PCB](https://cdn.hackclub.com/01a28ff1-77a0-7dcb-ac9f-3e22ff490830/0singlebutton.jpg)

![Photo of a PCB with an LCD and 8 buttons](https://cdn.hackclub.com/01a28ff1-7aa7-7bf0-995c-bffc3b46fe2e/5all-buttons.jpg)

3. Turn the board over, and put the clear plastic backings on. The first piece should have a D-pad cutout; the solid piece should be on top. The screw holes and D-pad cutout may need to be cleared out: you can use the included allen wrench to break off any excess plastic from the holes. Make sure to peel off the protective film on the front and back of each piece!

![Photo of a protective plastic film being peeled off of an acrylic piece](https://cdn.hackclub.com/01a28ff1-7d4a-71d2-b6fa-f4656fca4aa7/3peel-plastic.jpg)

![Photo of a piece of plastic with a D-pad cutout on a PCB](https://cdn.hackclub.com/01a28ff1-8018-78a1-936f-31cce1aa87b7/4backing1.jpg)

![Photo of two plastic pieces stacked atop a PCB](https://cdn.hackclub.com/01a28ff1-833f-7700-8e4d-aa8e9f33cceb/3backing2.jpg)

4. Put the shorter screws in holes and add nuts on the top side of the board. Tighten using the allen key provided. Repeat for the clear backings on the other side.

![Four screws securing 2 pieces of plastic to a PCB](https://cdn.hackclub.com/01a28ff1-859f-7b3c-ac87-a0acd3fe06c4/2backing-withscrews.jpg)

5. Put in the Raspberry Pi Pico, with the USB port facing the top of the Sprig. It is difficult to remove the Pi Pico once installed, so be sure it is correctly oriented!

![Photo of a PCB](https://cdn.hackclub.com/01a28ff1-8858-705e-aad3-258c5214745a/0pico.jpg)

6. Put in 2 AAA batteries.

![Photo of an assembled handheld game console](https://cdn.hackclub.com/01a28ff1-8b26-75f9-ba84-bf89bb19b11f/0img_1613.jpg)

**Now you can start putting games on your Sprig! [Your Game, on Sprig ... in a Flash!](/guides/sprig-upload/) shows how to set up your Raspberry Pi Pico.**

## Got a revision 1.0 board?

On a revision 1.0 board, three things change:

- **The box** has a bag of 10 buttons (2 are spares) and a bag of hardware for the screen: 2 spacers, 2 M2\*14mm screws and 2 hex nuts.
- **After connecting the screen**, add the spacers, put the longer screws through the holes, and screw the nuts on the back side.

  ![Photo of an LCD assembled with screws and spacers](https://cdn.hackclub.com/01a28ff1-74d2-73d9-bded-121954cbb2dc/1screws-through-spacers.jpg)

- **The Raspberry Pi Pico** goes in with its USB port facing the outside edge of the board.
