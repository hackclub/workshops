---
title: Design a Stationery Organiser in CAD
description: Jus'STUDY's CAD tutorial for a stationery organiser.
type: guide
source: "https://github.com/hackclub/YSWS-jus-study/blob/master/client/docs/hw/stationary-organiser.mdx"
license: AGPL-3.0
ysws: jus-study
topics: [CAD]
category: "Things to design"
languages: [CAD]
difficulty: intermediate
time: "1.5 hours"
---

First of all, we're gonna use [Onshape](https://www.onshape.cad) for making our CAD which is a super cool and industrial grade CAD software, which RUNS ON WEB!!! Yes you heard it right, it runs on web.

I hope you all can make an account and get to the dashboard. It should look like this vv

![The Onshape dashboard](https://cdn.hackclub.com/01a294f2-8683-72c5-961d-45f4d5740941/570f792d-518f-4894-8660-56245ca09379.png)

Now make a new project and you should see something like this then vv

![A new Onshape document with three planes](https://cdn.hackclub.com/01a294f2-8735-771a-98aa-2a53351b32f5/0ed7eadf-35ec-4000-b565-e84ca0248b2a.png)

Now i'd introduce you with the sketch tool on the top-left. Click it and the following stuff would apper on the top bar:

![Onshape's sketch tools](https://cdn.hackclub.com/01a294f2-87e4-7e86-8833-90b61ec4eab8/b39a6ba4-5607-4765-b188-747d4f20405f.png)

In this software you need to draw a 2D shape and then extrude it to a 3d one! So lets start by selecting the rectangle tool and make a square with it

![A 100 by 100 mm square on the top plane](https://cdn.hackclub.com/01a294f2-893a-7771-9a64-d16a31385d3f/1be666f8-83e0-4e2a-ad60-c4ec39bbfeb7.png)

Now let's make it 3D! slect on the extrude tool at the top left, it'd ask you to select a plane, then select the area inside the square (remember to right click and escape the rectangle mode first, or else you won't be able to select it and then you would see something like this, You can adjust the height as per your wish (Just don't make a pen holder with the height of a skyscraper)

![Extruding the square by 25 mm](https://cdn.hackclub.com/01a294f2-89df-7e51-9d78-0bf31bb44377/c39e4e4f-7c5b-4905-87fa-b3ada2e7ff72.png)

Now we'll repeat the same process and make a sketch on the top of this structure like this

![A smaller square drawn on top of the box](https://cdn.hackclub.com/01a294f2-8a64-795b-8ee6-27fd1a6ca56e/8ce41880-1824-43b4-8748-0668f09c56de.png)

Now, instead of extruding upwards, select the 'remove' option from the left pop-up which was set to 'add' as default. Now you might see that instead of going upwards, the sketch is removing the materaail downwards. Let's adjust it's height too and then we'd have a simple box with a hole!!! Congrats!

![Extruding the smaller square](https://cdn.hackclub.com/01a294f2-8b10-7342-8006-027bce77b9ce/7a5d05c4-8769-4228-af7d-eda4a004bea6.png)

![The Extrude window with the options New, Add, Remove and Intersect](https://cdn.hackclub.com/01a294f2-8be3-79dd-ac81-4f5a62968231/3d6885d0-fbe0-4399-83bb-555b9e0c9a35.png)

![A fillet on an inside corner of the box](https://cdn.hackclub.com/01a294f2-8cb0-7c26-a1dc-20f71cf52eb6/9b0bee2f-d386-4d38-afbc-0a89d789628c.png)

Now, select the chamfer tool from the top bar and select the edges u want to fillet. It just makes the thing look cooler and just adds a slant instead of a sharp edge, the same goes with fillet, which is a rounded version of chamfer! I'd suggest to play around with them and see where it can make your project look cooler!

![A 5 mm chamfer around the top edge of the box](https://cdn.hackclub.com/01a294f2-8d2d-7b12-b160-df267555038d/d252e009-7c5c-4106-9c58-422a550caabc.png)

Another great tool is this 'measure tool on the top-rightish which let's you measure and adjust the size of sketches like I did here

![Onshape's dimension tool](https://cdn.hackclub.com/01a294f2-8dfd-76bc-8147-ce370e1b19fd/05fc1315-84d5-40ba-8e0c-6056f903902b.png)

![A rectangle on the side of the box, with its sizes](https://cdn.hackclub.com/01a294f2-8ee7-7f6b-ba29-041ec9ddc361/6e75f9c0-2869-40bf-8afa-9122da3d3ce2.png)

Now, let's take make an overhang kinda on the right side, and for that, I'll be again using the sketch tool, selecting the right plane, and extruding it! I'd suggest you to get familiar with this

![A new sketch on top of the side block](https://cdn.hackclub.com/01a294f2-8fb5-7504-b719-cf8709937248/4730d394-2f7b-4fdd-9876-37dc164b71fe.png)

I'd now like to make a circular hole inside it and for that, I'll select the plane and use the circle tool instead of the rectangle that we used earlier, and make a circular sketch, and finally extruding it with the 'remove' thingy selected, so it removes a bit part of out model and makes an empty space. I'd also again use the fillet tool to rounden the edges, and here I present our completed model of the stationary organizer

![Onshape's circle tool](https://cdn.hackclub.com/01a294f2-9046-7b11-8949-259395e59fb3/d86a499f-3b70-496c-9c0e-79f349f0d062.png)

![The side block with a round hole and rounded edges](https://cdn.hackclub.com/01a294f2-90e4-7f08-8365-8b3163c40909/fb2a77cf-5386-42c1-86da-8e96ef686fbd.png)

This is what we made till now! Looks cool right? Let's make it more cooler!!!

![The stationery organiser with a tall box and a small round cup](https://cdn.hackclub.com/01a294f2-91c6-798c-bba7-11c874f041c9/6b5e8f45-5ead-4535-893c-b23c40044819.png)

Now I'll select the front plane and make the letter 'R' using the 'lines' tool and the 'circles' tool on the top after selecting 'sketch'. You can make it of your own name's initial letter. I'd then select it's are and extruse with the 'remove' thingy selected again and here's the overall output of the whole organizer!!! Well done, you did it! You can now export the model by right clicking the 'Part Studio' below and may even use to 3d print it!!!

![The finished organiser with a decoration on its front](https://cdn.hackclub.com/01a294f2-9296-7322-8c95-02fb91bb2a4c/00621cb7-f8ff-4316-af93-a1b3b55e418f.png)

Now as we approach the end of this guide, I'm telling you to add something unique of your in this organizer, it could be anything. Most importantly, I'm advising you to GET YOUR HANDS DIRTY, try all the tools on the toolbar, play with the interface and make many projects, and it's my guarantee, that you'll master CAD by the end of it! If you have any doubt relating to this guide you can either watch the whole timelapse I made, that is https://lapse.hackclub.com/timelapse/xDR12ZWwtgab or you can contact me on slack. My username is @Rishaan (Yea the coolest guy on slack with the pfp of an atom, thunderbolt and a curved line forming an 'R'). I hoped you learnt something new today! Thanks :)))

Original: https://github.com/hackclub/YSWS-jus-study/blob/master/client/docs/hw/stationary-organiser.mdx
