---
title: "A game in GameMaker"
description: "Make a playable 2D game in GameMaker, from sprites and objects to rooms you can run and share."
topics: [Games]
difficulty: beginner
time: "3 hours"
source: https://github.com/hackclub/embassy/blob/main/content/guides/gamemaker.md
license: MIT
ysws: embassy
credits:
  - { name: "cloudglides", for: "original guide and MIT copyright holder (2026)", url: "https://github.com/cloudglides" }
---

# A game in GameMaker

GameMaker puts the workflow in your hands: sprites, objects, rooms. You can get something playable in an evening.

## Setup

1. Download and install [GameMaker](https://gamemaker.io) (free license, free tier fine).
2. Create a new project with an empty template.

## The three core concepts

- **Sprite**: an image, or several frames of animation.
- **Object**: a thing in the game that does something. An object has a sprite and scripts.
- **Room**: a level. You drag instances of objects into it.

## A player

1. Make a sprite (32×32, black square is fine to start, or draw [a character](https://www.pixilart.com)).
2. Make an object, assign that sprite, name it `obj_player`.
3. Open the object and add a **Create** event with movement variables:

```gml
hspd = 0;
vspd = 0;
spd = 4;
grav = 0.5;
jump = -12;
```

Show the object in the room: add the player object to the room by selecting it in the asset list and clicking into the room.

## Make it move

Add a **Step** event:

```gml
hspd = (keyboard_check(vk_right) - keyboard_check(vk_left)) * spd;

if keyboard_check_pressed(vk_space) and place_meeting(x, y + 1, obj_ground) {
	vspd = jump;
}

vspd += grav;
x += hspd;
y += vspd;
```

Add a few ground platforms: a sprite, an object `obj_ground`, and drag copies into the room. If the player falls through the floor, check that the ground object has a **collision mask** (the object's sprite properties) and that your Step code is on `obj_player`.

## Tidier collision

Check `place_meeting` before moving each axis, and correct the position afterwards:

```gml
// horizontal
if place_meeting(x + hspd, y, obj_ground) {
	while not place_meeting(x + sign(hspd), y, obj_ground) x += sign(hspd);
	hspd = 0;
}
x += hspd;

// vertical
if place_meeting(x, y + vspd, obj_ground) {
	while not place_meeting(x, y + sign(vspd), obj_ground) y += sign(vspd);
	vspd = 0;
}
y += vspd;
```

That stops the corner-sticking and floor-sinking most first platformers have. If your platforms are a tilemap instead of objects, use `tilemap_get_at_pixel` or a simpler route: make one long `obj_ground` per platform.

## Enemies

1. Sprite + object `obj_enemy`.
2. Give it a Step event that patrols:

```gml
x += dir * 2;
if place_meeting(x + dir, y, obj_ground) {
	dir *= -1;
}
```

with `dir = 1` set in Create.

3. In the player's Collision event with `obj_enemy`, restart the level:

```gml
game_restart();
```

Collectibles are the same shape: an `obj_coin` with a Collision event for `obj_player` that adds score and `instance_destroy()`.

## Playtest rhythm

Run the game (green play button) after every change that affects how it feels. Tweak jump height and speed until they feel right — those two numbers are most of the fun.

## Before submitting

- the game runs from a fresh copy of the repo (GameMaker projects open in the free editor)
- the exported web build (Project → Export → Web) runs on itch.io
- the README says which keys to press
- the journal has screenshots of early, rough versions — reviewers like seeing the project was built, not conjured

Adapted from the original guide by Embassy ([source](https://github.com/hackclub/embassy/blob/main/content/guides/gamemaker.md)), copyright (c) 2026 cloudglides. The source [MIT License](/licenses/embassy-MIT.txt) is included here.
