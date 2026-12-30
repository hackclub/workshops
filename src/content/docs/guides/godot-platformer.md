---
title: "Build a Godot Platformer"
description: "Create a platformer game using Godot, beginner-friendly."
type: jam
authors:
  - { name: "themagicfrog", github: "themagicfrog" }
source: "https://jams.hackclub.com/jam/godot-platformer"
topics: [Games]
category: "Start here"
languages: ["GDScript"]
difficulty: beginner
time: "100 minutes"
thumbnail: "https://cdn.hackclub.com/019d2a83-a7c4-7bfd-a973-828dde0cbf11/Screenshot%202025-08-14%20at%209.16.19%E2%80%AFPM%20(1).png"
slides: "https://www.figma.com/deck/j0xld5JL1PLVmndZPV6YSi"
slides_source: "https://www.figma.com/slides/j0xld5JL1PLVmndZPV6YSi/Godot-Platformer-Guide--Jumpstart-?node-id=1-42"
slides_pdf: "https://cdn.hackclub.com/01a2b5be-52f0-766c-9267-980b5cfc12cc/uc"
video: "https://www.youtube.com/embed/G7iZHazD4wo"
imported: true
changed: improved
---

I'm Estella Gu, a Hack Clubber from Massachusetts. I spent 100 hours building my first game, a space platformer called [Signal Lost](https://themagicfrog.itch.io/signal-lost). I’ll show you how to make a 2D character run and jump, and how to publish a playable game on [itch.io](https://itch.io/). You can follow along with the slides and video, too.

## Overview of Steps

- Set up Godot
- Optionally, save your code on GitHub
- Build a basic platformer
- Customize your game
- Publish on Itch.io

## Setup Godot

