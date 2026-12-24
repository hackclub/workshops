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

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/ba7b56ae2d400af1_image.avif)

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

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/b77d829a6e6aac9a_image.avif)

You’re free to use your preferred EDA software, though keep in mind that multicolor silkscreen may not be supported in all platforms. (There are some plugins for kicad but I have not tested them myself)

---

## Creating a Project

After creating an account and logging into EasyEDA, go to [https://pro.easyeda.com/](https://pro.easyeda.com/) and click **Use Online**, or directly visit [https://pro.easyeda.com/editor](https://pro.easyeda.com/editor).

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/7422085c5002b520_image.avif)

Next, go to `File -> New -> New Project`, name your project, and click **Save**.

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/7ed34913b70af7a1_image.avif)

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/751c8699f76d2384_image.webp)

Once saved, your project will automatically open. On the left sidebar, you’ll find both the schematic and PCB pages.

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/1919f6db92d32eb3_image.avif)

---

## Schematic Editor

Double-click **Schematic1** to open the schematic view.
![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/a5ce3496f02a0906_image.webp)
Here, you can place your symbols and components, which will later appear in the PCB editor when you update the PCB layout.

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/2aebe23c3268d5f9_image.avif)

For the sake of simplicity in this tutorial, we’ll skip adding any components like LEDs and resistors. Instead, we’ll head straight to the PCB editor to design the ornament itself.

---

## PCB Editor

Double-click **PCB1** to open the PCB editor. You’ll see a blank canvas where you can design your PCB.

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/9c91b7321947b8e0_image.webp)

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/8c0df8c4b34ce26c_image.webp)

On the right sidebar, open the **Layers** panel. There are many layers listed, but for this tutorial, we’ll focus on three main ones:
- Board Outline Layer  
- Top Silkscreen Layer  
- Bottom Silkscreen Layer  

**Board Outline Layer:** Defines the physical shape and size of your PCB, including any cutouts or slots. This layer tells the manufacturer exactly where to cut.

**Top Silkscreen Layer:** Prints component labels, decorations, or logos on the top of the board. For your ornament, this is where most of your visual design will appear.

**Bottom Silkscreen Layer:** Prints labels or designs on the underside of the PCB. Useful for double-sided decorations or additional visual elements.

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/d5049e66c88b33c6_image.webp)

### Designing the Ornament Shape

1. Select the **Board Outline Layer** from the right sidebar.  

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/e081c027eea4bcd4_image.avif)

2. From the top toolbar, choose the **Line Tool**. Click the dropdown and select **Circle**.  

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/d2d027236a120172_image.webp)

3. Draw a large circle with a radius of **40 mm** to serve as the ornament’s main body. Simply click anywhere and then enter 40 for the radius and press enter.  

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/110bc9a3b1250268_image.webp)

4. Create a smaller circle with a **5 mm** radius, this will form the hole at the top for hanging.  

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/6851af70ee1e1748_image.webp)

5. Select both circles and align them horizontally. 

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/457fb8bf8bd259ef_image.webp)

6. It will then ask you to select The Reference Object. Simply click on one of the circles

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/60d77703855f869e_image.webp)

7. Move the smaller circle so it sits slightly on the top edge of the larger circle. Hold Shift while moving it so that it only moves in one dimension.

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/370254842c0d8455_image.webp)

Here's how it should look after you move it

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/2039a9922d4b1595_image.webp)

It should NOT be like this

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/9023b3cf9116f546_image.webp)
![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/a61947174f8bb252_image.webp)

8. Now select both circles, go to `Edit -> Convert To -> Board Outline`.  

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/235494f0310a774a_image.webp)

It should look like this after you do this step

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/d2562d86b0d0f7ee_image.webp)

9. Next, create a **Slot Zone** with a **2 mm** radius.  

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/e86b514dc565e0fe_image.webp)

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/7134f0a3096ffca7_image.webp)

10. Center the slot vertically by selecting both objects and choosing Horizontally Center.

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/0f4217c492a063fc_image.avif)

11. Hold **Shift** and drag the slot region up or down as needed until it’s well positioned and looks vertically centered inside the small circle.

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/62f2eeb61ab9656d_image.webp)

Click the **3D** button to preview your PCB. You should now see the 3D render of your ornament outline.

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/433fba75f09d33a8_image.webp)

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/6391205ef227ad00_image.webp)

---

## Adding Your Own Designs

Now let's head back into the PCB editor and add some cool designs 

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/fdb526ea57f9098b_image.webp)

Before importing any artwork, let’s ensure that the **Multicolor Silkscreen** feature is enabled.

1. Go to **Settings -> PCB -> General**.  

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/f949d9b20a35c8de_image.webp)

2. Scroll down to find **Using JLC Color Silkscreen Technology**.  
3. Make sure it’s enabled, then click Confirm.

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/d354b2137e0faa35_image.webp)

Now you can add your own artwork:

1. Go to `File -> Import -> Image`.  

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/18d19701b3553c4a_image.webp)

2. In the **Insert Image** dialog, check **Place Original Image**.  

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/438cff2b206ff595_image.avif)

3. If your image file is large, set the image size to under **90 mm**. You can always scale it later in the editor.  

**Tips:**  
- Use high-quality **300 PPI PNG or JPG** files for best results.  
- Avoid low-resolution images, as they may appear pixelated during printing.

Once imported, position the image wherever you’d like on the board. By default, it will appear on the **Top Silkscreen Layer**. Make sure to scale up your image so that its background overflows out of the PCB.

Tip: You can hold shift while scaling to ensure its ratio is consistent

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/2578993d23d20b50_image.avif)

To preview how your PCB looks click on the 3D Preview again, and select **Colorful Silkscreen** as the silkscreen technology under the PCB editor settings.

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/0695901865bd9d3e_image.avif)

This is how it should finally look

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/23fc5218b820cad8_image.avif)

If you’d like to add designs on the back of the PCB, simply:
1. Click the image you imported.  
2. In the **Properties** panel, change the **Layer** dropdown to **Bottom Silkscreen Layer**.  
3. Adjust placement as desired.

---
## Ordering the Board

Once you’re happy with your design, it’s time to generate the files and place your order.

1. In the PCB editor, go on the top bar and click on the order PCB icon

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/55c90eda2deb2d8a_image.webp)

You're going to get a bunch of dialogs, just continue and it will then take you over to JLC

2. You will see something like this on the order page 

![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/0f8049aa6c935a71_image.avif)

3. Change your settings as shown

Under PCB Specifications change PCB Color to White and Surface Finish to ENIG
![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/b1e95ac05f2bea9f_image.avif)

Then scroll down and open advanced options dropdown and select EasyEDA multi-color silkscreen as your Silkscreen Technology
![img](https://raw.githubusercontent.com/hackclub/haxmas/main/static/images/8eeb408a8ee6db52_image.avif)

After that just add it to your cart and you should be all set!
