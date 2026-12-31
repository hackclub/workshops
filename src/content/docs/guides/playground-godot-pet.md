---
title: "Build a Desktop Pet in Godot"
description: "Make a little pet that lives on your desktop: a Godot game with no window frame and no background that walks around your screen and can be dragged."
type: guide
authors:
  - name: "Hack Club"
source: "https://playground.hackclub.com/guide"
license: none
ysws: playground
topics: ["Games"]
category: "Game engines"
order: 1
languages: ["Godot"]
difficulty: intermediate
time: "3 hours"
finish: false
imported: true
changed: improved
---

You’ll build a little pet that lives on your desktop: a Godot game with no window frame and no background, just your sprite. It walks along your screen, turns around at the edges, stops for a rest now and then, and you can pick it up and drag it around.

## Set up

### Set up Godot

[Godot](https://godotengine.org/) is a free, open source game engine. Game engines are used to make games easily. Go to [godotengine.org](https://godotengine.org/) to install it.

Open Godot, click Create New Project, name your game, select the Compatibility renderer, for Project Path select a Game folder, and click Create.

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-afc1-7cf9-85bc-3962b680c9d6/new-project-poster.webp" aria-label="Screen recording: the Create New Project window, with the name My very cool pet, the Compatibility renderer picked, and Create clicked."><source src="/guides/playground-desktop-pet/new-project.mp4" type="video/mp4"></video>

### Optional backup on GitHub

You can skip to [building the scene](#build-the-scene) if you only want to work locally. To back up your code on GitHub, install [Git](https://git-scm.com/) and sign in to GitHub.

Create an [empty repository](https://github.com/new) and give it a name. You can keep it private. Leave the README, license and gitignore options unchecked so the first commit comes from your computer.

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-b161-7020-b676-6150d850eeef/github-repo-poster.webp" aria-label="Screen recording: GitHub's new repository page, naming the repository My very cool pet, keeping it public, and creating it."><source src="/guides/playground-desktop-pet/github-repo.mp4" type="video/mp4"></video>

### Sync your Godot project with the GitHub repo you just made

#### macOS

open your project folder in the terminal, you can do that by navigating to your project folder in Finder, and right clicking on it in the path bar and selecting ‘Open in terminal’

![Finder's View menu, with Show Path Bar highlighted.](https://cdn.hackclub.com/01a2b4a8-e1b3-7311-ac1f-9eeaf24138ad/finder-show-path-bar.webp)

 

![A Finder window of the my-very-cool-pet folder. The folder is right-clicked in the path bar at the bottom, and Open in Terminal is highlighted in the menu.](https://cdn.hackclub.com/01a2b4a8-ea15-7b6e-a2fe-9a6719352e83/finder-open-in-terminal.webp)

#### Windows

open your project folder in the terminal, you can do that by navigating to your project folder in the file explorer, holding down Shift, and then right clicking to open a context menu, and then click open in Terminal.

![File Explorer in an empty folder, with its right-click menu open and Open in Terminal in the list.](https://cdn.hackclub.com/01a2b4a8-f267-7c41-b426-299ac3a806c8/explorer-open-in-terminal.webp)

#### Linux

open your project folder in the terminal, you can do that by right clicking the folder in your file manager and choosing ‘Open in Terminal’

in the terminal, run

```shell
git init
git branch -M main
```

Go to the GitHub repository you created in the browser earlier and copy the link, and replace `<your-github-repository-link>` with your link, and then run it

```shell
git remote add origin <your-github-repository-link>
git add .
git commit -m "initialize"
git push -u origin main
```

### Important commands

#### In Godot

Save your project often using <kbd>Cmd S</kbd> on macOS or <kbd>Ctrl+S</kbd> on Windows and Linux.

Play your game with <kbd>Cmd B</kbd> on macOS or <kbd>F5</kbd> on Windows and Linux.

#### In the terminal

If you set up GitHub, save a version whenever you finish a step. Replace the commit message with a description of your change.

```shell
git add .
git commit -m "things-added"
git push
```

## Build the scene

### Finally, we’re set up! Let's start making the pet

Let's start by making a 2D scene, this will be the world your pet will live in.

Click 2D scene in Godot to create a 2D scene

then press <kbd>Cmd S</kbd> on macOS or <kbd>Ctrl+S</kbd> on Windows and Linux to save, and give your scene a name.

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-b2a9-7400-99ad-0466cad638af/2d-scene-poster.webp" aria-label="Screen recording: clicking 2D Scene to make the root node, then saving the scene as Main_scene.tscn."><source src="/guides/playground-desktop-pet/2d-scene.mp4" type="video/mp4"></video>

Now that you have the scene, let's add some things to it.

In the Scene panel (top left), click **+** to add a new node.

1.  type animatedSprite 2D into the search bar.
2.  Select AnimatedSprite2D, and click Create.

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-b369-7ba8-9b2c-01b16f3080bb/add-node-poster.webp" aria-label="Screen recording: the Create New Node window, searching for animated and creating an AnimatedSprite2D."><source src="/guides/playground-desktop-pet/add-node.mp4" type="video/mp4"></video>

Repeat this process to add an **Area2D** node and a **CollisionShape2D** node.

Drag the CollisionShape2D node onto the Area2D node so the CollisionShape2D node becomes a child of the Area2D node

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-b3ff-7a85-863b-8396ba7d75d1/collision-child-poster.webp" aria-label="Screen recording: dragging CollisionShape2D onto Area2D in the Scene panel, so it sits under Area2D."><source src="/guides/playground-desktop-pet/collision-child.mp4" type="video/mp4"></video>

Once you’ve done that your scene tree should look like this.

![The scene tree: Node2D, with AnimatedSprite2D and Area2D under it, and CollisionShape2D under Area2D.](https://cdn.hackclub.com/01a2b4a8-f9b5-763e-a633-df93031628f8/scene-tree.webp)

### Let's make the scene transparent!

By default a Godot window has a background, but we want our sprite to sit on the desktop with no background!

to do this we need to adjust the project’s settings.

Click Project > Project Settings…

![Godot's Project menu, with Project Settings… at the top.](https://cdn.hackclub.com/01a2b4a9-032e-7271-8784-0a35f6a1f5f9/project-settings-menu.webp)

make sure the **Advanced Settings** toggle in the top right of Project Settings is on, or some of the settings below won’t show up.

under the Window tab on the left of the Project Settings menu we want to change a couple settings.

set Viewport Width to 200, and Viewport Height to 200. Just enough for your pet!

make sure

-   Borderless
-   Always on Top
-   Transparent

are on

![Project Settings at Display, Window: Viewport Width and Viewport Height are 200, and Borderless, Always on Top, and Transparent are on.](https://cdn.hackclub.com/01a2b4a9-09a3-70b4-9a35-7767de1b01f6/window-settings.webp)

Then search for **Per Pixel**, select Window and enable Per Pixel Transparency

![Project Settings searched for per Pixel, with Window selected and Per Pixel Transparency, Allowed, on.](https://cdn.hackclub.com/01a2b4a9-12ee-776d-95d6-a7df105453a9/per-pixel-transparency.webp)

once you’ve done that search for **Rendering** in the top bar, select Viewport and enable Transparent Background

![Project Settings searched for Rendering, with Viewport selected and Transparent Background on.](https://cdn.hackclub.com/01a2b4a9-1924-7016-a1e3-15007b3d3657/transparent-background.webp)

You’ll see a pop up at the bottom prompting to save & restart. Click the button and wait for Godot to restart

![The bar at the bottom of Project Settings: Changed settings will be applied to the editor after restarting, and a Save & Restart button.](https://cdn.hackclub.com/01a2b4a9-2156-7db8-8cb9-7df970186eae/save-and-restart.webp)

## Art and script

### Making it pretty!

I’m using this free sprite pack I found on [itch.io](https://itch.io) you can use assets you find online as long as the license allows for it, but I encourage you to make your own art, or commission a friend.

[https://smithygames.itch.io/crow-sprite](https://smithygames.itch.io/crow-sprite)

import your pet’s assets into your project’s FileSystem, you can do this by just dragging your assets in.

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-b4dd-72a8-a2b2-d37c4d0e5660/import-sprites-poster.webp" aria-label="Screen recording: dragging Crow.png from a Finder window into Godot's FileSystem panel."><source src="/guides/playground-desktop-pet/import-sprites.mp4" type="video/mp4"></video>

To add animations, select AnimatedSprite2D in the Scene tree in the top left,

![The Scene tree with AnimatedSprite2D selected.](https://cdn.hackclub.com/01a2b4a9-2b21-792e-ae5a-032991681e05/animated-sprite-selected.webp)

Add a new SpriteFrames resource to the AnimatedSprite2D on the right in the inspector

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-b5e6-7706-b997-36e8198c5def/sprite-frames-poster.webp" aria-label="Screen recording: in the Inspector, opening the Sprite Frames menu and picking New SpriteFrames."><source src="/guides/playground-desktop-pet/sprite-frames.mp4" type="video/mp4"></video>

If you’re using a Sprite Sheet like me, you can use the Add Frames from Sprite Sheet button to slice your Sprite Sheet into its individual frames, else you can easily add frames individually rather than using a Sprite Sheet.

Slice your Sprite Sheet, and rename the animation.

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-b68d-7209-a2f3-d6f0d3d19b9d/sprite-sheet-poster.webp" aria-label="Screen recording: opening Crow.png with Add Frames from Sprite Sheet, setting the grid, picking a row of frames, adding them, and renaming the animation."><source src="/guides/playground-desktop-pet/sprite-sheet.mp4" type="video/mp4"></video>

Add more animations for each state your pet has, I’m going to make Walk, and Idle

![The Animations list with one animation, Walk, under the Add Animation button.](https://cdn.hackclub.com/01a2b4a9-345e-7cc7-83fc-d00e6a9eb538/walk-animation.webp)

Click play to see your animation!

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-b751-7de2-85e9-96d4e86cfcab/play-animation-poster.webp" aria-label="Screen recording: the crow in the editor, playing its Idle and then its Walk animation."><source src="/guides/playground-desktop-pet/play-animation.mp4" type="video/mp4"></video>

Select the CollisionShape2D, assign a RectangleShape2D to the Shape field, and scale it to fit the sprite

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-b80f-7e68-9663-64f740011536/collision-shape-poster.webp" aria-label="Screen recording: selecting CollisionShape2D, picking a new RectangleShape2D for its Shape, and dragging the rectangle's handles to fit the crow."><source src="/guides/playground-desktop-pet/collision-shape.mp4" type="video/mp4"></video>

### Yay! The scene is set up, now we can add the functionality

Attach a script to the base Node2D node

-   Select Node2D in the Scene tree
-   Click the create script button
-   Name it whatever you want

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-b8d9-7b0d-8e95-6a9a4e19b9d5/attach-script-poster.webp" aria-label="Screen recording: selecting Node2D, clicking the attach script button, naming the script whatever.gd, and creating it."><source src="/guides/playground-desktop-pet/attach-script.mp4" type="video/mp4"></video>

Remove everything except for extends Node2D

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-b991-760b-b4e2-d2ede80cd320/clear-script-poster.webp" aria-label="Screen recording: the new script, with everything below extends Node2D selected to delete."><source src="/guides/playground-desktop-pet/clear-script.mp4" type="video/mp4"></video>

## Make it move

### Movement

```gdscript
extends Node2D

var speed = 300
var direction = Vector2(1,0)

func _physics_process(delta: float) -> void:
	var window_position = Vector2(DisplayServer.window_get_position())
	window_position += direction * speed * delta
	DisplayServer.window_set_position(Vector2i(window_position))
```

`_physics_process` runs about 60 times a second. Each time it runs, we:

1.  get the window's current position,
2.  nudge it in our `direction` by `speed` pixels per second, and
3.  put the window at the new position.

`delta` is the time since the last frame. Multiplying by it keeps the speed the same no matter how fast your computer is.

`direction = Vector2(1, 0)` means "go right". `Vector2(0, 1)` would be "go down".

Press <kbd>Cmd B</kbd> on macOS or <kbd>F5</kbd> on Windows and Linux to test it out!

![The Godot editor with the script open and the game running in a small window inside the editor, the crow on a checkerboard, and the Output panel printing (5.0, 0.0) over and over.](https://cdn.hackclub.com/01a2b4a9-3ab0-779f-959a-34687b5de888/embedded-game.webp)

and you will see it do…. nothing

This is because Godot embeds your project by default, and the DisplayServer doesn’t work when it’s embedded.

![The embedded game's three dot menu, with Embed Game on Next Play turned off.](https://cdn.hackclub.com/01a2b4a9-43e4-7bfe-956a-c0a9e627368a/embed-game-off.webp)

under the 3 dot menu on the right of the embedded player, disable ‘Embed Game on Next Play’

Press <kbd>Cmd B</kbd> on macOS or <kbd>F5</kbd> on Windows and Linux again to try it, and you should see it move! It will walk straight off your screen though, which is what we’ll fix now.

### Keep it on screen

To stop your pet from leaving you, we need to know how big the screen is and how big the window is. Add these variables under the others:

```gdscript
var direction = Vector2(1,0)
var screen_size = Vector2()
var window_size = Vector2(200, 200)
```

`window_size` is 200×200 because that's what we set in Project Settings earlier.

Godot’s `_ready()` method runs when the game starts, we don’t know the user’s screen size until the game starts so we’ll set `screen_size` on `_ready()`

Add this code to capture the user’s screen size

```gdscript
func _ready():
	screen_size = Vector2(DisplayServer.screen_get_size())

func _physics_process(delta: float) -> void:
```

Now we can use `clamp` to stop the position going past the edges. Add these two lines in `_physics_process`

```gdscript
	window_position += direction * speed * delta
	window_position.x = clamp(window_position.x, 0, screen_size.x - window_size.x)
	window_position.y = clamp(window_position.y, 0, screen_size.y - window_size.y)
	DisplayServer.window_set_position(Vector2i(window_position))
```

Play it, and your pet should now stop at the edge of the screen!

### Bounce off the edges

Just having it stop is boring, so let's make it turn around instead! Add this code to `_physics_process`

```gdscript
	DisplayServer.window_set_position(Vector2i(window_position))

	if window_position.x <= 0 or window_position.x >= screen_size.x - window_size.x:
		direction.x *= -1
```

If the pet hits the left or right edge, we flip its horizontal direction. The pet only walks sideways, so we don't need to check the top and bottom. Multiplying by -1 turns 1 into -1 and -1 into 1.

Click play and you should see it move back and forth!

## Animate and drag

### Animations

Currently it looks a little strange, it just slides left and right. We need to use those animations we made earlier!

To do this we need our code to speak to the AnimatedSprite2D node, create a variable that references it like this

```gdscript
var window_size = Vector2(200, 200)

@onready var animated_sprite = $AnimatedSprite2D
```

Add this to `_ready()` to start the animation when the game starts

```gdscript
func _ready():
	screen_size = Vector2(DisplayServer.screen_get_size())
	animated_sprite.play("Walk")
```

And add this line to flip the sprite when it touches a wall so it’s walking in the correct direction.

```gdscript
	if window_position.x <= 0 or window_position.x >= screen_size.x - window_size.x:
		direction.x *= -1
		animated_sprite.flip_h = !animated_sprite.flip_h
```

### Let it take a break

Sometimes when the pet bumps into a wall, it should stop and chill for a moment. We need two new variables, one to say whether it's resting and one to count down how long for:

```gdscript
var window_size = Vector2(200, 200)

var idle_timer = 0.0
var is_idling = false
```

Add a function that gives the pet a 30% chance of resting

```gdscript
func maybe_idle():
	if randf() < 0.3:
		is_idling = true
		idle_timer = randf_range(1.0, 3.0)
		animated_sprite.play("Idle")
```

`randf_range(1.0, 3.0)` means it rests for 1 to 3 seconds.

Call `maybe_idle()` whenever the pet bounces. Update your bounce code from “Bounce off the edges” so it looks like this:

```gdscript
	if window_position.x <= 0 or window_position.x >= screen_size.x - window_size.x:
		direction.x *= -1
		animated_sprite.flip_h = !animated_sprite.flip_h
		maybe_idle()
```

While it's resting, the pet shouldn't move. Add this at the very top of `_physics_process`

```gdscript
func _physics_process(delta: float) -> void:
	if is_idling:
		idle_timer -= delta
		if idle_timer <= 0:
			is_idling = false
			animated_sprite.play("Walk")
		return
```

### Pick it up and drag it around

This is what the Area2D and CollisionShape2D are for: they detect when you click on the pet. Get a reference to the Area2D with a new `@onready` line

```gdscript
@onready var animated_sprite = $AnimatedSprite2D
@onready var area = $Area2D
```

Add two variables for dragging

```gdscript
var is_dragging = false
var drag_offset = Vector2()
```

`drag_offset` remembers where on the pet you grabbed it, so the pet doesn't jump so its corner snaps to your mouse.

Add a function that runs when you click on the Area2D:

```gdscript
func _on_area_input(_viewport, event, _shape_idx):
	if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT:
		if event.pressed:
			is_dragging = true
			var mouse_pos = Vector2(DisplayServer.mouse_get_position())
			var win_pos = Vector2(DisplayServer.window_get_position())
			drag_offset = mouse_pos - win_pos
		else:
			is_dragging = false
```

When you press the left mouse button, dragging starts and we remember the offset. When you let go, dragging stops and the pet walks on.

Connect this function to the Area2D's `input_event` signal, so Godot calls it on a click. Add this to `_ready()`:

```gdscript
func _ready():
	screen_size = Vector2(DisplayServer.screen_get_size())
	animated_sprite.play("Walk")
	area.input_event.connect(_on_area_input)
```

Finally, make the window follow the mouse while you're dragging. Add this at the very top of `_physics_process()`

```gdscript
func _physics_process(delta: float) -> void:
	if is_dragging:
		var mouse_pos = Vector2(DisplayServer.mouse_get_position())
		var new_win_pos = mouse_pos - drag_offset
		DisplayServer.window_set_position(Vector2i(new_win_pos))
		return

	if is_idling:
```

This goes first because dragging should win over everything else. If you're holding the pet, it shouldn't be resting or walking.

Something doesn't work? Compare your script with this one.

<details>
<summary>The whole script</summary>

```gdscript
extends Node2D

var speed = 300
var direction = Vector2(1,0)
var screen_size = Vector2()
var window_size = Vector2(200, 200)

var idle_timer = 0.0
var is_idling = false

var is_dragging = false
var drag_offset = Vector2()

@onready var animated_sprite = $AnimatedSprite2D
@onready var area = $Area2D

func _ready():
	screen_size = Vector2(DisplayServer.screen_get_size())
	animated_sprite.play("Walk")
	area.input_event.connect(_on_area_input)

func _physics_process(delta: float) -> void:
	if is_dragging:
		var mouse_pos = Vector2(DisplayServer.mouse_get_position())
		var new_win_pos = mouse_pos - drag_offset
		DisplayServer.window_set_position(Vector2i(new_win_pos))
		return

	if is_idling:
		idle_timer -= delta
		if idle_timer <= 0:
			is_idling = false
			animated_sprite.play("Walk")
		return

	var window_position = Vector2(DisplayServer.window_get_position())
	window_position += direction * speed * delta
	window_position.x = clamp(window_position.x, 0, screen_size.x - window_size.x)
	window_position.y = clamp(window_position.y, 0, screen_size.y - window_size.y)
	DisplayServer.window_set_position(Vector2i(window_position))

	if window_position.x <= 0 or window_position.x >= screen_size.x - window_size.x:
		direction.x *= -1
		animated_sprite.flip_h = !animated_sprite.flip_h
		maybe_idle()

func maybe_idle():
	if randf() < 0.3:
		is_idling = true
		idle_timer = randf_range(1.0, 3.0)
		animated_sprite.play("Idle")

func _on_area_input(_viewport, event, _shape_idx):
	if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT:
		if event.pressed:
			is_dragging = true
			var mouse_pos = Vector2(DisplayServer.mouse_get_position())
			var win_pos = Vector2(DisplayServer.window_get_position())
			drag_offset = mouse_pos - win_pos
		else:
			is_dragging = false
```

</details>

If you set up GitHub, commit your changes now.

```shell
git add .
git commit -m "I did it!!!"
git push
```

## Make it your own

Don't stop at the pet from this guide. Change the sprite, the speed, the way it moves and what it does, and try something different. Here are things you can add, each one a small change to the script you already have. [Godot desktop pet extras](/guides/playground-godot-pet-extras/) shows you how to do every one of them:

- Click the pet
- Double click
- Right-click menu
- Hover
- Scroll wheel
- Keyboard shortcut
- Follow the mouse
- Throw
- Sound effect
- Speech bubble
- Particles
- Shader
- Face direction
- Timer
- Random
- Clock
- States
- Save and load
- Fall to the taskbar
- Click-through
- Second window
- Open a website
- Clipboard
- Text to speech

If you need ideas or help, ask in the #playground channel on the Hack Club Slack.

## Publish your pet

### Export your pet and put it on itch.io

To publish your pet, we need to export your project as a downloadable app and put it on a distribution platform such as itch.io!

The first step is to install Godot's export templates. Open **Editor > Manage Export Templates…**

![Godot's Editor menu, open, with Manage Export Templates… highlighted.](https://cdn.hackclub.com/01a2b4a9-4d6e-7430-9dbd-10d7406834af/export-templates.webp)

We're exporting for desktop, so select Desktop. When you have the platform you want to publish to selected, click **Install Selected Templates**.

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-ba15-784f-ace1-08e7e06dbb67/install-templates-poster.webp" aria-label="Screen recording: in the Export Templates window, choosing Desktop and clicking Install Selected Templates."><source src="/guides/playground-desktop-pet/install-templates.mp4" type="video/mp4"></video>

They should then install and show up under the Installed Templates menu.

![Godot's Installed Templates list, with the Windows and Linux templates in it.](https://cdn.hackclub.com/01a2b4a9-55b3-7b2c-a03b-9e7eea99fef7/installed-templates.webp)

You can now export your project! Open the export menu under **Project > Export…**

![Godot's Project menu, open, with Export… highlighted.](https://cdn.hackclub.com/01a2b4a9-5eff-74dc-bba1-5848bd9df8ac/export-button.webp)

To export for Windows, in the Export window click **Add… > Windows Desktop**.

![The Add… list in Godot's Export window: Android, iOS, Linux, macOS, visionOS, Web, and Windows Desktop, which is highlighted.](https://cdn.hackclub.com/01a2b4a9-6552-75d0-9da5-194d6cb6e2d3/add-windows.webp)

Turn on **Embed PCK** so the project is only one file.

![The Windows Desktop preset in Godot's Export window, with Embed PCK turned on under Binary Format.](https://cdn.hackclub.com/01a2b4a9-6da0-71cb-a74d-4f65cbfecd45/embed-pck.webp)

And then click **Export Project…**

![The Export Project… button at the bottom of Godot's Export window.](https://cdn.hackclub.com/01a2b4a9-73e1-721c-aff3-ece446337496/export-project-1.webp)

 

![Godot's save window for the export, with Export With Debug off, and Cancel and Save buttons.](https://cdn.hackclub.com/01a2b4a9-7a42-762f-adc8-becc035386ff/export-project-2.webp)

Export to your Downloads, or somewhere else temporary, because you don't want this in your project folder.

#### It's time to upload your project to itch.io!

1.  Sign in or create an account on itch.io.
2.  Open the creator dashboard at [itch.io/dashboard](https://itch.io/dashboard)
3.  And create a new project.

![The Create new project button on itch.io's creator dashboard.](https://cdn.hackclub.com/01a2b4a9-82b3-7316-9caf-5f581f8bf3ee/itch-new-project.webp)

Fill it out!!!! Add a cover image, a tagline, a name and screenshots for the world to see.

![itch.io's new project page, filled out with the title Crow pet, a tagline, a cover image of a crow over a green hill, and an Add screenshots button.](https://cdn.hackclub.com/01a2b4a9-8afd-77ac-9449-392f18605eca/itch-fill-out.webp)

Scroll down and upload the playable files.

<video controls muted loop playsinline preload="none" width="600" poster="https://cdn.hackclub.com/01a2b62f-baa3-72d3-ae86-52bfec7a2a4c/itch-upload-poster.webp" aria-label="Screen recording: on itch.io's project page, scrolling down to Uploads and uploading crowpet.exe, with a progress bar."><source src="/guides/playground-desktop-pet/itch-upload.mp4" type="video/mp4"></video>

And then set the visibility to public.

![itch.io's Visibility and access setting, with Public selected.](https://cdn.hackclub.com/01a2b4a9-9346-769c-b33e-a95e4ed2a4e7/itch-visibility.webp)
