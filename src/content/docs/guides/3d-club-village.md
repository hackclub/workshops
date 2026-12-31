---
title: "Build your own 3D club village"
description: "Create a virtual sky village with Spline, a web-based 3D modeling tool."
type: jam
authors:
  - { name: "linkai101", github: "linkai101" }
source: "https://jams.hackclub.com/jam/3d-club-village"
topics: ["CAD"]
category: "Things to design"
languages: ["Spline"]
difficulty: beginner
time: "60 minutes"
thumbnail: "https://cdn.hackclub.com/01a28fe6-e2b3-77c5-aa93-8c47584324b3/00village_thumbnail_50.webp"
imported: true
slides: "https://www.figma.com/proto/DYnMTevG5DWxHDcVstUzIE/Jam-Presentation---3D-Club-Village?node-id=1-2&scaling=contain&page-id=0%3A1"
slides_source: "https://www.figma.com/file/DYnMTevG5DWxHDcVstUzIE/Jam-Presentation---3D-Club-Village?node-id=0%3A1"
slides_pdf: "https://cdn.hackclub.com/01a2b69c-9814-75db-adbe-c0ba9afba6b6/jam_presentation_-_3d_club_village__1.pdf"
changed: improved
---

Imagine a world where you have the power to shape the landscape and design your dream buildings. **Today, we'll dive into the fundamentals of 3D modeling by building our own sky islands and collaborate by merging them into a community sky village.**

