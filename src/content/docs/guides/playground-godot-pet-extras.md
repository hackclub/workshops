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
time: "1 hour"
finish: false
imported: true
---

Each section adds one feature to the pet from the [main Godot pet guide](/guides/playground-godot-pet/). Pick the ones you want.

## Add a keyboard shortcut in Godot

### Let's give your pet a keyboard shortcut!

Pets are more fun when you can tell them what to do! In Godot, a key press is given a name in the Input Map, and your code asks if that name was pressed.

![A pet on a Windows desktop. Space is pressed three times, and the pet does a flip each time, with "flip!" above it.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/keyboard-shortcut/images/result.gif)

I made mine do a flip every time you press Space, but what your pet does, and which key does it, is up to you.

### Add an action

An action is just a name for something you can do, like "flip". Click Project > Project Settings…, then open the Input Map tab at the top.

type your action’s name into the Add New Action box, then click Add.

![The Input Map tab of Project Settings, with flip typed into the Add New Action box and the Add button highlighted.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/keyboard-shortcut/images/1-add-an-action.png)

### Give it a key

your new action shows up in the list, click the + at the end of its row.

![The Input Map list with the action flip in it, and the + at the end of its row highlighted.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/keyboard-shortcut/images/2-the-new-action.png)

a window will pop up that says Listening for Input, now just press the key you want, like Space. Then click OK.

![The Event Configuration window, with the Listening for Input box highlighted.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/keyboard-shortcut/images/3-pick-a-key.png)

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

![A pet on a Windows desktop. The cursor right-clicks it, a menu with Sit and Quit opens, and the cursor picks Sit. The pet sits down.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/right-click-menu/images/result.gif)

I made mine have Sit and Quit, but what your pet’s menu has, and what each item does, is up to you.

### Add a PopupMenu

In the Scene panel (top left), click + to add a new node.

type PopupMenu into the search bar, select it, and click Create.

![The Create New Node window, with PopupMenu typed in the search box and PopupMenu picked in the list.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/right-click-menu/images/1-add-the-node.png)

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

![A pet on a Windows desktop. The cursor clicks it three times, and each time it flashes white and fades back, with "flash!" shown above it.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/shader/images/result.gif)

I made mine flash white every time you click it, but what your pet does to its pixels, and when, is up to you.

### Add a ShaderMaterial

A material isn’t a node, it’s a property of one. Select your AnimatedSprite2D, and scroll down in the inspector on the right until you find Material.

![The Inspector for AnimatedSprite2D, with the Material box highlighted. It says empty.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/shader/images/1-add-the-material.png)

click the box, and pick ShaderMaterial from the list.

![The Material list, with ShaderMaterial highlighted.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/shader/images/2-new-shader-material.png)

### Give it a shader

click your new ShaderMaterial to open it, then click the Shader box, pick New Shader…, and click Create.

![The Inspector for ShaderMaterial, with the Shader box highlighted. It says empty.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/shader/images/3-add-the-shader.png)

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

![A pet on a Windows desktop. The cursor picks it up and drops it three times, and each drop shows a line picked from a list under it, like "yay!" or "boop!".](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/random/images/result.gif)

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

![A pet on a Windows desktop. The cursor clicks it once and nothing happens. Then the cursor double-clicks it, and it spins with "double click!" shown above it.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/double-click/images/result.gif)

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

![A pet on a Windows desktop. The cursor picks it up and drops it, and "hi!" shows above it for a moment each time it lands.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/speech-bubble/images/result.gif)

I made mine say hi every time you drop it, but what your pet says, and when, is up to you.

### Add a Label

In the Scene panel (top left), click + to add a new node.

type Label into the search bar, select it, and click Create.

![The Create New Node window, with Label typed in the search box and Label picked in the list.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/speech-bubble/images/1-add-the-node.png)

### Give it some text

select your Label, and type what you want it to say into Text in the inspector on the right.

![The Inspector for Label, with the Text box highlighted and "hi!" typed in it.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/speech-bubble/images/2-set-the-text.png)

then drag the Label in the 2D view to sit above your pet. Our window is only 200 pixels wide, so anything past its edge gets cut off.

### Change it from code

whenever you want your pet to say something else, run

```gdscript
$Label.text = "hi!"
```

