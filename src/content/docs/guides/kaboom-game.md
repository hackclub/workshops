---
title: "Build a game (with explosions!)"
description: "Design a fun platformer with explosions, and share it with your friends."
type: jam
authors:
  - { name: "ajs256", github: "ajs256" }
source: "https://jams.hackclub.com/jam/kaboom-game"
topics: [Games, Web]
languages: ["JavaScript"]
difficulty: intermediate
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a29d47-f458-753b-959e-7a2d8e2aeb2f/0kaboom.gif"
imported: true
changed: improved
---

Hello!! In this guide, you will be designing and building a web game. When you're all done, it'll look a bit like this:
![A demonstration of a completed platformer game](https://cdn.hackclub.com/01a29d47-e74c-7ed9-b0a1-9dfde0887c10/0screen_recording_2023-08-04_at_11.06.53_am.gif)

## So how are we gonna do this?
Here are the steps we'll go through to build your own game:
1. Set up a web page
2. Start with a simple template game
3. Add more levels to the template
4. Share your game!

This version uses [KAPLAY](https://kaplayjs.com/docs/guides/migration-kaplay/), the maintained fork of Kaboom. The example still uses the original starter sprites.

## Get set up
You need two files: `index.html` and `game.js`. [Set up a web page](/docs/place-to-code/#a-web-page) has the steps, in your browser or on your own computer. You won't need the `style.css` or `script.js` that it mentions.
## Start coding
Now, it's time to code!

Start by copying my template into your two files:

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My game</title>
  </head>
  <body>
    <script src="https://unpkg.com/kaplay@3001.0.19/dist/kaplay.js"></script>
    <script src="game.js"></script>
  </body>
</html>
```

```js title="game.js"
kaplay()

// Load the sprites
loadSprite("bean", "https://kaboomjs.com/sprites/bean.png")
loadSprite("coin", "https://kaboomjs.com/sprites/coin.png")
loadSprite("spike", "https://kaboomjs.com/sprites/spike.png")
loadSprite("grass", "https://kaboomjs.com/sprites/grass.png")

// TODO make the game better!
// 1. Bean is very heavy. Make them more floaty
// 2. The coins do nothing. Make them collectible
// 3. The level is tiny. Make it bigger
setGravity(2400)

const SPEED = 480

const levels = [
[
// Design the level layout with symbols
"@  ^ $$",
"=======",
],
// TODO add more levels
]

let levelID = 0
let player

function renderNewLevel(id) {
  if (player) player.parent.destroy() // remove the previous level and its children

  const level = addLevel(levels[id], {
    tileWidth: 64,
    tileHeight: 64,
    pos: vec2(100, 200),
    // What each symbol means
    tiles: {
      "@": () => [
        sprite("bean"),
        area(),
        body(),
        anchor("bot"),
        "player",
      ],
      "=": () => [
        sprite("grass"),
        area(),
        body({ isStatic: true }),
        anchor("bot"),
      ],
      "$": () => [
        sprite("coin"),
        area(),
        anchor("bot"),
        "coin",
      ],
      "^": () => [
        sprite("spike"),
        area(),
        anchor("bot"),
        "danger",
      ],
    },
  })

  player = level.get("player")[0]
  const start = player.pos.clone()

  // Back to the start if you touch a spike, or fall off the level
  player.onCollide("danger", () => {
    addKaboom(player.worldPos())
    player.pos = start.clone()
  })
  player.onUpdate(() => {
    if (player.pos.y > 1000) player.pos = start.clone()
  })

  // What happens when you touch a coin?
  player.onCollide("coin", (coin) => {
    // TODO
  })
}

renderNewLevel(levelID)

// Controls
onKeyPress("space", () => {
  if (player.isGrounded()) player.jump()
})
onKeyDown("left", () => player.move(-SPEED, 0))
onKeyDown("right", () => player.move(SPEED, 0))
```

Open `index.html` in your browser. Use the left and right arrow keys to move, and the space bar to jump.

The next snippets explain parts of the template. Read them alongside `game.js`. Leave the template intact for now.
```js
kaplay()
```
`kaplay()` sets up the game canvas and makes the library’s functions available.
![A blank checkerboard canvas](https://cdn.hackclub.com/01a29d47-e86b-7ff1-8ae9-ad3e101dff5d/0image.png)

Pretty boring. Let's get some action going!
```js
loadSprite("bean", "https://kaboomjs.com/sprites/bean.png")
```
This loads in a sprite so you can use it later. You pass in a name for the sprite (here, it's `bean`) and a URL. The template uses four sprites that come from Kaboom's website. Yours can also be a picture in the same folder: then the URL is just its file name, and you have to put the page online or use a local server to see it.

```js
add([ 
sprite("bean"), 
pos(80, 40), 
])
```
This adds a sprite to the screen. 
![The same background, but now there's a frog-bean-like sprite on it](https://cdn.hackclub.com/01a29d47-eaae-75e3-afbd-c8e70c8011fb/0image.png)

Right now, it doesn't do much. Let's change that!
```js
const bean = add([ 
sprite("bean"), 
pos(80, 40), 
area(),
body(),  
]);
```
In KAPLAY, each *game object* is composed of multiple *components*. Each component will give the game object certain functionality.

> A game object is basically any character in the game, like the player character, an enemy, a rock, or a cloud.

For example, there might be a component to decide the shape of an object, whether gravity affects it, its color or even how much health it has. Let's take a deeper look at that sample:
- The `const bean` part saves the object we're making, so we can refer to it later. You don't always need to do this, but for parts you need to use again later, it's super useful.
- The `add()` method wraps all the components together, a bit like the tortilla of your object burrito. 
- `sprite("bean")` tells KAPLAY "render this object with the `bean` sprite I loaded earlier".
- `pos(80, 40)` gives it a position, at X=80, Y=40.
- `area()` gives it an area that can collide with other objects.
- `body()` gives it a physical body, which makes it affected by gravity and lets it jump.

Now, head back to your code. You'll notice I've left a comment in the code with some steps to make the game work better. Try to fill them in! If you need help with one, check below.

<details>
<summary>1. Making Bean more floaty</summary>
  
Try changing `setGravity(2400)` to `setGravity(1600)`. Jump in the same spot again. Less gravity means more time in the air.

</details>
<details>
<summary>2. Making coins collectible</summary>
  
Inside `player.onCollide("coin", (coin) => { ... })`, replace `// TODO` with `coin.destroy()`. Only the coin you touched disappears. Refresh and collect both coins to test it.

</details>
<details>
<summary>3. Make the level bigger</summary>
  
Each character in a row is a tile. Add a few spaces and another `$` to the first row. Extend the row of `=` signs by the same amount so the coin has ground beneath it.

</details>

Once you're done, your game should look a bit like this:
![a screenshot of a platformer game with a wider platform and more coins](https://cdn.hackclub.com/01a29d47-ee47-754c-af11-764d414ee173/0image.png)

> Psst.. here's a tip. Hit <kbd>F1</kbd>. See all those blue boxes? Those are the collision areas of each object in your game. Now hover over one of those objects. Now you can see every object's components! It's a bit like those [x-ray specs](https://en.wikipedia.org/wiki/X-ray_specs) that there used to be ads for in comic books, but it actually works. 
> 
> *(Did nothing happen? If you're on macOS, hold the <kbd>fn</kbd>  key as you press F1. If you're on Windows or Linux, try toggling <kbd>Fn Lock</kbd>.)*
---
## Add another level!
Now, let's add another level to our game. Find this section of the code:
```js
const levels = [
[
// Design the level layout with symbols
"@  ^ $$",
"=======",
],
// TODO add more levels
]
```
Try duplicating everything within the inner set of brackets and designing a new level! 
<details>
<summary>Done? Take a look at what it should look like.</summary>
  
My level looked a bit like this, but you can make yours whatever you like! Notice how I added another line to the level in order to add more stuff.
```js
const levels = [
[
// Design the level layout with symbols
"@  ^ $$",
"=======",
],

[
"  $  $   ",
"@        ",
"== == ===",
],
]
```

</details>

Now we need a way to reach the second map. Let’s make a purple gate.

1. Replace the first level’s two rows with `"@  ^ $$ >"` and `"========="`. The new `>` symbol marks the gate. Leave the second level as it is.
2. In `renderNewLevel`, add this entry just inside `tiles: {`, alongside the entries for the player and coins:

```js
">": () => [
  rect(28, 56),
  color(145, 70, 230),
  area(),
  anchor("bot"),
  "portal",
],
```

3. Still in `renderNewLevel`, put this handler below the coin handler, before the function’s closing brace:

```js
player.onCollide("portal", () => {
  if (levelID + 1 < levels.length) {
    levelID++
    renderNewLevel(levelID)
  }
})
```

The level is the parent of all its tiles, including the player. Destroying the previous level clears those tiles before the next map appears. The `if` checks that another map exists before switching.

Reload the page, jump over the spike, collect a coin and walk into the gate. You should see the second map with gaps in the floor. Try adding another map and a gate at the end of the second one.

Something doesn't work? Compare your code with this one.

<details>
<summary>The whole game.js</summary>

```js
kaplay()

// Load the sprites
loadSprite("bean", "https://kaboomjs.com/sprites/bean.png")
loadSprite("coin", "https://kaboomjs.com/sprites/coin.png")
loadSprite("spike", "https://kaboomjs.com/sprites/spike.png")
loadSprite("grass", "https://kaboomjs.com/sprites/grass.png")

setGravity(1600) // lower number, more floaty

const SPEED = 480

const levels = [
  [
    // Design the level layout with symbols
    "@  ^ $$ >",
    "=========",
  ],
  [
    "  $  $   ",
    "@        ",
    "== == ===",
  ],
]

let levelID = 0
let player

function renderNewLevel(id) {
  if (player) player.parent.destroy() // remove the previous level and its children

  const level = addLevel(levels[id], {
    tileWidth: 64,
    tileHeight: 64,
    pos: vec2(100, 200),
    // What each symbol means
    tiles: {
      "@": () => [
        sprite("bean"),
        area(),
        body(),
        anchor("bot"),
        "player",
      ],
      "=": () => [
        sprite("grass"),
        area(),
        body({ isStatic: true }),
        anchor("bot"),
      ],
      "$": () => [
        sprite("coin"),
        area(),
        anchor("bot"),
        "coin",
      ],
      ">": () => [
        rect(28, 56),
        color(145, 70, 230),
        area(),
        anchor("bot"),
        "portal",
      ],
      "^": () => [
        sprite("spike"),
        area(),
        anchor("bot"),
        "danger",
      ],
    },
  })

  player = level.get("player")[0]
  const start = player.pos.clone()

  // Back to the start if you touch a spike, or fall off the level
  player.onCollide("danger", () => {
    addKaboom(player.worldPos())
    player.pos = start.clone()
  })
  player.onUpdate(() => {
    if (player.pos.y > 1000) player.pos = start.clone()
  })

  // What happens when you touch a coin?
  player.onCollide("coin", (coin) => {
    coin.destroy()
  })

  // Through the gate to the next level
  player.onCollide("portal", () => {
    if (levelID + 1 < levels.length) {
      levelID++
      renderNewLevel(levelID)
    }
  })
}

renderNewLevel(levelID)

// Controls
onKeyPress("space", () => {
  if (player.isGrounded()) player.jump()
})
onKeyDown("left", () => player.move(-SPEED, 0))
onKeyDown("right", () => player.move(SPEED, 0))
```

</details>

## Add more stuff!

Explore the [KAPLAY docs](https://kaplayjs.com/docs/) for more components, or design your own sprites and swap them into `loadSprite`.


--- 
## Sharing your game
Now that you've made the perfect game, it's time to let others play it. [Put your page online](/docs/place-to-code/#put-your-page-online), and send the link to your friends!