Here's an example of what you'll be able to make:
![Individual demo](https://cdn.hackclub.com/01a28fe6-9847-7df5-8be9-b2d991821649/0image.png)
[Individual island demo](https://app.spline.design/file/dd7decef-bf50-4ca5-bff5-d76ba64513c4)

And... here's an example of a sky village if you put multiple islands together!
![Group collab demo](https://cdn.hackclub.com/01a28fe6-9bae-78ac-969e-4f286727343a/0image.png)
[Collaborative village demo](https://app.spline.design/file/652cf287-958a-4b01-a818-b6a09868f645)

So without further ado, let's get started!

## Getting started with Spline
1. Head over to [spline.design](https://spline.design) and create an account. Select "New File" to get started.
![Getting started - Step 1](https://cdn.hackclub.com/01a29050-d308-7874-9aac-6ab0c89488b0/1gettingstarted-1.png)

2. Play around with the UI and controls!
![Getting started - Step 2](https://cdn.hackclub.com/01a29050-de05-72aa-9e04-2c0c1ab376ba/0gettingstarted-2.png)
**Toolbar:** Add shapes, select/view modes, and edit tools.
- Press “+” for more tools and objects to add to the scene.
- Press “▷” to access Play mode.  
**Left sidebar:** objects and layers in the scene.  
**Right sidebar:** property panels. Change properties of objects or the scene.

## Important controls 🕹️
<div class="jam-grid">

<div>

**Orbit:** `alt`/`⌥` + `drag`

</div>
<div>

**Zoom:** `scroll`

</div>
<div>

**Pan:** `space` + `drag` OR `scroll wheel drag`

</div>

</div>

## Creating your island 🏝️
Start thinking about what you want on your own island: your dream mansion on a mountaintop, a treehouse in the forest, an amusement park—the sky’s the limit!

> We’re going to start by building a basic house. Afterwards, you can transform it to make it your own!

<details>
<summary>1. Let's start by adding the ground.</summary>

<div class="jam-grid">

<div>

![Creating your island - Step 1A](https://cdn.hackclub.com/01a28fe6-a185-7f0e-ad7d-d79a88288684/9creatingisland-1a.gif)

</div>
<div>

Select the square in the scene. If your scene is empty, use the **Rectangle** tool to draw one. In the right sidebar, rotate it flat and set its dimensions.
- Rotation: X90
- Size: X500, Y500

</div>

<div>

![Creating your island - Step 1B](https://cdn.hackclub.com/01a28fe6-a657-7838-8ccd-ebee3d67181c/8creatingisland-1b.gif)

</div>
<div>

Select (single-click) the square.
Extrude the square by 50 and add some roundness.
- Extrusion: 50
- Corner: 100
- Bevel: 16
- Bevel Sides: 6

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

Keep in mind that you can always change these settings anytime as you add more structures and decorations!

</aside>

</div>

</div>

</details>

<details>
<summary>2. Create the base house model.</summary>

<div class="jam-grid">

<div>

![Creating your island - Step 2A](https://cdn.hackclub.com/01a28fe6-aa05-73f1-9ccd-a225272d2835/7creatingisland-2a.gif)

</div>
<div>

> We’ll start with the body of the house.

Press “+” in the toolbar, then “Cube”. Select the top of the base so it highlights red.
Adjust settings:
- Size: X200, Y200, Z200
- Corner: 0
- Position: X0, Y150, Z0

</div>

<div>

![Creating your island - Step 2B](https://cdn.hackclub.com/01a28fe6-ae47-770b-a585-80ef76cdedf8/6creatingisland-2b.gif)

</div>
<div>

Select the cube and choose [Smooth & Edit](https://docs.spline.design/designing-in-3-d/modeling/3d-modeling-tools) in the Shape panel on the right.
- Subdivision Modifier > Level: 0

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

**Editing mode** is accessed when double-clicking on an object. This allows you to modify vertices, edges, faces, and more! Getting the hang of it?

</aside>

Double-click the cube.
In the toolbar, select the `Loop Cut (C)` tool. Make a vertical subdivision.
In the toolbar, select the `Vertex (V)` select tool.
- Leave the two new top vertices in the middle in place. Select the four original top corners, including the ones at the back.
- Drag those corners down together. The two middle vertices form the high ridge of your roof. Orbit around the cube to check both slopes.

</div>

<div>

![Creating your island - Step 2C](https://cdn.hackclub.com/01a28fe6-b1a7-74de-9271-722b949bbdd9/5creatingisland-2c.gif)

</div>
<div>

> Now, let’s make the roof.

Duplicate the cube and drag the copy up.
- `Ctrl`/`⌘`+`D` OR right-click > Duplicate

In vertex mode, move the bottom vertices of the copy up toward the ridge and the eaves to make a thin roof. Add a loop cut through the bottom face if you need a middle edge to lift. Leave a little thickness between the inner and outer slopes. Exit edit mode, widen the copy slightly to make an overhang and lower it onto the walls.

</div>

<div>

![Creating your island - Step 2D](https://cdn.hackclub.com/01a28fe6-b684-75bc-aded-472fa5d694d0/4creatingisland-2d.gif)

</div>
<div>

> Let’s add some roundness to the roof.

Select (single-click) the roof. Adjust settings:
- Subdivision Modifier > Level: 2
In the toolbar, select the `Loop Cut (C)` tool.
- Add subdivisions throughout to shape the roof.

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

**Subdivisions** act as anchors in the shape for where the edges get rounded. Add and move the subdivisions to see how they affect the rounding!

</aside>

</div>

<div>

![Creating your island - Step 2E](https://cdn.hackclub.com/01a28fe6-bd62-76db-ad57-709f2ab30250/3creatingisland-2e.gif)

</div>
<div>

> Now some roundness for the walls.

Repeat the above steps on the body.

</div>

</div>

</details>

<details>
<summary>3. Add colors!</summary>

<div class="jam-grid">

<div>

![Creating your island - Step 3A](https://cdn.hackclub.com/01a28fe6-c242-7f1a-b34d-243a7e26e191/2creatingisland-3a.gif)

</div>
<div>

> Our scene desperately needs a makeover. Let’s start with the background!

Click the background to deselect all objects. Adjust scene settings:
- Frame > BG Color: any color you want!

</div>

<div>

![Creating your island - Step 3B](https://cdn.hackclub.com/01a28fe6-c5bf-7551-bfb0-4ed7bdaabcf7/1creatingisland-3b.gif)

</div>
<div>

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

The **Depth** material type creates a gradient of color along an axis. In "Ramp", you can adjust and add the color stops. Try it out!

</aside>

> Now, let’s make the ground look like grass and dirt.

Select (single-click) the ground. Adjust settings:
- Material > Depth
- Type: Linear
- Direction: X0 Y0 Z1

Adjust the start and end positions of the depth layer.
In “Ramp”, select colors for dirt and grass and adjust their positions.

</div>

<div>

![Creating your island - Step 3C](https://cdn.hackclub.com/01a28fe6-c95e-75e4-9fdf-cd08ec45e5e3/0creatingisland-3c.gif)

</div>
<div>

Repeat for the walls and the roof. Make it your own!

</div>

</div>

</details>

<details>
<summary>4. Add doors, windows, and doorknobs.</summary>

<div class="jam-grid">

<div>

![Creating your island - Step 4](https://cdn.hackclub.com/01a28fe6-cd52-738a-aa48-ea36e35b249c/4creatingisland-4.png)

</div>
<div>

1. Face the front wall. Choose **Rectangle** and drag from the foot of the wall upward to draw a door. Give it a contrasting colour and a little extrusion so it stands out.
2. Draw a smaller rectangle beside the door for a window. Duplicate it with Ctrl+D or Cmd+D, then drag the copy to the other side. Change their material to a pale blue.
3. Draw a small **Ellipse** on the door near its outer edge. Extrude it slightly for a knob. Orbit the house to make sure the details sit on the wall. If a shape flickers, move it a little farther out.

</div>

</div>

</details>

<details>
<summary>5. Add trees.</summary>

<div class="jam-grid">

<div>

![Creating your island - Step 5](https://cdn.hackclub.com/01a28fe6-cfdb-7961-9a7e-f3579188afde/3creatingisland-5.png)

</div>
<div>

1. Add a **Cylinder** on a patch of ground beside the house. Make it narrow and tall, colour it brown, and move its base onto the ground. That’s the trunk.
2. Add a **Cube** above it. Make the cube wider than the trunk, round the corners, and turn it green. Check from the front and the side that the trunk meets the leaves.
3. Select both shapes, duplicate them and move the copy across the island. Vary the height or the shade of green for a second tree.

</div>

</div>

</details>

<details>
<summary>6. Add shadows influenced by surrounding color.</summary>

<div class="jam-grid">

<div>

![Creating your island - Step 6](https://cdn.hackclub.com/01a28fe6-d365-74bd-8efa-a4c2fd316e4a/2creatingisland-6.gif)

</div>
<div>

> Let’s add a green glow effect coming from the trees!

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

Materials can consist of multiple layers! See how the **Depth** layer adds a green glow to the house illuminating the tree.

</aside>

Select (left-click) the body of the house. In Material:
- Click the “+” icon to add a new layer.
- Select Depth

Drag the origin of the layer to the tree and adjust the end position.
- In “Ramp”, set the left slider to the tree color and the right slider to white.
- Click the icon in “Depth” that looks like two overlapping circles, and select “Multiply”

> Repeat this for the other tree.

</div>

</div>

</details>

<details>
<summary>7. Build a stone path to the door.</summary>

<div class="jam-grid">

<div>

![Creating your island - Step 7](https://cdn.hackclub.com/01a28fe6-d737-7580-a764-72f9780dbd0d/1creatingisland-7.gif)

</div>
<div>

> Let’s build a stone path toward the door!

In the toolbar, select the `Vector` tool. Draw the vertices to form a stone step. Adjust settings:
- Corner: 8
- Extrusion: 2
- Position: Y50
- Bevel: 1
- Material > Color: any color you want!
> Repeat this for the rest of the stones in the path.

</div>

</div>

</details>

## Optional activity: making assets! 📦
If you're working in a group and have extra time, this could be really fun to spice up the collaboration: making custom assets to use in each of your islands!
### The Task
Each person will create a single asset from scratch—it could be anything from a funny-looking lawn chair to a giant mushroom sculpture! The assets that everyone makes will be available for others to use to customize their islands in the following steps.

## Customizing your island 🎀
Now you know the basics of Spline, **it's time to start making the island your own**. Transform this basic house into your dream mansion, expand your island with more structures, or start from scratch to build something unique!

> Here are some ideas for what to make:
> - A park
> - A town in the wild west
> - Your dream house or resort
> - A space station
> - Recreate a building from your favorite movie or video game
> - Your school/the building you’re currently in

### Spline’s asset library
Spline has a ***huge*** library of 3D models and scenes for you to use in your project! Sprinkle little details into your island or add full building prefabs to form towns and parks.

![Spline's asset library](https://cdn.hackclub.com/01a28fe6-db05-78e4-9a5a-14a1d615952f/0splinelibrary.png)

## Build a collaborative sky village by linking islands 🌉
Collaboration is one of the most fun and fulfilling aspects of design and making, and Spline makes it super easy! If you're working with a group or wanna collab with a few friends, let's build a sky village!

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

If your group runs out of editor seats, have one person collect the islands in a single file while everyone else suggests where the bridges should go.

</aside>

1. Create a new file on Spline. Share it with the rest of the group with editing privileges.
![Linking islands - Step 1](https://cdn.hackclub.com/01a28fe6-dd85-7000-8bec-8b3e35d18e40/0image.png)

2. Copy and paste each island into this master file. Connect them with bridges in the asset library or find your own creative way to link the islands!
![Group collab demo](https://cdn.hackclub.com/01a28fe6-9bae-78ac-969e-4f286727343a/0image.png)

## What's next 🔮
3D modeling literally has limitless possibilities. Here are a few:
- Visualize and manipulate 3D models in HTML with [three.js](https://threejs.org/)
- 3D printing and inventing
- Use them in Unity, Unreal Engine, or other 3D game development applications
- Augmented/virtual reality (AR/VR)
- Just for fun or for the sake of art—create and showcase a portfolio!

I wonder what you'll build next with 3D! 😁

### Exporting
Often in big projects like making 3D games and websites, 3D modeling is only one side of the story. You'll eventually need to export them into another app, and here's how you do it:

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

Keep in mind that some export options are only available to the paid tiers. 😐 You should be able to get by though!

</aside>

1. In the toolbar, click on "Export". There will be options on the left-hand side for various file formats to export to.
![Exporting](https://cdn.hackclub.com/01a28fe6-e05d-723d-b499-40bd57a181e9/0image.png)

### Another project to try

[Model a fantasy sword in Tinkercad](/guides/3d-armory/) by combining and subtracting simple 3D shapes.