### Show it and hide it

a Label can be hidden, the eye next to it in the Scene panel (top left) does that while you’re building.

![The Scene panel, with the eye next to Label highlighted. It is closed, so the Label is hidden.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/speech-bubble/images/3-show-and-hide.png)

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

![A pet on a Windows desktop. It walks with "walking!" above it. The cursor clicks it, it stops and "zzz..." shows above it, then another click wakes it up and it walks again.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/states/images/result.gif)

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

![A pet on a Windows desktop, dropped on a button in another window. The cursor clicks the button right next to the pet, in the empty part of the pet’s window, and the button reacts. Then the cursor picks the pet up and drags it away.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/click-through/images/result.gif)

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

![A pet on a Windows desktop. The cursor moves from the left of the screen to the right and back, and the pet turns to face it each time, with "left!" and "right!" shown above it.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/face-direction/images/result.gif)

I made mine turn to face the cursor as it moves from one side to the other, but what your pet looks at, and when, is up to you.

### Find the flip

you already have an AnimatedSprite2D in your scene, from when we made the pet.

select it in the Scene panel (top left), then look for Flip H in the inspector on the right. It’s under Offset, so click Offset to open it if you can’t see it.

![The Inspector for AnimatedSprite2D, with Flip H and Flip V highlighted.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/face-direction/images/1-flip-it.png)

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

![A pet on a Windows desktop. The cursor picks it up and drops it, and "whee!" shows above it as it falls and lands on top of the taskbar.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/fall-to-the-taskbar/images/result.gif)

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

Windows are placed by their top left corner, so to stand your pet on the taskbar, set its window’s y to `taskbar_y` minus the window’s height. If there’s empty space under your pet’s feet, take that away too.

That’s it!

### Want more?

