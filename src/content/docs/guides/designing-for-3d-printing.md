---
title: "Designing for 3D Printing"
description: "How to design functional parts that print well on an FDM printer."
type: guide
authors:
  - { name: "Parker", github: "ProgrammerTurtle" }
source: "https://github.com/hackclub/atlantis/blob/main/atlantis/atlantis_site/templates/atlantis_site/guides/designing-for-3dp.html"
topics: [CAD, Hardware]
languages: []
ysws: atlantis
difficulty: beginner
time: "30 minutes"
finish: false
imported: true
---

A guide on how to design functional 3D models for 3D printing production. This is not intended to be all inclusive and is certainly not the only way to design parts for manufacturing with 3DP. This is just the philosophy I follow when designing and it works well for me. Loosely based on a flyer guide by Billie Ruben.

## Introduction

Hi! My name is Parker and I have been doing 3D printing for the majority of my life. Almost 12 years, actually. I started in First Grade with a Makerbot Replicator at my school, and fell in love immediately. From there, I eventually got my first personal printer in Middle School. I now own 7 or 8 different printers, including a few fully custom designed ones.

This is my guide for how to design parts that can be FDM printed well. These are all things I have learned over the years - hopefully, I can help others learn it a bit quicker than I did!

I have 2 design philosphies that I follow with my parts: **Make it look cool** and **never ever use supports unless ABSOLUTELY necessary** (they rarely are) - You should be using supports for less than 5% of prints!

## 1. Wall Thickness

