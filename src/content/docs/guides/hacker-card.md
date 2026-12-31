---
title: "Make your own PCB Hacker Card"
description: "Design a PCB business card that lights up and sends a link when someone taps it."
type: jam
authors:
  - { name: "maggie-j-liu", github: "maggie-j-liu" }
source: "https://jams.hackclub.com/jam/hacker-card"
topics: ["PCB", "Hardware"]
category: "Boards to build"
languages: []
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/019d2a9c-2b04-75a5-9dbe-dca14b0452d5/000hacker_card_jam_thumbnail__1__50.webp"
slides: "https://www.figma.com/proto/0ucrvtjExgBSEJ6WkTvegZ/hacker-card-jam?node-id=1-4&scaling=contain&page-id=0%3A1"
slides_pdf: "https://cdn.hackclub.com/019d2a9b-c6f1-75e3-8e1b-1f4fbe630250/0hacker_card_jam-min.pdf"
video: "https://cdn.hackclub.com/019d2a9d-4afc-7eb9-9d6d-a6337d1795e0/Build%20a%20Circuit%20Board%20with%20Maggie.mp4"
imported: true
changed: improved
---

In this workshop you'll design a business card that lights up and shares a link when someone taps it with a phone. Check out the slides for inspiration!

> Allow about an hour for the design. You can finish with a set of manufacturing files. Ordering an assembled board is optional and costs money.

## Schematic

The first step is creating a schematic for your PCB design. A schematic shows the components that will be used in the circuit, as well as how each of these components connect to each other. An important thing to note -- a schematic is only a diagram of what connects to what, not where the components are actually placed on the board, so don't worry about placement at this stage!

