---
title: "Build your own 3D club village"
description: "In this jam, you'll create your very own virtual sky village with Spline, a web-based 3D modeling software."
type: jam
authors:
  - { name: "linkai101", github: "linkai101" }
source: "https://jams.hackclub.com/jam/3d-club-village"
topics: [Tools]
languages: ["Spline"]
difficulty: beginner
time: "60 minutes"
thumbnail: "https://cdn.hackclub.com/rescue?url=https://cloud-c73eqxeoz-hack-club-bot.vercel.app/00village_thumbnail_50.webp"
slides: "https://www.figma.com/proto/DYnMTevG5DWxHDcVstUzIE/Jam-Presentation---3D-Club-Village?type=design&node-id=1-2&t=F8dabi5Vvsa5m6pz-0&scaling=contain&page-id=0%3A1"
imported: true
---

Imagine a world where you have the power to shape the landscape and design your dream buildings. **Today, we'll dive into the fundamentals of 3D modeling by building our own sky islands and collaborate by merging them into a community sky village.**

Here's an example of what you'll be able to make:
![Individual demo](https://cdn.hackclub.com/rescue?url=https://cloud-b1g9hwiu1-hack-club-bot.vercel.app/0image.png)
[Demo](https://app.spline.design/file/dd7decef-bf50-4ca5-bff5-d76ba64513c4)

And... here's an example of a sky village if you put multiple islands together!
![Group collab demo](https://cdn.hackclub.com/rescue?url=https://cloud-8oi5u7dkg-hack-club-bot.vercel.app/0image.png)
[Demo](https://app.spline.design/file/652cf287-958a-4b01-a818-b6a09868f645)

So without further ado, let's get started!

## Getting started with Spline
1. Head over to [spline.design](https://spline.design) and create an account. Select "New File" to get started.
![Getting started - Step 1](https://cdn.hackclub.com/rescue?url=https://cloud-cmkhxafch-hack-club-bot.vercel.app/1gettingstarted-1.png)

2. Play around with the UI and controls!
![Getting started - Step 2](https://cdn.hackclub.com/rescue?url=https://cloud-cmkhxafch-hack-club-bot.vercel.app/0gettingstarted-2.png)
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

![Creating your island - Step 1A](https://cdn.hackclub.com/rescue?url=https://cloud-3klicbvir-hack-club-bot.vercel.app/9creatingisland-1a.gif)

</div>
<div>

Select (single-click) the square.
Rotate the square flat and change the size to 500x500.
- Rotation: X90
- Size: X500, Y500

</div>

<div>

![Creating your island - Step 1B](https://cdn.hackclub.com/rescue?url=https://cloud-3klicbvir-hack-club-bot.vercel.app/8creatingisland-1b.gif)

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

![Creating your island - Step 2A](https://cdn.hackclub.com/rescue?url=https://cloud-3klicbvir-hack-club-bot.vercel.app/7creatingisland-2a.gif)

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

![Creating your island - Step 2B](https://cdn.hackclub.com/rescue?url=https://cloud-3klicbvir-hack-club-bot.vercel.app/6creatingisland-2b.gif)

</div>
<div>

Select (single-click) the cube. Adjust settings:
- Click “Smooth & Edit”
- Subdivision Modifier > Level: 0

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

**Editing mode** is accessed when double-clicking on an object. This allows you to modify vertices, edges, faces, and more! Getting the hang of it?

</aside>

Double-click the cube.
In the toolbar, select the `Loop Cut (C)` tool. Make a vertical subdivision.
In the toolbar, select the `Vertex (V)` select tool.
- Select the 4 vertices of the top face (shift + drag)
- Drag the vertices down to form an angled roof shape.

</div>

<div>

![Creating your island - Step 2C](https://cdn.hackclub.com/rescue?url=https://cloud-3klicbvir-hack-club-bot.vercel.app/5creatingisland-2c.gif)

</div>
<div>

> Now, let’s make the roof.

Duplicate the cube and drag the copy up.
- `Ctrl`/`⌘`+`D` OR right-click > Duplicate

In the toolbar, select the `Vertex (V)` select tool.

- Arrange the vertices to form a roof.  
Exit (”X”) out and drag the roof down. Repeat the above steps until the roof sits flush on the house.

</div>

<div>

![Creating your island - Step 2D](https://cdn.hackclub.com/rescue?url=https://cloud-3klicbvir-hack-club-bot.vercel.app/4creatingisland-2d.gif)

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

![Creating your island - Step 2E](https://cdn.hackclub.com/rescue?url=https://cloud-3klicbvir-hack-club-bot.vercel.app/3creatingisland-2e.gif)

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

![Creating your island - Step 3A](https://cdn.hackclub.com/rescue?url=https://cloud-3klicbvir-hack-club-bot.vercel.app/2creatingisland-3a.gif)

</div>
<div>

> Our scene desperately needs a makeover. Let’s start with the background!

Click the background to deselect all objects. Adjust scene settings:
- Frame > BG Color: any color you want!

</div>

<div>

![Creating your island - Step 3B](https://cdn.hackclub.com/rescue?url=https://cloud-3klicbvir-hack-club-bot.vercel.app/1creatingisland-3b.gif)

</div>
<div>

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

The **Depth** material type creates a gradient of color along an axis. In "Ramp", you can adjust and add the color stops. Try it out!

</aside>

> Now, let’s make the ground look like grass and dirt.

Select (single-click) the ground. Adjust settings:
- Material > &lt;strike>Color&lt;/strike> Depth
- Type: Linear
- Direction: X0 Y0 Z1

Adjust the start and end positions of the depth layer.
In “Ramp”, select colors for dirt and grass and adjust their positions.

</div>

<div>

![Creating your island - Step 3C](https://cdn.hackclub.com/rescue?url=https://cloud-3klicbvir-hack-club-bot.vercel.app/0creatingisland-3c.gif)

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

![Creating your island - Step 4](https://cdn.hackclub.com/rescue?url=https://cloud-kv6txjh6s-hack-club-bot.vercel.app/4creatingisland-4.png)

</div>
<div>

> You’re on your own for this one. You got this!

In the toolbar, use the `Rectangle (R)` and `Ellipse (O)` tools to draw doors and windows on the house.
Add rounding and color to them as well.
> 💡 **Hint:** To add rounding to specific corners, click the "⛶” icon in Shape > Corner.

</div>

</div>

</details>

<details>
<summary>5. Add trees.</summary>

<div class="jam-grid">

<div>

![Creating your island - Step 5](https://cdn.hackclub.com/rescue?url=https://cloud-kv6txjh6s-hack-club-bot.vercel.app/3creatingisland-5.png)

</div>
<div>

> You’re on your own for this one. You got this!

In the toolbar, add cubes and cylinders with the “+” icon to form trees.
Add rounding and color to them as well. Try using a Depth material for a gradient effect.

</div>

</div>

</details>

<details>
<summary>6. Add shadows influenced by surrounding color.</summary>

<div class="jam-grid">

<div>

![Creating your island - Step 6](https://cdn.hackclub.com/rescue?url=https://cloud-kv6txjh6s-hack-club-bot.vercel.app/2creatingisland-6.gif)

</div>
<div>

> Let’s add a green glow effect coming from the trees!

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

Materials can consist of multiple layers! See how the **Depth** layer adds a green glow to the house illuminating the tree.

</aside>

Select (left-click) the body of the house. In Material:
- Click the “+” icon to add a new layer.
- Select &lt;strike>Color&lt;/strike> Depth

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

![Creating your island - Step 7](https://cdn.hackclub.com/rescue?url=https://cloud-kv6txjh6s-hack-club-bot.vercel.app/1creatingisland-7.gif)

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
Each person will create a single asset from scratch—it could be anything from a funny-looking lawn chair to a giant Among Us crewmate statue! The assets that everyone makes will be available for others to use to customize their islands in the following steps.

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

![Spline's asset library](https://cdn.hackclub.com/rescue?url=https://cloud-kv6txjh6s-hack-club-bot.vercel.app/0splinelibrary.png)

## Build a collaborative sky village by linking islands 🌉
Collaboration is one of the most fun and fulfilling aspects of design and making, and Spline makes it super easy! If you're working with a group or wanna collab with a few friends, let's build a sky village!

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

Note: Spline's free tier currently only has 2 additional editor seats. (file owner + 2 other editors) You could still make it work if everyone sends their islands to the leader(s) who links them together.

</aside>

1. Have the club/group leader create a new file on Spline. Share the file with the rest of the group with editing privileges.
![Linking islands - Step 1](https://cdn.hackclub.com/rescue?url=https://cloud-mn9anfpic-hack-club-bot.vercel.app/0image.png)

2. Copy and paste each island into this master file. Connect them with bridges in the asset library or find your own creative way to link the islands!
![Group collab demo](https://cdn.hackclub.com/rescue?url=https://cloud-8oi5u7dkg-hack-club-bot.vercel.app/0image.png)

## What's next 🔮
3D modeling literally has limitless possibilities. Here are a few:
- Visualize and manipulate 3D models in HTML with [three.js](https://threejs.org/)
- 3D printing and inventing
- Use them in Unity, Unreal Engine, or other 3D game development applications
- Augmented/visual reality (AR/VR)
- Just for fun or for the sake of art—create and showcase a portfolio!

I wonder what you'll build next with 3D! 😁

### Exporting
Often in big projects like making 3D games and websites, 3D modeling is only one side of the story. You'll eventually need to export them into another app, and here's how you do it:

<aside class="jam-comment">
<p class="jam-comment-by">A note from @linkai101</p>

Keep in mind that some export options are only available to the paid tiers. 😐 You should be able to get by though!

</aside>

1. In the toolbar, click on "Export". There will be options on the left-hand side for various file formats to export to.
![Exporting](https://cdn.hackclub.com/rescue?url=https://cloud-ctimzr33x-hack-club-bot.vercel.app/0image.png)

### Jams to do next
> Looking for more 3D jams? I gotchu!

**[Mastering the Matrix: Crafting Your Own Web-based AR App](https://code-jams.hackclub.dev/jam/web-ar)**  
Deploy your 3D models into the metaverse! Learn how to make a web-based AR app in which you can display and manipulate your 3D models from Spline.

**[Crafting Weapons, Shields, and Armor in TinkerCAD](../3d-armory/)**  
TinkerCAD is a great web-based beginner CAD software. Computer-aided design (CAD) is often used for designing 3D models for engineering purposes!
