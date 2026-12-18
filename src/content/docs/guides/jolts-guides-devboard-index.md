---
title: RP2040 Devboard
description: Design, route, order and hand-solder your own RP2040 devboard from scratch in KiCad.
topics: [Hardware, CAD]
difficulty: intermediate
time: "15 hours total"
source: https://github.com/hackclub/jolts/blob/main/content/guides/devboard/index.mdx
license: "No license in the source repo"
---
Today, we're going to be designing our own dev board, using one of the most
popular and beginner friendly SoC's, the RP2040. This guide doesn't serve as
just a tutorial, but also as an opportunity to learn what everything on the
PCB fundamentally does, and what every single component on your PCB is
actually for!

All the source files for this tutorial can be
[found here](https://github.com/KaiPereira/build-a-devboard), so if you need
any help, feel free to resort to the repository!

![Finished RP2040 devboard](https://raw.githubusercontent.com/KaiPereira/build-a-devboard/master/journal/Pasted%20image%2020250930162537.png)

<PartsList />

Now let's start off with the basic question, what's an SoC! An SoC or system
on chip, basically has all the basic components like SRAM, processors, USB
controllers, and other peripherals you'll break out onto your board. The
RP2040 is a good SoC to start with, because the datasheets are simple, it's
low-cost, has good on-chip memory and is really flexible with plenty of IO's.

Now let's get right into it, we'll be using KiCad for this tutorial, and I
would suggest completing the hackpad tutorial and maybe a keyboard before
trying to make your own devboard, not because you won't be able to make it,
but you'll understand how it works a bit better.

<Warning title="Two editors, one project">
PCB's essentially have 2 main parts, the schematic, and the actual PCB. The
schematic is basically a wiring diagram, that shows how everything will
connect, but isn't like exactly where the components are placed or how thick
your traces are, it's solely to show how everything is wired, not where. The
PCB editor is where you'll place down all your components and route
everything for when you get it actually manufactured.
</Warning>

*This is how our schematic will look when done the tutorial:*

![Finished schematic](https://raw.githubusercontent.com/KaiPereira/build-a-devboard/master/journal/Pasted%20image%2020250930162101.png)

*And this is the PCB editor:*

![PCB editor](https://raw.githubusercontent.com/KaiPereira/build-a-devboard/master/journal/Pasted%20image%2020250930162139.png)
