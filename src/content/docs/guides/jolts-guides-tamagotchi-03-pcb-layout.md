---
title: "Tamagotchi console: PCB layout"
description: Place and arrange the parts on the handheld Tamagotchi board.
topics: ["Hardware"]
category: "Tamagotchi"
order: 23
difficulty: advanced
time: "2 hours"
source: https://github.com/hackclub/jolts/blob/main/content/guides/tamagotchi/03-pcb-layout.mdx
license: none
build_next: [jolts-guides-tamagotchi-04-footprint-fixes]
---

This PCB layout is for the Seeed XIAO ESP32-C3 Tamagotchi board.

:::caution[100 × 100 mm, max]
Your finished board must fit within 100 × 100 mm - lay everything out
against that boundary from the start.
:::

Opening the PCB editor, you should see something like this:

![PCB editor](https://cdn.hackclub.com/019dae27-a243-7319-835c-ff4e05737e34/screenshot_2026-04-20_225259.png)

Any time you change the schematic, press **F8** (or click **Update PCB
from Schematic**) to pull the changes into the layout. The two circles you
see are M3 mounting holes - press **A** to add your own.

### Define the board outline

- The white outline is the **Edge Cuts** layer - the physical boundary
  where the PCB gets cut. Draw it by selecting `Edge.Cuts` on the right
  and using the drawing tools.
- Want something more custom than rectangles? This outline was drawn in
  Figma, converted with an image-to-DXF converter, imported into KiCad,
  then scaled against a 100 × 100 mm reference box using the measuring
  tool:

  ![cutout](https://cdn.hackclub.com/019d6fcf-c1dc-7c1b-be3c-a8aac74ded7a/image.png)

- KiCad's own drawing tools work well too - a cool, unique border is
  worth the detour though. Try it!

  ![The drawing tools in KiCad's PCB editor: line, arc, rectangle, circle, polygon and curve](https://cdn.hackclub.com/019d6fd1-62ad-753b-81ce-07980f6496e3/image.png)

### Place the components

- Place every component inside the outline. The thin straight blue lines
  are **ratlines** (ratsnest lines) - unrouted connections showing which
  pads must eventually be joined by copper.
- Arrange components so the ratlines are short and don't cross - that's
  the whole game, and it makes routing dramatically easier.
- **M** moves, **R** rotates, **F** flips a component to the other side
  of the board, and **Ctrl+S** saves - do that often.
- Here's the result:

  ![The oval board with all parts placed and a drawing of Orpheus on the silkscreen](https://cdn.hackclub.com/01a2b488-c020-71f3-8ab1-669f9260f934/hww8o3.png)

