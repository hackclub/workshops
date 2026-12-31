---
title: "Make a game in GameMaker"
description: "Build a top-down game with sprites, objects and rooms in GameMaker."
type: guide
authors:
  - { name: "Hack Club", github: "hackclub" }
ysws: phantom
topics: [Games]
category: "Game engines"
tags: ["gamemaker"]
languages: ["GML"]
difficulty: beginner
time: "2-3 hours"
last_checked: 2026-12-30
license: MIT
source: "https://github.com/purestellenium/phantom"
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d508-756c-9a1a-b197ccf0ac18/make-a-game-in-gamemaker.png"
---

In this guide, we'll make a little top-down game called the Legend of Heidi! Reach the flag before a slime catches you. We'll draw our own sprites, so all you need is GameMaker.

## Setup Gamemaker

[Gamemaker](https://gamemaker.io/en) is a beginner friendly indie game engine aiding in making games much more faster. 

Go to [Gamemaker](https://gamemaker.io/en/download) to download and install it. The installation is really straightforward and common issues are already tackled by Gamemaker themselves.


Open Gamemaker and create a Blank Project.

Click on **New > Game > Blank Pixel Game** and change the **Project Name**
![GameMaker's new project window with Game, Blank Pixel Game and a project name](https://cdn.hackclub.com/01a2b494-e97e-7374-abb0-b0a5e412ce14/make-project.png)

Here is an overview on all the different things you can see when you open a new project.

![GameMaker's welcome tab with an arrow to its close button](https://cdn.hackclub.com/01a2b494-f12f-7fec-a5f1-14a48222536f/welcome-tab.png)
![The empty GameMaker editor](https://cdn.hackclub.com/01a2b494-fb55-745b-b0fb-8426226deb90/editor.png)

## Building the Base of Your Game

### 1. Sprites

Sprites are the images of your game. They represent your enemies, backgrounds and your player ( heidi )

To make a Sprite, right click on the blank space in the **Asset Browser** and click **Create Group**
and call it **Sprite**.
![The Asset Browser's right-click menu with Create Group outlined](https://cdn.hackclub.com/01a2b495-0367-7857-9517-0d147b106d37/create-group.png)

Then **Right-Click** on that folder and click **Create > Sprite** and call it **sPlayer**.
![The Create menu with Sprite outlined](https://cdn.hackclub.com/01a2b495-0d44-77f9-a2da-2c34658c0a60/create-sprite.png)

Open **Edit Image** and resize the canvas to **16 × 16** pixels. Use the pencil to draw a little character looking left. A colored square with an eye on the left works just fine! Leave the rest transparent. Save the image, then repeat for three more sprites.

- **sSlime** can be a red blob.
- **sTree** can be a green circle with a brown trunk.
- **sFlag** can be a yellow triangle on a pole.

Give the slime, tree and flag a **Middle Centre** origin. Keep the player's origin at **Top Left** for now. We'll see why that matters when we flip the sprite.

***Make sure to hit CTRL + S or CMD + S to save your project!***

### 2. Objects

Lets make some objects now! Since Sprites are the images for your game, they cannot function by themselves. You need to attach them to objects to make them do their intended task!

Create a new folder for **Objects**, and **Right-Click** on the folder and select **Create > Object** and call it **oPlayer** and assign the **sPlayer** sprite to it.
![The oPlayer object with the sprite sPlayer selected](https://cdn.hackclub.com/01a2b495-27a2-7a55-9951-31abcdb0b302/objects.png)

In the same folder create **oSlime**, **oTree** and **oFlag**. In each object's **Sprite** field pick its matching sprite. The screenshot shows the first few objects. You should have four, including the flag.

![The Asset Browser with the objects and their sprites](https://cdn.hackclub.com/01a2b495-308f-796b-8333-1437ce58f98c/all-objects.png)

***Tip: Double Click on an Object/Sprite in the asset browser to open it***

### 3. Rooms

It's time to add your very first level! Start off by double clicking **Room1** to open it. Switch the background color to a grass-like colour. In the **Inspector**, click on the **Background** layer and switch the **Colour** there.
![The Background layer with its color in the Inspector](https://cdn.hackclub.com/01a2b495-39f5-724b-9ece-18b3c958ec72/background.png)

The default room size is really big, so let us change it to 320x180 for this example in the **Inspector** tab.
![The room settings with a width of 320 and a height of 180](https://cdn.hackclub.com/01a2b495-4213-716b-9248-c77c24ecee37/room-size.png)

To make sure the game scales correctly, in the **Inspector**, scroll down and open **Viewports and Camera**, then toggle **Enable Viewports** and make **Viewport 0** Visible. Change the **Camera Properties** of **Viewport 0** to 320x180. (Not the **Viewport Properties**)
![The viewport settings: viewports enabled, Viewport 0 visible, 320 by 180](https://cdn.hackclub.com/01a2b495-4b0b-7d74-a1bd-b6b24627b10a/camera.png)

Also change the grid size in the top right corner of the room editor to 16x16 so that the objects snap to the grid.
![The grid settings with X and Y set to 16](https://cdn.hackclub.com/01a2b495-535a-75a1-a984-5ce5d5af6984/grids.png)

Now is the time to make your level! Switch back to the **Instances** layer and add objects. Drag in the objects from the **Asset Browser** into the Room, or after selecting an object, you can hold **ALT+Click** and **Click > Drag** to paint an object into the room. This is an example!
![An example level with Heidi, trees and a slime](https://cdn.hackclub.com/01a2b495-5e37-7e0f-bdf1-91300c0000df/level.png)

Place one **oPlayer** near the left, one **oFlag** near the right, and one **oSlime** in a different corner. Leave a path through the trees. Leave at least one empty grid square between each object and the edge.

### 4. Testing

Click **Run** on your local target. Check that all four kinds of objects are visible. They won't move yet!

![The play button in GameMaker's toolbar](https://cdn.hackclub.com/01a2b495-725e-7a29-ab63-6c900df23b0b/play.png)


### 5. Events

Events can add code to your objects! First open the **oPlayer** object ( Double-Click on it in the asset browser), click **Add Event**, and create a **Create** Event and a **Step** event.

***Click GML Code if prompted***
![The oPlayer object with its Create and Step events](https://cdn.hackclub.com/01a2b495-7bba-7dde-9f59-64d82522675b/events.png)

#### Create Event
Next, add the following code to the **Create** event:

```text
    movement_speed = 1
```

This creates a variable which sets Heidi's movement speed.

The **Create** event runs once for each instance. A speed of 1 means one pixel per step along each pressed axis.

***TIP: Don't forget to save your game often***

#### Step Event

The Step event runs once per game step, so any code here will be constantly running!

Let us first check for keyboard input, add this code to the **Step** event.

```text
x_speed = 0 
y_speed = 0 

if (keyboard_check(ord("D"))) { // if the d key is pressed 
    x_speed = movement_speed // add the movement speed to the x_speed variable 
} 

if (keyboard_check(ord("A"))) { 
    x_speed = -movement_speed 
} 

if (keyboard_check(ord("W"))) { 
    y_speed = -movement_speed 
} 

if (keyboard_check(ord("S"))) { 
    y_speed = movement_speed 
}
```

This creates a variable for movement in the *x* and *y* axes and uses keypresses to add our **movement_speed** to these variables.

***Gamemaker works a lot like a coordinate plane, with +x values being towards the right and -x values being towards the left. However, the vertical direction is flipped, with +y going downwards and -y going upwards.***

Now we can do our movement:

```text
x += x_speed 
y += y_speed
```

+= means that we are adding something to a value, so in this case we are adding our movement to the original Player position.

This happens multiple times a second making it look smooth. Click Play and try it out!

### 6. Fixing Movement

Now that our Heidi can move, you might find that it still feels a little weird to control.

You can change the movement speed in the **Create** event to something of your comfort if you prefer!

Let us make Heidi face the direction she moves. Add this to the end of **oPlayer → Step**.

```text
if(x_speed < 0) { // if heidi is moving to the left
    image_xscale = 1 // make the sprite normal, what heidi already looks like
} else if (x_speed > 0) { // but if shes moving to the right
    image_xscale = -1 // flip heidi's sprite
}
```

If you try this, you'll notice Heidi teleports everytime she flips, this is because she flips around the **origin** of her sprite, which isn't the center.

Open Heidi's Sprite and change the Origin from **Top Left** to **Middle Centre**

![The sprite editor with the origin set to Middle Centre](https://cdn.hackclub.com/01a2b495-84cd-756d-98f4-8823d5667c73/origin.png)

Now it should be working as intended!

### 7. Solids

Heidi walks straight through the trees. Let's fix that!

First create a new object called **oSolid**. This will function as a parent object for all of our solid objects that Heidi can collide with.

Open **oTree** and set its **Parent** to **oSolid**. Leave **oSolid** itself without a sprite.

![The oSolid object with oTree as its child](https://cdn.hackclub.com/01a2b495-8ef6-7ba9-a5ce-1023ae12787a/parent.png)

This will serve as a parent object for all our Solid Objects, meaning we could add all sorts of things to its children like rocks and buildings. If we check that Heidi collides with **oSolid**, it will include collisions with all of its children.

Go to your **Step** event and replace this:
```text
x += x_speed 
y += y_speed
```
with this:
```text
move_and_collide(x_speed, y_speed, oSolid);
x = clamp(x, 8, room_width - 8);
y = clamp(y, 8, room_height - 8);
```

Try walking into a tree. The collision check stops you. The two `clamp` calls keep the center of your 16-pixel sprite at least 8 pixels from the edge of the room.

### 8. Enemies

Give **oSlime** a **Create** event and set its movement speed. Let's make it slower than Heidi.

```text
chase_speed = 0.5;
```

Add a **Step** event to **oSlime**. Each step, work out the direction to the player and split that movement into horizontal and vertical parts.

```text
var aim = point_direction(x, y, oPlayer.x, oPlayer.y);
move_and_collide(lengthdir_x(chase_speed, aim), lengthdir_y(chase_speed, aim), oSolid);
```

This slime heads straight for you, so a tree can get in its way. Use that to your advantage!

### 9. Reach the flag

Append this to **oPlayer → Step**, below the movement code.

```text
if (place_meeting(x, y, oSlime)) {
    room_restart();
} else if (place_meeting(x, y, oFlag)) {
    room_goto(rmWin);
}
```

In the Asset Browser, choose **Create → Room** and name it **rmWin**. Keep **Room1** first in the Room Manager. Make a new object called **oWin** without a sprite, place it in the new room's Instances layer, and add a **Draw → Draw GUI** event.

```text
draw_text(16, 16, "You win! Press R to play again.");
```

Give **oWin** a **Step** event too. Use your starting room's exact name.

```text
if (keyboard_check_pressed(ord("R"))) room_goto(Room1);
```

Run the game. Let the slime catch you to check the level restarts. Then use WASD to reach the flag and press R on the win screen. How would you make the next level harder?

![The finished game: Heidi walks around the trees while a slime follows](https://cdn.hackclub.com/01a2b495-966c-7db1-bf4b-fc91e9d12d0a/game.gif)

Something doesn't work? Here's all the code in **oPlayer**.

<details>
<summary>The whole Create event</summary>

```gml
movement_speed = 1;
```

</details>

<details>
<summary>The whole Step event</summary>

```gml
x_speed = 0;
y_speed = 0;

// WASD moves heidi
if (keyboard_check(ord("D"))) {
    x_speed = movement_speed;
}
if (keyboard_check(ord("A"))) {
    x_speed = -movement_speed;
}
if (keyboard_check(ord("W"))) {
    y_speed = -movement_speed;
}
if (keyboard_check(ord("S"))) {
    y_speed = movement_speed;
}

// walk, but not through trees or out of the room
move_and_collide(x_speed, y_speed, oSolid);
x = clamp(x, 8, room_width - 8);
y = clamp(y, 8, room_height - 8);

// face the way she walks
if (x_speed < 0) {
    image_xscale = 1;
} else if (x_speed > 0) {
    image_xscale = -1;
}

// the slime restarts the level, the flag wins it
if (place_meeting(x, y, oSlime)) {
    room_restart();
} else if (place_meeting(x, y, oFlag)) {
    room_goto(rmWin);
}
```

</details>

## Optional browser build

If your GameMaker installation includes an HTML5 target, select it and run the game in a browser first. Check that the game still restarts and the win screen fits.

Sign in or create an account on [itch.io](https://itch.io), then click **Dashboard** in the top bar.

Click on **Create new project** and customize your page! 

Once you're done, go back to GameMaker and click **Build** in the top left corner, and click **Create Executable > Package as Zip** and check that the ZIP contains `index.html` at its top level along with the game files.

Then on itch.io, click **Upload Files** and upload the zip folder you just created. Next, change the **Kind of Project** on itch.io to **HTML** and under the folder you uploaded, check **This file will be played in the browser**.

Change the **Viewport Dimensions** to the **Viewport Properties** of your viewport (bottom left corner of the room editor).

You can now click **Save and View Page** to see your game's website.

Play through the [itch.io HTML game](https://itch.io/docs/creators/html5) in draft mode before deciding whether to make it public.

---

*This guide was originally written by Rishabh Agarwal for [Campfire Overdrive](https://overdrive.campfire.hackclub.com/). Transcribed by JakeOJeff*

---

*Adapted from the guides in [Phantom's repo](https://github.com/purestellenium/phantom) (MIT licence), which build on Hack Club's Horizons guides. The original authors are credited where they wrote the guide.*

---

## Licence

This guide is adapted from the guides in [Phantom's repo](https://github.com/purestellenium/phantom). Those are MIT licensed, and the copyright and permission notice is kept here as the licence requires:

```text
MIT License

Copyright (c) 2026 Hack Club

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
