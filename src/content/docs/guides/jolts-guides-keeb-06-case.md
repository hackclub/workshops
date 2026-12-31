---
title: "Mechanical Keyboard: Design the case"
description: Design a 3D-printable case that fits your keyboard PCB and switches.
topics: [Hardware, CAD]
category: "Keyboards and macropads"
order: 6
difficulty: intermediate
time: "2 hours"
source: https://github.com/hackclub/jolts/blob/main/content/guides/keeb/06-case.mdx
license: none
changed: improved
---

This case fits the mechanical keyboard built around a Raspberry Pi Pico (RP2040).

The case is the outer shell that protects your PCB and gives your
keyboard its look and feel. You'll design it in Onshape, a free
browser-based CAD tool, and 3D print it.

## Setting up Onshape

Onshape runs entirely in your browser so there's nothing to install.

### Create an Education account

- Go to
  [onshape.com/education](https://www.onshape.com/en/education/) and
  create a free Education account.
- Verify your email and sign in.
- You'll land on your Onshape home page where all your documents live.

## Creating a document

### New Onshape document

- Click the **Create** button in the top left corner of the home page.

  ![Onshape home](https://cdn.hackclub.com/019e6eda-af2c-7f76-880c-0fccf6bc3f02/onshape.png)

- Select **Document** from the dropdown.
- Give it a name, something like `my-keeb-case`.
- Click **OK**.

- A new document opens with two default tabs at the bottom: a
  **Part Studio** and an **Assembly**. You'll use both.

## Importing your PCB

Before designing the case, import your PCB into Onshape so you can model
the case around its exact shape and dimensions.

### Export STEP from KiCAD

- Open your project in the KiCAD **PCB Editor**.
- Go to **File → Export → STEP**.
- Leave the default settings and click **Export**.
- Save the `.step` file somewhere easy to find.

### Import STEP into Onshape

- In your Onshape document, click the **+** button in the bottom left
  corner of the screen.
- Select **Import**.
- Choose the `.step` file you just exported from KiCAD.
- Onshape will process it and add a new tab to your document. It may
  take a moment.
- Once imported, your PCB appears as a 3D model you can view and
  reference.

  ![PCB imported](https://cdn.hackclub.com/019e6abb-e49a-7b38-a30f-e0ac0d157e26/Keebmainpic.png)

## Part Studios vs Assemblies

Onshape has two main workspace types and it's important to know the
difference:

- **Assembly**: where you combine multiple parts together and check how
  they fit. Your imported PCB lives here.
- **Part Studio**: where you actually model and design new parts.
  You'll build your case here.

You can't model new geometry in an Assembly. You need a Part Studio for
that.

## Set up the Part Studio

To design the case while being able to see and snap to your PCB, you
need to bring the PCB's geometry into your Part Studio as a reference.

### Create Part Studio in context

- Open the **Assembly** tab that contains your imported PCB.
- Click the **+** button at the bottom left and select
  **Create Part Studio in Context**.
- Click the white origin dot floating in the assembly viewport and
  press **Enter**.

- This creates a new Part Studio that is linked to the Assembly. You
  can now see your PCB as a transparent reference while you model, and
  snap directly to its edges and faces.

  ![Reference PCB in Part Studio](https://cdn.hackclub.com/019e6abd-2afb-7606-947b-4a5efa2d2b60/Referencepic.png)

## Design the case

The case needs to do three things: hold the PCB securely, leave the
switches accessible from the top, and expose the USB port on the side.

There are several mount styles to choose from, and each one changes how
the keyboard feels and sounds when typing:

![Mount styles](https://cdn.hackclub.com/019d5a3e-353c-7eb9-ad7a-745c287e6495/image.png)

### Sketch the bottom profile

- Use the **Plane** tool to make an offset plane 4mm below the bottom
  face of your PCB. That leaves room for the solder joints underneath.
- Click **Sketch** in the top toolbar and select that plane.
- Use the **Rectangle** tool to draw the outer boundary of your case.
  Make it 2-4mm larger than the PCB on all sides to leave room for
  walls.
- Click **Finish Sketch**.

### Extrude the base

- Select your sketch and click **Extrude** in the toolbar.
- Set the depth to around **3-5mm** for the base plate thickness.
- Extrude downward (away from the PCB). The PCB will hang from the top
  plate by its switches, so it doesn't rest on the base.
- Click the green checkmark to confirm.

### Add walls

- Create a new sketch on the top face of the base you just extruded.
- Draw a rectangle matching the outer boundary of the case.
- Draw another rectangle slightly inside it (2-3mm inset) to define
  wall thickness. Keep the inside of the wall at least 0.5mm away from
  the PCB, and make the case bigger if it isn't.
- Select only the ring between the two rectangles. This creates a hollow
  profile.
- Extrude the ring upward until it ends 3.5mm above the top face of your
  PCB. The plate will rest there. That is the usual gap for MX switches in
  a 1.5mm plate, but check it against your switch's datasheet.

### Make the top plate

The walls leave the top open, so the switches need a plate to sit in. It's a second part in the same Part Studio.

- Create a new sketch on the top face of the walls.
- Draw the outer boundary of the plate. It has the same size as your case.
- Extrude it upward by **1.5mm** and choose **New**, so it becomes its own part. MX switches click into a plate of that thickness.
- Print the plate before you solder. The switches have to be clipped into it first, as in the [macropad assembly guide](/guides/hackpad-assembly/).

### Cut the switch holes

- Each switch needs a 14mm × 14mm square hole in the top plate to sit in.
- Create a new sketch on the top face of the plate you just made.
- Draw a **14mm × 14mm square** centered on where one switch sits.
  Reference the PCB footprint positions to get accurate locations.
- Use the **Linear Pattern** tool to duplicate the square across your
  entire switch grid:
  - Set the X spacing to **19.05mm** (standard MX switch spacing).
  - Set the Y spacing to **19.05mm**.
  - Set the count to match your row and column count.
- The pattern only fits keys in a straight grid. For staggered rows and
  keys wider than 1u, place each square over its own switch on the PCB.
- Keys with a stabilizer need extra cutouts next to the switch hole. Draw
  your layout in [Keyboard Layout Editor](https://www.keyboard-layout-editor.com/),
  paste its raw data into [ai03's plate generator](https://kbplate.ai03.com/)
  and import the DXF it makes into your sketch to get their shape.
- The Pico on its headers is taller than the gap under the plate. If it sits
  on the same side as the switches, cut an opening for it too.
- Click **Finish Sketch**, then **Extrude** with **Remove** mode to cut
  through the top plate.

  ![Switch references](https://cdn.hackclub.com/019e6abe-734b-77e7-86e0-e762896cb175/switchesreferecnec.png)

- Here is an example of what the switch hole sketch looks like using
  the Linear Pattern tool:

  ![Switch hole sketch](https://cdn.hackclub.com/019e6abf-0ff0-7133-944f-034629a60110/onshapesketch.png)

### Cut the USB port opening

- The Pico's micro USB port hangs off the edge of the PCB. You need to cut
  a slot in the case wall so a cable can reach it.
- Create a sketch on the side wall where the USB port is.
- Draw a rectangle roughly **10mm wide × 5mm tall** centered on the USB
  port location (measure from your PCB if needed).
- Extrude with **Remove** mode to cut through the wall.

### Add screw mounts (optional)

- If you want to screw the top and bottom together rather than glue or
  snap-fit them, add cylindrical bosses for heatset inserts.
- Create a sketch on the base.
- Draw two circles with the same center at each corner, where they don't
  touch the PCB. The inner one is the hole for the insert (about 4mm for
  M3, check the size your inserts ask for). Make the outer one about 8mm.
  Make the case bigger if there isn't room.
- Extrude only the ring between them upward, up to the plate, and cut
  matching 3.4mm holes in the plate for the screws.
- When you 3D print the case, press M3 heatset inserts into these holes
  using a soldering iron. Work in a room with fresh air and keep your
  fingers off the insert, because it stays hot for a while.

## Size limits for 3D printing

Most consumer 3D printers have a bed size of around 220mm × 220mm. A
full 60% keyboard is roughly 285mm wide, which is too wide to print in
one piece.

### Split larger cases

- If your case is wider than about 200mm you'll need to split it:
- Use the **Split** tool in Onshape (under the Part menu) to cut the
  case into two halves.
- Add alignment pins or a tongue-and-groove joint along the split edge
  so the pieces line up when glued.

## Export STL for printing

### Export each part as STL

- When your case is ready, export each part as an STL file:
- Right-click the part in the left panel (the Part Studio feature
  tree).
- Select **Export**.
- Choose **STL** format, set units to **mm**, and resolution to
  **Fine**.
- Click **Export** and save the file.
- Repeat for each separate part (bottom case, top plate, etc.).
- Upload the STL files to your slicer software (like Cura or Bambu
  Studio), orient the parts flat-side down, and slice for printing.

:::tip[Checkpoint]
Here is an example of a finished case, simple but functional:

![Finished case](https://cdn.hackclub.com/019e6ac0-514b-7328-a064-7fe474023357/Keyboard.png)
:::
