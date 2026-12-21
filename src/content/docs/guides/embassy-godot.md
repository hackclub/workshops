---
title: "Embassy: Godot 4 Platformer"
description: "Build a small Godot 4 platformer with CharacterBody2D, scenes, and a web export."
type: guide
authors:
  - { name: "cloudglides", github: "cloudglides" }
credits:
  - { name: "Horizons guides", for: "where these guides were first written", url: "https://github.com/vivithequeen/horizons-guides" }
source: "https://github.com/hackclub/embassy/blob/main/content/guides/godot.md"
license: "MIT"
ysws: embassy
topics: [Games]
languages: ["GDScript"]
difficulty: beginner
time: "4-6 hours"
imported: true
last_checked: 2026-12-19
---

Godot 4 is free, runs on anything, and exports a playable game in an afternoon.

## Setup

1. Download [Godot 4.3 or newer](https://godotengine.org/download) (standard, not .NET, unless you write C#).
2. Create a new project, choose "Compatibility" rendering if you are not sure.
3. Set the stretch mode to `canvas_items` in Project Settings → Display → Window, so the game scales on other screens.

## The pieces

- **Scene**: a reusable tree of nodes. Your player, your level, your menu are scenes.
- **Node**: one thing, `Sprite2D`, `CharacterBody2D`, `Camera2D`, `TileMapLayer`.
- **Script**: code attached to a node.

## A player

1. New scene, root node `CharacterBody2D`, rename it `Player`.
2. Add children: `Sprite2D` (your character image), `CollisionShape2D` (a rectangle roughly the body).
3. Attach a script to `Player`:

```gdscript
extends CharacterBody2D

const speed := 220.0
const jump := -420.0
const gravity := 1200.0

func _physics_process(delta: float) -> void:
	if not is_on_floor():
		velocity.y += gravity * delta

	var direction := Input.get_axis("move_left", "move_right")
	velocity.x = direction * speed

	if Input.is_action_just_pressed("jump") and is_on_floor():
		velocity.y = jump

	move_and_slide()
```

4. Project Settings → Input Map: add `move_left` (A, left), `move_right` (D, right), `jump` (space, W, up).

Press F5, choose a main scene, and you have a rectangle that falls onto nothing.

## A level

1. New scene, root `Node2D`, rename it `Level`.
2. Add a `TileMapLayer`, paint a tileset image with `TileSet` → add atlas.
3. Paint a floor. Give the tile layer a physics layer so the player lands on it.
4. Add an instance of your `Player` scene, put it above the floor.
5. Add a `Camera2D` under the player (or in the level with a script following the player).
6. Set `Level` as the main scene and run.

## Making it a game

Collect things: `Area2D` + signal `body_entered` → `queue_free()` and a score counter.

```gdscript
var score := 0

func _on_coin_body_entered(body: Node2D) -> void:
	if body.name == "Player":
		score += 1
		$ScoreLabel.text = "Coins: %d" % score
		queue_free()
```

Hazards work the same way, except they reload the level or remove the player.

## Export to itch.io

1. Install the export templates (Editor → Manage Export Templates).
2. Project → Export → add **Web**.
3. Export to a folder, zip the contents so `index.html` is at the root.
4. On itch.io, new project → kind of project "HTML" → upload the zip → check "This file will be played in the browser".

Test the uploaded build in a private window. If it shows a black box, the zip usually has one extra folder layer.

## Before submitting

- the exported web build runs, with sound and controls working
- the repo has the project folder, plus your assets or their sources
- the README says how to open it in Godot and how to play
- the journal shows what you changed between sessions, with screenshots of levels
- the hours in Hackatime match the days you actually worked
