---
title: "Design a PCB ornament in EasyEDA"
description: "Draw a round board outline, add multicolour silkscreen art and order your ornament."
type: guide
authors:
  - { name: "Rudy" }
source: "https://github.com/hackclub/haxmas/blob/main/src/content/day-2.md"
topics: ["PCB", "Hardware"]
category: "Boards to build"
languages: []
difficulty: beginner
time: "1-2 hours"
finish: false
imported: true
---

:::note
First written for Haxmas, a December 2025 event that has ended, so its prizes and submission steps no longer apply.
:::

![A round red ornament with a dinosaur in a Santa hat](https://cdn.hackclub.com/01a2b487-be97-719f-9c2f-a3e083596386/ba7b56ae2d400af1_image.avif)

## Index
- Setup EasyEDA
- Creating a Project in EasyEDA
- Schematic Editor
- PCB Editor (Setting Up Multicolor Silkscreen)
- Design Your Ornament
- Ordering the Board

---

## Set Up Accounts

Head over to [EasyEDA](https://easyeda.com/) and create an account if you haven’t already. EasyEDA is a web-based PCB design tool that supports multicolor silkscreen printing through JLCPCB and this is why we’ll be using it for our project.

![The same ornament with its drawing printed in color](https://cdn.hackclub.com/01a2b487-c8d4-7dc1-ba84-8aff27c70fdf/b77d829a6e6aac9a_image.avif)

You’re free to use your preferred EDA software, though keep in mind that multicolor silkscreen may not be supported in all platforms. (There are some plugins for kicad but I have not tested them myself)

---

## Creating a Project

After creating an account and logging into EasyEDA, go to [https://pro.easyeda.com/](https://pro.easyeda.com/) and click **Use Online**, or directly visit [https://pro.easyeda.com/editor](https://pro.easyeda.com/editor).

![Arrows to the Use online button on EasyEDA's website](https://cdn.hackclub.com/01a2b487-d30e-7a1a-86c7-b631290a8b93/7422085c5002b520_image.avif)

Next, go to `File -> New -> New Project`, name your project, and click **Save**.

![EasyEDA's File menu with New and Project selected](https://cdn.hackclub.com/01a2b487-dd50-7e21-a35b-dd0ef48c49cd/7ed34913b70af7a1_image.avif)

![EasyEDA's New Project window with the name Christmas-PCB](https://cdn.hackclub.com/01a2b487-e820-718e-8c7d-abf17c420474/751c8699f76d2384_image.webp)

Once saved, your project will automatically open. On the left sidebar, you’ll find both the schematic and PCB pages.

![Arrows to Schematic1 and PCB1 in the left sidebar](https://cdn.hackclub.com/01a2b487-f5e2-7b40-8d55-2d23fdaa61a3/1919f6db92d32eb3_image.avif)

---

## Schematic Editor

Double-click **Schematic1** to open the schematic view.
![The project tree with an arrow to Schematic1](https://cdn.hackclub.com/01a2b487-fef2-7a14-9d1e-98c674f3e4dd/a5ce3496f02a0906_image.webp)
Here, you can place your symbols and components, which will later appear in the PCB editor when you update the PCB layout.

![The empty schematic page in EasyEDA](https://cdn.hackclub.com/01a2b488-09a2-7e15-a882-f60a8f033e47/2aebe23c3268d5f9_image.avif)

For the sake of simplicity in this tutorial, we’ll skip adding any components like LEDs and resistors. Instead, we’ll head straight to the PCB editor to design the ornament itself.

---

## PCB Editor

Double-click **PCB1** to open the PCB editor. You’ll see a blank canvas where you can design your PCB.

![The project tree with an arrow to PCB1](https://cdn.hackclub.com/01a2b488-1515-7869-ab16-d676ba7b14a8/9c91b7321947b8e0_image.webp)

![The empty PCB editor with an arrow to the list of layers](https://cdn.hackclub.com/01a2b488-1cd5-7459-86f7-32b9fb528c9d/8c0df8c4b34ce26c_image.webp)

On the right sidebar, open the **Layers** panel. There are many layers listed, but for this tutorial, we’ll focus on three main ones:
- Board Outline Layer  
- Top Silkscreen Layer  
- Bottom Silkscreen Layer  

**Board Outline Layer:** Defines the physical shape and size of your PCB, including any cutouts or slots. This layer tells the manufacturer exactly where to cut.

**Top Silkscreen Layer:** Prints component labels, decorations, or logos on the top of the board. For your ornament, this is where most of your visual design will appear.

**Bottom Silkscreen Layer:** Prints labels or designs on the underside of the PCB. Useful for double-sided decorations or additional visual elements.

![The list of layers with arrows to the Top Silkscreen, Bottom Silkscreen and Board Outline layers](https://cdn.hackclub.com/01a2b488-26e8-761e-899e-4a7217a8cd2c/d5049e66c88b33c6_image.webp)

### Designing the Ornament Shape

1. Select the **Board Outline Layer** from the right sidebar.  

![An arrow to the pencil next to Board Outline Layer](https://cdn.hackclub.com/01a2b488-2f82-7094-b1f1-95e992199af3/e081c027eea4bcd4_image.avif)

2. From the top toolbar, choose the **Line Tool**. Click the dropdown and select **Circle**.  

![The Line Tool menu with Circle selected](https://cdn.hackclub.com/01a2b488-3ca7-7c7e-be24-5801df6b43a5/d2d027236a120172_image.webp)

3. Draw a large circle with a radius of **40 mm** to serve as the ornament’s main body. Simply click anywhere and then enter 40 for the radius and press enter.  

![Drawing a circle with a radius of 40 mm](https://cdn.hackclub.com/01a2b488-44d9-771e-95c5-00ec87026670/110bc9a3b1250268_image.webp)

4. Create a smaller circle with a **5 mm** radius, this will form the hole at the top for hanging.  

![Drawing a small circle with a radius of 5 mm on the edge of the large one](https://cdn.hackclub.com/01a2b488-50f8-7968-b752-811af9bf3411/6851af70ee1e1748_image.webp)

5. Select both circles and align them horizontally. 

![Selecting both circles and choosing Align Horizontal Centers](https://cdn.hackclub.com/01a2b488-5c12-764e-b314-ea1956596fe8/457fb8bf8bd259ef_image.webp)

6. It will then ask you to select The Reference Object. Simply click on one of the circles

![EasyEDA asking you to select the reference object](https://cdn.hackclub.com/01a2b488-67ca-7ffc-b6c8-ef66be2cbbb2/60d77703855f869e_image.webp)

7. Move the smaller circle so it sits slightly on the top edge of the larger circle. Hold Shift while moving it so that it only moves in one dimension.

![The small circle with arrows that show it moves up and down](https://cdn.hackclub.com/01a2b488-7567-72d4-8b1f-4a90fd095a92/370254842c0d8455_image.webp)

Here's how it should look after you move it

![Right: the small circle overlaps the edge of the large circle slightly](https://cdn.hackclub.com/01a2b488-816e-734d-a9c6-8f8952bf0a3f/2039a9922d4b1595_image.webp)

It should NOT be like this

![Wrong: the small circle sits half inside the large circle](https://cdn.hackclub.com/01a2b488-8b0c-7339-aaef-e35a56109fed/9023b3cf9116f546_image.webp)
![Wrong: the small circle only touches the large circle](https://cdn.hackclub.com/01a2b488-9153-7794-81fe-d719ba597a09/a61947174f8bb252_image.webp)

8. Now select both circles, go to `Edit -> Convert To -> Board Outline`.  

![Selecting both circles, then Edit, Convert to, Board Outline](https://cdn.hackclub.com/01a2b488-9b4f-7368-b9a0-8845f6f7e568/235494f0310a774a_image.webp)

It should look like this after you do this step

![The two circles joined into one ornament-shaped board outline](https://cdn.hackclub.com/01a2b488-a4ff-7780-a173-1a574cae458c/d2562d86b0d0f7ee_image.webp)

9. Next, create a **Slot Zone** with a **2 mm** radius.  

![The slot region menu with Circle selected](https://cdn.hackclub.com/01a2b488-acae-7934-bf29-f514ca0bdb5f/e86b514dc565e0fe_image.webp)

![Drawing a slot circle with a radius of 2 mm inside the top loop](https://cdn.hackclub.com/01a2b488-b64b-75f4-b8ac-9ddb7fd24b1b/7134f0a3096ffca7_image.webp)

10. Center the slot vertically by selecting both objects and choosing Horizontally Center.

![Four steps: select the ring, select the circle, open the align menu, and choose Align Horizontal Centers](https://cdn.hackclub.com/01a2b488-beb5-76c5-a12f-03d7e8b84a0f/0f4217c492a063fc_image.avif)

11. Hold **Shift** and drag the slot region up or down as needed until it’s well positioned and looks vertically centered inside the small circle.

![The slot circle with an arrow that shows it moves up and down](https://cdn.hackclub.com/01a2b488-c977-7307-bb6e-ea4c925b7b98/62f2eeb61ab9656d_image.webp)

Click the **3D** button to preview your PCB. You should now see the 3D render of your ornament outline.

![The 3D button in EasyEDA's top toolbar](https://cdn.hackclub.com/01a2b488-d4d0-71f2-b528-d9de6588d48b/433fba75f09d33a8_image.webp)

![3D preview of a dark blue round ornament with a hole at the top](https://cdn.hackclub.com/01a2b488-dc0b-76bb-afff-9d2a4cd66229/6391205ef227ad00_image.webp)

---

## Adding Your Own Designs

Now let's head back into the PCB editor and add some cool designs 

![The PCB1 tab at the top of the EasyEDA editor](https://cdn.hackclub.com/01a2b488-e55d-7f7c-908a-01adcc28844a/fdb526ea57f9098b_image.webp)

Before importing any artwork, let’s ensure that the **Multicolor Silkscreen** feature is enabled.

1. Go to **Settings -> PCB -> General**.  

![EasyEDA's Settings menu with PCB and General selected](https://cdn.hackclub.com/01a2b488-ee5c-736c-9db1-b3edda171d6e/f949d9b20a35c8de_image.webp)

2. Scroll down to find **Using JLC Color Silkscreen Technology**.  
3. Make sure it’s enabled, then click Confirm.

![EasyEDA's settings with Using JLC color silkscreen technology ticked](https://cdn.hackclub.com/01a2b488-fa3c-7e55-ae1e-97c4e5e9e70d/d354b2137e0faa35_image.webp)

Now you can add your own artwork:

1. Go to `File -> Import -> Image`.  

![EasyEDA's File menu with Import and Image selected](https://cdn.hackclub.com/01a2b489-04ac-7011-9a76-80f34ccb3b7e/18d19701b3553c4a_image.webp)

2. In the **Insert Image** dialog, check **Place Original Image**.  

![The Insert Image window with Place Original Image ticked](https://cdn.hackclub.com/01a2b489-0c71-72fc-8e5f-04d905fc5c94/438cff2b206ff595_image.avif)

3. If your image file is large, set the image size to under **90 mm**. You can always scale it later in the editor.  

**Tips:**  
- Use high-quality **300 PPI PNG or JPG** files for best results.  
- Avoid low-resolution images, as they may appear pixelated during printing.

Once imported, position the image wherever you’d like on the board. By default, it will appear on the **Top Silkscreen Layer**. Make sure to scale up your image so that its background overflows out of the PCB.

Tip: You can hold shift while scaling to ensure its ratio is consistent

![The picture of the dinosaur scaled to fill the ornament's outline](https://cdn.hackclub.com/01a2b489-145b-78e0-b7f6-3a0af077dbe4/2578993d23d20b50_image.avif)

To preview how your PCB looks click on the 3D Preview again, and select **Colorful Silkscreen** as the silkscreen technology under the PCB editor settings.

![Arrows to Colorful Silk Screen in the Silkscreen Technology menu](https://cdn.hackclub.com/01a2b489-1c4d-711b-a5dc-906b9e75b685/0695901865bd9d3e_image.avif)

This is how it should finally look

![The 3D view of the finished ornament with its picture in color](https://cdn.hackclub.com/01a2b489-264a-7b5f-9814-ffb6a0fbb352/23fc5218b820cad8_image.avif)

If you’d like to add designs on the back of the PCB, simply:
1. Click the image you imported.  
2. In the **Properties** panel, change the **Layer** dropdown to **Bottom Silkscreen Layer**.  
3. Adjust placement as desired.

---
## Ordering the Board

Once you’re happy with your design, it’s time to generate the files and place your order.

1. In the PCB editor, go on the top bar and click on the order PCB icon

![EasyEDA's top toolbar with an arrow to the order PCB icon](https://cdn.hackclub.com/01a2b489-2d44-7079-977c-6d2ae7f1373e/55c90eda2deb2d8a_image.webp)

You're going to get a bunch of dialogs, just continue and it will then take you over to JLC

2. You will see something like this on the order page 

![JLCPCB's order page with the front and back of the ornament](https://cdn.hackclub.com/01a2b489-378c-71be-9d48-530599b346db/0f8049aa6c935a71_image.avif)

3. Change your settings as shown

Under PCB Specifications change PCB Color to White and Surface Finish to ENIG
![Arrows to White under PCB Color and ENIG under Surface Finish](https://cdn.hackclub.com/01a2b489-3fa8-7319-a30f-b3473eb6d063/b1e95ac05f2bea9f_image.avif)

Then scroll down and open advanced options dropdown and select EasyEDA multi-color silkscreen as your Silkscreen Technology
![An arrow to EasyEDA multi-color silkscreen under Advanced Options](https://cdn.hackclub.com/01a2b489-527d-7af9-9063-1b7365cffb12/8eeb408a8ee6db52_image.avif)

After that just add it to your cart and you should be all set!