![A wall face in CAD being offset to change its thickness.](https://cdn.hackclub.com/01a2b495-707d-7739-a9f5-a9048f601232/wall-thickness.gif)

-  Wall thickness should, ideally, be a multiple of the extrusion width. Because FDM 3D printing operates off of a nozzle drawing "lines" of filament, those lines have a fixed width. For standard printing at 0.2mm layer height, you can assume an 0.4mm line width. So, your walls should be a multiple of 0.4mm. It should NOT be less than 0.4mm. Walls thinner than one line width will not print well, if at all.
-  Generally, this does not matter much unless you are doing thin walls. If your wall is thicker than 2-3mm, you can basically forget this as the walls will start to have infill and not just be perimeters, which is where the majority of line width applies.
-  NOTE: Nowadays, we do have a wonderful slicer feature called Arachne, which changes line width to adjust for differing sizes. This makes it significantly less important to pay attention to line width, but it is still good practice to at least keep it in mind as often times perimiter/vertical line count is associated with strength. It is especially crucial to keep in mind not going below 1x line width.

## 2. Overhangs

![A CAD block with an unsupported shelf sticking out into open air, crossed out in red.](https://cdn.hackclub.com/01a2b495-7ae7-7474-8a4d-d9b1bea01921/overhangs-lines.webp)

-  This is easily the most important aspect of designing for 3D printing. As mentioned earlier, FDM 3D printing operates off of a nozzle drawing "lines" of filament. These lines, generally, need to build off of other preexisting lines or the bed! Filament must be built upon exisiting material, otherwise it can droop or simply turn into a print failure as you have random blobs of plastic formed by the printer attempting to create floating layers.

![Angled and curved undersides in CAD, comparing printable angles against too-shallow ones.](https://cdn.hackclub.com/01a2b495-85df-7d60-a17f-84937f47a518/overhangs-angles.webp)

-  Not only does this apply to straight overhangs, but this also applies to vertically angled and curved features on the **underside** of a part. Too low of an angle means that there is too little filament to build upon in the previous layer, resulting in curling, waviness, or failed parts. This also applies to too much of a curve - generally, you can not curve all the way to vertical.

![A short gap in CAD spanned between two supported ends, illustrating a bridge.](https://cdn.hackclub.com/01a2b495-8e0b-769d-a935-411548a91a44/bridging.webp)

-  An exception to this, of course, is bridging. Short unsupported sections can be completed by the printer as long as there is something to build off of at either end. This means cantilevers do not work, where only one end is supported. Generally, do not expect the printer to bridge distances larger than ~15mm.

## 3. Holes and Arches

![A CAD block with a round horizontal hole next to a teardrop-shaped one.](https://cdn.hackclub.com/01a2b495-9780-7755-825a-a783972c16a8/holes-teardrop.webp)

-  This is actually fairly similar to overhangs if you think about it - they are just complete curves. Vertical holes will print fine with no issues. Horizontal holes, however, are a different story. The top of the hole is what we consider a **steep overhang**. This means it will not print very well. So, we can make the holes print better by turning them into a teardrop shape - when done correctly, this will not noticeably affect quality or performance.
-  Fun fact about teardropped holes - they are actually the [RepRap Logo](https://reprap.org/wiki/RepRapLogo)! RepRap is an important movement from the early days of consumer 3D printing and is the reason that all of modern 3D printing exists. It was all about easy to source, self replicating 3D printers, so that we could get machines to the masses. Really, really important piece of history, and it happens to be this exact technique!

![A rounded arch in CAD next to a pointed one that prints without support.](https://cdn.hackclub.com/01a2b495-a1b7-7736-a677-836008d501de/arches.webp)

-  The same applies to arches! They are essentially an incomplete circle. Point the top, and the print will come out perfect!

![A hexagonal bore in CAD shown as an alternative to a round one.](https://cdn.hackclub.com/01a2b495-a8a6-7c3a-aa57-6c1eef6c3203/hex-holes.png)

-  Another technique you can use for holes, specifically holes you are pressing components into, is hexagonal holes! A good example would be for bearing holes where you want a good press fit - often times, a hexagon will be more accurate than a round bore. Especially on vertical walls. This is because at the end of the day all circles are approximations, not actual circles. Some of them are really, really good approximations, but it is still an approximation. A hexagon is straight lines and exact angles - nothing to mess up.

## 4. Tolerances

![A CAD cross-section of a pin in a hole with a small gap between them.](https://cdn.hackclub.com/01a2b495-b1e2-79e9-b54e-f8d3b682c2d8/tolerances.png)

-  Fit catches a lot of people off guard. If you make a hole and a pin exactly the same size in CAD, they may need a lot of force to fit together! A **tolerance** is how much a dimension can vary. To help the pieces fit, give them some **clearance**, a little gap between the parts. For example, try a 5.3mm hole for a 5mm pin. That's 0.3mm extra across the diameter, or 0.15mm on each side when centered. Your printer, material and orientation all affect the fit, so [try a small test print](https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135) first.
-  Leave clearance between moving parts in print-in-place models too, or they may fuse together. Think of an articulated flexy dragon. It's the gaps at the joints that let it move.

### Sizes for screws and inserts

If you hold your print together with screws, these sizes are a good start. They come from the designs of the VORON printers.

| What | Size of the hole or cutout |
| --- | --- |
| Head of an M3 screw (socket or button head) | 6mm wide |
| Depth for an M3 socket head | 3.1mm |
| Depth for an M3 button head | 1.8mm |
| M3 heatset insert | 4.7mm wide, 4mm deep |
| M3 screw that goes straight into plastic | 2.9mm |
| M2 screw that goes straight into plastic | 1.9mm |

Inserts differ from maker to maker, so measure yours and print a small test piece first.

## 5. Fillets and Chamfers

![A CAD part with rounded vertical corners.](https://cdn.hackclub.com/01a2b495-bb50-7499-9dfa-63eb5c9372e7/fillets-vertical.webp)

-  Vertical fillets should be used on corners when possible. These let the print head change direction more gradually and can give you a cleaner print.

![A horizontal fillet on the bottom edge of a CAD part, creating a curved underside.](https://cdn.hackclub.com/01a2b495-c89f-73c6-b73f-f4d2556890f5/fillets-horizontal.webp)

-  Horizontal fillets can be tricky when on the bottom of parts - they result in the curved under surface mentioned earlier, which causes a steep overhang that is hard to print.

![Equal chamfers on the top and bottom edges of a CAD part, each at 45 degrees.](https://cdn.hackclub.com/01a2b495-d133-7ba2-afa5-a97d0194dcf4/chamfers-equal.webp)

-  Standard horizontal chamfers work on both the top and bottom of a part. These are called **equal chamfers** - the amount the chamfer extends in either direction is equal, always resulting in a 45 degree angle. Which is easily printable!

![A chamfer combined with a fillet on a CAD edge to give a curved finish without a steep overhang.](https://cdn.hackclub.com/01a2b495-dbe6-7312-9b0e-1f99859698b0/chamfer-fillet-combo.webp)

-  Horizontal chamfers and fillets can be combined to negate the steep overhang but still have a curved finish, even if it is a bit "false"

![A fillet added where a vertical wall meets the base of a CAD part.](https://cdn.hackclub.com/01a2b495-e59b-79d3-9176-f33d38b3fa55/wall-base-fillet.webp)

-  Chamfers or fillets should be added to the base of vertical walls to strengthen the joint - otherwise, you are at a big risk of the part snapping!

## 6. Print Orientation

![A CAD part shown on the build plate with its layer direction called out.](https://cdn.hackclub.com/01a2b495-ef59-7860-aac7-e0a530463c6f/orientation-strength.webp)

-  When designing a part for 3D Printing, you should always have a print orientation in mind. You should be thinking about which side will be on the bed, which sides will be walls, which side should be the top, etc. This can take a bit to get the hang of, but it is the true key to 3DP design. Once you understand your print orientation, you can fine tune strength, quality, tolerances, and more.
-  FDM prints tend to split more easily between layers. Think about how your part will be used. If it's going to be pulled, try to orient it so the pull runs along the layers. A load that presses the layers together is less likely to separate them.

![A curved surface printed vertically, showing stair-stepping between layers.](https://cdn.hackclub.com/01a2b495-f7f7-7cc4-ac9c-f91f1a1f557b/orientation-curves.webp)

-  Print orientation also matters for curves! Layers will almost always be taller than the resolution your printer can achieve in XY - so, vertical curves will look like stair steps!

## 7. Example Part!

-  The following is a frame foot I designed for my carbon fiber filament winder, [Charlotte](https://github.com/ProgrammerTurtle/CharlotteCNCWinder).
-  The main techniques I used were to design based off printing for the one side, fillets, and tolerances.

![The frame foot in CAD, oriented to print flat on its side.](https://cdn.hackclub.com/01a2b496-007e-7302-a5ae-1f0e34dd00a0/example-orientation.webp)

- For this part, I designed for it to print flat on the side.

![The frame foot's features, all built off the single face that sits on the bed.](https://cdn.hackclub.com/01a2b496-08f9-73e8-8671-1f924d0a6aa9/example-features.webp)

-  With that in mind, I made every feature simple and built off of the one side. It is a simple part, but it prints easily and is strong enough to hold my full weight.
-  Could I have teardropped the holes to account for the overhang? Yes, but it was not necessary here since they are a noncritical dimension. As long as the screw fits it doesn't matter how big they are.

-  Fillets can be seen on all corners of the part - specifically on the internal corners, where it minimizes stress concentrations.

![Fillets on the internal and external corners of the frame foot.](https://cdn.hackclub.com/01a2b496-0f88-7f18-9eab-e40dc431bf34/example-fillets.webp)

-  These fillets make the part a lot stronger, make it look nicer, and make it print smoother by reducing sharp jerking motions.

-  Tolerances can be seen on the T slot feature and the holes. The holes need toleranced so that screws and my allen key can fit through them, allowing for mounting, while on the T slot tolerances allow for it to properly slide into the aluminum extrusion of the winder frame without getting stuck.

![The frame foot's T-slot and screw holes, each toleranced for fit.](https://cdn.hackclub.com/01a2b496-15f7-7611-9444-475e00fa1639/example-tolerances.webp)

-  For this print, I used 0.3mm of clearance. That means the bores are 5.3mm instead of 5mm and the T-slots are 0.3mm undersized.

Thanks to Parker (ProgrammerTurtle) for letting us put his guide on the site. The original lives at [github.com/ProgrammerTurtle/DesignFor3DP](https://github.com/ProgrammerTurtle/DesignFor3DP).