If the taskbar is on the side or the top of the screen, `usable.position` and `usable.size` change to match. It’s all in the [DisplayServer docs](https://docs.godotengine.org/en/stable/classes/class_displayserver.html).

## Make your Godot pet follow the mouse

### Let's follow the mouse!

Your pet can know where the mouse is anywhere on the screen, not just when it’s over the pet. In Godot, the `DisplayServer` tells us.

![A pet on a Windows desktop. The cursor moves to a new spot four times, and each time "this way!" shows above the pet as it walks over to the cursor and rests there.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/follow-the-mouse/images/result.gif)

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

![A pet on a Windows desktop. The cursor moves over it and it grows a little, then the cursor leaves and it shrinks back. This happens twice.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/hover/images/result.gif)

I made mine grow a little while the cursor is over it, but what your pet does when it notices the mouse is up to you.

### Use your Area2D

your pet already has an Area2D from when we made the scene, with a CollisionShape2D under it. That shape is the part of your pet that notices the mouse. Just enough for your pet!

select your Area2D, then click the Signals tab next to the Inspector (top right).

you’ll see a list of signals, these are things the node can tell you about. The two we want are `mouse_entered()` and `mouse_exited()`.

![The Signals panel for Area2D, with mouse_entered() and mouse_exited() highlighted in the Signals list.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/hover/images/1-find-the-signals.png)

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

![A pet on a Windows desktop. The cursor clicks it twice, and each time it hops and squashes with "click!" shown above it. Then the cursor drags it, and it doesn’t hop.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/click-the-pet/images/result.gif)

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

![A pet on a Windows desktop. The cursor picks it up and drops it, and "hello!" shows above it each time it lands. The GIF has no sound, so the caption shows what the pet says.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/text-to-speech/images/result.gif)

I made mine say hello every time you drop it (a GIF can’t play sound, so the "hello!" is there to show what it said), but what your pet says, and when, is up to you.

### Turn it on

text to speech is off by default, and Godot only switches it on the first time you use it, so let’s switch it on from the start.

Click Project > Project Settings… (top left), then switch on Advanced Settings (top right).

then click Audio > General on the left, and tick Text to Speech.

![Project Settings, with Advanced Settings switched on, Audio > General picked on the left, and Text to Speech ticked.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/text-to-speech/images/1-turn-it-on.png)

### Pick a voice

every computer has its own voices, so we ask for the English ones and take the first, run

```gdscript
var voices = DisplayServer.tts_get_voices_for_language("en")
```

If your computer has no English voice, that list is empty, so it’s worth checking `voices.is_empty()` before you use it.

### Say something

whenever you want your pet to say something, run

```gdscript
DisplayServer.tts_speak("hello!", voices[0])
```

That’s it!

### Want more?

You can change the volume, the pitch and the speed, stop it, find out when it’s finished, and a lot more. It’s all in the [DisplayServer docs](https://docs.godotengine.org/en/stable/classes/class_displayserver.html#class-displayserver-method-tts-speak).

## Make your Godot pet tell the time

### Let's make your pet tell the time!

Pets are more fun when they know what time it is! In Godot, the `Time` class asks your computer’s clock, so there’s no node to add.

![A pet on a Windows desktop. The cursor picks it up and drops it, and a greeting with the time shows above it for a moment each time it lands.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/clock/images/result.gif)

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

![A pet on a Windows desktop. The cursor clicks it, "opening!" shows above it, and then the browser opens hackclub.com.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/open-website/images/result.gif)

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

![A pet on a Windows desktop. The cursor picks it up and drops it, and "boop!" shows above it each time it lands.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/sound-effect/images/result.gif)

I made mine go boop every time you drop it ([listen here](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/sound-effect/images/result.mp4)), but what your pet plays, and when, is up to you.

### Add an AudioStreamPlayer

In the Scene panel (top left), click + to add a new node.

type AudioStreamPlayer into the search bar, select it, and click Create.

![The Create New Node window, with AudioStreamPlayer typed in the search box and AudioStreamPlayer picked in the list.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/sound-effect/images/2-add-the-node.png)

### Give it a sound

import your sound into your project’s FileSystem, you can do this by just dragging it in, the same way you did your sprites. `.wav`, `.ogg` and `.mp3` all work.

![The FileSystem panel, with boop.wav in res:// and highlighted.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/sound-effect/images/1-add-the-sound.png)

then select your AudioStreamPlayer, and drag your sound onto Stream in the inspector on the right.

![The Inspector for AudioStreamPlayer, with Stream, Volume dB, Pitch Scale, Playing and Autoplay highlighted.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/sound-effect/images/properties.png)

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

![A pet on a Windows desktop. The cursor sits on it and scrolls up, so it grows bigger, then scrolls down, so it shrinks again.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/scroll-wheel/images/result.gif)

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

![A pet on a Windows desktop. The cursor picks it up and drops it, and "hello, world!" shows above it for a moment. After the next drop it shows "copied again!".](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/clipboard/images/result.gif)

I made mine read out whatever you copied every time you drop it, but what your pet does with it, and when, is up to you.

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

![A pet on a Windows desktop. The cursor drags it to the top left and drops it, and "saved" shows above it. The app closes and opens again, and the pet comes back at the same spot.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/save-and-load/images/result.gif)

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

![A pet on a Windows desktop, walking with nobody touching it. Every few seconds a word like "hi!" shows above it for a moment.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/timer/images/result.gif)

I made mine say something every 3 seconds, but what your pet does, and how often, is up to you.

### Add a Timer

In the Scene panel (top left), click + to add a new node.

type Timer into the search bar, select it, and click Create.

![The Create New Node window, with Timer typed in the search box and Timer picked in the list.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/timer/images/1-add-the-node.png)

### Set how long it waits

select your Timer, and set Wait Time in the inspector on the right, it’s in seconds.

then turn on Autostart so it starts counting as soon as your pet appears. Leave One Shot off and it will count again and again, turn it on and it only goes off once.

![The Inspector for Timer, with Wait Time, One Shot and Autostart highlighted. Wait Time is 3 seconds and Autostart is on.](https://raw.githubusercontent.com/hackclub/playground/main/app/assets/images/blocks/timer/images/2-set-the-timer.png)

### Do something when it goes off

every time the Timer runs out it sends out a signal called `timeout`. Connect it to a function of yours and that function runs, in `_ready()` run

```gdscript
$Timer.timeout.connect(say_something)
```

Just a one-off wait, with no node? `await get_tree().create_timer(2.0).timeout` pauses your function for 2 seconds.

That’s it!

### Want more?

You can start and stop it from code, change how long it waits, and a lot more. It’s all in the [Timer docs](https://docs.godotengine.org/en/stable/classes/class_timer.html).
