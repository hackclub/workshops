---
title: "Make a platformer in GameMaker: Heidi Jump"
description: "Build your first platformer in GameMaker, with movement, gravity, collisions, spikes and a goal flag."
type: guide
authors:
  - { name: "rishabh", github: "shaubby" }
source: "https://github.com/hackclub/campfire-overdrive/blob/main/platformer/index.html"
topics: [Games]
languages: ["GML"]
difficulty: beginner
time: "2 hours"
finish: false
imported: true
---

## heidi jump!

hi!

i'm rishabh, and i'll be teaching you how to make your first game: **heidi jump!**

the racoon's name is heidi. she's super cool.

[Video of the result](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/game.mp4)

## gamemaker

first, make sure to install gamemaker and create a blank project: [https://gamemaker.io/en/download](https://gamemaker.io/en/download)

also, download my assets here: [link](https://drive.google.com/file/d/1EKCW3s5PQkGWHIM5jwB0NzLPFPLk92Fg/view?usp=sharing)

next, open gamemaker (may take a little bit on the first time) and click **New > Game > Blank Pixel Game** and change the **Project Name** to something cool, (make sure it doesn't have any spaces in it! it'll matter later)

then it should open up your game editor! its a lot to take in, but i'll walk you through it. first close out of the welcome tab and lets get started!

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/make-project.png)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/welcome-tab.png)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/editor.png)

## sprites

sprites are the images of your game. they represent your enemies, backgrounds, and your heidi.

to make a sprite, right click on the blank space in the **Asset Browser** and click create group and call it **Sprite.** then, right click on that folder and click **Create -> Sprite** and call it **sPlayer**.

(you can call it whatever you want, but i promise this naming scheme makes things super easy)

now, you can import your sprite! normally you should make your own sprite but i made one for you this time. you can just hit **Import** and select the player sprite from my asset pack from the last slide. make sure to click yes in the popup!

notice that each of these sprites are 16x16 pixels. generally, pixel art is done on a grid, where each sprite is either 16x16 pixels or 32x32 pixels. this makes everything look neat and super easy to work with.

hit ctrl + s (windows) or cmd + s (mac) to save your project!. do this often!!!!

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/create-group.png)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/create-sprite.png)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/yes.png)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/sprites-import.png)

## objects

lets make some **objects** now!

since sprites are the images of your game, they can’t really do much by themself, but you can attach them to objects to make some really cool things.

create a new folder for **Objects**, and right click on the folder and select **Create -> Object**. call it **oPlayer** and assign the **sPlayer** sprite to it.

here, you can create **Events** to add code your objects, but we can deal with that later.

finally, go back and do it all again for the platform, spikes, and flag, creating sprites and objects for each one. make sure to import the sprites and attach them to objects!

see the pictures on the right for how it should look when completed

(double click on an object/sprite in the asset browser to open it)

make sure to keep saving regularly! ctrl + s (windows) or cmd + s (mac)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/objects.png)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/objects-sprites.png)

## rooms

now that we’ve created so many objects, it’s time to add them to your level!

Double click **Room1** to open it.

the default room size is pretty big, so lets change it 320 x 180 in the **Inspector** on the left.

to make sure your game scales correctly, in the **Inspector** on the left, scroll down and open **Viewports and Cameras.** then, enable viewports, make **Viewport 0 visible**, and change the **Camera Properties** of **Viewport 0** to 320x180

(not the **Viewport Properties**!)

you should also change the grid size in the top right corner of the room editorto 16x16 so the objects snap to the grid. (check the image on the right)

now, make a level! you can drag in the objects from the asset browser into the room, or after selecting an object you can hold alt and click and drag to paint an object into the room. here’s what i made ->

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/room-size.png)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/camera.png)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/grids.png)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/level.png)

## testing the game

switch to an html5 build (web build) in the top right corner and hit play. it will prompt to sign in and download the HTML5 module, and you will have to switch to HTML5 again after signing in ->

yay! your game is (hopefully) working, but it doesnt do anything yet

lets fix that!

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/html.png)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/play.png)

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/web-run.png)

## events

