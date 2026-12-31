---
title: "Bring Down the Cost of a JLCPCB Order"
description: "Bring down the cost of a JLCPCB order, from board size to assembly choices."
type: guide
authors:
  - { name: "PythonAtSea", github: "PythonAtSea" }
credits:
  - { name: "Highway", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/highway" }
source: "https://github.com/hackclub/highway/blob/main/app/views/guides/JLC-cost-optimizing.md"
license: MIT
ysws: highway
topics: ["Tools", "Hardware"]
category: "Hardware"
difficulty: beginner
time: "20 minutes"
imported: true
finish: false
changed: rewritten
---


Hi! If you're reading this you've probably mostly completed your design and you're realizing you've way underestimated the cost of PCBA at JLCPCB, and you need to cut your BOM a bit. There are a couple easy(ish) ways to do this.

## Get a starting price

Open the [JLCPCB quote page](https://jlcpcb.com/) and upload the Gerber and drill files for your board. Use the layer count and thickness you designed for. If you want factory assembly (PCBA), add your bill of materials (BOM) and placement file (CPL) and match the parts.

Write down the costs before changing anything. I like to compare two quotes side by side. Keep the destination and currency the same for both.

| Cost | Original | Revised |
| --- | --- | --- |
| Bare boards | | |
| Assembly and setup | | |
| Parts and loading fees | | |
| Delivery and estimated taxes or duties | | |
| Total | | |
| Number of finished boards | | |

## Size and quantity

Try changing one thing at a time. Can you move the connectors in a bit without breaking the fit of the case? Check a smaller outline in the calculator before spending hours redesigning anything. Run your design checks and export fresh files if you change the board.

The number of boards fabricated and the number assembled can differ. If you only need two working prototypes, check what it costs to assemble just those two. If you can hand-solder the parts, price the bare boards and components separately too.

## Economic or Standard assembly?

Compare the options available for **your** board. Check the sides that need parts, board dimensions and any special assembly requirements. Look at the [assembly price breakdown](https://jlcpcb.com/help/article/pcb-assembly-price) to see which fees would actually change.

## Basic parts

A cheap part can still cost you a loading fee. Look for Extended parts in the matched BOM. In Economic assembly, [Basic and Preferred Extended parts](https://jlcpcb.com/help/article/pcb-assembly-faqs) can save you a feeder loading fee. Before swapping anything, check the datasheet, ratings, package and pinout. A cheaper part with different pins is a very expensive mistake!

## Compare the totals

Enter your destination and check the delivery options. Include any costs collected on arrival, without counting prepaid charges twice. Rates vary, so use the current quote for your address.

Divide each total by the number of finished boards. A smaller order might cost more per board but less overall. Pick the option that gives you enough working boards within your budget and save that quote with the BOM.
