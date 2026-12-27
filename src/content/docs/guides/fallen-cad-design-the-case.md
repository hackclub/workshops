---
title: "Tamagotchi CAD: Design the case"
description: "Sketch a case around your Tamagotchi, cut holes for the battery and USB-C, and build the two halves in Onshape."
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/fallen/blob/main/platform/app/frontend/guides/tamagotchi-cad/sketch-the-case.mdx"
license: none
ysws: fallen
topics: ["Hardware", "CAD"]
category: "Tamagotchi"
order: 11
languages: []
difficulty: beginner
time: "1 hour"
imported: true
---

This is how I made my case. Use it for ideas instead of copying it exactly: your board and your parts will be different.

## Sketch the case

I experimented with the CAD a lot. I used revolve, but it did not look nice and was hard to use. I also tried multiple placements for the battery and found it was optimal if it's placed vertically.

To make these, I created a sketch by clicking the sketch button on the upper-left-hand side and made multiple shapes that include tolerance and my shell size.

![An Onshape sketch of the case outline around the board, with room for tolerance and the shell.](https://cdn.hackclub.com/019c5c8f-7d48-7dc5-9f80-8dcef93f84e0/image.png)

![Another Onshape sketch of the case shapes.](https://cdn.hackclub.com/019c5985-794b-78d8-bbec-b885edabe178/image.png)

![A third Onshape sketch of the case shapes.](https://cdn.hackclub.com/019c5983-207f-747f-b33a-d92806aac17e/image.png)

## Cut the holes

I added a hole for the battery and a hole for the USB-C. Generally, there may be issues printing this, but for this small amount of bridging there shouldn't be any issues!

I also made sure to add an offset to the USB-C! The USB-C I measured with my calipers was about 7 mm x 13 mm, so I would recommend making it bigger by ~1 mm just in case. If you have a 3D printer, you can just test values yourself! My values worked for me (12.5 x 7.5 mm), although they are pretty tight, so **I would def make it a little bigger**.

![The hole for the USB-C port in the case.](https://cdn.hackclub.com/019c5c85-ee74-7721-ab42-03937224ebe6/image.png)

![The holes for the battery and USB-C in the case.](https://cdn.hackclub.com/019c5c87-d8d2-7de5-bc94-b7690c845c4c/image.png)

## Build the shell

I made the back portion with 3D-printed standoffs and added large fillets to round the edges. I made the top part and added some tolerance between the top of the plate and the bottom of the top half of the case!

![The case halves in Onshape, with standoffs and rounded edges.](https://cdn.hackclub.com/019c5c85-9499-7b71-b5ed-3d3325909b62/image.png)

## Tips

**Note: Design is an iterative process. I spent about 20+ hours manually adjusting everything to look as pretty as possible! But don't worry, [#fallen](https://hackclub.enterprise.slack.com/archives/C0BNNV3ASNP) is here to guide you! This is a normal process and you are not alone.**

I recommend **not** following the above 1:1; this was my process, and it will differ greatly from yours!

I also recommend checking my [Onshape](https://cad.onshape.com/documents/fa5791d8e7f345b436054923/w/ad8e09905eb572b0a8a40e9d/e/e81f06aa82a76dd04f8e6832?renderMode=0&uiState=6990af61d8ec4667253f72ea) for inspiration! Check my feature tree and see my iterations yourself.

> **A Note:**
>
> This project took me way longer than expected, and that's completely normal.
>
> My 3D printer wouldn't connect to the network, then had config issues once it did. I spent hours trying to flash my XIAO to the wrong COM port before realizing the flashing process had changed. A button stopped working after soldering, and while trying to fix it I accidentally shorted something on the XIAO, which took a few more hours to debug and desolder.
>
> None of this means you did something wrong. You got this!
>
> The biggest thing I learned: if you're stuck on something that feels like it's eating hours with no end in sight, it's often faster to find a completely different approach than to keep pushing through. Flashing not working? Try a different method. Component not desoldering cleanly? Maybe there's a workaround that doesn't require removing it at all. The path forward usually exists, it just might not be the one you started on.
>
> You've got the whole Fallen community to ask for help :D

Enjoy making :D!