first open the **oPlayer** object (double click on it in the asset browser), click **Add Event,** and create a **Create** event and a **Step** event (just the normal Step event)

click GML Code if prompted

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/events.png)

## create event

next, add the following code to the **Create** event:

```
x_speed = 0; 
y_speed = 0; 
walk_speed = 1;
```
this code creates three different variables which we will use for heidi's movement: horizontal speed, vertical speed, and walk_speed

the **Create** event only runs when an object is created, so x and y speeds start off at 0 since heidi is initially still

one more reminder to save your game! ctrl + s (windows) or cmd + s (mac)

## step event

now, open the **Step** event.

the Step event runs every step (60 times per second), so any code here will be constantly running

first, lets make sure each step starts of with no horizontal motion and heidi has gravity in the y-direction:

```
x_speed = 0; // reset horizontal speed 
y_speed += .5; // add gravity to y_speed
```
the comments  (the text in green) are optional and don't impact the code, they are only there to keep things organized

next, add this code so that heidi can move left and right when the arrow keys are pressed:

```
if keyboard_check(vk_right) {  // if the right arrow key is pressed
    x_speed = walk_speed;  // set the horizontal speed to heidi's walk_speed
} else if keyboard_check(vk_left) {  // otherwise, if the left arrow key is pressed
    x_speed = -walk_speed;  // set the horizontal speed to negative heidi's walk_speed, making her move left
}
```
finally, add this code at the end of the **Step** event to update heidi's position based on her speed.

```
x += x_speed; 
y += y_speed;
```
now, test out your code by hitting play!

## solids

im sure you noticed that heidi fell straight through the floor, so lets fix that!

first create a new object called **oSolid**, this will function as a parent object for all of our solid objects that heidi can collide with

then, go to **Parent** and add **oPlatform** as a child object

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/parent.png)

## collisions

now go back to the **Step** event in **oPlayer** and add this code to let her jump and collide with platforms:

```
if (place_meeting(x, y + 1, oSolid)) { // if heidi is on the ground
    if (keyboard_check_pressed(vk_up)) { // and the up arrow key is pressed
        y_speed = -10; // make heidi jump by setting her y_speed to a negative value
    } else { // otherwise, if heidi is on the ground but not jumping
        y_speed = 0; // set her y_speed to 0 so she doesn't fall through the ground
    }
}
```
next change this code:

```
x += x_speed; 
y += y_speed;
```
to this:

```
move_and_collide(x_speed, y_speed, oSolid);
```
move_and_collide automatically handles collisions for us, so heidi won't fall through the ground anymore!

also, place_meeting checks if the current object (**oPlayer**) occupies the same space as another object (**oSolid**). we use y + 1 so we can check if heidi will collide with oSolid if she falls any further.

now, you can try out your game! the movement will still feel a little bit weird, so mess with the jump speed, gravity, and movement speed to get it feeling right!

## polishing up

we're almost done, lets just finish up a few more things

first, we should make the spikes kill the player, add this code the the player **Step** event:

```
if (place_meeting(x, y, oSpikes)) { // if heidi collides with the spikes
    room_restart() // restart the level
}
```
let's also restart the level when the player goes out of bounds

```
if (y > room_height or y < 0 or x > room_width or x < 0) { // if the player is outside of the room
    room_restart(); 
}
```
also, lets make heidi face the direction she's going by adding these lines:

```
if keyboard_check(vk_right) {
    x_speed = walk_speed; 
    image_xscale = -1; // flip heidi's sprite so she faces right
} else if keyboard_check(vk_left) {
    x_speed = -walk_speed; 
    image_xscale = 1; // reset her sprite so she faces left
}
```
you'll realize that heidi flips directions really weirdly, this is because her center isn't properly configured.

go to the sprite **sPlayer** and change the center to **Bottom Centre**

![](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/sprite-center.png)

## next steps

so now what happens when the player reaches the flag?

they could get a win screen, go to another level, or watch a super epic cutscene

there are so many possibilities! this guide was meant to be a short introduction to gamemaker, so this isn't a completed game

[Video of the result](https://raw.githubusercontent.com/hackclub/campfire-overdrive/main/platformer/assets/game.mp4)
