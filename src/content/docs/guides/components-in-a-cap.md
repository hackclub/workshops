---
title: "Make Your Own Electronic Trash Out Of A Magical Hat"
description: "Let's build a hacky electronics gizmo -- but with a twist -- you can only use three components that you draw out of a cap! You'll learn the basics of designing a PCB, and you can get the cards made for free, with Hack Club's OnBoard."
type: jam
authors:
  - { name: "maxwofford", github: "maxwofford" }
source: "https://jams.hackclub.com/jam/components-in-a-cap"
topics: ["PCB", "Hardware"]
category: "Boards to build"
languages: []
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fe9-0903-72f4-a362-1958d8960333/00componentsinhat__1_.png"
slides: "https://www.figma.com/proto/5kXADOfqHzoV6kaA9xNl1T/components-jam?page-id=154%3A341&node-id=154-343&scaling=contain"
slides_source: "https://www.figma.com/file/5kXADOfqHzoV6kaA9xNl1T/components-jam?node-id=154%3A341"
slides_pdf: "https://cdn.hackclub.com/019c5898-c904-784d-9513-a9e29f2f1f89/0components-jam_compressed__1_.pdf"
video: "https://www.youtube.com/embed/bumzyz2advg?si=oLItGZB1qI2EQN1m"
imported: true
---

## Intro

> Appreciate the ends without understanding the means.

In this jam, you'll design a small trinket. Don't know what it is yet, but discovering it will be part of the activity.

Instead of "Learn to make a hacker card" or "Learn to make a digital level", we're going to make something perfectly useless!

## Random part picker!

You're going to go to this magical part picker site, 

1. **First roll the dice** get a random input, output, and power source.
2. **Come up with an idea** that combines the components into a fun useless gadget.
3. **Draw some art** to put on your board

Here's an example of what you might end up with (EXCEPT YOU'RE NOT GOING TO HAVE THIS SAME IDEA & THE SAME COMPONENTS):

Combine a **Light Sensor**, **Rumble Motor**, and **Battery** to make a rattle snake that rumbles whenever you put it in the light.

![rattleSnake](https://cdn.hackclub.com/01a28fe8-da78-7ed4-9342-16d7300565d0/0drawing__7_.png)

No one has ever sat down to learn web dev & made the next facebook. Similarly, if you sit down thinking "I'm going to make something as helpful as an iPhone", you're destined for failure...

But sit down to make some trash, and you'll end up with this treasure:

![board color](https://cdn.hackclub.com/01a28fe8-dd03-7bd1-bc1f-85e20c489a52/0screenshot_2024-03-13_at_3.23.48_pm.png)

## Get In Your Workspace

Now it's the time to open up good ol' [easyeda](https://easyeda.com/)

Step 1: create an account or login with google (tapping Register in the top right corner)
![loginWithGoogle](https://cdn.hackclub.com/01a28fe8-dfec-7d91-a932-f907f92d7d5b/0registereda.gif)

Step 2: Tap on Easy EDA Designer Open the "STD" (student) edition of EasyEDA
![STDEdition](https://cdn.hackclub.com/01a28fe8-e29a-7323-aaaa-88c7d6525b69/0easyeda_designer.gif)

Step 3: Start A New Project
![NewProject](https://cdn.hackclub.com/01a28fe8-e5c4-79d9-8094-7c099b78a03e/0newproject.gif)

## Add In Your Components

Add your components to the schematic zone (the non-creative zone).

You can do this by pulling up [this component library](https://hackclub.github.io/OnBoard/site/index.html) we made and then selecting the components you drew out of the hat. 

Once you select a component
1. Get the part number from the markdown 
2. Open up EasyEDA Library (on the side bar)
3. Search for your component (tap search icon)
4. Select your component and place it anywhere on your schematic

![Light Sensor](https://cdn.hackclub.com/01a28fe8-e89d-7ff5-ac82-030926f1fdfc/0getcomponentid.gif)

Repeat this step for all 3 of your components

![your components](https://cdn.hackclub.com/01a28fe8-eb97-7729-bdc7-c0eaf5f7af42/0screenshot_2024-03-13_at_2.48.02_pm.png)

## Wire the components up

Look at the documentation for each component in the [component library](https://hackclub.github.io/OnBoard/site/index.html), and see how it is wired up. Follow the documentation examples to wire up your input, output, and power source.

Use R to rotate your elements and drag them around. Remember this is the NO CREATIVITY ZONE because your design will be totally moved around when you convert it to a PCB. 

![wired up](https://cdn.hackclub.com/01a28fe8-ee07-7776-a900-aaaa2cce8d24/0screenshot_2024-03-13_at_2.48.14_pm.png)


## Convert to PCB

Save your design (control S or CMD S)

Tap Convert To PCB under Design -> "Convert To PCB"
![conver to schematic](https://cdn.hackclub.com/01a28fe8-f0d1-7e4c-af82-543905fe7abe/0converttoschematic.gif)

Rotate your components to minimize the rat lines (these subtle blue lines) crossing over each other. It's okay if it happens sometimes, but minimize the amount of times. 

![noRatsCrossing](https://cdn.hackclub.com/01a28fe8-f3e5-7156-8ce9-eef4a913373e/0screenshot_2024-03-13_at_2.57.23_pm.png)

Then use the Track Tool (W) to begin connecting the rat lines

![connectRats](https://cdn.hackclub.com/01a28fe8-f6be-7f66-bcc0-543ef92b199a/0connectrats.gif)

## Getting Artistic 

Now, throw your art into the schematic! This will be on a silk layer, so it will not impact your wiring.

![Make First Pcb](https://cdn.hackclub.com/01a28fe8-fa4c-7a2a-bbae-6af16d88d1ec/0add_in_the_art.gif)

You now need to make you art into a silk layer

![makeYellow](https://cdn.hackclub.com/01a28fe8-fcfe-7664-9993-09e344e7ad2e/0silklayer.gif)

Next, move your components to make them fit your design.

![movedAround](https://cdn.hackclub.com/01a28fe8-ffd6-7743-86de-fd79024b6998/0screenshot_2024-03-13_at_3.18.18_pm.png)

It's time to cut out your board! 

![cut out](https://cdn.hackclub.com/01a28fe9-0337-708b-a860-0f15e7f72aff/0outline.gif)

Now you may have some loose wires or some rat lines that are not connected yet. Connect all of your loose wires to components and fix any of the yellow xs (that means your lines are crossing in a way that will cause a problem)

![Here is a snake](https://cdn.hackclub.com/01a28fe9-0655-722d-ad55-4e05f66f8577/0screenshot_2024-03-13_at_3.45.18_pm.png)

Boom... now you have a PCB!

![board color](https://cdn.hackclub.com/01a28fe8-dd03-7bd1-bc1f-85e20c489a52/0screenshot_2024-03-13_at_3.23.48_pm.png)

You should now go & order this board! 

## Ready to buy?

You can get your board made for free with Hack Club's OnBoard project.

Check out the steps for getting your board for free [here](https://onboard.hackclub.com/).
