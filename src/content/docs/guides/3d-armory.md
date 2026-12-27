---
title: "Forge of Legends: Crafting Weapons, Shields, and Armor in TinkerCAD"
description: "In this Jam, you'll be creating an awesome sword (or other item) in TinkerCAD. You will learn valuable skills around not only how to 3D model the sword example but also generally the ways designers think of their objects. Building something tangible while learning important concepts - two birds with one stone!"
type: batch
authors:
  - { name: "thesuperRL" }
source: "https://jams.hackclub.com/batch/3d-armory"
topics: [CAD]
category: "Learn CAD"
languages: ["CAD"]
difficulty: intermediate
time: "1-2 hours"
thumbnail: "https://cdn.hackclub.com/01a28fe6-959e-7a3d-90ae-15aae36dfce2/0000image__4___1__50.webp"
imported: true
parts:
  - part: 1
    slides: "https://www.figma.com/proto/382ID03pU0oFQhYQRHc86V/Forge-of-Legends-Part-1-Presentation?node-id=1-3&scaling=contain&page-id=0%3A1"
    slides_source: "https://www.figma.com/file/382ID03pU0oFQhYQRHc86V/Forge-of-Legends-Part-1-Presentation?node-id=0-1"
    slides_pdf: "https://cdn.hackclub.com/019c5a6a-c142-7228-bfd2-000c53779bfe/forge_of_legends_part_1_presentation__2_.pdf"
    notes: "https://docs.google.com/document/d/1MsnPHKdCjI5Qz-b-30BlTOcyaVMjJLMo8Am--FTmLgA/edit"
  - part: 2
    slides: "https://www.figma.com/proto/tjUONBV4t7nCGpdYqXHfe0/Forge-of-Legends-Part-2-Presentation?node-id=2-14&scaling=contain&page-id=0%3A1"
    slides_source: "https://www.figma.com/file/tjUONBV4t7nCGpdYqXHfe0/Forge-of-Legends-Part-2-Presentation?node-id=0%3A1"
    slides_pdf: "https://cdn.hackclub.com/019c5a6b-d426-77a8-a23f-de566ea898d5/forge_of_legends_part_2_presentation__1_.pdf"
    notes: "https://docs.google.com/document/d/1MsnPHKdCjI5Qz-b-30BlTOcyaVMjJLMo8Am--FTmLgA/edit"
---



## Part 1: Preparing Your Forge and Forging the Blade

