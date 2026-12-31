---
title: "Godot desktop pet extras"
description: "Small features to add to a Godot desktop pet, from clicks and timers to speech bubbles and saving."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/playground"
ysws: playground
topics: [Games]
languages: ["GDScript"]
difficulty: intermediate
time: "10 minutes per feature"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-dcae-7fe9-8eef-3f12bd8383db/playground-godot-pet-extras.png"
---

Each section adds one feature to the pet from the [main Godot pet guide](/guides/playground-godot-pet/). Pick the ones you want.

The examples that move the window or find the taskbar work on Windows, macOS and Linux with X11. With the Wayland display driver, the desktop positions the window and Godot reports the whole screen as usable.

## Add a keyboard shortcut in Godot

### Let's give your pet a keyboard shortcut!

Pets are more fun when you can tell them what to do! In Godot, a key press is given a name in the Input Map, and your code asks if that name was pressed.

![A pet on a Windows desktop. Space is pressed three times, and the pet does a flip each time, with "flip!" above it.](https://cdn.hackclub.com/01a2b4a7-9bbd-768f-88b5-d25defbd8ae9/result.gif)

I made mine do a flip every time you press Space, but what your pet does, and which key does it, is up to you.

### Add an action

An action is just a name for something you can do, like "flip". Click Project > Project Settings…, then open the Input Map tab at the top.

type your action’s name into the Add New Action box, then click Add.

![The Input Map tab of Project Settings, with flip typed into the Add New Action box and the Add button highlighted.](https://cdn.hackclub.com/01a2b4a7-a383-7f71-a1fc-96245b7aee9d/1-add-an-action.png)

### Give it a key

your new action shows up in the list, click the + at the end of its row.

![The Input Map list with the action flip in it, and the + at the end of its row highlighted.](https://cdn.hackclub.com/01a2b4a7-abec-73ba-8ccf-adc7f63e91ab/2-the-new-action.png)

a window will pop up that says Listening for Input, now just press the key you want, like Space. Then click OK.

![The Event Configuration window, with the Listening for Input box highlighted.](https://cdn.hackclub.com/01a2b4a7-b262-7933-9d30-09f8ae8b9bda/3-pick-a-key.png)

One thing to know: your key only works while your pet’s window has focus, so click your pet first when you try it. Godot can’t hear keys while another app is in front.

### Check for it from code

to find out if the key was pressed, ask for it by name. Put this in a `_process` function, so it checks every frame

```gdscript
if Input.is_action_just_pressed("flip"):
	$AnimatedSprite2D.flip_v = !$AnimatedSprite2D.flip_v
```

that turns your pet upside down, and a second press turns it back. Mine spins all the way round instead, but what it does is up to you.

That’s it!

### Want more?

You can add more than one key to an action, use the mouse or a gamepad, check if a key is being held down, and a lot more. It’s all in the [Input Map docs](https://docs.godotengine.org/en/stable/tutorials/inputs/input_examples.html) and the [Input class docs](https://docs.godotengine.org/en/stable/classes/class_input.html).

## Add a right click menu in Godot

### Let's give your pet a right-click menu!

Pets are more fun when you can tell them what to do! In Godot, a menu is a `PopupMenu` node.

![A pet on a Windows desktop. The cursor right-clicks it, a menu with Sit and Quit opens, and the cursor picks Sit. The pet sits down.](https://cdn.hackclub.com/01a2b4a7-b9ed-7b8f-a84b-69175e423238/result.gif)

I made mine have Sit and Quit, but what your pet’s menu has, and what each item does, is up to you.

### Add a PopupMenu

In the Scene panel (top left), click + to add a new node.

type PopupMenu into the search bar, select it, and click Create.

![The Create New Node window, with PopupMenu typed in the search box and PopupMenu picked in the list.](https://cdn.hackclub.com/01a2b4a7-c147-7471-bf51-cafee81ea116/1-add-the-node.png)

### Give it some items

a PopupMenu starts out empty and hidden. to add an item, run

```gdscript
$PopupMenu.add_item("Sit", 0)
```

the text is what shows in the menu, and the number is the item’s id, you’ll use it in a moment. Add as many as you like.

### Open it on a right-click

the same way you check for a left click, check for `MOUSE_BUTTON_RIGHT`. then open the menu where the mouse is

```gdscript
$PopupMenu.popup_on_parent(Rect2i(Vector2i(event.position), Vector2i.ZERO))
```

`event.position` is where you clicked inside your pet’s window, and `popup_on_parent` opens the menu relative to that window. Our window is only 200 pixels wide, but that’s fine, the menu is small. Godot keeps it in view if you click near the edge.

### Find out what was picked

whenever an item is picked, the menu sends out `id_pressed` with that item’s id. connect it to a function

```gdscript
$PopupMenu.id_pressed.connect(_on_menu_pressed)
```

and in the function, check which id you got

```gdscript
func _on_menu_pressed(id):
	if id == 0:
		print("sit!")
```

That’s it!

### Want more?

You can add separators and checkboxes, make submenus, turn items off, and a lot more. It’s all in the [PopupMenu docs](https://docs.godotengine.org/en/stable/classes/class_popupmenu.html).

## Add a shader to your Godot pet

### Let's make our pet flash!

Pets are more fun when they can change how they look! In Godot, a `ShaderMaterial` runs a tiny program called a shader on every pixel of a node, so you can tint it, flash it, wobble it and more.

![A pet on a Windows desktop. The cursor clicks it three times, and each time it flashes white and fades back, with "flash!" shown above it.](https://cdn.hackclub.com/01a2b4a7-c9c3-7865-bb8e-e9556c085355/result.gif)

I made mine flash white every time you click it, but what your pet does to its pixels, and when, is up to you.

### Add a ShaderMaterial

A material isn’t a node, it’s a property of one. Select your AnimatedSprite2D, and scroll down in the inspector on the right until you find Material.

![The Inspector for AnimatedSprite2D, with the Material box highlighted. It says empty.](https://cdn.hackclub.com/01a2b4a7-d27b-7279-9314-c6796a6d4fa4/1-add-the-material.png)

click the box, and pick ShaderMaterial from the list.

![The Material list, with ShaderMaterial highlighted.](https://cdn.hackclub.com/01a2b4a7-daf4-765b-ace5-2ace9b552b73/2-new-shader-material.png)

### Give it a shader

click your new ShaderMaterial to open it, then click the Shader box, pick New Shader…, and click Create.

![The Inspector for ShaderMaterial, with the Shader box highlighted. It says empty.](https://cdn.hackclub.com/01a2b4a7-e163-754f-8915-ea2235b5b1a1/3-add-the-shader.png)

the Shader Editor opens at the bottom. Delete what’s in there and paste this in

```glsl
shader_type canvas_item;

uniform float flash : hint_range(0.0, 1.0) = 0.0;

void fragment() {
	COLOR.rgb = mix(COLOR.rgb, vec3(1.0), flash);
}
```

`fragment()` runs for every pixel of your pet, and `COLOR` is that pixel’s colour. This blends it towards white by `flash`, and keeps the see-through parts see-through. Just enough for a flash!

A `uniform` is a variable that your code can set from outside the shader. Click your ShaderMaterial again and you’ll find Flash under Shader Parameters, try dragging it! It works with the Compatibility renderer too.

### Change it from code

whenever you want your pet to flash, run

```gdscript
$AnimatedSprite2D.material.set_shader_parameter("flash", 1.0)
```

and set it back to `0.0` to go back to normal.

That’s it!

### Want more?

You can change colours, make the pet wobble, draw an outline, fade it out, and a lot more. It’s all in the [ShaderMaterial docs](https://docs.godotengine.org/en/stable/classes/class_shadermaterial.html) and the [shading language docs](https://docs.godotengine.org/en/stable/tutorials/shaders/shader_reference/canvas_item_shader.html).

## Add randomness to a Godot pet

### Let's make your pet unpredictable!

Pets are more fun when they don’t do the same thing every time! In Godot, you can get a random number or a random pick with a few built-in functions.

![A pet on a Windows desktop. The cursor picks it up and drops it three times, and each drop shows a line picked from a list under it, like "yay!" or "boop!".](https://cdn.hackclub.com/01a2b4a7-e8b1-7c4b-95e6-ca26d879ab57/result.gif)

I made mine say a random line from a list every time you drop it, but what your pet does at random, and when, is up to you.

### No node needed

Unlike most things in Godot, there’s nothing to add to the Scene panel here. These are functions that work anywhere in your code, so just type them into your script.

### A random number

to get a random whole number, run

```gdscript
var roll = randi_range(1, 6)
```

that gives a number from 1 to 6, and both ends can come up. For a number with a decimal point, use `randf_range`.

```gdscript
var seconds = randf_range(1.0, 3.0)
```

### A random chance

to do something only some of the time, run

```gdscript
if randf() < 0.3:
	print("this happens 30% of the time")
```

`randf()` gives a random number from 0 to 1, so `< 0.3` is true about 3 times out of 10. Make the number smaller for rarer, bigger for more often.

### A random pick

to pick one thing out of a list, put your things in an array and run

```gdscript
var line = ["hi!", "hello!", "yay!"].pick_random()
```

That’s it!

### Want more?

You can seed the random numbers, shuffle an array, pick by weight, and a lot more. It’s all in the [Godot docs on random numbers](https://docs.godotengine.org/en/stable/tutorials/math/random_number_generation.html), and the functions are listed in the [@GlobalScope docs](https://docs.godotengine.org/en/stable/classes/class_@globalscope.html).

## Detect a double click in Godot

### Let's make our pet react to a double click!

Pets are more fun when they notice how you click them! In Godot, every mouse click arrives as an `InputEventMouseButton`, and it knows whether it was a double click.

![A pet on a Windows desktop. The cursor clicks it once and nothing happens. Then the cursor double-clicks it, and it spins with "double click!" shown above it.](https://cdn.hackclub.com/01a2b4a7-f16c-787c-8f3a-09e1901aad74/result.gif)

I made mine spin when you double-click it, but what your pet does, and whether it cares, is up to you.

### Check for it

A double click isn’t a node, so there’s nothing to add in the Scene panel. We just check for it in code.

put this wherever your pet gets its mouse clicks, like an `_input(event)` function

```gdscript
if event is InputEventMouseButton and event.pressed and event.double_click:
	print("double click!")
```

swap the `print` for whatever you want your pet to do.

`pressed` makes it run once, when the button goes down. The first click of a double click still arrives as a normal click, so your pet gets both.

That’s it!

### Want more?

You can tell which button was clicked, where, and whether keys like Shift were held, and a lot more. It’s all in the [InputEventMouseButton docs](https://docs.godotengine.org/en/stable/classes/class_inputeventmousebutton.html).

## Give your Godot pet a speech bubble

### Let's give your pet something to say!

Pets are more fun when they can talk! In Godot, text is shown by a `Label` node.

![A pet on a Windows desktop. The cursor picks it up and drops it, and "hi!" shows above it for a moment each time it lands.](https://cdn.hackclub.com/01a2b4a7-f80c-7f1a-b87a-4fb290f5c472/result.gif)

I made mine say hi every time you drop it, but what your pet says, and when, is up to you.

### Add a Label

In the Scene panel (top left), click + to add a new node.

type Label into the search bar, select it, and click Create.

![The Create New Node window, with Label typed in the search box and Label picked in the list.](https://cdn.hackclub.com/01a2b4a8-00a5-7ca5-91d7-76790f081563/1-add-the-node.png)

### Give it some text

select your Label, and type what you want it to say into Text in the inspector on the right.

![The Inspector for Label, with the Text box highlighted and "hi!" typed in it.](https://cdn.hackclub.com/01a2b4a8-0905-7c23-ace9-5ff7547cfd8f/2-set-the-text.png)

then drag the Label in the 2D view to sit above your pet. Our window is only 200 pixels wide, so anything past its edge gets cut off.

### Change it from code

whenever you want your pet to say something else, run

```gdscript
$Label.text = "hi!"
```

### Show it and hide it

a Label can be hidden, the eye next to it in the Scene panel (top left) does that while you’re building.

![The Scene panel, with the eye next to Label highlighted. It is closed, so the Label is hidden.](https://cdn.hackclub.com/01a2b4a8-117a-7df9-88ca-546c372b1f5c/3-show-and-hide.png)

to show it from code, run

```gdscript
$Label.visible = true
```

and set it to `false` to hide it again.

That’s it!

### Want more?

You can change the font and its size, change the colour, wrap long text onto more lines, and a lot more. It’s all in the [Label docs](https://docs.godotengine.org/en/stable/classes/class_label.html).

## Give your Godot pet states

### Let's give your pet some moods!

Pets are more fun when they do different things at different times! In Godot, we can keep track of what our pet is doing with an `enum` and a `match`. These are part of GDScript, so there is no node to add this time.

![A pet on a Windows desktop. It walks with "walking!" above it. The cursor clicks it, it stops and "zzz..." shows above it, then another click wakes it up and it walks again.](https://cdn.hackclub.com/01a2b4a8-19d9-7d05-9aa8-12305f12de3d/result.gif)

I made mine walk and sleep, and a click switches between the two, but which states your pet has, and what flips them, is up to you.

### Name the states

at the top of your pet’s script, write

```gdscript
enum State { WALK, SLEEP }
var state = State.WALK
```

An `enum` is just a list of names, so we can write `State.SLEEP` instead of remembering that sleep is the number 1. `state` is where we keep which one our pet is in right now.

### Do something for each one

a `match` looks at `state` and runs only the part that fits.

```gdscript
match state:
	State.WALK:
		$Label.text = "walking!"
	State.SLEEP:
		$Label.text = "zzz..."
```

I put mine in a little function that I call whenever the state changes. To change it, run

```gdscript
state = State.SLEEP
```

That’s it!

### Want more?

You can add as many states as you like, and `match` can do a lot more than names. It’s all in the [GDScript reference](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_basics.html#match).

## Let clicks pass through your Godot pet window

### Let's let clicks through!

Our pet’s window is a 200 by 200 square, even though the pet only fills the middle of it. The empty parts still catch clicks, so they get in the way of whatever is behind them. In Godot, `DisplayServer.window_set_mouse_passthrough()` lets clicks fall through to the desktop.

![A pet on a Windows desktop, dropped on a button in another window. The cursor clicks the button right next to the pet, in the empty part of the pet’s window, and the button reacts. Then the cursor picks the pet up and drags it away.](https://cdn.hackclub.com/01a2b4a8-226c-729e-8d55-ddccc806603b/result.gif)

I made mine let clicks through everywhere except on the pet itself, so I can still pick it up, but what your pet lets through is up to you.

### Say where the pet is

there’s no node to add for this, we just tell Godot which part of the window should still take clicks. That part is a polygon, a list of corner points in the window, where (0, 0) is the top left corner.

whenever you want to set it, run (once when your pet starts is enough)

```gdscript
DisplayServer.window_set_mouse_passthrough(PackedVector2Array([
	Vector2(52, 52), Vector2(148, 52), Vector2(148, 148), Vector2(52, 148)]))
```

Clicks inside those four corners still go to your pet, and clicks anywhere else go to whatever is behind it. Our pet sits in the middle of a 200 by 200 window, so I drew a square around it. Just enough for your pet!

### One catch on Windows

on Windows, anything outside the polygon isn’t drawn at all, so make sure it covers everything you want to see, like a speech bubble. On macOS and Linux it’s still drawn, it just doesn’t take clicks.

To turn it off again, pass an empty array.

That’s it!

### Want more?

You can use any shape, not just a square, and set it on other windows too. It works on Windows, macOS and Linux (X11). It’s all in the [DisplayServer docs](https://docs.godotengine.org/en/stable/classes/class_displayserver.html#class-displayserver-method-window-set-mouse-passthrough).

## Make your Godot pet face where it walks

### Let's make your pet turn around!

Pets feel alive when they look at things! In Godot, an `AnimatedSprite2D` can flip itself, so you only have to draw your pet facing one way.

![A pet on a Windows desktop. The cursor moves from the left of the screen to the right and back, and the pet turns to face it each time, with "left!" and "right!" shown above it.](https://cdn.hackclub.com/01a2b4a8-2a02-7192-8b8d-b0d8a732b2c4/result.gif)

I made mine turn to face the cursor as it moves from one side to the other, but what your pet looks at, and when, is up to you.

### Find the flip

you already have an AnimatedSprite2D in your scene, from when we made the pet.

select it in the Scene panel (top left), then look for Flip H in the inspector on the right. It’s under Offset, so click Offset to open it if you can’t see it.

![The Inspector for AnimatedSprite2D, with Flip H and Flip V highlighted.](https://cdn.hackclub.com/01a2b4a8-333e-7c1e-b00e-f56a099c68af/1-flip-it.png)

tick Flip H and your pet turns to face the other way. Flip V does the same, but upside down.

### Flip it from code

whenever you want your pet to turn around, run

```gdscript
$AnimatedSprite2D.flip_h = true
```

and set it to `false` to turn it back.

### Face the cursor

to make your pet look at the cursor, we can set `flip_h` to whether the cursor is to the left of the pet. Our window is 200 pixels wide, so the middle of our pet is 100 pixels in.

```gdscript
$AnimatedSprite2D.flip_h = DisplayServer.mouse_get_position().x < DisplayServer.window_get_position().x + 100
```

I run that every frame, in `_physics_process`, so the pet turns the moment the cursor crosses over it.

That’s it!

### Want more?

You can flip it up and down with `flip_v`, move it with Offset, and a lot more. It’s all in the [AnimatedSprite2D docs](https://docs.godotengine.org/en/stable/classes/class_animatedsprite2d.html).

## Make your Godot pet fall to the taskbar

### Let’s drop it on the taskbar!

Pets are more fun when they know where the desktop ends! In Godot, you can ask the screen where the usable part stops with `DisplayServer.screen_get_usable_rect()`.

![A pet on a Windows desktop. The cursor picks it up and drops it, and "whee!" shows above it as it falls and lands on top of the taskbar.](https://cdn.hackclub.com/01a2b4a8-3b68-7643-9b03-d2ea16a6f6e4/result.gif)

I made mine fall when you drop it, and land on top of the taskbar, but what your pet does with the edge of the screen is up to you.

### The whole screen, and the usable part

`DisplayServer.screen_get_size()` gives you the size of the whole screen, with the taskbar underneath everything.

`DisplayServer.screen_get_usable_rect()` gives you just the part that isn’t covered up, as a rectangle with a position and a size. On Windows that’s everything above the taskbar (on macOS it leaves out the Dock and the menu bar).

### Find the top of the taskbar

the bottom of that rectangle is where the taskbar starts, so to get its y position, run

```gdscript
var usable = DisplayServer.screen_get_usable_rect()
var taskbar_y = usable.end.y
```

Windows are placed by their top left corner, so to stand your pet on the taskbar, set its window’s y to `taskbar_y` minus the window’s height. If there are 20 transparent pixels below your pet’s feet, add 20 back to the window’s y so the feet reach the taskbar.

That’s it!

### Want more?

If the taskbar is on the side or the top of the screen, `usable.position` and `usable.size` change to match. It’s all in the [DisplayServer docs](https://docs.godotengine.org/en/stable/classes/class_displayserver.html).

## Make your Godot pet follow the mouse

### Let's follow the mouse!

Your pet can know where the mouse is anywhere on the screen, not just when it’s over the pet. In Godot, the `DisplayServer` tells us.

![A pet on a Windows desktop. The cursor moves to a new spot four times, and each time "this way!" shows above the pet as it walks over to the cursor and rests there.](https://cdn.hackclub.com/01a2b4a8-43ee-7e26-913e-a1cbee1d16cf/result.gif)

I made mine walk toward the cursor, but what your pet does with the mouse is up to you.

### Where’s the mouse?

`DisplayServer` isn’t a node, so there’s nothing to add in the Scene panel. We just ask it in code.

whenever you want to know where the mouse is, run

```gdscript
var mouse = DisplayServer.mouse_get_position()
```

That’s the mouse’s position on your whole screen, in pixels, with (0, 0) in the top left corner of the screen. It doesn’t matter where your pet’s window is.

### Where’s your pet?

your pet lives in a window, and the window has a position on the screen too, in the same pixels.

```gdscript
var window = DisplayServer.window_get_position()
```

That’s the top left corner of the window. Since ours is 200 by 200, add (100, 100) to get the pet’s middle.

if you want the mouse inside your window instead, take one from the other: `mouse - window`.

### Which way is the mouse?

Take where the pet is away from where the mouse is, and you get an arrow from one to the other. Make it 1 long with `normalized()`, and now you have a direction!

```gdscript
var pet = Vector2(DisplayServer.window_get_position()) + Vector2(100, 100)
var direction = (Vector2(DisplayServer.mouse_get_position()) - pet).normalized()
```

we wrap the positions in `Vector2(...)` because they come out as `Vector2i`, which can’t be normalized.

That’s it! Move your pet along that direction and it heads for the mouse.

### Want more?

You can move the mouse, find the size of the screen, and a lot more. It’s all in the [DisplayServer docs](https://docs.godotengine.org/en/stable/classes/class_displayserver.html).

## Make your Godot pet notice the mouse

### Let's make your pet notice the mouse!

Pets are more fun when they react to you! In Godot, an `Area2D` tells you when the mouse moves over it, and when it leaves.

![A pet on a Windows desktop. The cursor moves over it and it grows a little, then the cursor leaves and it shrinks back. This happens twice.](https://cdn.hackclub.com/01a2b4a8-4b75-7c1e-9b04-b096a6777d66/result.gif)

I made mine grow a little while the cursor is over it, but what your pet does when it notices the mouse is up to you.

### Use your Area2D

your pet already has an Area2D from when we made the scene, with a CollisionShape2D under it. That shape is the part of your pet that notices the mouse. Just enough for your pet!

select your Area2D, then click the Signals tab next to the Inspector (top right).

you’ll see a list of signals, these are things the node can tell you about. The two we want are `mouse_entered()` and `mouse_exited()`.

![The Signals panel for Area2D, with mouse_entered() and mouse_exited() highlighted in the Signals list.](https://cdn.hackclub.com/01a2b4a8-5321-7059-be46-63c871b09fe7/1-find-the-signals.png)

### Connect them

in your script’s `_ready()`, connect each signal to what you want to happen. I made mine change the size of my sprite:

```gdscript
$Area2D.mouse_entered.connect(func(): $AnimatedSprite2D.scale = Vector2(1.3, 1.3))
$Area2D.mouse_exited.connect(func(): $AnimatedSprite2D.scale = Vector2(1, 1))
```

whatever you put after `func():` runs when the mouse comes in, and when it leaves.

That’s it!

### Want more?

You can also tell when the mouse moves from one shape to another, and a lot more. It’s all in the [CollisionObject2D docs](https://docs.godotengine.org/en/stable/classes/class_collisionobject2d.html), which Area2D builds on, and the [Area2D docs](https://docs.godotengine.org/en/stable/classes/class_area2d.html).

## Make your Godot pet react to a click

### Let's make our pet hop!

Pets are more fun when they move around when you poke them! In Godot, a `Tween` changes a property a little each frame, so it slides from one value to another.

![A pet on a Windows desktop. The cursor clicks it twice, and each time it hops and squashes with "click!" shown above it. Then the cursor drags it, and it doesn’t hop.](https://cdn.hackclub.com/01a2b4a8-5bb8-7897-9c4e-a393ca10f172/result.gif)

I made mine hop when you click it, but not when you drag it, and what your pet does when it’s clicked is up to you.

### Make a Tween

A Tween isn’t a node, so there’s nothing to add in the Scene panel. We just make one in code.

whenever you want your pet to move, run

```gdscript
var tween = create_tween()
tween.tween_property($AnimatedSprite2D, "offset:y", -30.0, 0.15)
tween.tween_property($AnimatedSprite2D, "offset:y", 0.0, 0.15)
```

Each `tween_property` is one move: the thing to change, the property, where it should end up, and how many seconds it takes. They run one after the other, so this goes up 30 pixels and then back down. Hop!

`offset` moves the picture without moving the sprite itself, so the pet’s click area stays where it is.

### A click or a drag?

Pressing and letting go of the mouse is both a click and a drag. What’s different is how far the mouse moved in between, so if you want to tell them apart, compare where you pressed with where you let go.

That’s it!

### Want more?

A Tween can change almost any property, make it speed up or slow down smoothly, run moves at the same time, loop, and a lot more. It’s all in the [Tween docs](https://docs.godotengine.org/en/stable/classes/class_tween.html).

## Make your Godot pet talk

### Let's make your pet talk!

Pets are more fun when they can talk out loud! In Godot, your computer’s own voice is used through `DisplayServer.tts_speak()`, there’s no node to add.

![A pet on a Windows desktop. The cursor picks it up and drops it, and "hello!" shows above it each time it lands. The GIF has no sound, so the caption shows what the pet says.](https://cdn.hackclub.com/01a2b4a8-6338-7b57-afdd-e9a491381fbe/result.gif)

I made mine say hello every time you drop it (a GIF can’t play sound, so the "hello!" is there to show what it said), but what your pet says, and when, is up to you.

### Turn it on

text to speech is off by default, and Godot only switches it on the first time you use it, so let’s switch it on from the start.

Click Project > Project Settings… (top left), then switch on Advanced Settings (top right).

then click Audio > General on the left, and tick Text to Speech.

![Project Settings, with Advanced Settings switched on, Audio > General picked on the left, and Text to Speech ticked.](https://cdn.hackclub.com/01a2b4a8-6d0f-79fe-8355-92899d5e9be0/1-turn-it-on.png)

### Pick a voice

every computer has its own voices, so we ask for the English ones and take the first, run

```gdscript
var voices = DisplayServer.tts_get_voices_for_language("en")
```

If your computer has no English voice, that list is empty, so it’s worth checking `voices.is_empty()` before you use it.

### Say something

whenever you want your pet to say something, run

```gdscript
if not voices.is_empty():
	DisplayServer.tts_speak("hello!", voices[0])
```

That’s it!

### Want more?

You can change the volume, the pitch and the speed, stop it, find out when it’s finished, and a lot more. It’s all in the [DisplayServer docs](https://docs.godotengine.org/en/stable/classes/class_displayserver.html#class-displayserver-method-tts-speak).

## Make your Godot pet tell the time

### Let's make your pet tell the time!

Pets are more fun when they know what time it is! In Godot, the `Time` class asks your computer’s clock, so there’s no node to add.

![A pet on a Windows desktop. The cursor picks it up and drops it, and a greeting with the time shows above it for a moment each time it lands.](https://cdn.hackclub.com/01a2b4a8-74a4-75bc-8815-62581eb1283d/result.gif)

I made mine say good morning, good afternoon or good evening, plus the time, every time you drop it, but what your pet says, and when, is up to you.

### Ask the clock

whenever you want to know the time, run

```gdscript
var time = Time.get_time_dict_from_system()
```

`time` now holds the hour, the minute and the second on your computer right now. `time.hour` goes from 0 to 23, and `time.minute` from 0 to 59.

to show it, put it in some text, like a `Label`:

```gdscript
var time = Time.get_time_dict_from_system()
$Label.text = "%02d:%02d" % [time.hour, time.minute]
```

the `%02d` just keeps the zero, so 9:05 doesn’t turn into 9:5.

### Is it morning?

`time.hour` is just a number, so your pet can check it, and say something different in the morning, in the evening, or in the middle of the night.

```gdscript
var time = Time.get_time_dict_from_system()
if time.hour < 12:
	$Label.text = "good morning!"
```

### What day is it?

the clock knows the day too, it’s in a bigger dictionary:

```gdscript
var day = Time.get_datetime_dict_from_system().weekday
```

`day` is a number, 0 is Sunday and 6 is Saturday.

That’s it!

### Want more?

You can get the date, the time in UTC, a timestamp, and a lot more. It’s all in the [Time docs](https://docs.godotengine.org/en/stable/classes/class_time.html).

## Open a website from a Godot app

### Let's open a website from your pet!

Your pet can open a website too! In Godot, there is no node for this, it’s one line of code: `OS.shell_open()`.

![A pet on a Windows desktop. The cursor clicks it, "opening!" shows above it, and then the browser opens hackclub.com.](https://cdn.hackclub.com/01a2b4a8-7d04-7c5d-85fc-65a668a2789d/result.gif)

I made mine open [hackclub.com](https://hackclub.com) when you click it, but which website, and when it opens, is up to you.

### Open it

whenever you want your pet to open a website, run

```gdscript
OS.shell_open("https://hackclub.com")
```

it opens in the computer’s default browser, so your pet doesn’t need any extra nodes or settings. Just enough for your pet!

### Files and folders too

`OS.shell_open()` asks the computer to open whatever you give it with the right program. So a website opens in your browser, and a folder’s path opens it in the file explorer.

That’s it!

### Want more?

It’s a good one to use carefully, a pet that opens a website every few seconds gets annoying fast. Everything else is in the [OS docs](https://docs.godotengine.org/en/stable/classes/class_os.html#class-os-method-shell-open).

## Play a sound effect in Godot

### Let's make some noise!

Pets are more fun when they make sounds! In Godot, sounds are played by an `AudioStreamPlayer` node.

![A pet on a Windows desktop. The cursor picks it up and drops it, and "boop!" shows above it each time it lands.](https://cdn.hackclub.com/01a2b4a8-8474-78de-82bb-1d41fb2c7159/result.gif)

I made mine go boop every time you drop it ([listen here](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/sound-effect/images/result.mp4)), but what your pet plays, and when, is up to you.

### Add an AudioStreamPlayer

In the Scene panel (top left), click + to add a new node.

type AudioStreamPlayer into the search bar, select it, and click Create.

![The Create New Node window, with AudioStreamPlayer typed in the search box and AudioStreamPlayer picked in the list.](https://cdn.hackclub.com/01a2b4a8-8e29-7541-97c1-c9832532b12e/2-add-the-node.png)

### Give it a sound

import your sound into your project’s FileSystem, you can do this by just dragging it in, the same way you did your sprites. `.wav`, `.ogg` and `.mp3` all work.

![The FileSystem panel, with boop.wav in res:// and highlighted.](https://cdn.hackclub.com/01a2b4a8-9586-7362-8b94-24c66f6cadc6/1-add-the-sound.png)

then select your AudioStreamPlayer, and drag your sound onto Stream in the inspector on the right.

![The Inspector for AudioStreamPlayer, with Stream, Volume dB, Pitch Scale, Playing and Autoplay highlighted.](https://cdn.hackclub.com/01a2b4a8-9dc9-73ee-9525-628b5db163c7/properties.png)

Don’t have a sound? You can make retro ones at [sfxr.me](https://sfxr.me), record your own, or find some on [kenney.nl](https://kenney.nl/assets) or [freesound.org](https://freesound.org) as long as the license allows for it.

### Play it

whenever you want your pet to make its sound, run

```gdscript
$AudioStreamPlayer.play()
```

That’s it!

### Want more?

You can change the volume, change the pitch, loop it, stop it, and a lot more. It’s all in the [AudioStreamPlayer docs](https://docs.godotengine.org/en/stable/classes/class_audiostreamplayer.html).

## React to the scroll wheel in Godot

### Let's use the scroll wheel!

Pets are more fun when you can poke at them in more ways than one! In Godot, the scroll wheel is a mouse button, so it arrives as an `InputEventMouseButton`.

![A pet on a Windows desktop. The cursor sits on it and scrolls up, so it grows bigger, then scrolls down, so it shrinks again.](https://cdn.hackclub.com/01a2b4a8-a626-7ec2-9c53-27eb8a354e92/result.gif)

I made mine grow when you scroll up over it and shrink when you scroll down, but what your pet does with the wheel is up to you.

### Listen for it

there’s nothing to add this time! Your pet’s Area2D already sends every mouse event it gets over its `input_event` signal, the same one we used to pick the pet up.

the wheel shows up there with a `button_index` of `MOUSE_BUTTON_WHEEL_UP` or `MOUSE_BUTTON_WHEEL_DOWN`.

### Check for it

in the function that signal calls, the mouse event is called `event`. Check it like this

```gdscript
if event is InputEventMouseButton and event.pressed and event.button_index == MOUSE_BUTTON_WHEEL_UP:
	print("scrolled up!")
```

the wheel sends a press and a release for every notch, so checking `event.pressed` makes sure it only counts once.

Yours will only hear the wheel while the cursor is over your pet. If you want it to hear the wheel anywhere over your pet’s window, the same check works inside `_input(event)`.

Use `MOUSE_BUTTON_WHEEL_DOWN` for scrolling the other way.

That’s it!

### Want more?

You can read how far a scroll went, listen for sideways scrolling, and a lot more. It’s all in the [InputEventMouseButton docs](https://docs.godotengine.org/en/stable/classes/class_inputeventmousebutton.html).

## Read and write the clipboard in Godot

### Let's read what you copied!

Pets are more fun when they notice what you’re up to! In Godot, the clipboard (whatever you last copied) is handled by `DisplayServer`, the same thing your pet already uses to move its window.

![A pet on a Windows desktop. The cursor picks it up and drops it, and "hello, world!" shows above it for a moment. After the next drop it shows "copied again!".](https://cdn.hackclub.com/01a2b4a8-aeb9-7026-9afe-0e1b71fa6de4/result.gif)

Try copying a short greeting for your pet. Only read the clipboard when the player asks, and let them check the text before your pet says it out loud. The last thing they copied might be private.

### Read it

there’s no node to add this time, `DisplayServer` is always there. to get the text on the clipboard, run

```gdscript
var copied = DisplayServer.clipboard_get()
```

that’s a normal piece of text, so you can show it in a `Label`, check what’s in it, or do anything else you’d do with text. If nothing has been copied, you get an empty one (`""`).

### Put something on it

your pet can copy things too, run

```gdscript
DisplayServer.clipboard_set("hi!")
```

and the next time anyone pastes, they get "hi!". Only change it when you mean to though, it’s the player’s clipboard, not just your pet’s!

That’s it!

### Want more?

You can check whether anything is on the clipboard, read an image from it, and a lot more. It’s all in the [DisplayServer docs](https://docs.godotengine.org/en/stable/classes/class_displayserver.html).

## Save and load data in Godot

### Let's make our pet remember!

Pets are better when they remember you! In Godot, values are saved to a file, and loaded back, with a `ConfigFile`.

![A pet on a Windows desktop. The cursor drags it to the top left and drops it, and "saved" shows above it. The app closes and opens again, and the pet comes back at the same spot.](https://cdn.hackclub.com/01a2b4a8-b85c-75e4-ab2d-0c21402344ec/result.gif)

I made mine remember where you left it, so it comes back at the same spot every time you open it, but what your pet remembers is up to you.

### Make a ConfigFile

A ConfigFile is a small text file of named values, and it isn’t a node, so there’s nothing to add in the Scene panel. We just make one in code.

### Save a value

to save something, put it in the ConfigFile with a section name and a key, then save it to a path, like this

```gdscript
var config = ConfigFile.new()
config.set_value("pet", "name", "Bob")
config.save("user://pet.cfg")
```

`"pet"` is the section and `"name"` is the key, you can save as many values as you want, each with its own key.

### Load it back

whenever you want your pet to remember, load the same file and ask for the value by its section and key

```gdscript
var config = ConfigFile.new()
if config.load("user://pet.cfg") == OK:
	var pet_name = config.get_value("pet", "name")
```

The first time your pet runs there’s no file yet, so `load` doesn’t return `OK`. That’s what the `if` is for!

### Where does it go?

`user://` is a folder Godot gives your game for its own files, so it’s the place to save. Not `res://`, that can’t be written to once you export your pet.

Want to see the file? In Godot, click **Project > Open User Data Folder**, and `pet.cfg` is plain text.

That’s it!

### Want more?

You can save positions, numbers, lists, and a lot more, and even remove values or whole sections. It’s all in the [ConfigFile docs](https://docs.godotengine.org/en/stable/classes/class_configfile.html), and [where `user://` is on each computer](https://docs.godotengine.org/en/stable/tutorials/io/data_paths.html).

## Use a Timer in Godot

### Let's make your pet do things on its own!

Pets are more fun when they act without being poked! In Godot, waiting is done by a `Timer` node.

![A pet on a Windows desktop, walking with nobody touching it. Every few seconds a word like "hi!" shows above it for a moment.](https://cdn.hackclub.com/01a2b4a8-c1e8-7458-9de2-b511daea2abc/result.gif)

I made mine say something every 3 seconds, but what your pet does, and how often, is up to you.

### Add a Timer

In the Scene panel (top left), click + to add a new node.

type Timer into the search bar, select it, and click Create.

![The Create New Node window, with Timer typed in the search box and Timer picked in the list.](https://cdn.hackclub.com/01a2b4a8-ca63-7d38-8505-ec9b363e0c60/1-add-the-node.png)

### Set how long it waits

select your Timer, and set Wait Time in the inspector on the right, it’s in seconds.

then turn on Autostart so it starts counting as soon as your pet appears. Leave One Shot off and it will count again and again, turn it on and it only goes off once.

![The Inspector for Timer, with Wait Time, One Shot and Autostart highlighted. Wait Time is 3 seconds and Autostart is on.](https://cdn.hackclub.com/01a2b4a8-d2ad-7731-8a49-11fa39205e97/2-set-the-timer.png)

### Do something when it goes off

every time the Timer runs out it sends out a signal called `timeout`. Connect it to a function of yours and that function runs, in `_ready()` run

```gdscript
$Timer.timeout.connect(say_something)
```

Just a one-off wait, with no node? `await get_tree().create_timer(2.0).timeout` pauses your function for 2 seconds.

That’s it!

### Want more?

You can start and stop it from code, change how long it waits, and a lot more. It’s all in the [Timer docs](https://docs.godotengine.org/en/stable/classes/class_timer.html).

## Throw your Godot pet

### Let's throw the pet!

Pets are more fun when you can fling them! There’s no node for this, it’s just a little maths with where the mouse was a moment ago.

![A pet on a Windows desktop. The cursor picks it up, flicks it across the screen and lets go, and "whoosh!" shows above it as it slides away and slows to a stop.](https://cdn.hackclub.com/01a2b4a9-ea3c-72cf-95a8-ac6826a33d4b/result.gif)

I made mine slide away and slowly stop when you let go, but how far your pet flies, and what it does when it lands, is up to you.

This one changes the script from the [main guide](/guides/playground-godot-pet/), so your pet should already walk and follow your mouse when you drag it. Run it in its own window on a desktop that lets apps move their windows. [Godot’s window positioning](https://docs.godotengine.org/en/stable/classes/class_displayserver.html#class-displayserver-method-window-set-position) has no effect on native Wayland.

### How fast is the mouse?

Speed is just how far something moved, divided by how long it took. Every frame, Godot tells us how long the last frame took in `delta`, and we can ask where the mouse is with `DisplayServer`.

Keep the mouse’s position from last frame in a variable at the top of your script, and the velocity in another, so it’s still there after you let go. A third variable remembers whether the pet is currently flying. Add these under your dragging variables:

```gdscript
var last_mouse = Vector2()
var velocity = Vector2()
var is_thrown = false
```

Then, while the pet is being dragged, measure the speed. Your `_physics_process` already starts with an `if is_dragging:` block. Replace just that block with the one below, leaving your idle and walk code underneath. Checking the mouse button here catches a release even when the cursor has slipped off the sprite.

```gdscript
func _physics_process(delta: float) -> void:
	if is_dragging and not Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT):
		is_dragging = false
		is_thrown = true

	if is_dragging:
		var mouse_pos = Vector2(DisplayServer.mouse_get_position())
		velocity = (mouse_pos - last_mouse) / delta
		last_mouse = mouse_pos
		var new_win_pos = mouse_pos - drag_offset
		DisplayServer.window_set_position(Vector2i(new_win_pos))
		return
```

`velocity` is a `Vector2`, so it knows which way the mouse went as well as how fast. It’s in pixels per second.

### Start and end the throw

When you grab the pet, `last_mouse` needs to start where the mouse is now. Otherwise the first measurement would be the distance from wherever you let go last time. Grabbing should also catch a flying pet and wake a resting one. The physics loop handles letting go, so this function only handles the press. The last `velocity` you measured is how hard the pet was thrown!

Replace your `_on_area_input` function with this:

```gdscript
func _on_area_input(_viewport, event, _shape_idx):
	if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT:
		if event.pressed:
			is_dragging = true
			var mouse_pos = Vector2(DisplayServer.mouse_get_position())
			var win_pos = Vector2(DisplayServer.window_get_position())
			drag_offset = mouse_pos - win_pos
			last_mouse = mouse_pos
			velocity = Vector2.ZERO
			is_thrown = false
			is_idling = false
			speed = 300
			animated_sprite.play("Walk")
```

### Keep it moving, but slower

After the drop, move your pet by `velocity * delta` every frame, the same way it already walks. If that was all, it would fly off forever. To slow it down, pull `velocity` a little closer to zero each frame with `lerp`.

Put this block in `_physics_process`, right after the dragging block and before `if is_idling:`. Keep the existing walk code below both blocks.

```gdscript
	if is_thrown:
		var pos = Vector2(DisplayServer.window_get_position())
		pos += velocity * delta
		pos = pos.clamp(Vector2.ZERO, screen_size - window_size)
		DisplayServer.window_set_position(Vector2i(pos))
		velocity = velocity.lerp(Vector2.ZERO, 2 * delta)
		if velocity.length() < 10:
			velocity = Vector2.ZERO
			is_thrown = false
		return
```

The `clamp` keeps a hard throw from sending your pet off the screen. The bigger the 2, the faster it stops. Once `velocity` is tiny, we set it to zero and the `return` stops happening, so your pet goes back to walking from wherever it landed.

Play the game, grab your pet, flick the mouse and let go. Try catching it mid-throw too. If it drops straight back into a walk, make sure you let go while the mouse is still moving, and check that the velocity lines are inside the `if is_dragging:` block.

That’s it!

### Want more?

`move_toward` can slow it down at a steady rate instead, and `Vector2` can do a lot more. It’s all in the [Vector2 docs](https://docs.godotengine.org/en/stable/classes/class_vector2.html), and `DisplayServer` is in the [DisplayServer docs](https://docs.godotengine.org/en/stable/classes/class_displayserver.html).

## Give your Godot pet a second window

### Let's give your pet a second window!

Pets are more fun when they can drop things! In Godot, an extra window is a `Window` node.

![A pet on a Windows desktop. The cursor picks it up and drops it, and a heart appears at its feet in a window of its own. The pet walks away and the heart stays where it is.](https://cdn.hackclub.com/01a2b4a9-bc96-7f9b-803c-36380017bef4/result.gif)

I made mine drop a heart every time you drop it, and the heart stays put while the pet walks away, but what your pet does with its second window is up to you.

### Add a Window

In the Scene panel (top left), click + to add a new node.

type Window into the search bar, select it, and click Create.

![The Create New Node window, with Window typed in the search box and Window picked in the list.](https://cdn.hackclub.com/01a2b4a9-c409-7240-a34d-2ad8f2bb54c3/1-add-the-node.png)

anything you want inside the window goes under it in the Scene panel, like a Sprite2D for a picture.

### Let it leave your pet’s window

Right now a Window is drawn inside the window it’s in, so anything past your pet’s 200 pixel edge gets cut off. to change that we need to adjust the project’s settings.

Click Project > Project Settings…

search for Embed Subwindows, it’s under Display > Window, and turn it off. If the pet still runs inside the editor, turn off Embed Game on Next Play in the game view’s menu and restart the project.

![Project Settings searched for embed, with Display, Window selected and Embed Subwindows off.](https://cdn.hackclub.com/01a2b4a9-cc96-72b6-be05-0e4be57f2274/2-embed-subwindows.png)

### Size and position

select your Window, and set Size in the inspector on the right. Position is where it sits on your screen, in pixels, counting from the top left corner. Now that we turned Embed Subwindows off it’s a spot on the screen, not a spot in your pet’s window.

![The Inspector for Window, with Position and Size highlighted.](https://cdn.hackclub.com/01a2b4a9-d2fb-79be-a2c8-6832fa554b73/3-size-and-position.png)

You can set it from code too. On Linux with the Wayland display driver, the desktop controls the position and this line has no effect.

```gdscript
$Window.position = Vector2i(400, 300)
```

### No border, no background

open Flags in the inspector, and turn on Borderless and Transparent.

![The Flags section of the Inspector for Window, with Visible, Borderless and Transparent highlighted. Borderless and Transparent are on.](https://cdn.hackclub.com/01a2b4a9-db73-749f-aa4c-be80369ad329/4-flags.png)

then scroll down to Viewport and turn on Transparent BG too.

![The Viewport part of the Inspector for Window, with Transparent BG highlighted and on.](https://cdn.hackclub.com/01a2b4a9-e2ba-7d30-86ce-00452b95aae3/5-transparent-bg.png)

Transparent only works because your pet’s project already has Per Pixel Transparency on, you turned it on when you made the pet see through.

### Show it

a Window starts out visible. If you don’t want it yet, turn off Visible, it’s at the top of Flags, then whenever you want it to appear, run

```gdscript
$Window.show()
```

and `$Window.hide()` makes it go away again.

That’s it!

### Want more?

You can change the title, keep the window on top of everything, stop it from taking focus, let clicks pass through it, and a lot more. It’s all in the [Window docs](https://docs.godotengine.org/en/stable/classes/class_window.html).

## Make your Godot pet burst into hearts

### Let's make some hearts!

Pets are more fun when they shower you with love! In Godot, little bursts like that are made by a `CPUParticles2D` node.

![A pet on a Windows desktop. The cursor picks it up and drops it, and a burst of red hearts floats up from it each time it lands.](https://cdn.hackclub.com/01a2b4a9-9bfa-73be-bc13-aa63700a36de/result.gif)

I made mine burst into hearts every time you drop it, but what your pet gives off, and when, is up to you.

We’re using CPUParticles2D instead of its twin GPUParticles2D because all of its settings sit right in the inspector, with no extra material to make first.

### Add a CPUParticles2D

In the Scene panel (top left), click + to add a new node.

type CPUParticles2D into the search bar, select it, and click Create.

![The Create New Node window, with CPUParticles2D typed in the search box and CPUParticles2D picked in the list.](https://cdn.hackclub.com/01a2b4a9-a255-7b81-87fe-06a6aec2e36e/2-add-the-node.png)

particles come out of the node’s position, so move it to where you want them to start.

### Give it a picture

By default the particles are plain little squares, so let’s give them a picture!

import an image into your project’s FileSystem, you can do this by just dragging it in, the same way you did your sprites.

![The FileSystem panel, with heart.png in res:// and highlighted.](https://cdn.hackclub.com/01a2b4a9-aac3-755c-be27-052742da186f/1-add-the-heart.png)

then select your CPUParticles2D, and drag the image onto Texture in the inspector on the right.

Don’t have one? Draw a tiny one yourself, or find some on [kenney.nl](https://kenney.nl/assets) as long as the license allows for it.

### Set it up

Still in the inspector, there are a few settings to look at.

Amount is how many particles you get, I’m using 8.

turn One Shot on (it’s under Time), so you get one burst instead of a never ending fountain.

One Shot runs one cycle. To get all the hearts at once, set Explosiveness to `1`. Try a Lifetime of `0.6` seconds, Direction `(0, -1)`, Spread `60` degrees, Initial Velocity Min `80` and Max `140`, and Gravity `(0, 200)`. That sends the hearts up in a fan before they fall back down.

Emitting is on by default, so you’ll see your particles the moment the game starts. I turned it off so mine waits for the drop.

![The Inspector for CPUParticles2D, with Emitting, Amount and Texture highlighted, and One Shot highlighted under Time.](https://cdn.hackclub.com/01a2b4a9-b333-76be-97c6-d0ff2a58ea5d/3-the-settings.png)

Your pet’s window is only 200 by 200, so anything that flies outside it gets cut off! Mine stay close to the pet.

### Make it go

whenever you want your pet to give off its particles, run

```gdscript
$CPUParticles2D.restart()
```

or if you like, you can set `emitting` to `true` instead, but it won’t start a new burst until the last one has finished.

```gdscript
$CPUParticles2D.emitting = true
```

That’s it!

### Want more?

You can change which way they fly, how fast, how long they last, their colour and size, and a lot more. It’s all in the [CPUParticles2D docs](https://docs.godotengine.org/en/stable/classes/class_cpuparticles2d.html).
