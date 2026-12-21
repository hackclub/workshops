---
title: "Assemble your Sprig"
description: "Assemble a Sprig handheld console, with parts and steps for hardware revisions 1.0 and 1.1."
topics: [Hardware]
difficulty: intermediate
time: "1 hour"
source: https://github.com/hackclub/sprig/blob/main/docs/assembly/v1.0.md
credits:
  - { name: "Sprig", for: "revision 1.1 assembly differences", url: "https://github.com/hackclub/sprig/blob/main/docs/assembly/v1.1.md" }
license: "No license in the source repo"
---

Your Sprig console is open-source hardware and can also be used as a hardware development kit. These instructions cover both Sprig hardware revisions. Identify your board's revision before choosing parts and following the variant steps.

## Parts by revision

| Part | Revision 1.0 | Revision 1.1 |
| --- | --- | --- |
| Sprig PCB | 1 | 1 |
| LCD screen | 1 | 1 |
| Raspberry Pi Pico | 1 | 1 |
| Clear backings | 4 (two with D-pad cutouts, two solid) | 4 (two with D-pad cutouts, two solid) |
| Tactile button switches | 10 (use 8; 2 are spare) | 8 |
| Screen hardware | 2 spacers, 2 M2×14 mm screws, 2 hex nuts | Not listed for this revision |
| Backing hardware | 8 M2×10 mm screws, 8 hex nuts, Allen key | 8 M2×10 mm screws, 8 hex nuts, Allen key |
| USB adapter or cable | 1 | 1 |
| AAA batteries | 2 | 2 |

Both revisions may include extra hardware.

## Assembly

1. Connect the LCD screen to the pins on the top of the board.

   ![Photo of the Sprig LCD connected to its PCB](https://cdn.hackclub.com/01a28ff1-728a-7ad6-ac01-e3a87b6dc58e/2lcd-no-spacers.jpg)

2. **Revision 1.0 only:** add the spacers, put the longer screws through the holes, and secure them with the nuts. Revision 1.1 does not list separate screen spacers or screws.

   ![Photo of the Sprig LCD mounted with spacers and longer screws](https://cdn.hackclub.com/01a28ff1-74d2-73d9-bded-121954cbb2dc/1screws-through-spacers.jpg)

3. Put four buttons in the corresponding holes on each side of the board. Revision 1.0 includes two spare buttons.

   ![Photo of a tactile button on the Sprig PCB](https://cdn.hackclub.com/01a28ff1-77a0-7dcb-ac9f-3e22ff490830/0singlebutton.jpg)

   ![Photo of the Sprig PCB with its LCD and eight buttons installed](https://cdn.hackclub.com/01a28ff1-7aa7-7bf0-995c-bffc3b46fe2e/5all-buttons.jpg)

4. Turn the board over and put on the clear backings. Place a piece with a D-pad cutout first and a solid piece above it. Clear any blocked screw holes or cutouts and peel the protective film from both sides.

   ![Photo of protective film being peeled from a Sprig backing](https://cdn.hackclub.com/01a28ff1-7d4a-71d2-b6fa-f4656fca4aa7/3peel-plastic.jpg)

   ![Photo of a D-pad backing placed on the Sprig PCB](https://cdn.hackclub.com/01a28ff1-8018-78a1-936f-31cce1aa87b7/4backing1.jpg)

   ![Photo of two clear Sprig backings stacked on the PCB](https://cdn.hackclub.com/01a28ff1-833f-7700-8e4d-aa8e9f33cceb/3backing2.jpg)

5. Put the shorter screws through the backing holes and add nuts on the top side. Tighten with the included Allen key. Repeat for the backing on the other side.

   ![Photo of screws securing the clear backings to a Sprig PCB](https://cdn.hackclub.com/01a28ff1-859f-7b3c-ac87-a0acd3fe06c4/2backing-withscrews.jpg)

6. Install the Raspberry Pi Pico. **Revision 1.0:** face its USB port toward the outside edge of the board. **Revision 1.1:** face the USB port toward the top of the Sprig; it is difficult to remove the Pico after installation, so check the orientation first.

   ![Photo showing the Raspberry Pi Pico installed in a Sprig PCB](https://cdn.hackclub.com/01a28ff1-8858-705e-aad3-258c5214745a/0pico.jpg)

7. Insert the two AAA batteries.

   ![Photo of an assembled Sprig handheld game console](https://cdn.hackclub.com/01a28ff1-8b26-75f9-ba84-bf89bb19b11f/0img_1613.jpg)

When assembly is complete, follow the [Sprig upload guide](/guides/sprig-upload/) to set up the Raspberry Pi Pico and upload a game.