Install the standard desktop version of [Godot 4](https://godotengine.org/download/) with GDScript. Use 4.3 or newer so you have the TileMapLayer node and single-threaded web export.

Create a new project in an empty folder. Pick the **Compatibility** renderer because we’re going to [export for the web](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html). Use that setting even if the recording shows Mobile.

![godotsetup](https://cdn.hackclub.com/019d2a85-410c-7d92-a222-7067c67b276c/Jumpstart%20Guide.gif)

## Optional: Back up your project on GitHub

If you want to keep a history of your changes, create an empty repository on [GitHub](https://github.com/). Skip the README and license for now. Copy its HTTPS URL. Check that the `.gitignore` in your game folder contains `.godot/` so generated files stay out of the repository.

Open a terminal in your game folder. Replace `YOUR_REPO_URL` below with the URL you copied.

```sh
git init
git add .
git commit -m "Start the platformer"
git branch -M main
git remote add origin YOUR_REPO_URL
git push -u origin main
```

After making a change, save your files, run `git add .`, then `git commit -m "Add player movement"` and `git push`. Pick a commit message that describes what you did.

## Building the Base of Your Game

### Godot Layout

When you open Godot, you'll see a bunch of different sections. Take some time to familiarize yourself with the layout of Godot. Also use the top bar to change to 2D view instead of 3D view, since we are making a 2D game.
![godotlayout](https://cdn.hackclub.com/019d2a87-32a8-7a1a-b38f-b5381d9a0dc6/Screenshot%202025-12-26%20at%204.29.13%E2%80%AFPM%20(1).png)

### 1. Create Scene

In the Scene section, you'll see options to create a root node, which is the starting point for your game. All the components will be in the main node. Select Other Node and select Node (with the white circle). Save your project with cmd/ctrl+s and title the scene main.tscn. You will see it show up in the FileSystem area below the Scene area.
![createscene](https://cdn.hackclub.com/019d2a87-889f-753d-b599-f98d5c0c8c89/Jumpstart%20Guide%20Scene.gif)

### 2. Create Player

Under the Node you just created, use the plus button or cmd/ctrl-A to create another node, CharacterBody2D. You'll see many different types of nodes that all have properties that make them fit a different purpose. In the Scene area, rename CharacterBody2D to be called Player.
![createplayer](https://cdn.hackclub.com/019d2a88-0780-7bc6-adf2-7e285db784b2/Jumpstart%20Guide%20Animation.gif)

Sprite2D is a node that displays textures (images). Create a Sprite2D node under Player. In the Inspector section on the right, you'll see a Texture box that is currently empty. In the FileSystem, there is an icon.svg of the Godot logo, which will be our placeholder player image for now. Drag that image from the FileSystem into the Texture's box. You can then resize it in the main view. Size it accordingly to the thin purple rectangle in the main view, which is the game view.
![addspriteimage](https://cdn.hackclub.com/019d2a88-51b4-7b82-bb37-2017d37f46b1/Jumpstart%20Guide%20Sprite%202D.gif)

### 3. Add a Collision Box

Add a CollisionShape2D to the Player. In the Inspector, select Rectangle as the shape. Resize the blue box that appears in the main view to cover the player. This node helps with the game physics when the player is jumping and walking around, so Godot will know the bounds of the player.
![addcollisionbox](https://cdn.hackclub.com/019d2a88-8598-7e40-85c2-80de9798e7aa/Create%20Collision%20Box.gif)

### 4. Create a TileSet

Add a **TileMapLayer** under the main Node, alongside Player. In the Inspector, choose **New TileSet** for **Tile Set**. Click the new resource and check the tile size. Start with 16 × 16 pixels.

Draw a solid 16 × 16 pixel PNG in an image editor and save it in the project folder. In the bottom panel, switch to **TileSet**, drag the PNG from FileSystem into the tiles list and accept the prompt to create tiles. You should see one square.
![createtileset](https://cdn.hackclub.com/019d2a88-d1d2-7c20-9ef7-ffcbbc979a99/Jumpstart%20Guide%20Tilemap.gif)

### 5. Add Collision For Tileset

Click the TileSet resource in the Inspector and add an element under **Physics Layers**. In the bottom **TileSet** panel, use **Paint** and choose **Physics Layer 0**. Set the collision polygon to the whole square, then paint it onto the tile. A colored overlay shows the area where the player can land.
![tilsetcollision](https://cdn.hackclub.com/019d2a89-0c9d-7322-a4f0-bee3c92ecbff/Jumpstart%20Guide%20Tileset%20Physics.gif)

### 6. Draw a Map

Switch to the **TileMap** panel and select your square tile. Use the pencil to draw a row of tiles across the lower part of the game view. Add a second, higher platform. Select **Player** in the scene tree and position it above the first platform, inside the game view. Move the whole Player so its sprite and collision box stay together.
![drawmap](https://cdn.hackclub.com/019d2a89-4fa1-782c-8a18-b36d95d4ee4a/Jumpstart%20Guide%20Map.gif)

### 7. Create a Player Script

To make it so the player can react to key presses by jumping and walking around, you need to code a script for the Player. Select the player, click the scroll with a green plus (in the Scene area) to create a script. Choose GDScript (the coding language Godot uses), check the Template box and choose CharacterBody2D: Basic Movement, then create the script.
![createscript](https://cdn.hackclub.com/019d2a89-8949-78f3-b034-87149f3e0a68/Make%20Player%20Script.gif)

### 8. Understand the Template Code

Press **F5** or click the play button. If prompted, choose `main.tscn` as the main scene. Your player should fall onto the platform and stop. If it falls straight through, check that the player has a collision shape and the tile has a painted physics layer. Look at how the template applies gravity, checks for a jump and ends with `move_and_slide()`.
![templatecode](https://cdn.hackclub.com/019d2a89-dc3b-77a0-92ba-7a253f8763bf/Jumpstart%20Guide%20Template%20Explanation%20(1).png)

### 9. Make an Input Map

Open **Project → Project Settings → Input Map**. Add actions `left`, `right` and `jump`. Use the plus button beside each action to bind A and ← to `left`, D and → to `right`, and W, ↑ and Space to `jump`.
![inputmap](https://cdn.hackclub.com/019d2a8a-14c9-77bc-a3a3-eea7d4fa309c/Jumpstart%20Guide%20Input%20Map.gif)

In the player.gd script, replace "ui_accept", "ui_right", and "ui_left" with "jump", "right", and "left".

### 10. Tweak Movement in Code

Find `JUMP_VELOCITY` in the script. Try changing its value to `-500.0` and press F5. Negative Y points upward in Godot, so a more negative velocity gives a higher jump. Try adjusting `SPEED` as well. Change one number at a time and see whether you can reach the second platform.
![movementtweak](https://cdn.hackclub.com/019d2a8a-5d4a-792f-bb07-423c8391bacd/Movement%20Changes%20GIF%20from%20Jumpstart%20Guide.gif)

### 11. Add a Camera

To make the camera follow the Player as it walks through the game, add a Camera2D node under Player. Edit its position in the main view so it is centered on the player. You can also add a cool camera lag effect in Inspector, enabling Position Smoothing, and setting the speed to be around 7. The lower the speed, the more camera lag there. 
![camera](https://cdn.hackclub.com/019d2a8a-a460-75a8-877e-fd11a3f5b9e7/Add%20Camera.gif)

### 12. Congrats

The base of your platformer game is finished! You can run the game and see.

## Customize Your Game

Now that you have all the base pieces, it's time to customize your game! Pick a fun theme for your game. Who is your player? Where are they? Where are they going? What does their world look like?

### 1. Change Player, Background, and Tileset

You can draw your own player, background, and tileset image, or also find assets online.

### 2. Add more

Some ideas include:

- Collectibles - Create coins, gems, or power-ups that the player can collect. Use Area2D nodes and signal to detect when the player touches them. [This](https://www.youtube.com/watch?v=Rh_8UXjYTn4) is a useful video.
- Enemies - Add moving enemies that the player must avoid or defeat. Check out [this](https://www.youtube.com/watch?v=kBzV7vgdQfU) tutorial.
- Score System - Track the player's score based on collectibles, time, or other achievements. Display it on the UI using Label nodes.
- Sound - Import audio files and use AudioStreamPlayer nodes to add background music and sound effects for things like jumping. See [this](https://www.youtube.com/watch?v=dTL6Cpk5hY4) helpful tutorial.
- Anything else you can think of - There are tons of great tutorials online to help you! Do some searching :). Make your game like no other.

## Publish on Itch.io

Try the game locally first. Check that you can run in both directions and jump between platforms.

### Exporting from Godot

1. Go to **Project → Export** and add the **Web** preset. If prompted, download and install the matching export templates.
2. Leave **Thread Support** off for this game. Click **Export Project** and save the file as `index.html` in a new, empty folder outside your Godot project.
3. Select **all the files inside** that folder and compress them into a ZIP. Open the ZIP and check that `index.html` and its companion files are at the top level. Don’t zip the enclosing folder.

### Publishing

Create a new project on [itch.io](https://itch.io/) and set the kind of project to **HTML**. Upload your [HTML game ZIP](https://itch.io/docs/creators/html5) and check **This file will be played in the browser**. Use the viewport size from **Project Settings → Display → Window**.

Click **Save & view page**. Try the controls in the draft and check that the game loads after refreshing the page. If it works and you want other people to play, change **Visibility & access** to **Public**, save and share the link.
