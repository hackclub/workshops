---
title: "Check that your PCB fits its case"
description: "Round board corners, check a full-size paper layout and test how much clearance your printed case needs."
type: guide
authors:
  - { name: "Alex Ren", github: "qcoral" }
credits:
  - { name: "Hardware Codex", for: "Hack Club hardware docs, the source of this guide", url: "https://github.com/qcoral/hardware-docs" }
source: "https://github.com/qcoral/hardware-docs/blob/main/site/src/content/docs/design/design-tips.md"
license: MIT
topics: ["Tools", "CAD"]
category: "Hardware"
difficulty: beginner
time: "30 minutes"
imported: true
finish: false
changed: rewritten
---

Ever designed a perfectly fitting case on your computer, only to find you can't plug the cable in? Grab your KiCad board, a ruler and the parts you have on hand. Let’s catch those surprises before you order anything.

## Round the corners

Round the corners on your PCBs! They look good, and a round corner is a lot nicer against your hand.

In KiCad's PCB Editor, select two straight `Edge.Cuts` lines that meet at a corner. Right-click and choose **Fillet Lines**, then enter a radius that leaves room for the nearest mounting hole and tracks. If you drew one rectangle, edit its properties and set its corner radius instead. Repeat for the other corners and run **Inspect → Design Rules Checker** to catch gaps or copper too close to the new edge.

| Unrounded corners                                                                                                                                                | Rounded corners                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="https://cdn.hackclub.com/019c6d97-18f2-72fa-b7ee-22e6db8c282e/image.png" alt="Unrounded corners" style="max-height: 35vh; width: auto; height: auto" /> | <img src="https://cdn.hackclub.com/019c6d98-dc58-7ecf-b45a-8c166a1c9a0f/image.png" alt="Rounded corners" style="max-height: 35vh; width: auto; height: auto" /> |

## Try it on paper

1. In the PCB Editor, choose **File → Print**. Include `Edge.Cuts` and the front fabrication layer (`F.Fab`) for the part outlines. Add `F.Cu` to see the pads.
2. Print at **1:1** with the layers on one page. Turn off any “fit to page” setting in your printer dialog. Measure a known distance with a ruler before you trust the print.
3. Cut along the board outline and lay the parts over their footprints. Check the pin spacing and orientation. If you're stuck picking between electrically suitable parts, try their actual sizes here.
4. Set the paper board in your case or on a full-size drawing of its base. Do the screw holes line up? Hold a USB plug at the connector. Does the plug’s plastic housing clear the wall?

## Give the case some wiggle room

A case with exactly the same inside width as the board can be a tight squeeze. Try a small test print with several gaps before printing the whole thing. Your printer, filament and print orientation all make a difference.

Use a variable in your CAD model for the gap on **each side**. For example, with a 40 mm board and a trial gap of 0.2 mm on each side, the pocket width is `40 + 2 × 0.2 = 40.4 mm`. In Fusion, you can give the dimensions names and enter `boardWidth + 2 * gap`. Print just a short section of the pocket and check the fit with the real board or a sample of the same size.

Update the gap from your test and repeat the paper check after moving any holes or connectors. When the board sits flat, the holes align and the plug fits, save that version of the case alongside the PCB.
