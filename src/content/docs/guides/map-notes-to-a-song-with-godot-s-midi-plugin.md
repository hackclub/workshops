---
title: "Map notes to a song with Godot's MIDI plugin"
description: "Use a MIDI file and the Godot MIDI plugin to place a rhythm game's notes on the beat."
type: guide
authors:
  - { name: "Selena" }
source: "https://shredder.hackclub.com/guides/godot/midi-plugin"
license: "none"
ysws: shredder
topics: [Games]
category: "Music and sound"
difficulty: intermediate
time: "2-3 hours"
imported: true
---

## Map Your Song

This guide will teach you to make a script that turns any .mid file into a level, which makes charting easier! You just tell it the lowest and highest notes in your song. Before you start your game, let's make a song! You can do this various ways. 

_Disclaimer: The Godot Midi Plugin is not yet exportable as a web-playable_

#### Option 1: Use an existing song with a Midi file

Choose a song that already exists and find a .mid file for it! 

#### Option 2: Make your own

Recreate a song in a music software and export it as a Midi file. This is quite tedious, but that's what I did. 

I recreated "Why can't I be you?" by the Cure using this [Online Sequencer](https://onlinesequencer.net/)! I found sheet music of it online and searched up the BPM. 

### Find your highest and lowest note

Later in the guide, you need to know your highest and lowest note. Find them in your song now and write them down!

Your script needs these as numbers, not note names. To turn a note name like **A#3** into a number:

**number = (octave + 1) × 12 + note**

C | C# | D | D# | E | F | F# | G | G# | A | A# | B  
---|---|---|---|---|---|---|---|---|---|---|---  
0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11  
  
For example, **A#3** = (3 + 1) × 12 + 10 = **58**.

**Heads up:** music editors don't all number octaves the same way, so your numbers might be 12 off. If all your notes end up in one lane later, add `print(event["note"])` at the top of `_on_midi_note`, run the game, and use the smallest and biggest numbers from the Output panel instead.

## Install Godot MIDI

### How to make your rhythm game

By the end of this guide you'll have a 4-lane rhythm game: notes fall toward a hit line in time with a song, you press 1 / 2 / 3 / 4 to hit them, and you get Perfect / Good / Miss plus a score and combo. The note chart is a MIDI file, so you can make levels in any music editor.

#### What you need

  * Godot 4.2.2 or newer (the addon requires it)
  * [Godot MIDI](https://github.com/nlaha/godot-midi) by nlaha, from the Asset Library or its GitHub releases page
  * Your song as `.ogg` or `.wav` or `.mp3` and your chart as `.mid` from the last page



### Set up the project and install Godot MIDI

  1. Open the Godot project you made during setup. The Compatibility or Forward+ renderer both work.
  2. Download the latest release from the [Godot MIDI GitHub page](https://github.com/nlaha/godot-midi). Extract the .zip. 
  3. Copy the `godot_midi` folder into `res://addons/`.



![addons folder](https://cdn.hackclub.com/01a2b494-ef03-733a-b1c2-eacd01a09c1b/addons.png)

  4. Open **Project → Project Settings → Plugins** and tick **Enabled** next to Godot MIDI.



![plugin menu](https://cdn.hackclub.com/01a2b494-f9ff-70d6-bda1-285345b68415/plugin.png)

  5. Restart Godot if the MidiPlayer node doesn't show up in the Add Node dialog.
  6. Make a `res://songs/` folder and drag in `song.ogg` and `song.mid`. Godot imports the `.mid` automatically through the addon.



## Building the Scenes

### Make the main scene

First, make a `scenes` folder in the FileSystem panel (right-click `res://` → **Create New → Folder**). Save all your scenes and scripts in there. The script on a later page loads `res://scenes/note.tscn`, so the folder name matters!

Create a new scene, save it as `res://scenes/main.tscn`, and add the following nodes:

![Scene tree: main with MidiPlayer, AudioStreamPlayer, hitzones and UI as children](https://cdn.hackclub.com/01a2b495-02ce-798e-b087-0ae5f0a25754/maintree.png)

  * `main`: a `Node2D`
  * `MidiPlayer`: comes from the Godot MIDI plugin
  * `AudioStreamPlayer`: plays your song
  * `hitzones`: a `Node2D` that holds the 4 hit zones
  * `UI`: a `CanvasLayer` that holds the score labels
  * `notes`: a `Node2D` where your notes will spawn



Set `main.tscn` as the main scene in **Project Settings → General → Application → Run → Main Scene = res://scenes/main.tscn **.

![Set main.tscn as main scene](https://cdn.hackclub.com/01a2b495-1086-79a0-b031-e11b0efe9980/mainscene.png)

### Load your song

Now hook up the song files you added to `res://songs/`:

  1. Click `MidiPlayer`. In the Inspector, drag `song.mid` into its **MIDI** property.
  2. Click `AudioStreamPlayer`. Drag your audio file into its **Stream** property.
  3. Make sure **Autoplay** on the `AudioStreamPlayer` is **off**. The MidiPlayer starts the music for you, so the notes and the song stay in sync.



### Set up the hit zones

Inside `hitzones`, add an `Area2D` node and name it `hitzone_0`. Inside that node, make a `CollisionShape2D`. That's the area where your game is going to detect if the note falls in place. Set the Shape to a **RectangleShape2D** and double click to open another menu to set the dimesnsions. Make it **80 × 120**. The height is your timing window: a taller zone is easier to hit.

![Setting Dimensions](https://cdn.hackclub.com/01a2b495-1bbd-7c85-9300-e55d4d06a829/collisionshape.png)

Now make 3 more by CTRL + C and CTRL + V, it should rename them automatically to 1, 2, 3!

![hitzones with hitzone_0 to hitzone_3](https://cdn.hackclub.com/01a2b495-25d3-7423-83a3-401930a0c822/hitzones.png)

Make sure they're in order (`hitzone_0` at the top, `hitzone_3` at the bottom). The script picks a hit zone by its position in the list, so a hit zone out of order will listen to the wrong key.

Since these are separate lanes, we need to put them in different places! Assuming you have the Godot default 1152 x 648 window, you would need to set:

  * hitzone_0 (426, 560)
  * hitzone_1 (526, 560)
  * hitzone_2 (626, 560)
  * hitzone_3 (726, 560)



You can do this in the Inspector on the right of each hitzone under the **Transform** section. Leave `hitzones` itself at (0, 0), or everything inside it moves too.

![Transform section in the Inspector](https://cdn.hackclub.com/01a2b495-33a7-75fa-9b8a-44f619e4dbc9/transform.png)

Of course you can put them wherever you like, but for simplicity let's have them here. If you move them, update `LANE_X` and `HIT_Y` in the script to match.

If you want to add a visual indicator to show when your player needs to hit, put a sprite or shape on the exact same coordinate of your hitzone. I put a `ColorRect`. You can also make a hit line across the screen at y = 560.

![progress](https://cdn.hackclub.com/01a2b495-3fb1-7a34-a434-81437899460d/check-in.png)

This is what I have right now!

### Make the score menu

This shows the player's score while the rhythm game is running. Inside `UI`, add three `Label` nodes named exactly `Score`, `Combo` and `Judge`. You can place the labels wherever you like. I recommend the side so they don't collide with the falling notes.

![UI with Score, Combo and Judge labels](https://cdn.hackclub.com/01a2b495-4a90-7658-ad37-dd4f03e6e8a7/labels.png)

### Make the note scene

Create a new scene with this tree and save it as `res://scenes/note.tscn`:

  * `note` (`Area2D`): this has to be an **Area2D** , not a Node2D, or the hit zones can't detect it
    * `ColorRect`: what the note looks like. Make it 80 × 80 and set its position to (-40, -40) so it's centered on the note.
    * `CollisionShape2D`: give it a RectangleShape2D, also 80 × 80 and make sure it's area is the same of ColorRect.



This is what your note will actually look like! I just made mine a white square.

![Note scene: note Area2D with ColorRect and CollisionShape2D](https://cdn.hackclub.com/01a2b495-5773-70ee-84d4-c19a9ee5abf2/note.png)

**Tip:** don't leave a copy of the note in `main.tscn`. The script spawns all the notes itself.

## Make It Functional

### Map your inputs

Before we code anything, let's map our inputs!

Go to **Project → Project Settings → Input Map**

To add an input, type into the "Add New Action" box, name your new input, and click Add. It should make a new row, and then you can add an event to map your input.

Name your four actions **exactly** `lane_0`, `lane_1`, `lane_2` and `lane_3`. For me it made sense to use 1, 2, 3, 4, but you can choose whatever keys you'd like.

![input map](https://cdn.hackclub.com/01a2b495-6423-7201-afd9-dfbda875c677/inputmap.png)

### Making the notes fall

We need to make a script to our notes actually fall! Click the 'add script icon' and save it to `res://scenes/note.gd`

![note script](https://cdn.hackclub.com/01a2b495-7336-7d3e-8a15-f94b901013d0/notescript.png)

  * `extends Area2D` makes the note an area that can overlap with other areas. That's how the hit zones will "see" it later.
  * `signal missed` is a message the note sends out when nobody hits it in time.
  * `_process(delta)` runs every frame. It moves the note down by `speed * delta`, so it falls at the same speed no matter the frame rate. Once it passes `miss_y`, it sends `missed` and deletes itself with `queue_free()`.


```
extends Area2D
    
    signal missed
    
    var lane := 0
    var speed := 300.0   # pixels per second, set by main.gd
    var miss_y := 640.0  # past this point the note counts as missed
    
    func _process(delta):
    	position.y += speed * delta
    	if position.y > miss_y:
    		missed.emit()
    		queue_free()
    
```

### The mother script

There's a lot to unpack here, so I'm going to go chunk by chunk. Attach a new script to your `main` node and save it as `main.gd`. Then add each chunk below **in order, in the same file**.

#### Setting up our values

  * `const` values never change while the game runs. Keeping them at the top means you can tweak the game in one place.
  * `preload` loads the note scene once, so we can make as many copies of it as we need.
  * `@onready` waits until the scene has loaded, then grabs each node. The name after `$` has to match your Scene panel **exactly** , capital letters included. If one doesn't match, you'll get an error like `Attempt to call function ... on a null instance`.



**Setting`LOWEST_NOTE` and `HIGHEST_NOTE`:** these split your song's notes into 4 lanes. Low notes go to the left lane and high notes go to the right. Open your `.mid` in your music editor and find the lowest and highest notes you used. Then convert them to MIDI note numbers, where middle C (C4) is 60 and each semitone up or down adds or subtracts 1. My Canon in D runs from D2 (38) to F#4 (66). If every note lands in one lane, these numbers are probably wrong.
```
extends Node2D
    
    # Lane mapping: the lowest and highest MIDI note numbers in YOUR .mid file
    const LOWEST_NOTE = 38
    const HIGHEST_NOTE = 66
    
    const LANE_X = [426.0, 526.0, 626.0, 726.0] # x positions of our 4 lanes
    const SPAWN_Y = -50.0 # where the notes start falling (just above the screen)
    const HIT_Y = 560.0 # the y coordinate where the player needs to hit
    const FALL_TIME = 2.0 # seconds a note takes to reach the hit line
    const PERFECT_PX = 20.0 # within 20 px of the line counts as Perfect
    
    var note_scene := preload("res://scenes/note.tscn")
    var score := 0
    var combo := 0
    
    # grabs our nodes once the scene is ready
    @onready var midi = $MidiPlayer
    @onready var music = $AudioStreamPlayer
    @onready var notes = $notes
    @onready var hit_zones = $hitzones
    @onready var score_label = $UI/Score
    @onready var combo_label = $UI/Combo
    @onready var judge_label = $UI/Judge
    
```

  * `_ready()` runs once when the game starts.
  * A note needs `FALL_TIME` seconds to fall from the top to the hit line, so it has to spawn _before_ its beat. `note_offset` makes the MidiPlayer send note signals early without moving the music.
  * `link_audio_stream_player` ties the music to the MIDI. They start, pause and stop together, and the notes don't drift away from the song.
  * `midi.note.connect(...)` means "every time the MIDI plays a note, run `_on_midi_note`."



#### Starting the song
```
func _ready():
    	midi.note_offset = FALL_TIME # fire note signals early so notes have time to fall
    	midi.link_audio_stream_player([music]) # music stays in sync with the chart
    	midi.note.connect(_on_midi_note)
    	midi.play() # also starts the music
    
```

If your notes reach the hit line about 4 seconds after the beat instead of on it, change the first line to `-FALL_TIME`.

#### Spawning notes

  * `_on_midi_note` runs for every MIDI event. We only care about a note starting (`NOTE_ON`), so we skip everything else. The `_` in `_track` tells Godot we're not using that value, so it doesn't show a warning.
  * The lane math splits your note range into 4 equal slices. `clampi(..., 0, 3)` keeps the answer between 0 and 3, even if a note falls outside your range.
  * `call_deferred` waits until it's safe to add the note. The MidiPlayer runs on a separate thread, and Godot only lets you add nodes from the main one.
  * `spawn_note` makes a copy of the note and puts it at the top of its lane. Its speed is distance ÷ time, so it reaches the hit line exactly `FALL_TIME` seconds later. Then it listens for the note's `missed` signal and adds the note to the `notes` node.


```
func _on_midi_note(event, _track):
    	if event["subtype"] != MIDI_MESSAGE_NOTE_ON:
    		return
    	var span = HIGHEST_NOTE - LOWEST_NOTE + 1
    	var lane = clampi(int((event["note"] - LOWEST_NOTE) * 4.0 / span), 0, 3)
    	# MidiPlayer runs on its own thread, so add nodes on the main thread
    	spawn_note.call_deferred(lane)
    
    func spawn_note(lane):
    	var n = note_scene.instantiate()
    	n.lane = lane
    	n.position = Vector2(LANE_X[lane], SPAWN_Y)
    	n.speed = (HIT_Y - SPAWN_Y) / FALL_TIME
    	n.missed.connect(_on_note_missed)
    	notes.add_child(n)
    
```

#### Hitting notes
```
func _unhandled_input(event):
    	for lane in 4:
    		if event.is_action_pressed("lane_%d" % lane):
    			try_hit(lane)
    
    func try_hit(lane):
    	var zone: Area2D = hit_zones.get_child(lane)
    	var best = null
    	var best_dist = INF
    	for area in zone.get_overlapping_areas():
    		var d = abs(area.global_position.y - HIT_Y)
    		if d < best_dist:
    			best = area
    			best_dist = d
    	if best == null:
    		return # pressed with nothing there; ignore for now
    	best.queue_free()
    	if best_dist <= PERFECT_PX:
    		register("Perfect")
    	else:
    		register("Good")
    
```

  * `_unhandled_input` runs whenever a key is pressed. `"lane_%d" % lane` builds the names `lane_0` to `lane_3`, the actions you made at the top of this page.
  * `try_hit` gets that lane's hit zone and checks every note currently inside it. It keeps the note closest to the hit line.
  * If there's no note in the zone, nothing happens. Otherwise the note is deleted and graded: within `PERFECT_PX` of the line is a Perfect, and anywhere else in the zone is a Good. To make Good easier or harder, change the height of your hit zone's `CollisionShape2D`.



#### Keeping score
```
func _on_note_missed():
    	register("Miss")
    
    func register(result):
    	match result:
    		"Perfect":
    			score += 300
    			combo += 1
    		"Good":
    			score += 100
    			combo += 1
    		"Miss":
    			combo = 0
    	judge_label.text = result
    	score_label.text = "Score: %d" % score
    	combo_label.text = "Combo: %d" % combo if combo > 1 else ""
    
```

  * `_on_note_missed` runs when a note falls past the hit zone. That's the `missed` signal from `note.gd`.
  * `register` is where all the scoring happens. `match` is like a list of if statements. Perfect and Good add points and grow your combo, and a Miss resets the combo to 0.
  * The last three lines update the labels on screen. The combo only shows up once you've hit at least 2 notes in a row.



## Polish Your Game

### Fix the timing

Every setup has some audio and input lag. Add a small adjustment to `note_offset`, such as ±0.05 at a time, until hits feel right.

### Ideas to make your game cooler

  * Add your own assets
  * Make multiple levels with different songs
  * Have dialogue and instructions



You can try my example [here](https://possiblyselena.itch.io/the-crossrhythm-game)! It's [Crossroads](https://crossroads.hackclub.com/) inspired.

If you have any questions, feel free to reach out to [@Selena](https://hackclub.enterprise.slack.com/team/U06U1CBK589) on the Hack Club Slack!