![Fire](https://cdn.hackclub.com/01a28fe5-dc50-71cc-80ca-92530da99b00/0image.png)

(3D Modeled fire credits to Thiên Huỳnh Quốc)

*(A sample completed sword blade, made with no details so you can customize it all!)*

### **Outline:**

1. **An Introduction to Smithing** *(what is CAD?)*
2. **Enter The Virtual Forge** *(setting up TinkerCAD in your browser)*
3. **Navigating Your Workshop** *(using the TinkerCAD dashboard)*
4. **Learning the Ways of the Craft** *(Navigating the Tools)*
5. **The World of Magic** *(using TinkerCAD shortcuts)*
6. **Forging by Parts** *(learning to use the shapes sidebar)*
7. **The Body of the Blade** *(creating the long part of the blade)*
8. **Forging the Blade (but actually this time)** *(making the bone of your sword)*
9. **Sharpening the Tip** *(creating the top of the blade)*
10. **(Optional) A Guide to the Elements** *(3D filetype guide)*

#### A Handout

<a href="https://docs.google.com/document/d/1MsnPHKdCjI5Qz-b-30BlTOcyaVMjJLMo8Am--FTmLgA/edit"> Here </a>'s a one-page handout that includes a lot of the most important functions that you'll need to remember, and also includes all of the really helpful keyboard shortcuts! Make sure you at least take a look at it! It will be very helpful later!

### An Introduction to Smithing: So what's CAD, and why CAD?

(TLDR at the bottom because I know this is kinda long)

##### What is CAD?

CAD (Computer Aided Design) is the use of computers to help design (wow never would have guessed). 

More specifically, it's software that replaces normal tools like pencil and paper. Instead of being forced to draw thousands of technical drawings using tools like rulers and compasses, and even then being slightly imprecise, a CAD software cuts that all out because its lines are always straight, and it can simulate things like rotations, interactions between parts, or even the physics of systems. For instance, if the design was for a house, the architect and simulate and find stress on different portions of the house, and reinforce the parts that need strength. 

CAD can be split into two major types: 2D CAD and 3D CAD.

###### 2D CAD

![A 2D CAD Floor Plan](https://cdn.hackclub.com/01a28fe5-df0a-711d-ae84-974dee14ece2/0image.png)

(Barki, Hichem & Fadli, Fodil & Shaat, Ahmed & Boguslawski, Pawel & Mahdjoubi, Lamine. (2015). BIM Models Generation From 2D CAD Drawings And 3D Scans: An Analysis Of Challenges And Opportunities For AEC Practitioners. 10.2495/BIM150311.)

2D CAD programs usually are used for simpler things like fashion, floor plans, and application layouts. These are usually used for either very simple things or digital things that do not need to be made into 3D. It's not much different from blueprints, if they are used for 3D things. The image above is a particularly complicated floor plan, made with 2D CAD.

###### 3D CAD

![3D CAD Manufacturing Part](https://cdn.hackclub.com/01a28fe5-e1e1-71de-a63a-54f33ae2f4fb/0image.png)

(Osborne, Angela, 6-21-2022, "Autodesk Fusion 360 Unifies Design, Manufacturing Process," Production Machining, https://www.productionmachining.com/products/autodesk-fusion-360-unifies-design-manufacturing-process)

3D CAD, on the other hand, is used far more widely. For instance, it can be used to replace blueprints. Instead of being forced to draw blueprints of every perspective, you can just look around in the simulated world of 3D CAD. The above is an application in engineering.

###### CAD in Industry

![Some Industry Uses](https://cdn.hackclub.com/01a28fe5-e4e2-7bc6-81c3-2d08847205ae/0image.png)

(Michael Gigante, 7-15-2020, "Computer-Aided Design (CAD): State of Category," G2, https://www.g2.com/articles/computer-aided-design-cad-state-of-category)
^ Provides a lot of cool insights about uses of CAD in the Market today

These are some of CAD's applications to Industry. Learning this can open up whole new career paths to you! Even in other industries, CAD can help you visualize things.

###### What will I learn?

Beyond just skills with CAD design, it also provides many useful exercises to the brain. It encourages you to see many items not as base items, but as a combination (or a difference) of many different shapes. It can also help develop your visualization skills. 

3D CAD (think of it like a really advanced weapon blueprint planner) is what we will be using to make the swords! TinkerCAD has multiple applications, but its first (and most common) use is in 3D modeling, with basic shapes.

***TL; DR***: CAD (Computer Aided Design) is using computers to help in designing things, that are either 2D (flat) like clothes or 3D (not flat) like buildings or robots. It's got a lot of uses in industry and design. In this jam, you will learn how to make simple items like swords in TinkerCAD, an online CAD software.

With that out of the way (and you hopefully more and more interested in CAD Design), let's hop in!

### Enter the Virtual Forge

The best option for online CAD is TinkerCAD, a free website CAD made by Autodesk, a big CAD company.

#### But Before you enter...

Prepare a mouse. TinkerCAD (and most other 3D Modeling programs) are **wayyyy** easier to use with a mouse, although it is still usable with a trackpad. To prove this point (and totally not because I'm too lazy to get my mouse,) I will make this tutorial example using my trackpad. 

Personally, I wouldn't subject anyone to the hell of trackpad CAD, especially in more advanced programs.

#### Create an Account

Head over to the [TinkerCAD Website](https://www.tinkercad.com/) and create an account

<details>
<summary>What is TinkerCAD?</summary>


TinkerCAD is a web-based computer aided design (CAD) software, developed by Autodesk (who makes many other CAD softwares). In simple terms, TinkerCAD lets you model in your browser, and import/export models easily. It even lets you turn a model into a Minecraft or Lego build. With the ease of its use, it has become the small beginner's workshop to all the big, magnificent forges.

PROS:

- Web-based free software
    
- Very easy to learn, and for that reason is seen as the entryway to CAD
    
- The one of the only 3D modeling softwares that can function fine without a mouse (of course it’s still better with one)

CONS:
- Functionality is really basic. Hard to model advanced things


</details>

<details>
<summary>If you're unable to use TinkerCAD</summary>


Blender and Fusion 360 are valid alternatives, though both are far harder to use.

Fusion 360 requires a pretty expensive membership. Check with your school, since some private institutions may have Autodesk access for students. It's also worth a try to register <a href="https://www.autodesk.com/education/students">here</a>.

Blender, on the other hand, is free and open source, though it does require a download. It regularly gets updates and improvements to both UI and functionality, and it's a bit easier to use than Fusion. It does offer a LOT of different functions, most of which people rarely use. You can download it <a href="https://www.blender.org/"> here </a>.


</details>

<details>
<summary>Looking for CAD communities you can join?</summary>


I found many very interesting communities on discord. All of them are filled with CAD designers ranging in all levels of knowledge. 

<a href="https://discord.gg/blender"> Blender Community </a>

<a href="https://discord.gg/YcX3hUq9kv"> 3D Modeling </a>

<a href="https://discord.gg/3dprinters"> 3D Printing </a>


</details>

### Navigating Your Workshop

Welcome to your TinkerCAD Dashboard! 

![TinkerCAD Home](https://cdn.hackclub.com/01a28fe5-e7ac-74ad-ba24-bd0cf169676d/0image.png)

On the left is your profile. Everything here is self explanatory, and Collections is equivalent to folders (or I guess something like an armory to store collections of items). 

At the middle-top of the screen you can find many different things. From left to right, they are:

- Tinker: Make a new design
- Gallery: Browse great things others made
- Projects: Tutorials to make projects
- Classrooms: Set up a Google Classroom-esque system
- Resources: Many helpful resources

If you scroll down a bit, you can find the three types of things that TinkerCAD currently allows you to make. 

![Scrolled Down](https://cdn.hackclub.com/01a28fe5-ebb8-72ec-a52a-d82560f76ae2/0image.png)

We'll start with the first one, a 3D design. Create a new one, and let's hop in!

### Learning the Ways of the Craft

![BP](https://cdn.hackclub.com/01a28fe5-eea6-74b1-8101-ca130059363d/0image.png)

Woah...

Let's break it down into different portions. 

#### Top Left: Magical Duplication

Did you expect this forge to be realistic, and accurate to the Middle Ages?

NO! Like many fantasy worlds, we have ***MAGIC*** to speed up your forging process!

![Magic](https://cdn.hackclub.com/01a28fe5-f182-751d-880d-712fdece0fef/0image.png)

These are your magical tools that do the basic functions for you.

The logo just teleports you back to your dashboard.

The menu button teleports your projects in front of you for quick access.

The random text is a name, which TinkerCAD will randomly generate every time. It's usually just some gibberish, and you should usually rename what the file to what this project is. Just click on it to rename.

... Hey, you can rename this file later. Learn the basics first. 

The little buttons are greyed out because you haven't made anything yet. From left to right, they are:

Copy, Paste, Duplicate, Delete, Undo, and Redo.

If you're an experienced magic user, you can always just use the spells:
Ctrl C, Ctrl V, Ctrl D, Delete/Backspace, Ctrl Z, Ctrl Y

If you're using the spellbook Mac Book, just use Cmd instead.

#### Top Right: Magic Simulations

![Sims](https://cdn.hackclub.com/01a28fe5-f554-762e-9f4c-574e11b21773/0image.png)

From left to right, they are:

Normal Buildplate (where you are right now)
Physics Simulation (throw things at your projects and knock them around)
Minecraft Simulation (shows you how to build items in Minecraft)
Lego Simulation (shows you how to build items in Lego)
Invite Collaborators 

#### Just Below That: Taking it out of the Forge

![Exporting](https://cdn.hackclub.com/01a28fe5-f7ca-7d54-bd45-7e3a5b7fc313/0image.png)

First, the blue buttons below let you create workplanes, rulers, and notes. 

The buttons above bring up new panels where you can import and export your models. Read the guide about filetypes at the bottom for more information about those.

Below this is the gallery of shapes, and to the right are additional tools. We will go over both of those in Part 1.

#### The Workplane: Your Anvil

![Workplane](https://cdn.hackclub.com/01a28fe5-fab4-71d2-9431-3c8cecac781b/0image.png)

Finally we get to the biggest thing on the screen. This is where all of your items are going to go. 

The top cube thing is the viewing cube. Drag that around or use right click drag to change the angle at which you view your weapon. Next, from top to bottom is Home, Full screen, Zoom in, Zoom out, View change.


And with that we are done! Worried you will forget something? Just hover over anything to read the tooltip!


### The World of Magic

Did you think moving your cursor all the way to a button to click it took way too long? Don't worry! The person who made your forge (TinkerCAD's developers) left you a handy list of all the spells (shortcuts) that people use!

(Team Tinkercad, 06-25-2019, "Keyboard Shortcuts for the 3D Editor," https://www.tinkercad.com/blog/keyboard-shortcuts-for-the-3d-editor)

This should also be in your Handouts page!

### Forging by Parts:

TinkerCAD's assistants already made the base materials for our sword, so that you (the master blacksmith) won't need to concern yourself with the basics.

Remember the shapes panel to the very right? Now we are going to introduce that. 

![Sidebar](https://cdn.hackclub.com/01a28fe5-fea3-7301-b4fa-784ba776f9f0/0image.png)

This side panel shows you all the shapes for your project. These basic shapes let you create the basic parts of your model from common polyhedrons, and there are many shapes that others have made already, which you can find by expanding the drop-down bar and clicking on another collection.

Alright, now let's place a cube into the workspace. Drag the red cube onto the workplane (or just click twice). A small menu should pop up: 

![ObjMenu](https://cdn.hackclub.com/01a28fe6-031b-7fe9-912f-f1f603f8d2ce/0image.png)

These are the shape's **Attributes**. Each shape has its own unique attributes, but generally all shapes have at least one. 

For a cube, the first one indicates the radius of the circle if you wished to round it. The second one is largely specific to round shapes, and just indicates how smooth you want it to be, with more steps being more smooth, while the last 3 are self-explanatory.

If you are ever confused about attributes, just experiment with it!

We will address what Solid and Hole means in part 2! We will explore that in part 2!

### The Body of the Blade

As a 3D Modeler (or Blacksmith, however you prefer to call yourself), you need to practice the skill of generalizing an object into its basic, regular polyhedron pieces. Or in other words, you have to break an object up into its basic shapes (if you are an artist, it's like breaking an animal's leg into quadrilaterals for easier drawing).

![bird](https://cdn.hackclub.com/01a28fe6-05c9-7658-8354-6fc78cb372ec/0image.png)

(Administrator, 12-6-2020, "Week Starting 7th December," Space Aylesbury, https://www.spaceaylesbury.org/week-starting-7th-december-breaking-down-a-drawing-into-shapes-part-1/)

We will practice this on the blade. Let's look at how a sword's blade usually looks (along with my terrible drawing).

![Sword Breakdown](https://cdn.hackclub.com/01a28fe6-08a4-7b25-b04e-73aa37476284/0screenshot_2023-08-03_at_1.54.34_pm.png)

(Militarysurplusworld.Com Based On Idosell, n.d., "Ferrum sword -Magnum," militarysurplusworld)

Looks like a long, almost rectangular shape, with a triangle attached to the end. 

And let's also look at the cross-section. 

![Blade Cross Sections](https://cdn.hackclub.com/01a28fe6-0cf3-7e24-a157-8a83eff4d616/0image.png)

(Starr Z. Davies, n.d., "Wednesday Warriors," starrzdavies.com)

Let's just use a simple diamond shape right now. It looks like, well, a diamond. 

So (QUIZ TIME!!!) what kind of 3D shape do we need for the long, straight part of the blade? (Also, it's really hard to describe what I'm talking about. Let's just call the long, straight part of the blade the "stem" for now.)

<details>
<summary>QUIZ QUESTION 1</summary>


We need a Rhombus/Diamond prism shape! 10 (virtual) blacksmith points if you were right!


</details>

Great! That about the top, pointy part?

<details>
<summary>QUIZ QUESTION 2</summary>


We need a Rhombus/Diamond pyramid shape! 10 more (virtual) blacksmith points if you were right!


</details>

Now that we have that, all we need is to actually make it.

### Forging the Blade (but actually this time)

**If at any point in this section you get confused, there are demo videos in the slides up top!**

Now we will make the bone of your sword.

You may have realized that, although we figured out we needed a rhombus, TinkerCAD doesn't actually have rhombus as a base shape. How do we make it then? 

Let me tell you the ways of the 3D Modeling Blacksmith. There's 3 ways to make any shape:

- Combine a few shapes (Addition)
- Subtract shapes from each other (Subtraction)
- Deform another shape to make what you want (Modification)

Let's take a look at the sidebar again, and cross out everything that doesn't look even remotely workable. We need sharp edges, right? We can cross out all the rounded shapes.

![Crossed out bad options](https://cdn.hackclub.com/01a28fe6-0fa2-7284-8a67-90657f6fb1a3/0image.png)

Let's go through our options and try each one. First is addition. We know that we want a rhombus shape, and a rhombus is basically just two triangles. The green triangular prism seems up to the job. Let's drag it onto the workplane.

Oh right, let me tell you the basic controls. Click to select, Hold right click and drag to change perspective, and scroll to zoom. Press shift while dragging with right click to slide your perspective. If you want to return to a cardinal direction, just click a face, edge, or vertex of the little cube at the top left.

![Selecting a Shape](https://cdn.hackclub.com/01a28fe6-12a6-7d90-9a1b-e36d729b9955/0image.png)

The blue highlight shows what you are clicking, the white squares at the bottom allow you to modify the length and width when you drag it, and the black dots only change one dimension if you want to (for instance) lock the width and only modify the length. The top white dot also lets you only modify the height.

You can drag a shape to move it around, drag the top black arrow to move it up, and press the key "d" to drop any floating shape down (or up) to the workplane.

The three arrow things indicate rotations. We will be using that now.

We want to rotate this so it stands upright. Click and hole on the little rotation button you see on the top right (you may want to change perspectives, since if you are just looking at the front you won't see it)

![Rotation Ring](https://cdn.hackclub.com/01a28fe6-1596-7408-bae3-0e110da4ce99/0image.png)

Now a ring will pop up. Drag it around the ring, but hold it over the bigger inside ticks instead of the smaller outside ticks. Doing this makes your shape snap to 45 degree increments instead of making it less precise.

![Rotated](https://cdn.hackclub.com/01a28fe6-1a30-7cd6-9ebf-37bc7c0cfd50/0image.png)

Great! It's upright! We'll need another prism, so just go ahead and make another one, but rotate it the other way. You can also drag the shape to move it around

Now let's align and merge.

![Two aligned](https://cdn.hackclub.com/01a28fe6-1f7a-76f6-8c9d-ba0602dfb66f/0image.png)

Move it until it's roughly touching. The line between them will be very thin.

![Two Touching](https://cdn.hackclub.com/01a28fe6-22f4-745f-8f21-e70b899c0e52/0image.png)

Next, hold shift and select both shapes. Look to the top right, the group symbol should light up.

![Group Button](https://cdn.hackclub.com/01a28fe6-2611-7bfa-848a-899ade61ea71/0image.png)

![Selected](https://cdn.hackclub.com/01a28fe6-289d-7f9f-9e3c-08f5b0e4c357/0image.png)

Click it and after a while, the line between should dissapear. You've grouped a shape! 

![Merged](https://cdn.hackclub.com/01a28fe6-2b88-741b-889e-c8a8567f40cd/0image.png)

Now just stretch it a bit with the little black dot at the bottom.

![Selected Bottom Dot](https://cdn.hackclub.com/01a28fe6-30c7-72f6-b617-c9ef3953b251/0image.png)

The number indicates now long in millimeters it is. Click and type into it to indicate a length if you would like, or just drag the black dot that should have just turned red. 

![Stretched](https://cdn.hackclub.com/01a28fe6-3524-7315-868e-64f70e68665b/0image.png)

Great! That's one way of forging the stem. The other way, using the modification technique, will be left as an exercise to the reader (always wanted to say that)

<details>
<summary>Hint</summary>


It uses the red cube!

<details>
<summary>Hint 2</summary>


What if we rotated it 45 degrees?


</details>


</details>

Now, just drag the top white dot upwards, and you now have a long blade! For now though, since we need a tip, let's keep it the same length.

### Sharpening the Tip

Remember the dimensions of the bottom? Just click on a white dot to check.

![Check Dimensions](https://cdn.hackclub.com/01a28fe6-38d6-7ea9-bd84-6d67ebd986b3/0image.png)

20 mm by 50 mm. Let's now make the tip. Let's also go a bit faster now that you've learn the basics. 

Drag a yellow pyramid onto the plane, and rotate it 45 degrees to align with the blade. 

Edit its dimensions to match with the base. 

![Sword Tip](https://cdn.hackclub.com/01a28fe6-3b65-75fd-94e3-32c00110de95/0image.png)

Let's use a neat little tool called align. select both shapes with shift, now click this new button on the top right.

![Align Button](https://cdn.hackclub.com/01a28fe6-3ddd-7aee-89b3-f3ec9b04167b/1image.png)

Black dots should pop up. Each one aligns the shapes in a different dimension. We are interested in the ones in the middle of the base. 

![Align Dots](https://cdn.hackclub.com/01a28fe6-406a-76ab-b4e2-141a04d72256/0image.png)

You should get this. 

![Inside](https://cdn.hackclub.com/01a28fe6-42c1-75cb-8b15-e9283e99ee54/1image.png)

Press "d" to situate it on the workplane, and drag the pyramid up using the arrow until it aligns with the base, much like we did earlier with the two green triangles.

![Aligned Vertically](https://cdn.hackclub.com/01a28fe6-458f-78ca-83d4-1cfe175f8b37/2image.png)

Group them together, and you have a short blade!

![Short Blade](https://cdn.hackclub.com/01a28fe6-4946-7cef-833a-cfe13ad28f48/3image.png)

Don't worry if it changed entirely to yellow or green, TinkerCAD assigns colors based on its parts to the grouped whole. just click on it, and then this in the sidebar to change color if you would like. 

![Item Color](https://cdn.hackclub.com/01a28fe6-4cdd-719d-abee-30e49ecc70e4/4image.png)

To lengthen the blade, let's drag the top white dot upwards, but not before zooming out first so we have more space. 

![Top Dot Drag](https://cdn.hackclub.com/01a28fe6-4fdd-76ce-9673-2d9d25f5581b/5image.png)

Feel free to click this button and ungroup to resize the stem and tip individually. 

![Ungroup](https://cdn.hackclub.com/01a28fe6-53f5-7bab-b4b9-c7b7044aeefb/6image.png)

Great! You now have a blade of the legends!!!

![End Blade](https://cdn.hackclub.com/01a28fe6-5646-78d5-a06f-4526772c6d86/7image.png)





### (Optional) A Guide to the Elements

**You should read this section if you have a 3D Printer, or if you plan to bring your creation to the real world in some way!**

There are many different elements (or as most people call it, filetypes) you can use to create your projects.

#### 3D Filetypes

**.obj** files are supported by a lot of 3D printers and programs. In addition to shape, it stores color, texture, and material information. The downside is that obj files do not track the size, making precise projects hard.

**.stl** files are the most common types used for 3D programs. Most 3D printers also support it. Generally, default to using this file. However, it still does not track size.

Although TinkerCAD does not export into **.3mf** files, it's also very common and is arguably the best filetype. The reason is simple: it tracks size. 

#### 2D Filetypes

**.svg** files store a 2D pattern as vectors, which tells machines like computers how to render it, and machines like Laser Cutters and CNC machines how to cut it from wood or metal.



### Summary and Next Up:

Thanks for choosing this Jam and for choosing the wonderful world of 3D modeling! With these skills, you can soon interact with your software in the real world!

Today, you learned how to Navigate TinkerCAD, Use its tools, and Think like a CAD designer!

On the next episode/step we will finish the sword by creating the hilt!

See you next time!

## Part 2: Crafting Weapons, Shields, and Armor in TinkerCAD

![Excalibur?](https://cdn.hackclub.com/01a28fe6-5918-7fff-9441-102a4dfc17f8/0image.png)

*(Mountains and crystal models from TinkerCAD's Library)*

![woscenery](https://cdn.hackclub.com/01a28fe6-5bab-778c-8618-8b00417cded9/1image.png)

*(and now without scenery)*

*(The finished example sword. It's always possible to make more decorations!)*

After you have already learned the ways to use TinkerCAD from the last part, this is just going to move much faster and utilize the things you know.

And for ease of communication, from now on I will just call the longer non-height measurement of whatever shape as the length, and the shorter non-height measurement as the width. 

I'm also going to stop giving you rigid length measurements, to force you to be creative and find lengths and proportions you like.

Remember to use the handout from last time!

###  **Outline:**

1. **Deconstructing the Hilt** *(planning how to model the hilt)*
2. **Fusing the Pieces** *(finally putting everything together)*
3. **Armory of Legends** *(sharing your sword with your peers!)*

### Deconstructing the Hilt

Let's do a similar process with 

![Wikipedia Image of Sword Parts](https://cdn.hackclub.com/01a28fe6-5ed4-7cbc-9088-8e3ccf26a715/2image.png)

When you are modeling (like when you are programming), it's always helpful to break big items into smaller parts. Modeling individual pieces and grouping them together is always easier than trying to do the whole thing. 

As such, let's break the hilt itself into the three key parts: the cross-guard, grip, and pommel.

Again, we have videos in the slides up top to guide you if you want to see how to make a basic hilt. But don't stick to the tutorial! We encourage putting as much creativity as you can muster into this project!

Here's some good resources to look at various hilts and gain inspiration!
http://myarmoury.com/feature_hilts.html 
https://swordencyclopedia.com/sword-hilt/
https://www.metmuseum.org/art/collection/search?showOnly=highlights&sortOrder=asc&sortBy=Relevance&department=4&material=Arms

#### Cross Guard

Let's take a look at a real one

![Cross Guard Sample Image](https://web.archive.org/web/20230620081449id_/https://swordencyclopedia.com/wp-content/uploads/2023/06/Crossguard-Sword-Title-1024x640.jpg)

(David Mickov, 6-7-2023, "The Different Crossguard Sword Types and Styles From Europe • Sword Encyclopedia," Sword Encyclopedia, https://swordencyclopedia.com/crossguard-sword/)

It looks already quite simple, but we can make it simpler. It's basically the same as the blade (a diamond prism shape) but stretched way wider and being shorter.

![Hilt Base](https://cdn.hackclub.com/01a28fe6-6188-7261-ab85-c05072c4b2c9/0image.png)

If you wanted a straight handguard, we are done. But we can do better than that. 

A problem with TinkerCAD is that it's hard to curve objects that aren't already curved. However, remember that we have a lot of shapes that we can work with, and remember the three key ways we can make a weird shape:

- Combine a few shapes (Addition)
- Subtract shapes from each other (Subtraction)
- Deform another shape to make what you want (Modification)

In this case, let's try subtraction since it's hard to add a curve or do anything with deforming shapes in TinkerCAD. 

Let's grab a cylinder and rotate it 90 degrees. Stretch it out lengthwise and decrease its height to make its curve more gradual. 

![Cylinder Modifying](https://cdn.hackclub.com/01a28fe6-641f-7db7-add7-2b322ff5a8b3/1image.png)

Let's duplicate it (either by using Ctrl C and Ctrl V, or just Ctrl D). Move it so that they are barely touching, and use our old friend the align tool to, well, align them. 

![Align](https://cdn.hackclub.com/01a28fe6-6729-72ec-b681-b068ae82da58/2image.png)

Notice how I will only click the red dot (align width-wise) and not the middle dot on the long side, since that will just make them overlap. We get this:

![Cyl2](https://cdn.hackclub.com/01a28fe6-69a3-7360-bf3b-b241b4224714/3image.png)

Group them, and align them with the red hilt body. You can make a few adjustments to the height and length of the cylinder abomination, and make sure to move it up a bit since we want to cut the top, not the bottom of the red shape.

![Example](https://cdn.hackclub.com/01a28fe6-6c46-74ca-88ff-a6099262fe84/4image.png)

Now we address what you see here: Holes. 

![Holes](https://cdn.hackclub.com/01a28fe6-713a-7994-8a02-33b3d0dd6921/5image.png)

You're probably wondering how we can do subtraction, if so far all I showed you is combining two shapes into one. To that I say, we use **holes**. 

Grouping a hole with a solid cuts holes in it. Let's make the orange shape a hole, and then use the group tool on it and the red shape. 

Before the grouping:
![pregroup](https://cdn.hackclub.com/01a28fe6-74e9-76f4-b744-5416b6ba9f62/6image.png)

After the grouping:
![postgroup](https://cdn.hackclub.com/01a28fe6-772f-745b-a6e8-099f26d26e45/7image.png)

A small tip with holes: remember that you can use an object you've already cut shapes out of as another hole! 



##### Optional Challenge with this tip in mind

With this technique I made the bottom curve as well. Try to figure out how I did that as a challenge, or simply move on if you'd like. 

![chal](https://cdn.hackclub.com/01a28fe6-7995-7b65-af20-7af3bac6aba0/8image.png)

Great! You've made it past the most difficult part! You can stay here to decorate more, but for our purposes (whether you did the challenge or not) this hilt is more than enough. Now let's move on. 

#### Grip

This is much easier. All we need is a cylinder that shrinks as you get higher. If you want to be technical about it, this is called a frustum, or in our case a cone frustum.

... Oh wait that isn't a pre-made shape? Let's make it then!

If you search up frustum you will probably see diagrams like this:

![Cone Frustum](https://cdn.hackclub.com/01a28fe6-7d82-7366-a5c8-b3464ece7996/0image.png)

Hey, isn't that just a cone but with the tip cut out? We can do that with holes!

Since you already know how to use holes (and are probably tired with my rambling), I'm not going to elaborate much. I'll just show pictures.

![frust1](https://cdn.hackclub.com/01a28fe6-7fc4-7619-b207-c24977007acf/1image.png)

![f2](https://cdn.hackclub.com/01a28fe6-8204-7f90-8c3a-143646b188ed/2image.png)

Easy right? Shapes like this gets easier and easier to identify as you model more and more.

#### Pommel

The pommel is probably the most flexible bit of the sword. As such, I highly suggest you come up with your original idea.

I'm just going to show some pictures of me making an easy cylinder pommel if you run out of cool ideas. 

This simple cylinder pommel is just making each part separately, aligning and fusing. The tutorial video in the slides gives an even easier example that doesn't even include the center sphere.

![c1](https://cdn.hackclub.com/01a28fe6-84cb-7cb7-9961-0617bcb61691/0image.png)

![c2](https://cdn.hackclub.com/01a28fe6-876e-7ad5-9b07-613a38abc297/1image.png)

![c3](https://cdn.hackclub.com/01a28fe6-8bc5-70c9-b7ab-8143b69d75b8/2image.png)


### Fusing the Pieces

Let's look at our inventory.

![Inventory](https://cdn.hackclub.com/01a28fe6-8eff-7dac-9890-efea39f4809d/0image.png)

(I just made all of them a bit smaller because TinkerCAD was yelling at me about a size limit... oops)

A video of the fusing process is within the slides again, but this is basically just repeating what you did countless times before in order to put pieces together.

After some resizing and combination, we are (FINALLY) done!

![End product](https://cdn.hackclub.com/01a28fe6-9398-78b0-bcd2-ab081f368f6c/1image.png)

(You can recolor parts by ungrouping it, then recoloring each piece by selecting it, clicking the "solid" button, and pressing a different color.)

Fit for a king!

### Armory of Legends

Now, let's go ahead and show your swords to your peers! 

Marvel at the creativity and skills of both yourself and those around you!

You can even think of unique powers for your swords, and write them into Dungeons and Dragons magic items!

Here's a cool website for that: <a href="https://homebrewery.naturalcrit.com/"> https://homebrewery.naturalcrit.com/ </a>

### Next steps???

If you want to move on with more modeling, there are many different ways to move forward!

First, I recommend [Build your own 3D club village](../3d-club-village/), by linkai101. It uses Spline, a slightly more advanced web-based 3D modeling tool.

#### Other Programs

One of the most common applications used by casual modelers is Blender, a free open-sourced modeling application. It requires downloading, though. Its devs are very good, and it regularly receives updates to introduce more functionality or make your experience better. 

It's website is <a href="https://www.blender.org/"> blender.org </a>. 

PROS:
1. Really good for visual things (when you want something to look cool but don’t need it to work well as a piece of something)
2. Functionality (has everything needed and can edit shapes in ways that other software cannot)
3. Lots of tutorials (and a great documentation) online to follow if you are stuck
4. Always Free

CONS:
1. Cannot model parts if you are asking for precise measurement
2. Takes a while to get used to all of its functionality
3. Needs a download

Professional and industry modelers commonly use AutoDesk's Fusion 360, a paid modeling application that's really advanced and involves multiple simulation types. It also requires downloading, and normally costs quite a lot. However, some schools that partner with AutoDesk may have those for free! Check with whoever manages tech at your school to see if you can access Fusion for free!

It's website is <a href="https://www.autodesk.com/campaigns/education/fusion-360"> here </a>. 

PROS:
1. Really good for precise measurement parts
2. Easy to learn, 99% of the time you’re using 2 functions
3. Professional level, good for college applications or resume
4. Lots of ways to assemble parts together within the application before you print

CONS:
1. Hard to model things that look good on the level of Blender
2. Hard to find tutorials that address the specific issue you have
3. Hard to start learning (but gets easier once you get the basics)
4. Only free for students, will not be free if you continue it after you graduate

Overall, AutoDesk has a lot of really good CAD applications, but most of them cost money unless you have a school subscription.

#### A Word of Thanks!

Thanks again for choosing this Jam and for choosing the wonderful world of 3D modeling! 

Today, you built on your past skills and learned how to create the rest of the sword!

Next, you can try more complicated software, like Blender or Fusion 360.

Now go and make your dreams come true! Happy Crafting!!
