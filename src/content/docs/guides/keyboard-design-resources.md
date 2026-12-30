---
title: "Keyboard and macropad design resources and tips"
description: "KiCad libraries, tutorials, 3D models, case measurements and tips for designing a macropad or keyboard."
type: guide
authors:
  - { name: "Hack Club", github: hackclub }
source: "https://fabricate.hackclub.com/docs/hackpad/resources"
ysws: fabricate
topics: [Hardware]
languages: []
difficulty: intermediate
time: "30 minutes"
finish: false
imported: true
changed: rewritten
---

Here are the resources I use when designing a macropad. Let's put them to work by checking a tiny four-key layout before ordering a PCB.

## Try a paper fit test

1. Pick a switch and a matching footprint from the libraries below. Check the manufacturer's drawing against the pad positions and mounting holes. A hot-swap socket and a soldered switch can need different footprints.
2. In a new KiCad PCB, add four copies of the footprint. Arrange them in a two-by-two square. For standard 1u [Cherry MX switches](https://www.cherry.de/en-us/product/mx-clear), try 19.05 mm **center to center** both ways. Use the footprint properties to set positions precisely. For example, put the first center at (50, 50) mm, the next at (69.05, 50), then repeat both at y = 69.05 mm.
3. Draw a closed outline on `Edge.Cuts` around the switches, leaving room for the keycaps and mounting hardware. Add mounting-hole footprints to match your screws. Check both sides for room around each hole.
4. In the [KiCad PCB Editor](https://docs.kicad.org/10.0/en/pcbnew/pcbnew.html), print the outline and footprint drawings at 1:1 scale. If you use a PDF, select **Actual size** in the print dialog. Measure the distance between two centers on paper before relying on it.
5. Place your parts on the paper. Can the keycaps move without hitting one another or covering a screw? Mark anything that needs to move, update the layout and print again. Save the checked layout as a reference for your schematic and case.

## KiCad Libraries
- [Hack Club's KiCAD care package!](https://github.com/hackclub/hackpad/releases/tag/v0.1-bugfix)
- [MX_V2 Library](https://github.com/ai03-2725/MX_V2)
- [Marbastlib](https://github.com/ebastler/marbastlib), a collection of keyboard footprints
- [Rotary Encoder footprint](https://kicad.github.io/footprints/Rotary_Encoder)
- [0.91" OLED Display](https://github.com/gorbachev/KiCad-SSD1306-0.91-OLED-4pin-128x32.pretty/blob/master/SSD1306-0.91-OLED-4pin-128x32.kicad_mod)

## Top Tier
- [The Keyboard Atelier Discord](https://kbatelier.org/) \<- THE community for keyboard design! PLEASE do not spam the discord though, your best shot is to lurk.
- [The Keyboard Designer Wiki](https://wiki.ai03.com/books) \<- this is insanely useful
- [Atelier designer spreadsheet](https://docs.google.com/spreadsheets/d/1K0jNUZzxTTMkgzo043dxc4vBEOrxNa8jVf4VHk-B27U/edit?gid=0#gid=0)
- [Orpheuspad](https://github.com/hackclub/hackpad/tree/clean/extras/orpheuspad) is an example with four switches in a matrix. Compare its component placement with your paper layout.

## Tutorials
- [Joe Scotto's how to design a PCB](https://www.youtube.com/watch?v=8WXpGTIbxlQ)
- [Joe Scotto's how to design a keyboard case](https://www.youtube.com/watch?v=7azQkSu0m_U)
- [ai03's PCB Guide](https://wiki.ai03.com/books/pcb-design) (this is what I learned from!)

## General info
- [XIAO RP2040 Docs](https://wiki.seeedstudio.com/XIAO-RP2040/)

## Useful measurements & other info
- Pick the PCB mounting-hole footprint by the screw's clearance diameter. The screw should pass through the PCB without cutting threads in it.
- A clearance hole, a threaded pilot hole and a heat-set insert bore do different jobs. Look up the hole diameter and depth for your exact fastener or insert. Test them on a small print before printing the case.
- Allow room between the case and the PCB. Try a small test section with a 0.2 mm gap per side and adjust it for your printer.
- Check the heights of your actual parts against this example, especially the space below the PCB for pins and solder joints.

![switch and case height measurements](https://cdn.hackclub.com/01a2b495-103c-7640-8086-84732d6e42c5/24-switch-case-diagram.webp)

## 3D models
- [Cherry MX Keycaps](https://github.com/hineybush/CherryMX)
- Check the model in the KiCad footprint's 3D settings against your switch, socket and encoder. A model that looks right can still have the wrong pin spacing. If there's no model, use the dimensions in the datasheet to sketch the space the part needs.

## Generally useful tips
- A matrix saves pins on a larger keyboard. For a small pad, count the free GPIO pins after reserving any you need for a screen, encoder or LEDs. If there's one free pin per switch, direct wiring is an option.
- Check the display's pin order as well as its header pitch. Two four-pin displays can put power and ground in different places.
- Make multiple revisions! I rerouted my first macropad like 10 times while adding stuff. Once you've routed yours, refill any copper zones and run **Inspect → Design Rules Checker**. A paper test checks fit. It can't tell you if a trace is missing.
