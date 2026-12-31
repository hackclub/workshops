---
title: "Make your first game in LÖVE"
description: "Build Coin Chase in LÖVE with Lua, learning movement, collisions, animation, sound, and saving."
type: guide
authors:
  - { name: "Karo Roghzai", github: "Mostlime12195" }
source: "https://github.com/hackclub/cupid/blob/main/web/guides/first-game/guide.md"
license: MIT
ysws: cupid
topics: [Games]
category: "Start here"
languages: ["Lua"]
difficulty: intermediate
time: "4+ hours"
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2b495-2c8b-7fff-8e5b-b9d127932f50/finished.png"
---

For your first game, you're going to build **Coin Chase** in [LÖVE](https://love2d.org/). You play as a pink square dodging bouncing slimes and grabbing spinning coins in a walled room. Along the way you'll learn how drawing, movement, collisions, animated sprites, sound, and saving all fit together.

![Coin Chase mid-game: the pink player sprite on the left, a gold coin in the center, three green slimes, dark purple walls, "Coins: 8" on the top left, and two hearts on the top right](https://cdn.hackclub.com/01a2b495-2c8b-7fff-8e5b-b9d127932f50/finished.png)

## Before you start

This guide assumes basic familiarity with coding (variables, conditionals, loops, and functions), though you don't need any prior experience with Lua or LÖVE. If you're completely new to programming, [How to LÖVE](https://sheepolution.com/learn/book/contents) is a great free book that teaches coding and LÖVE from scratch.

You can read this guide right inside the [editor](https://cupid.hackclub.com/editor/) under the **Guide** tab below the game screen (next to **Docs** and **Console**), or keep it open in a separate tab. Type the code yourself instead of copying and pasting so you actually pick up Lua and LÖVE's syntax.

If you run into issues, feel free to ask in [#cupid-help](https://hackclub.enterprise.slack.com/archives/C0CPBU1H4P4) on the Hack Club Slack! If you get an error, check the line number in the console and look up the function on the [LÖVE wiki](https://love2d.org/wiki/Main_Page).

A few quick things about the editor:

- Press <kbd>F5</kbd> (or click **Run**) to save and run your game on the right. Click inside the game screen before pressing keys so it receives your input.
- Below the game screen you'll find **Docs** (the `cupid.lua` reference), **Guide** (this guide), and **Console**, which prints errors (with file and line number, like `main.lua:12`) and anything passed to `print()`.
- Your project saves in your browser automatically, so you can close the tab and come back anytime.
- In Lua, `--` starts a comment.

## Step 1: Draw a square

Open the [editor](https://cupid.hackclub.com/editor/) if it isn't open already. On the **Make a game** screen, pick **Blank**, name it Coin Chase, and click **Start**. Already have another project open? Click its name in the top bar, choose **Blank** under **New project**, name it Coin Chase, and click **Create**.

Once your project is open, you'll see two files on the left: `main.lua` and `conf.lua`. `conf.lua` is a configuration file that runs before the game opens. Open `conf.lua` and make sure it looks like this:

```lua conf.lua
function love.conf(t)
  t.window.title = "Coin Chase"
  t.window.width = 800
  t.window.height = 600
end
```

Now open `main.lua`, which is where your main code will be. Delete the starter code and type:

```lua
-- Coin Chase

function love.draw()
  -- clear fills the whole screen with one color.
  love.graphics.clear(0.55, 0.5, 0.7)

  -- create a pink square (which will soon be the player!)
  love.graphics.setColor(1, 0.36, 0.6)
  love.graphics.rectangle("fill", 384, 284, 32, 32)
end
```

Press <kbd>F5</kbd> (or click **Run**) to see it in action! LÖVE calls `love.draw` 60 times a second to redraw the screen. Here, `clear` fills the background purple and `rectangle` draws a pink square in the center.

![A flat pink square centered on a purple screen](https://cdn.hackclub.com/01a2b495-34d9-7b52-afe3-ca10fa65290a/step-01.png)

In `love.graphics.rectangle("fill", 384, 284, 32, 32)`, the four numbers are `x`, `y` (the top-left corner), width, and height in pixels. LÖVE coordinates start at `(0, 0)` in the **top-left**, with `x` increasing right and `y` increasing *down*, so `(384, 284)` centers a 32×32 square in an 800×600 window.

`clear` and `setColor` take RGB values from `0` to `1` (not `0` to `255`), and `setColor` stays active for everything drawn afterward until you change it again.

> **Try it:** Change the square to yellow (high red and green, zero blue) and make it `80` by `80`. Run the game to see the updated color, then put the numbers back before moving on.


## Step 2: Move the square

To move the square, store its state in a table near the top of `main.lua`, right below `-- Coin Chase`:

```lua
local player = { x = 384, y = 284, w = 32, h = 32, speed = 200 }
```

In Lua, `local` scopes a variable to the file (without it, variables are global). You'll mostly be using local variables in Lua. Curly braces `{}` create a **table**, which Lua uses for both objects and lists. Here it holds the player's position, size, and `speed` in pixels per second.

Before each `love.draw`, LÖVE calls `love.update(dt)` to handle input and movement. Add `love.update` between `local player` and `love.draw`:

```lua
function love.update(dt)
  -- if a key is pressed, then update the movement direction, otherwise keep it zero
  local dx, dy = 0, 0
  if love.keyboard.isDown("left") then dx = -player.speed * dt end
  if love.keyboard.isDown("right") then dx = player.speed * dt end
  if love.keyboard.isDown("up") then dy = -player.speed * dt end
  if love.keyboard.isDown("down") then dy = player.speed * dt end

  player.x = player.x + dx
  player.y = player.y + dy
end
```

`dt` (**delta time**) is the seconds elapsed since the last frame (~`0.016` at 60 FPS). Multiplying `player.speed * dt` keeps movement at 200 pixels per second regardless of refresh rate. If you don't do this, people with 120Hz monitors would move at double the speed of those with 60Hz monitors (fun fact: this was a famous bug in the early days of Fallout 76 when Bethesda forgot to multiply their movement code by `dt`.)

Update `love.draw` to read from `player` instead of the hardcoded coordinates:

```lua
function love.draw()
  -- clear fills the whole screen with one color.
  love.graphics.clear(0.55, 0.5, 0.7)

  -- draw the player as a pink square for now
  love.graphics.setColor(1, 0.36, 0.6)
  love.graphics.rectangle("fill", player.x, player.y, player.w, player.h)
end
```

Now hit <kbd>F5</kbd>, click the game window, and try out the arrow keys. You can move the square all around the screen (and straight off the edges).

> **If it doesn't work:** `attempt to index global 'player' (a nil value)` means `player` wasn't in scope yet. Check spelling and make sure `local player = ...` sits **above** `love.update` and `love.draw`.

> **Try it:** Set `speed` to `600`, then down to `50`, running the game each time to feel the difference. Put it back at `200` (or whatever's most comfortable for you) when you're done.


## Step 3: Draw a sprite

Let's swap the plain rectangle for some actual pixel art using the built-in sprite editor.

In the left panel, click **+ Sprite** and name it `player.png` (created at `sprites/player.png`). Shrink the default 32×32 canvas to 16×16 by clicking **Size**, picking **16**, and clicking **Apply**.

Draw your character (I did a shaded pink square for simplicity purposes). Fill most of the 16×16 grid, since we'll code it to scale to the player's 32×32 box. It saves automatically when you run.

In `main.lua`, add an empty `images` table right under `local player` to hold our sprites.

```lua
local images = {}
```

Add a `drawSprite` helper right under `local images = {}` to scale any sprite to fit its box.

```lua
-- scale and draw an image to fit inside a box
local function drawSprite(image, box)
  local scaleX = box.w / image:getWidth()
  local scaleY = box.h / image:getHeight()
  love.graphics.draw(image, box.x, box.y, 0, scaleX, scaleY)
end
```

`love.graphics.draw` takes the image, `x`, `y`, rotation in radians (`0`), and X and Y scale factors. Dividing `box.w` by `image:getWidth()` scales any sprite to fit the box.

Load images once at startup in `love.load()` instead of every frame in `love.draw`. Add it under `drawSprite`.

```lua
function love.load()
  -- keep pixel art sharp when scaling up
  love.graphics.setDefaultFilter("nearest", "nearest")

  images.player = love.graphics.newImage("sprites/player.png")
end
```

The `"nearest"` filter turns off smoothing when scaling so pixel art stays sharp.

Now replace the rectangle in `love.draw` with `drawSprite`.

```lua
function love.draw()
  -- clear fills the whole screen with one color.
  love.graphics.clear(0.55, 0.5, 0.7)

  -- reset color to white so sprites aren't tinted
  love.graphics.setColor(1, 1, 1)
  drawSprite(images.player, player)
end
```

Run the game with <kbd>F5</kbd> and your sprite should appear in the center of the purple screen, ready to move around!

![The pixel-art player sprite centered on the purple floor](https://cdn.hackclub.com/01a2b495-3f93-799f-91ab-33b05ac75361/step-03.png)

> **Why?** `setColor` tints images too. Setting it to white (`1, 1, 1`) draws your sprite in its original colors. Try changing it to pink for a second to see the tint effect.

> **If it doesn't work:** `Could not open file sprites/player.png` means the name, folder, or capitalization doesn't match. Check the file panel to make sure your file is lowercase `player.png` inside `sprites`.


## Step 4: Add walls

Right now your character floats in an empty void and can walk straight off the edge of the window. Let's build a room with walls around the border and a few blocks inside to weave around.

Add the window dimensions above `local player`. They're in ALL CAPS by convention because those variables are constant.

```lua
local WIDTH, HEIGHT = 800, 600
```

Then add a `walls` table of `{ x, y, w, h }` boxes right under `local player`. The first four form a 40-pixel border, and the other six are walls inside the room.

```lua
-- list of wall boxes (x, y top-left corner; w, h size)
local walls = {
  -- outer border
  { x = 0, y = 0, w = WIDTH, h = 40 },
  { x = 0, y = HEIGHT - 40, w = WIDTH, h = 40 },
  { x = 0, y = 0, w = 40, h = HEIGHT },
  { x = WIDTH - 40, y = 0, w = 40, h = HEIGHT },
  -- interior walls
  { x = 120, y = 120, w = 200, h = 40 },
  { x = 480, y = 120, w = 200, h = 40 },
  { x = 120, y = 440, w = 200, h = 40 },
  { x = 480, y = 440, w = 200, h = 40 },
  { x = 200, y = 240, w = 40, h = 120 },
  { x = 560, y = 240, w = 40, h = 120 },
}
```

Loop through `walls` in `love.draw` to draw all ten.

```lua
function love.draw()
  -- clear fills the whole screen with one color.
  love.graphics.clear(0.55, 0.5, 0.7)

  -- draw the walls
  love.graphics.setColor(0.25, 0.2, 0.35)
  for _, wall in ipairs(walls) do
    love.graphics.rectangle("fill", wall.x, wall.y, wall.w, wall.h)
  end

  -- reset color to white so sprites aren't tinted
  love.graphics.setColor(1, 1, 1)
  drawSprite(images.player, player)
end
```

In Lua, `ipairs(walls)` loops through an array table in order and gives you the index and the value. Using `_` ignores the index. Without resetting `setColor(1, 1, 1)` after drawing the dark purple walls, your player sprite would get tinted dark purple too.

![The purple room surrounded by dark border walls, with six interior walls and the player sprite in the middle](https://cdn.hackclub.com/01a2b495-47da-7c1f-8560-534301121053/step-04.png)

Run the game and walk into a wall. You'll pass right through, since drawing a box doesn't make it solid. Let's add collision next.

> **Try it:** Add an eleventh wall somewhere in the room. Make sure there's a comma after the closing `}` of the wall before it.


## Step 5: Stop at walls

Standard axis-aligned bounding box (AABB) collision checks if two rectangles overlap on both axes. Horizontally, that means `box.x < wall.x + wall.w` and `wall.x < box.x + box.w`. Vertically, it's the same check with `y` and `h`. Add `hitsWall` right under `drawSprite`.

```lua
-- check if box overlaps any wall
local function hitsWall(box)
  for _, wall in ipairs(walls) do
    -- AABB overlap check on both axes
    if box.x < wall.x + wall.w and wall.x < box.x + box.w
        and box.y < wall.y + wall.h and wall.y < box.y + box.h then
      return true
    end
  end
  return false
end
```

Using `<` instead of `<=` lets edges touch without counting as a collision.

Now use `hitsWall` in `love.update`. Move on `x` and undo if you hit a wall, then do the same on `y`.

```lua
function love.update(dt)
  -- if a key is pressed, then update the movement direction, otherwise keep it zero
  local dx, dy = 0, 0
  if love.keyboard.isDown("left") then dx = -player.speed * dt end
  if love.keyboard.isDown("right") then dx = player.speed * dt end
  if love.keyboard.isDown("up") then dy = -player.speed * dt end
  if love.keyboard.isDown("down") then dy = player.speed * dt end

  -- move horizontally, and undo if we hit a wall
  player.x = player.x + dx
  if hitsWall(player) then
    player.x = player.x - dx
  end
  -- same thing vertically
  player.y = player.y + dy
  if hitsWall(player) then
    player.y = player.y - dy
  end
end
```

Press <kbd>F5</kbd> and walk into a wall. It blocks you! Hold two arrow keys diagonally against a wall and you'll be able to slide across it (woah!!)

> **Why?** Checking one axis at a time lets you slide along walls. Undoing both axes together would stop you on diagonal hits.

Look closely against a wall and you'll notice a tiny purple gap. Each frame moves ~3 pixels, so stopping 2 pixels short unfortunately cancels the next step. If you want to see this in bigger detail, feel free to temporarily set `speed` to `1000`.


## Step 6: Switch to cupid.lua

Fixing that wall gap and stopping fast objects from tunneling through thin walls takes a lot of extra collision math.

Instead of writing that by hand, use [cupid.lua](https://cupid.hackclub.com/docs/cupid), which is Cupid's built-in helper library. You can check its full reference in the editor's **Docs** tab. It handles movement, collision, input, animated sprites, and saving. Import it at the top of the file, right below `-- Coin Chase` in `main.lua`.

```lua
local cupid = require("cupid")
```

Now delete `hitsWall` since you won't need it anymore, and update `love.update` to use `cupid`.

```lua
function love.update(dt)
  -- update cupid input state first each frame
  cupid.update(dt)

  -- returns -1, 0, or 1 for arrows, WASD, and gamepads
  local dx = cupid.input.axis("left", "right") * player.speed * dt
  local dy = cupid.input.axis("up", "down") * player.speed * dt
  cupid.move(player, dx, dy, walls)
end
```

`cupid.update(dt)` refreshes Cupid's input state each frame and belongs at the top of `love.update`. `cupid.input.axis("left", "right")` returns `-1`, `1`, or `0` for arrow keys, <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>, and gamepads.

[cupid.move](https://cupid.hackclub.com/docs/cupid#cupid-move-box-dx-dy-solids) handles wall collisions without gaps or tunneling. It also returns which sides hit a wall, which we'll use in Step 9 to make bouncy slimes.

Hit <kbd>F5</kbd> and test moving around with <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> or the arrow keys. You should slide cleanly right up against every wall!

> **Why?** Why write `hitsWall` first? So `cupid.move` isn't a black box. Knowing how box overlap and per-axis sliding work makes it easier to build custom physics later, like pushing crates or one-way platforms :D


## Step 7: Collect coins

Now that you can walk around a walled room properly, let's add collectable coins and a score counter UI.

### Draw the coin and add variables

In the file panel, click **+ Sprite**, name it `coin.png`, resize it to **16** by **16**, and draw a gold circle. Just draw one frame for now, and we'll animate it in the next step.

Back in `main.lua`, add `coin` and `score` right below `walls`.

```lua
local coin
local score = 0
```

In Lua, an uninitialized variable defaults to `nil`.

We also need a font to print the score on screen, so add `font` right under `local images = {}`.

```lua
local images = {}
local font
```

### Pick a free spot for each coin

Add `freeSpot` right under `drawSprite` to pick a random position that doesn't overlap any wall.

```lua
-- find a random open spot that doesn't overlap any wall
local function freeSpot(w, h)
  while true do
    local box = {
      x = love.math.random(0, WIDTH - w),
      y = love.math.random(0, HEIGHT - h),
      w = w,
      h = h,
    }
    local free = true
    for _, wall in ipairs(walls) do
      if cupid.overlaps(box, wall) then
        free = false
      end
    end
    if free then
      return box
    end
  end
end
```

`love.math.random(0, WIDTH - w)` picks a random integer inside the window bounds, and `cupid.overlaps(box, wall)` runs the same AABB check back in Step 5 until an open spot turns up.

Add `placeCoin` under `freeSpot` so new coins never spawn on top of the player.

```lua
-- spawn a new coin away from the player
local function placeCoin()
  repeat
    coin = freeSpot(32, 32)
  until not cupid.overlaps(coin, player)
end
```

Lua's `repeat ... until` works like a `do ... while` loop, except it stops when the condition becomes *true*, so like the anti-`do ... while`.

### Load, collect, and draw

Now plug the coin into LÖVE's three callbacks. First, update `love.load` to create a 20-pixel font, load `sprites/coin.png`, and place the starting coin.

```lua
function love.load()
  -- keep pixel art sharp when scaling up
  love.graphics.setDefaultFilter("nearest", "nearest")
  font = love.graphics.newFont(20)

  images.player = love.graphics.newImage("sprites/player.png")
  images.coin = love.graphics.newImage("sprites/coin.png")

  placeCoin()
end
```

In `love.update`, check whether `player` and `coin` overlap. Whenever they touch, add `1` to `score` and move the coin somewhere new.

```lua
function love.update(dt)
  -- update cupid input state first each frame
  cupid.update(dt)

  -- returns -1, 0, or 1 for arrows, WASD, and gamepads
  local dx = cupid.input.axis("left", "right") * player.speed * dt
  local dy = cupid.input.axis("up", "down") * player.speed * dt
  cupid.move(player, dx, dy, walls)

  if cupid.overlaps(player, coin) then
    score = score + 1
    placeCoin()
  end
end
```

Finally, draw the coin and score in `love.draw`. In Lua, `..` joins strings together.

```lua
function love.draw()
  -- clear fills the whole screen with one color.
  love.graphics.clear(0.55, 0.5, 0.7)

  -- draw the walls
  love.graphics.setColor(0.25, 0.2, 0.35)
  for _, wall in ipairs(walls) do
    love.graphics.rectangle("fill", wall.x, wall.y, wall.w, wall.h)
  end

  -- reset color to white so sprites aren't tinted
  love.graphics.setColor(1, 1, 1)
  drawSprite(images.coin, coin)
  drawSprite(images.player, player)

  -- draw the score on the top wall
  love.graphics.setFont(font)
  love.graphics.print("Coins: " .. score, 48, 9)
end
```

Run the game and chase the coin around the room. Every pickup bumps your score and drops a new coin somewhere else.

![The walled room with "Coins: 2" on the top wall, the player sprite near the right, and a gold coin in the bottom-left corner](https://cdn.hackclub.com/01a2b495-523d-77d9-8ece-c96d4937dc59/step-07.png)

> **Try it:** Make each coin worth `10` points instead of `1`.


## Step 8: Animate the coin

A spinning coin looks way nicer than a frozen circle, so let's turn `coin.png` into a 6-frame animation in the sprite editor.

Open `sprites/coin.png`. Click **Duplicate frame** below the canvas to make frame 2, then narrow the circle by a pixel or two on each side so it looks slightly turned.

Repeat twice more until frame 4 is a thin vertical edge, then duplicate frames 3 and 2 in reverse for 6 frames total. You can turn on **Onion skin** to see the previous frame underneath. Preview the animation and set the speed to `8` fps.

Animated sprites save as a single horizontal strip PNG, so `love.graphics.newImage` would squash all 6 frames together. So, you use [cupid.sprite](https://cupid.hackclub.com/docs/cupid#cupid-sprite-path), which slices the image into frames and reads your saved `fps` for you. Switch the coin line in `love.load`.

```lua
function love.load()
  -- keep pixel art sharp when scaling up
  love.graphics.setDefaultFilter("nearest", "nearest")
  font = love.graphics.newFont(20)

  images.player = love.graphics.newImage("sprites/player.png")
  -- load the animated coin strip
  images.coin = cupid.sprite("sprites/coin.png")

  placeCoin()
end
```

Add a `time` variable right under `local score = 0` to track how long the game has been running.

```lua
local time = 0 -- how long the game has run, in seconds
```

Then add `dt` to `time` every frame in `love.update`.

```lua
function love.update(dt)
  -- update cupid input state first each frame
  cupid.update(dt)
  time = time + dt

  -- returns -1, 0, or 1 for arrows, WASD, and gamepads
  local dx = cupid.input.axis("left", "right") * player.speed * dt
  local dy = cupid.input.axis("up", "down") * player.speed * dt
  cupid.move(player, dx, dy, walls)

  if cupid.overlaps(player, coin) then
    score = score + 1
    placeCoin()
  end
end
```

Now add `drawAnimated` right under `drawSprite` so we can draw the right frame for the current `time`.

```lua
-- draw the current frame of an animated cupid.sprite
local function drawAnimated(sprite, box)
  local frame = math.floor(time * sprite.fps) % sprite.frames + 1
  local scaleX = box.w / sprite.width
  local scaleY = box.h / sprite.height
  love.graphics.draw(sprite.image, sprite.quads[frame], box.x, box.y, 0, scaleX, scaleY)
end
```

`math.floor(time * sprite.fps) % sprite.frames + 1` cycles through frame numbers `1` to `sprite.frames`. We add `1` because Lua tables start at `1` instead of `0`. Passing `sprite.quads[frame]` to `love.graphics.draw` draws just that frame of the animation.

Switch the coin line in `love.draw` from `drawSprite` to `drawAnimated`, then press <kbd>F5</kbd> to see your coin spin!

```lua
function love.draw()
  -- clear fills the whole screen with one color.
  love.graphics.clear(0.55, 0.5, 0.7)

  -- draw the walls
  love.graphics.setColor(0.25, 0.2, 0.35)
  for _, wall in ipairs(walls) do
    love.graphics.rectangle("fill", wall.x, wall.y, wall.w, wall.h)
  end

  -- reset color to white so sprites aren't tinted
  love.graphics.setColor(1, 1, 1)
  drawAnimated(images.coin, coin)
  drawSprite(images.player, player)

  -- draw the score on the top wall
  love.graphics.setFont(font)
  love.graphics.print("Coins: " .. score, 48, 9)
end
```

> **Try it:** Open `sprites/coin.png`, set the speed to `4` fps and run the game, then try `16` fps. You don't need to edit `main.lua` at all, because `cupid.sprite` reads the fps right out of the PNG.


## Step 9: Add bouncing slimes

Coins are fun, except nothing can actually hurt you yet! Let's add green slimes that bounce around the walls, along with three hearts so you can take a few hits.

### Draw the sprites and track health

Use **+ Sprite** to make two more **16** by **16** sprites named `slime.png` and `heart.png`. Our slime is a little green blob.

In `main.lua`, add a `slimes` list, a `hearts` counter starting at `3`, and an invincibility timer called `hurtTime`. Without `hurtTime`, touching a slime would drain all three hearts right away because `love.update` runs 60 times a second. Update the variables between `walls` and `local time = 0`.

```lua
local coin
local slimes = {}

local score = 0
local hearts = 3
local hurtTime = 0 -- while this is above 0, slimes can't hurt the player
```

### Spawn slimes safely

Add `addSlime` under `placeCoin`. It spawns a slime at least 250 pixels away and gives it a random diagonal velocity of `120` pixels per second.

```lua
-- spawn a slime away from the player with a random diagonal velocity
local function addSlime()
  local slime
  repeat
    slime = freeSpot(32, 32)
  until math.abs(slime.x - player.x) + math.abs(slime.y - player.y) > 250

  -- pick a random diagonal direction at 120 px/s
  slime.vx, slime.vy = 120, 120
  if love.math.random(2) == 1 then slime.vx = -120 end
  if love.math.random(2) == 1 then slime.vy = -120 end

  table.insert(slimes, slime)
end
```

`math.abs(slime.x - player.x) + math.abs(slime.y - player.y)` checks Manhattan distance so slimes don't spawn right next to you. `love.math.random(2)` returns `1` or `2`, and `table.insert` adds the new slime to the `slimes` table.

Now load both new sprites in `love.load` and spawn two slimes at the start.

```lua
function love.load()
  -- keep pixel art sharp when scaling up
  love.graphics.setDefaultFilter("nearest", "nearest")
  font = love.graphics.newFont(20)

  images.player = love.graphics.newImage("sprites/player.png")
  -- load the animated coin strip
  images.coin = cupid.sprite("sprites/coin.png")
  images.slime = love.graphics.newImage("sprites/slime.png")
  images.heart = love.graphics.newImage("sprites/heart.png")

  placeCoin()
  addSlime()
  addSlime()
end
```

### Move the player and bounce the slimes

To keep `love.update` readable, split the player and slime logic into two helper functions below `love.load`.

`updatePlayer` handles movement, coin pickups, and spawning a new slime every 5 coins.

```lua
local function updatePlayer(dt)
  -- returns -1, 0, or 1 for arrows, WASD, and gamepads
  local dx = cupid.input.axis("left", "right") * player.speed * dt
  local dy = cupid.input.axis("up", "down") * player.speed * dt
  cupid.move(player, dx, dy, walls)

  if cupid.overlaps(player, coin) then
    score = score + 1
    placeCoin()
    -- spawn another slime every 5 coins
    if score % 5 == 0 then
      addSlime()
    end
  end
end
```

Put `updateSlimes` under `updatePlayer`. It uses the collision info from `cupid.move` to flip `vx` or `vy` when a slime hits a wall. It also checks if a slime hits the player once `hurtTime` runs out.

```lua
local function updateSlimes(dt)
  for _, slime in ipairs(slimes) do
    local hit = cupid.move(slime, slime.vx * dt, slime.vy * dt, walls)
    -- bounce off walls by flipping velocity
    if hit.left or hit.right then
      slime.vx = -slime.vx
    end
    if hit.up or hit.down then
      slime.vy = -slime.vy
    end

    if hurtTime <= 0 and cupid.overlaps(player, slime) then
      hearts = hearts - 1
      hurtTime = 1.5
    end
  end
end
```

Now `love.update` just updates the timers and calls both functions.

```lua
function love.update(dt)
  -- update cupid input state first each frame
  cupid.update(dt)
  time = time + dt

  hurtTime = hurtTime - dt
  updatePlayer(dt)
  updateSlimes(dt)
end
```

### Draw slimes, hearts, and hurt blinking

Update `love.draw` to draw the slimes and show your hearts on the top-right wall. It also blinks the player during the 1.5-second grace period after a hit so you can tell you're briefly safe.

```lua
function love.draw()
  -- clear fills the whole screen with one color.
  love.graphics.clear(0.55, 0.5, 0.7)

  -- draw the walls
  love.graphics.setColor(0.25, 0.2, 0.35)
  for _, wall in ipairs(walls) do
    love.graphics.rectangle("fill", wall.x, wall.y, wall.w, wall.h)
  end

  -- reset color to white so sprites aren't tinted
  love.graphics.setColor(1, 1, 1)
  drawAnimated(images.coin, coin)
  for _, slime in ipairs(slimes) do
    drawSprite(images.slime, slime)
  end
  -- blink the player every 0.1s while invincible
  if hurtTime <= 0 or math.floor(hurtTime * 10) % 2 == 0 then
    drawSprite(images.player, player)
  end

  -- draw the score on the top wall
  love.graphics.setFont(font)
  love.graphics.print("Coins: " .. score, 48, 9)
  for i = 1, hearts do
    drawSprite(images.heart, { x = WIDTH - 8 - 36 * i, y = 4, w = 32, h = 32 })
  end
end
```

While `hurtTime > 0`, `math.floor(hurtTime * 10) % 2 == 0` blinks the player every tenth of a second. In Lua, `for i = 1, hearts do` is an inclusive numeric loop.

![Two green slimes bouncing in the room, a spinning coin on the left, "Coins: 4", and two hearts left](https://cdn.hackclub.com/01a2b495-59e2-78d9-afe5-3e6732f68b47/step-09.png)

Try running the game and dodging the slimes while grabbing coins. If you lose all three hearts, though, nothing actually stops you yet. Let's add a title screen and a game over screen next.

> **Try it:** Make the slimes faster than `120`, or change `love.load` to start with one slime (or four) instead of two.


## Step 10: Title and game over screens

Use a `state` string set to `"title"`, `"play"`, or `"over"` to switch between screens. Add `state` above `score`.

```lua
local coin
local slimes = {}

local state = "title" -- "title", "play" or "over"
local score = 0
local hearts = 3
local hurtTime = 0 -- while this is above 0, slimes can't hurt the player
```

We'll also want a bigger font for the "Coin Chase" and "Game over" headings, so add `bigFont` right next to `font`.

```lua
local images = {}
local font, bigFont
```

### Resetting for a new round

Put the round reset logic in one `startGame` function under `addSlime` so both starting and restarting share it.

```lua
-- reset game state for a new round
local function startGame()
  state = "play"
  score = 0
  hearts = 3
  hurtTime = 0
  player.x, player.y = 384, 284
  slimes = {}
  addSlime()
  addSlime()
  placeCoin()
end
```

In `love.load`, create `bigFont` at size `48` and remove the two `addSlime()` calls since `startGame` handles them now. Also bind <kbd>Space</kbd>, <kbd>Enter</kbd>, and gamepad A to a `"start"` action.

```lua
function love.load()
  -- keep pixel art sharp when scaling up
  love.graphics.setDefaultFilter("nearest", "nearest")
  font = love.graphics.newFont(20)
  bigFont = love.graphics.newFont(48)

  images.player = love.graphics.newImage("sprites/player.png")
  -- load the animated coin strip
  images.coin = cupid.sprite("sprites/coin.png")
  images.slime = love.graphics.newImage("sprites/slime.png")
  images.heart = love.graphics.newImage("sprites/heart.png")

  -- bind Space, Enter, and gamepad A to start/restart
  cupid.input.bind("start", { "space", "return", "pad:a" })

  -- spawn an initial coin for the title screen
  placeCoin()
end
```

### Switching states during gameplay

Inside `updateSlimes`, switch `state` to `"over"` as soon as `hearts` drops to `0`.

```lua
local function updateSlimes(dt)
  for _, slime in ipairs(slimes) do
    local hit = cupid.move(slime, slime.vx * dt, slime.vy * dt, walls)
    -- bounce off walls by flipping velocity
    if hit.left or hit.right then
      slime.vx = -slime.vx
    end
    if hit.up or hit.down then
      slime.vy = -slime.vy
    end

    if hurtTime <= 0 and cupid.overlaps(player, slime) then
      hearts = hearts - 1
      hurtTime = 1.5
      if hearts == 0 then
        state = "over"
      end
    end
  end
end
```

Update `love.update` so gameplay only runs when `state == "play"`, and otherwise wait for `cupid.input.pressed("start")`. Unlike `down`, `pressed` only fires once the frame a key goes down, so holding <kbd>Space</kbd> won't immediately restart the game.

```lua
function love.update(dt)
  -- update cupid input state first each frame
  cupid.update(dt)
  time = time + dt

  hurtTime = hurtTime - dt
  if state == "play" then
    updatePlayer(dt)
    updateSlimes(dt)
  elseif cupid.input.pressed("start") then
    startGame()
  end
end
```

### Drawing the title and game over overlays

Add a `drawCentered` helper above `love.draw`. It uses `love.graphics.printf`, which wraps and aligns text inside a given width.

```lua
-- draw text horizontally centered across the window
local function drawCentered(text, y, f)
  love.graphics.setFont(f)
  love.graphics.printf(text, 0, y, WIDTH, "center")
end
```

Add the overlay to the bottom of `love.draw`. In Lua, `~=` means not equal.

```lua
function love.draw()
  -- clear fills the whole screen with one color.
  love.graphics.clear(0.55, 0.5, 0.7)

  -- draw the walls
  love.graphics.setColor(0.25, 0.2, 0.35)
  for _, wall in ipairs(walls) do
    love.graphics.rectangle("fill", wall.x, wall.y, wall.w, wall.h)
  end

  -- reset color to white so sprites aren't tinted
  love.graphics.setColor(1, 1, 1)
  drawAnimated(images.coin, coin)
  for _, slime in ipairs(slimes) do
    drawSprite(images.slime, slime)
  end
  -- blink the player every 0.1s while invincible
  if hurtTime <= 0 or math.floor(hurtTime * 10) % 2 == 0 then
    drawSprite(images.player, player)
  end

  -- draw the score on the top wall
  love.graphics.setFont(font)
  love.graphics.print("Coins: " .. score, 48, 9)
  for i = 1, hearts do
    drawSprite(images.heart, { x = WIDTH - 8 - 36 * i, y = 4, w = 32, h = 32 })
  end

  -- draw title / game over overlay
  if state ~= "play" then
    love.graphics.setColor(0.12, 0.1, 0.18)
    love.graphics.rectangle("fill", 120, 160, WIDTH - 240, 240)
    love.graphics.setColor(1, 1, 1)
  end
  if state == "title" then
    drawCentered("Coin Chase", 190, bigFont)
    drawCentered("Collect the coins, and keep away from the slimes.", 270, font)
    drawCentered("Arrow keys or WASD to move. Press Space to start.", 300, font)
  elseif state == "over" then
    drawCentered("Game over", 190, bigFont)
    drawCentered("Coins: " .. score, 270, font)
    drawCentered("Press Space to play again.", 300, font)
  end
end
```

![The Coin Chase title screen box drawn over the room, showing the controls and a gold coin on the right](https://cdn.hackclub.com/01a2b495-6753-7f87-8c98-ca1dcce415b5/step-10.png)

Hit <kbd>F5</kbd>, click the game, and press <kbd>Space</kbd> to play through a full round! You have a complete playable game now, and the last two steps add audio and a saved high score.


## Step 11: Sound effects and music

Adding a chime for coins, a hit sound for slimes, and a looping tune makes the whole game feel way more alive. There's a good thing we provide an SFX & music editor!

### Make two sound effects and a song

Click **+ Sound effect** and name it `coin.sfx`. Pick the **Pickup / coin** preset, tweak the sliders if you want, and save. Saving also exports `sfx/coin.wav`, which is what LÖVE loads. Make `hurt.sfx` the same way with the **Hit / hurt** preset.

For background music, click **+ Song** and name it `theme.song`. A new song starts with a short tune already filled in. Hit play to listen, click squares on the grid to add or remove notes, and save to write `music/theme.wav`.

### Load and play the audio

Back in `main.lua`, add `sounds` and `music` next to `images` and `font`.

```lua
local images = {}
local sounds = {}
local music
local font, bigFont
```

LÖVE ignores `sound:play()` if that sound is already playing. Add a `play` helper under `drawAnimated` that stops the sound first so rapid pickups restart cleanly.

```lua
-- restart a sound from the beginning even if it's already playing
local function play(sound)
  sound:stop()
  sound:play()
end
```

Load the audio in `love.load` and loop the music at `0.5` volume. Use `"static"` for short effects so they load into memory, and `"stream"` for longer music tracks so they play in chunks.

```lua
function love.load()
  -- keep pixel art sharp when scaling up
  love.graphics.setDefaultFilter("nearest", "nearest")
  font = love.graphics.newFont(20)
  bigFont = love.graphics.newFont(48)

  images.player = love.graphics.newImage("sprites/player.png")
  -- load the animated coin strip
  images.coin = cupid.sprite("sprites/coin.png")
  images.slime = love.graphics.newImage("sprites/slime.png")
  images.heart = love.graphics.newImage("sprites/heart.png")

  sounds.coin = love.audio.newSource("sfx/coin.wav", "static")
  sounds.hurt = love.audio.newSource("sfx/hurt.wav", "static")

  music = love.audio.newSource("music/theme.wav", "stream")
  music:setLooping(true)
  music:setVolume(0.5)
  music:play()

  -- bind Space, Enter, and gamepad A to start/restart
  cupid.input.bind("start", { "space", "return", "pad:a" })

  -- spawn an initial coin for the title screen
  placeCoin()
end
```

Call `play(sounds.coin)` inside `updatePlayer` when you grab a coin, and `play(sounds.hurt)` inside `updateSlimes` when a slime hits you.

```lua
local function updatePlayer(dt)
  -- returns -1, 0, or 1 for arrows, WASD, and gamepads
  local dx = cupid.input.axis("left", "right") * player.speed * dt
  local dy = cupid.input.axis("up", "down") * player.speed * dt
  cupid.move(player, dx, dy, walls)

  if cupid.overlaps(player, coin) then
    score = score + 1
    play(sounds.coin)
    placeCoin()
    -- spawn another slime every 5 coins
    if score % 5 == 0 then
      addSlime()
    end
  end
end
```

```lua
local function updateSlimes(dt)
  for _, slime in ipairs(slimes) do
    local hit = cupid.move(slime, slime.vx * dt, slime.vy * dt, walls)
    -- bounce off walls by flipping velocity
    if hit.left or hit.right then
      slime.vx = -slime.vx
    end
    if hit.up or hit.down then
      slime.vy = -slime.vy
    end

    if hurtTime <= 0 and cupid.overlaps(player, slime) then
      hearts = hearts - 1
      hurtTime = 1.5
      play(sounds.hurt)
      if hearts == 0 then
        state = "over"
      end
    end
  end
end
```

Run the game, click the game window, and try a round with the sound on!

> **If it doesn't work:** Browsers block audio until you click inside the game window, so click the canvas if everything stays quiet. If LÖVE complains about a missing `.wav` file, reopen your `.sfx` or `.song` file and save it so the editor writes the `.wav`.


## Step 12: Save the high score

Right now your high score resets when you reload. You can use `cupid.save(name, value)` and `cupid.load(name, default)` to keep data between sessions.

Add `best` right under `score`.

```lua
local coin
local slimes = {}

local state = "title" -- "title", "play" or "over"
local score = 0
local best = 0
local hearts = 3
local hurtTime = 0 -- while this is above 0, slimes can't hurt the player
```

Load the saved score in `love.load`, using `0` as the default when nothing is saved yet.

```lua
function love.load()
  -- keep pixel art sharp when scaling up
  love.graphics.setDefaultFilter("nearest", "nearest")
  font = love.graphics.newFont(20)
  bigFont = love.graphics.newFont(48)

  images.player = love.graphics.newImage("sprites/player.png")
  -- load the animated coin strip
  images.coin = cupid.sprite("sprites/coin.png")
  images.slime = love.graphics.newImage("sprites/slime.png")
  images.heart = love.graphics.newImage("sprites/heart.png")

  sounds.coin = love.audio.newSource("sfx/coin.wav", "static")
  sounds.hurt = love.audio.newSource("sfx/hurt.wav", "static")

  music = love.audio.newSource("music/theme.wav", "stream")
  music:setLooping(true)
  music:setVolume(0.5)
  music:play()

  -- bind Space, Enter, and gamepad A to start/restart
  cupid.input.bind("start", { "space", "return", "pad:a" })

  -- load saved high score (defaults to 0)
  best = cupid.load("best", 0)

  -- spawn an initial coin for the title screen
  placeCoin()
end
```

In `updateSlimes`, update and save `best` whenever a finished round beats it.

```lua
local function updateSlimes(dt)
  for _, slime in ipairs(slimes) do
    local hit = cupid.move(slime, slime.vx * dt, slime.vy * dt, walls)
    -- bounce off walls by flipping velocity
    if hit.left or hit.right then
      slime.vx = -slime.vx
    end
    if hit.up or hit.down then
      slime.vy = -slime.vy
    end

    if hurtTime <= 0 and cupid.overlaps(player, slime) then
      hearts = hearts - 1
      hurtTime = 1.5
      play(sounds.hurt)
      if hearts == 0 then
        state = "over"
        if score > best then
          best = score
          cupid.save("best", best)
        end
      end
    end
  end
end
```

Finally, print `"Best: " .. best` on both the title screen and the game over screen in `love.draw`.

```lua
function love.draw()
  -- clear fills the whole screen with one color.
  love.graphics.clear(0.55, 0.5, 0.7)

  -- draw the walls
  love.graphics.setColor(0.25, 0.2, 0.35)
  for _, wall in ipairs(walls) do
    love.graphics.rectangle("fill", wall.x, wall.y, wall.w, wall.h)
  end

  -- reset color to white so sprites aren't tinted
  love.graphics.setColor(1, 1, 1)
  drawAnimated(images.coin, coin)
  for _, slime in ipairs(slimes) do
    drawSprite(images.slime, slime)
  end
  -- blink the player every 0.1s while invincible
  if hurtTime <= 0 or math.floor(hurtTime * 10) % 2 == 0 then
    drawSprite(images.player, player)
  end

  -- draw the score on the top wall
  love.graphics.setFont(font)
  love.graphics.print("Coins: " .. score, 48, 9)
  for i = 1, hearts do
    drawSprite(images.heart, { x = WIDTH - 8 - 36 * i, y = 4, w = 32, h = 32 })
  end

  -- draw title / game over overlay
  if state ~= "play" then
    love.graphics.setColor(0.12, 0.1, 0.18)
    love.graphics.rectangle("fill", 120, 160, WIDTH - 240, 240)
    love.graphics.setColor(1, 1, 1)
  end
  if state == "title" then
    drawCentered("Coin Chase", 190, bigFont)
    drawCentered("Collect the coins, and keep away from the slimes.", 270, font)
    drawCentered("Arrow keys or WASD to move. Press Space to start.", 300, font)
    drawCentered("Best: " .. best, 350, font)
  elseif state == "over" then
    drawCentered("Game over", 190, bigFont)
    drawCentered("Coins: " .. score, 270, font)
    drawCentered("Press Space to play again.", 300, font)
    drawCentered("Best: " .. best, 350, font)
  end
end
```

Play a round, grab a few coins, try to survive as long as you can, and press <kbd>F5</kbd> to restart the whole game. When it reloads, you'll notice your best score is still sitting there on the title screen! On Cupid, saves are stored in each player's browser, so everyone who plays your game keeps their own high score. You can use this save stuff like progression, stats, etc. permanently!


Something doesn't work? Compare your code with the finished game.

<details>
<summary>The whole main.lua</summary>

```lua
-- Coin Chase

local cupid = require("cupid")

local WIDTH, HEIGHT = 800, 600

local player = { x = 384, y = 284, w = 32, h = 32, speed = 200 }

-- list of wall boxes (x, y top-left corner; w, h size)
local walls = {
  -- outer border
  { x = 0, y = 0, w = WIDTH, h = 40 },
  { x = 0, y = HEIGHT - 40, w = WIDTH, h = 40 },
  { x = 0, y = 0, w = 40, h = HEIGHT },
  { x = WIDTH - 40, y = 0, w = 40, h = HEIGHT },
  -- interior walls
  { x = 120, y = 120, w = 200, h = 40 },
  { x = 480, y = 120, w = 200, h = 40 },
  { x = 120, y = 440, w = 200, h = 40 },
  { x = 480, y = 440, w = 200, h = 40 },
  { x = 200, y = 240, w = 40, h = 120 },
  { x = 560, y = 240, w = 40, h = 120 },
}

local images = {}
local sounds = {}
local music
local font, bigFont

local time = 0 -- how long the game has run, in seconds

local coin
local slimes = {}

local state = "title" -- "title", "play" or "over"
local score = 0
local best = 0
local hearts = 3
local hurtTime = 0 -- while this is above 0, slimes can't hurt the player

-- scale and draw an image to fit inside a box
local function drawSprite(image, box)
  local scaleX = box.w / image:getWidth()
  local scaleY = box.h / image:getHeight()
  love.graphics.draw(image, box.x, box.y, 0, scaleX, scaleY)
end

-- draw the current frame of an animated cupid.sprite
local function drawAnimated(sprite, box)
  local frame = math.floor(time * sprite.fps) % sprite.frames + 1
  local scaleX = box.w / sprite.width
  local scaleY = box.h / sprite.height
  love.graphics.draw(sprite.image, sprite.quads[frame], box.x, box.y, 0, scaleX, scaleY)
end

-- restart a sound from the beginning even if it's already playing
local function play(sound)
  sound:stop()
  sound:play()
end

-- find a random open spot that doesn't overlap any wall
local function freeSpot(w, h)
  while true do
    local box = {
      x = love.math.random(0, WIDTH - w),
      y = love.math.random(0, HEIGHT - h),
      w = w,
      h = h,
    }
    local free = true
    for _, wall in ipairs(walls) do
      if cupid.overlaps(box, wall) then
        free = false
      end
    end
    if free then
      return box
    end
  end
end

-- spawn a new coin away from the player
local function placeCoin()
  repeat
    coin = freeSpot(32, 32)
  until not cupid.overlaps(coin, player)
end

-- spawn a slime away from the player with a random diagonal velocity
local function addSlime()
  local slime
  repeat
    slime = freeSpot(32, 32)
  until math.abs(slime.x - player.x) + math.abs(slime.y - player.y) > 250

  -- pick a random diagonal direction at 120 px/s
  slime.vx, slime.vy = 120, 120
  if love.math.random(2) == 1 then slime.vx = -120 end
  if love.math.random(2) == 1 then slime.vy = -120 end

  table.insert(slimes, slime)
end

-- reset game state for a new round
local function startGame()
  state = "play"
  score = 0
  hearts = 3
  hurtTime = 0
  player.x, player.y = 384, 284
  slimes = {}
  addSlime()
  addSlime()
  placeCoin()
end

function love.load()
  -- keep pixel art sharp when scaling up
  love.graphics.setDefaultFilter("nearest", "nearest")
  font = love.graphics.newFont(20)
  bigFont = love.graphics.newFont(48)

  images.player = love.graphics.newImage("sprites/player.png")
  -- load the animated coin strip
  images.coin = cupid.sprite("sprites/coin.png")
  images.slime = love.graphics.newImage("sprites/slime.png")
  images.heart = love.graphics.newImage("sprites/heart.png")

  sounds.coin = love.audio.newSource("sfx/coin.wav", "static")
  sounds.hurt = love.audio.newSource("sfx/hurt.wav", "static")

  music = love.audio.newSource("music/theme.wav", "stream")
  music:setLooping(true)
  music:setVolume(0.5)
  music:play()

  -- bind Space, Enter, and gamepad A to start/restart
  cupid.input.bind("start", { "space", "return", "pad:a" })

  -- load saved high score (defaults to 0)
  best = cupid.load("best", 0)

  -- spawn an initial coin for the title screen
  placeCoin()
end

local function updatePlayer(dt)
  -- returns -1, 0, or 1 for arrows, WASD, and gamepads
  local dx = cupid.input.axis("left", "right") * player.speed * dt
  local dy = cupid.input.axis("up", "down") * player.speed * dt
  cupid.move(player, dx, dy, walls)

  if cupid.overlaps(player, coin) then
    score = score + 1
    play(sounds.coin)
    placeCoin()
    -- spawn another slime every 5 coins
    if score % 5 == 0 then
      addSlime()
    end
  end
end

local function updateSlimes(dt)
  for _, slime in ipairs(slimes) do
    local hit = cupid.move(slime, slime.vx * dt, slime.vy * dt, walls)
    -- bounce off walls by flipping velocity
    if hit.left or hit.right then
      slime.vx = -slime.vx
    end
    if hit.up or hit.down then
      slime.vy = -slime.vy
    end

    if hurtTime <= 0 and cupid.overlaps(player, slime) then
      hearts = hearts - 1
      hurtTime = 1.5
      play(sounds.hurt)
      if hearts == 0 then
        state = "over"
        if score > best then
          best = score
          cupid.save("best", best)
        end
      end
    end
  end
end

function love.update(dt)
  -- update cupid input state first each frame
  cupid.update(dt)
  time = time + dt

  hurtTime = hurtTime - dt
  if state == "play" then
    updatePlayer(dt)
    updateSlimes(dt)
  elseif cupid.input.pressed("start") then
    startGame()
  end
end

-- draw text horizontally centered across the window
local function drawCentered(text, y, f)
  love.graphics.setFont(f)
  love.graphics.printf(text, 0, y, WIDTH, "center")
end

function love.draw()
  -- clear fills the whole screen with one color.
  love.graphics.clear(0.55, 0.5, 0.7)

  -- draw the walls
  love.graphics.setColor(0.25, 0.2, 0.35)
  for _, wall in ipairs(walls) do
    love.graphics.rectangle("fill", wall.x, wall.y, wall.w, wall.h)
  end

  -- reset color to white so sprites aren't tinted
  love.graphics.setColor(1, 1, 1)
  drawAnimated(images.coin, coin)
  for _, slime in ipairs(slimes) do
    drawSprite(images.slime, slime)
  end
  -- blink the player every 0.1s while invincible
  if hurtTime <= 0 or math.floor(hurtTime * 10) % 2 == 0 then
    drawSprite(images.player, player)
  end

  -- draw the score on the top wall
  love.graphics.setFont(font)
  love.graphics.print("Coins: " .. score, 48, 9)
  for i = 1, hearts do
    drawSprite(images.heart, { x = WIDTH - 8 - 36 * i, y = 4, w = 32, h = 32 })
  end

  -- draw title / game over overlay
  if state ~= "play" then
    love.graphics.setColor(0.12, 0.1, 0.18)
    love.graphics.rectangle("fill", 120, 160, WIDTH - 240, 240)
    love.graphics.setColor(1, 1, 1)
  end
  if state == "title" then
    drawCentered("Coin Chase", 190, bigFont)
    drawCentered("Collect the coins, and keep away from the slimes.", 270, font)
    drawCentered("Arrow keys or WASD to move. Press Space to start.", 300, font)
    drawCentered("Best: " .. best, 350, font)
  elseif state == "over" then
    drawCentered("Game over", 190, bigFont)
    drawCentered("Coins: " .. score, 270, font)
    drawCentered("Press Space to play again.", 300, font)
    drawCentered("Best: " .. best, 350, font)
  end
end
```

</details>

## Next steps

Once you've got Coin Chase working, try messing with it before starting your own game! Tweaking code you already understand is one of the fastest ways to learn. Here are a few ideas to try.

- **Redesign the arena.** Move the boxes in `walls` around to build a maze, or keep a few room layouts in a list and pick one randomly in `startGame`.
- **Add a chaser slime.** Instead of bouncing in straight lines, make a second slime type that steers toward `player.x` and `player.y`.
- **Add a countdown timer.** Turn it into a 60-second coin rush by counting a timer down in `love.update` and switching `state = "over"` when it hits `0`.
- **Drop power-ups.** Spawn an occasional extra heart or a short speed boost. You can use `cupid.after` from [cupid.lua](https://cupid.hackclub.com/docs/cupid) to reset the speed after a few seconds.

Keep the [cupid.lua reference](https://cupid.hackclub.com/docs/cupid) and the [LÖVE wiki](https://love2d.org/wiki/Main_Page) handy while you experiment. The `cupid.lua` reference is also in the editor's **Docs** tab. Drop by [#cupid-help](https://hackclub.enterprise.slack.com/archives/C0CPBU1H4P4) on Slack whenever you want help or feedback.