Open [EasyEDA Standard](https://easyeda.com/editor) in your browser and sign in to save your project. The screenshots use the Standard editor. EasyEDA Pro has different menus.

Once you've logged in, select `File` > `New` > `Project` to create a new project.
![EasyEDA's start page with the New Project menu open](https://cdn.hackclub.com/01a28feb-7c3e-72ba-8d5a-21ad1b6dc599/8new-project.png)

This will open up the schematic editor. Some important parts:

- `Library` on the left toolbar: This is where we will search for components and place them into our schematic.
- `Wiring Tools` panel: We'll be using the wire tool to connect the components together.

![The schematic editor with notes on the main canvas, the library button and the wire tool](https://cdn.hackclub.com/01a28feb-7f0d-75a2-9cdd-0745ca790fb9/3schematic.png)

## Placing components into the schematic

For our card, we'll want a capacitor, a resistor, a 2V LED and a NFC chip:

- A [NT3H2111W0FHKH](https://jlcpcb.com/partdetail/NxpSemicon-NT3H2111W0FHKH/C710403) NFC Chip: this will be the main component of our card -- it both handles the NFC functionality as well as harvests energy from the phone to light up the LED
- An ~2V LED. I'm using [C2296](https://jlcpcb.com/partdetail/Hubei_KentoElec-17_21SUYCTR8/C2296), but feel free to pick a different color (note: this part may also be called 17-21SUYC/TR8)
- A [47Ω resistor](https://jlcpcb.com/partdetail/23909-0603WAF470JT5E/C23182)
- A [220nF capacitor](https://jlcpcb.com/partdetail/21832-CL10B224KA8NNNC/C21120)

Click the `Library` button to open the parts picker. Search for a part (the part number works best), and make sure `JLCPCB Assembled` is selected. This will make sure we're choosing parts from JLCPCB's parts library, as JLCPCB can also assemble the board for you.

![Adding a part in five steps: open the library, type the part number, select JLCPCB Assembled, choose the part and place it](https://cdn.hackclub.com/01a28feb-81ac-7b65-a2ff-551622d92d03/4searching-for-parts.png)

Select the part, then hit the `Place` button to add it to your schematic. Repeat for all 4 of the parts listed above.

![The four parts on the schematic, with a note to drag them around](https://cdn.hackclub.com/01a28feb-8421-7483-bf16-c584cbabba55/9parts-on-schematic.png)

> Note: The EasyEDA parts library may not always be helpful when finding parts for your own future projects, so feel free to search the internet for parts and their codes. You can also create your own parts, but that's a bit more advanced.

### Adding the antenna

The NFC chip needs an antenna to work. We'll be using a PCB trace (a line of copper in the board) as the antenna, so we'll need to add that to our schematic.

Note: this is not an actual part, so it doesn't need to be assembled onto the board -- it's formed by the copper traces on the PCB.

To add the antenna, search for `25X48MM_NFC_ANTENNA` in the Library, and instead of `JLCPCB Assembled`, select `User Contributed`. Select one of the options with a matching two-terminal schematic symbol and a continuous antenna trace. Inspect the footprint before using it, then place the antenna on your schematic.

![Choosing an NFC antenna from the User Contributed parts in the library](https://cdn.hackclub.com/01a28feb-86c4-7133-a269-3e9a127cc02c/5selecting-antenna.png)

## Wiring up the components

Now that all of our components are placed, let's connect them together! Make sure to save your work (command-s or control-s) as you go along.

The `Wire` tool indicates an electrical connection between the different parts -- this is similar to how you would connect wires on a breadboard. On the actual PCB, copper traces will go where we added wires, to form those electrical connections.

We'll reference the NFC Chip's Datasheet (yes, that obscure, horrifyingly detailed document), specifically this explanation for creating an energy harvesting circuit.

The datasheet says

> A complete total connected capacitor in the range of typically 150 nF up to 220 nF
> maximum shall be connected between VOUT and GND

So we'll connect the capacitor between `VOUT` and GND (the `VSS` pin).

<video src="https://cdn.hackclub.com/019c5905-2c38-71df-89bc-f2db3d185204/wire-tool.mp4" controls="controls" style="max-width: 480px"></video>

- The pins `LA` and `LB` are for the antenna, so we'll wire up the antenna between those two pins.
- > If NTAG I2C also powers the I2C bus, then VCC must be connected to VOUT

  Since the NFC chip will use the power transmitted from the phone to power the chip itself, we'll connect `VCC` to `VOUT`.

- Finally, to complete the circuit and light up the LED, we'll connect the LED and resistor between `VOUT` and GND (the `VSS` pin).

Your schematic should look something like this when completed:

> Note that your schematic may look a bit different from mine -- that's okay! As long as the connections are the same, it should work. So feel free to experiment with different layouts, maybe keep the antenna on the right or change the position of LEDs and resistors? It's up to you!

![The finished schematic of the card with the antenna, chip, LED and resistor](https://cdn.hackclub.com/01a28feb-8960-71f7-a1c7-71072f054450/3completed-schematic.png)

> Friendly reminder to save (`command + s` or `control + s`) your work! You can also click `Project` > `Save Project` to save your schematic.

# Designing the PCB

Now that the schematic is complete, we can start designing the actual PCB. In this step, we'll place the components onto the board, in the exact shape and configuration that the final board will be. The schematic is our guide to how to connect the components together.

## Converting the schematic to a PCB

Choose **Design → Convert to PCB**. If EasyEDA warns about unfinished nets, go back and check each one. Remember that the antenna needs both connections. Only mark a pin as unused after checking its purpose in the chip datasheet.

![The Design menu with Convert Schematic to PCB selected](https://cdn.hackclub.com/01a28feb-8bf8-7245-9739-03889dba0c73/5convert-schematic-to-pcb.png)

This will open up the PCB editor, as well as a popup window to specify the board's dimensions. (If the popup window doesn't show up for any reason, you can find it through `Tools` > `Set Board Outline`.)

Here are the dimensions I'll be using, but feel free to make your business card a different size! Bonus: try making your business card a custom shape (not circular or rectangular). You should have the tools to do that by the end of this guide.

- Board Outline: Round Rectangular
- Width: 88.9mm
- Height: 50.8mm
- Radius: 4mm

![The board outline settings in EasyEDA](https://cdn.hackclub.com/01a28feb-8e9e-7662-890a-a86aab4e1e48/6set-board-outline.png)

## Functionality: Making a working PCB card

Once you set the board outline, you should see something like the image below. There's the outline of the board in pink, a bunch of components in red, and some thin blue lines connecting the components. Let's talk about what these are, and what the colors mean!

![The PCB editor with notes on the footprints, ratlines, board outline, layers and PCB tools](https://cdn.hackclub.com/01a28feb-9129-7f33-b17a-a5fb87cc2a28/0pcb-editor.png)

### Layers

A PCB is like a sandwich -- it's made up of many different layers. We're designing a 2-layer PCB, which has the following layers:

- The **substrate** is in the middle. This makes up the foundation of the PCB, and is usually made of FR-4 (fiberglass).
- On either side of the substrate are **copper layers** (since this is a 2-layer PCB, there are 2 copper layers: one on top and one on the bottom). In our PCB designer, these are indicated by the `TopLayer` (red) and `BottomLayer` (blue) layers. The copper layers are where electrical connections happen! You should place **traces** (lines that form electrical connections between components) on the `TopLayer` and `BottomLayer`.
- On top of the copper layers are **soldermask** layers. This is what gives PCBs their color -- common soldermask colors are green or black, but white, purple, blue, red, yellow, and more are also possible. Soldermask is added to the entire surface of the board (both the top and the bottom) by default. If you want to **remove** the soldermask (which will reveal the copper underneath), use the `TopSolderMaskLayer` or `BottomSolderMaskLayer` (for the top and bottom of the board, respectively).
- On top of the soldermask layers are **silkscreen** layers. Silkscreen is usually white, and is generally used to label and identify components, but we'll be using it for ✨ PCB art ✨. We can use this to add contact info, a QR code, or even some illustrations to our business card. In EasyEDA, silkscreen is added on the `TopSilkLayer` and `BottomSilkLayer`.

![The layers of a PCB: substrate in the middle, copper on both sides, then soldermask and silkscreen](https://cdn.hackclub.com/01a28feb-9590-7e23-a196-f0f0979257d2/1pcb-layers.png)

### Components

You'll notice that the PCB designer already has your components populated on the board. By converting the schematic to a PCB design, EasyEDA automatically places the **footprints** of the components on the board. Try dragging these around! You're able to place them anywhere, but keep in mind that they must be placed within the pink board outline. This is exactly how the components will be placed on the final board.

Some helpful tips:

- You can hit the `R` key to rotate a component 90 degrees.
- The thin blue lines indicate where electrical connections need to be made; so try to rotate components so that the lines do not cross
- Leave clearance between copper on different nets and make sure the text on the silkscreen doesn't cover any pads.

Drag the components around until you're happy with the placement. Here's what mine looks like, but your design may look different. Keep the antenna clear of other copper and place the capacitor close to the chip.

![The parts placed on the card, with the antenna on the right](https://cdn.hackclub.com/01a28feb-9859-7746-8a71-b159997bca14/4components-placed.png)

### Routing traces

Now, we have a bunch of components on the card. If we were to have the card manufactured right now, it wouldn't work -- the components are not connected to each other! We need to add **traces** to connect the components together.

It's best practice to manually route your traces, using the first button in the PCB tools panel: the `Track` tool.

![The PCB Tools panel with the Track tool and the Text tool outlined](https://cdn.hackclub.com/01a28feb-9b2b-76e9-acfa-69d0791d9219/2pcb-tools.png)

Select a pad and follow its thin blue line to the pad at the other end. Click to place corners, then finish on the destination pad. Repeat for each connection. Don't turn off collision checking. If you're stuck, try moving or rotating the parts before routing again.

<details>
<summary>What’s a short circuit?</summary>

A short is an unintended electrical connection. If a trace crosses another net on the same copper layer, the two become connected. A short between the power and ground nets can prevent the chip from working.

![Two traces that cross each other, circled in red](https://cdn.hackclub.com/01a28feb-a93a-7758-94e4-f8782203b976/0image.png) ![A trace that runs into another trace, circled in red](https://cdn.hackclub.com/01a28feb-abc6-795b-8917-42f81dc8faf3/0image.png)

</details>

<details>
<summary>What if two traces have to cross?</summary>

Try another route first. If you need the underside of the board, use a via to carry the track down to the bottom copper layer. Route past the obstruction and add a second via to return to the top. Don't change a surface-mount pad into a through-hole pad. Keep other tracks away from the antenna turns.

</details>

Run [**Design → Check DRC**](https://docs.easyeda.com/en/PCB/Design-Rule-Check/). Select each warning to find the problem on the board. Fix shorts, clearance errors and any missing connections before you continue. Check that the two antenna terminals go to `LA` and `LB` and the LED has its resistor in series.

Remember to save your progress! We can check out a preview by clicking the `3D` button in the top toolbar. Hmmm... doesn't look like a business card yet. Let's add some personality to it!

![3D preview of the plain blue card](https://cdn.hackclub.com/01a28feb-ba73-70e2-8d4d-d6344fdfb3eb/2card-preview.png)

## Aesthetics: Personalizing your card

We'll mostly be using the silkscreen layer to add our information and designs. Select the `TopSilkLayer` by clicking the yellow rectangle in the Layers and Objects panel. This will make sure that you're on the silkscreen layer.

### Adding text

In the PCB Tools panel, select the `Text` tool. If you want to make it a business card, you can add your name and contact info -- or add any other text you want. Select the text object you just placed, and change the font, line width, and size in the right sidebar.

![The text properties in EasyEDA: layer, font, line width and height](https://cdn.hackclub.com/01a28feb-bd10-7521-b572-62eecf1e589a/8text-properties.png)

Drag the text to where you want it on your board. Here, I've added my name, website, and GitHub. If you need ideas: you can add your email, phone number, or other social media handles.

![The card with a name, website and GitHub handle on it](https://cdn.hackclub.com/01a28feb-bf51-70f9-912d-d5aa52232bcb/7text-added.png)

### Adding a QR Code

EasyEDA also supports importing images! I'll use this to add a QR Code that links to my website. I used [QRCode Monkey](https://www.qrcode-monkey.com) to generate a QR Code, then use the `File` > `Import` > `Image` option to import it.

Just like Text objects, you can select the image to modify the properties (width, height, etc.) on the right sidebar.

![EasyEDA's File menu with Import and Image selected](https://cdn.hackclub.com/01a28feb-c279-78a2-acfd-063183a29cf3/6import-image.png)

Note: we've been placing everything on the yellow `TopSilkLayer`. This means that they will all appear on the top side of our board. If you want to add anything to the bottom, use the green `BottomSilkLayer`! Keep in mind that the bottom layers of the board are a top-down, see through view, which is essentially flipped -- use the 3D viewer to check that all your text and images are oriented correctly.

### Bonus: Textures and other effects

Thus far, we've only used silkscreen to add designs and text to our board. The silkscreen will show up white on the manufactured board, but it's also possible to achieve a variety of other effects by combining different layers!

Here are some examples -- try incorporating these techniques into your board.

- **White silkscreen**: this is what we've been using. Add things to the `TopSilkLayer` or `BottomSilkLayer` to achieve this effect.
- **Shiny silver or gold** (depends on the finish selected when ordering): add your object to both the `TopLayer` and `TopSolderMaskLayer` (for the top of the board), or to both `BottomLayer` and `BottomSolderMaskLayer` (for the bottom of the board), and superimpose these layers on top of each other. The `TopLayer` or `BottomLayer` will put the shiny copper on your object, while the `TopSolderMaskLayer` or `BottomSolderMaskLayer` will **remove** the soldermask on the object, revealing the shiny copper underneath.
- **Textured, or with slight color variation**: add your object to only the `TopLayer` or `BottomLayer`. Without removing the soldermask, the copper will still be covered by the soldermask, but it may slightly lighten the soldermask color and will create a textured feel.
- **Translucent yellow** (color of the FR-4 material): add our object to only the `TopSolderMaskLayer` or `BottomSolderMaskLayer`. This will remove the soldermask on the object, revealing the yellow FR-4 material underneath. This technique is useful for allowing LEDs to shine from one side of the board to the other, or just for adding another color to your design.

![How the layers look on a real board: white silkscreen, shiny copper, a subtle texture under the soldermask and translucent yellow](https://cdn.hackclub.com/01a28feb-c4ee-7119-8298-3fa6eb5a102a/7layer-effects.png)

## Export and check your card

Save the project, run the design rule check again after adding the artwork, and check the board outline and text in the 3D preview.

1. In the PCB editor, choose [**Fabrication → PCB Fabrication File (Gerber)**](https://docs.easyeda.com/en/PCB/Gerber-Generate/). Download the ZIP with the layer and drill files.
2. Inspect the ZIP in a Gerber viewer. Check the outline, the antenna turns and the orientation of the text on both faces. Make sure any copper artwork stays clear of the circuit.
3. A bare board comes without components. For assembly, export a bill of materials (BOM) and a pick-and-place file (CPL) too. The BOM lists what to buy and the CPL tells the assembler where to put each part. Check the four components against your schematic. The antenna is already on the copper layer, so exclude it from assembly.

You now have the design files even if you never order a card. To [request a quote](https://docs.easyeda.com/en/PCB/Order-PCB/), upload the Gerber ZIP to a board maker and check the detected size and two copper layers. For assembly, add the BOM and CPL and inspect the part placements, including LED polarity and chip pin 1. Review quantities, availability, fees and shipping before deciding whether to order.

## Test an assembled card

Use an NFC writing app on a compatible phone to write a URL record pointing to a public page. Move the phone away and tap it again to check the address. If the app can't detect the tag, try repositioning the phone over the antenna. Check the assembly and consult the chip documentation before attempting low-level writes.
