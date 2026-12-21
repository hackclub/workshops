---
title: "Schematic best practices"
description: "This guide is based on the amazing video from EEVBLOG."
type: guide
authors:
  - { name: "Alex Ren", github: "qcoral" }
credits:
  - { name: "Hardware Codex", for: "Hack Club hardware docs, the source of this guide", url: "https://github.com/qcoral/hardware-docs" }
source: "https://github.com/qcoral/hardware-docs/blob/main/site/src/content/docs/user-contrib-guides/schematic-practices.md"
license: "MIT"
topics: ["Tools and resources", "Hardware"]
category: "Hardware"
difficulty: beginner
time: "30 minutes"
imported: true
finish: false
---

This guide is based on the [amazing video](https://www.youtube.com/watch?v=R_Ud-FxUw0g) from EEVBLOG. If you want to see more examples, and things that I might have left out, check it out.

## Power symbols

Always point ground symbols down, and power symbols up! If you are really space constrained, then its okay to turn them sideways, but if you can don't!  
![img](https://cdn.hackclub.com/01a29051-3ce7-7031-9d71-c7e36dc4bea7/rescue)

## Pull-up and pull-down resistors

Put pull-up resistors above the line that you want to connect, and pull-down resistors below the line.  
![img](https://cdn.hackclub.com/01a29051-49c5-704d-8b19-b30d25b6794c/rescue)

## Lables

### Dont leave them hanging

Don't leave labels hanging in thin air, always have a line beneath them.  
![img](https://cdn.hackclub.com/01a29051-595f-7da3-9893-f096c618da2c/rescue)

### "Naming" labels VS "Connecting" labels

If you labels aren't just for naming, and they connect to somewhere else in the schematic, then make them a separate line to signify that they go somewhere else in the schematic.  
![img](https://cdn.hackclub.com/01a29051-761c-7753-8b98-fcd774698ad2/rescue)

## Placing symbols next to each other

Don't let two symbols touch, always have a wire between them.  
![img](https://cdn.hackclub.com/01a29051-92f1-7c2e-af55-173290b3582e/rescue)

## Wires should not go through pins

If you have a microcontroller and want to connect multiple pins together you shouldn't wire one wire through all of them, instead you should leave a little space between the one wire and connect each pin individually.  
![img](https://cdn.hackclub.com/01a29051-a305-710a-9f5d-35f9c14e9582/rescue)

## Data flows from left to right in a schematic

So if you have some inputs, you put those on the left, and if you have some outputs, you put them on the right, and the processing in the middle.  
_The image form the next section is also good for this section, so look at that_

## Break up you schematic into blocks

You should break up our schematics into blocks based on their function, for example you should have a power block, adc block, etc. If you run out of space on one sheet, you could split you schematic up into multiple pages/sheets, but don't overdo it, its also bad if your schematic is to segmented.  
![img](https://cdn.hackclub.com/01a29051-ad79-7bd6-91af-1aa9fe706bfb/rescue)

## Place decoupling capacitors next to what they decouple

Don't put them at the other side of the schematic, put them close to what to they decouple.

### Do this

![img](https://cdn.hackclub.com/01a29051-b6c4-74a3-9492-f6f6067b19b7/rescue)

### Not this

![img](https://cdn.hackclub.com/01a29051-bf75-73d0-9057-547d291ad02f/rescue)
