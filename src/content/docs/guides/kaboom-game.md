---
title: "Build a game (with explosions!)"
description: "In this Jam, you'll be designing and creating a fun platformer-style game and sharing it with your friends."
type: jam
authors:
  - { name: "ajs256", github: "ajs256" }
source: "https://jams.hackclub.com/jam/kaboom-game"
topics: [Games, Web]
languages: ["JavaScript"]
difficulty: intermediate
time: "30 minutes"
thumbnail: "https://cdn.hackclub.com/01a29d47-f458-753b-959e-7a2d8e2aeb2f/0kaboom.gif"
imported: true
slides: "https://www.figma.com/proto/fUIpjYIAnybmQXUOr8rEPn/KaboomJam?node-id=1-2&scaling=contain&page-id=0%3A1"
slides_source: "https://www.figma.com/file/fUIpjYIAnybmQXUOr8rEPn/KaboomJam?node-id=0%3A1"
slides_pdf: "https://cdn.hackclub.com/019c5a67-6860-704b-a9a0-a4e9c69b009c/kaboomjam__1_.pdf"
---

Hello!! In this Jam, you will be designing and building a web game. When you're all done, it'll look a bit like this:
![A demonstration of a completed platformer game](https://cdn.hackclub.com/01a29d47-e74c-7ed9-b0a1-9dfde0887c10/0screen_recording_2023-08-04_at_11.06.53_am.gif)

## So how are we gonna do this?
Here are the steps we'll go through to build your own game:
1. Set up a web page
2. Start with a simple template game
3. Add more levels to the template
4. Share your game!
---
## Get set up
You need two files: `index.html` and `game.js`. [Set up a web page](/guides/place-to-code/#a-web-page) has the steps, in your browser or on your own computer. You won't need the `style.css` or `script.js` that it mentions.
---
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
    <script src="https://unpkg.com/kaboom@3000.0.1/dist/kaboom.js"></script>
    <script src="game.js"></script>
  </body>
</html>
```

```js title="game.js"
kaboom()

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
  destroyAll("*") // clear the previous level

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

Before we go any further, let's take a look at the structure of a Kaboom game.
```js
kaboom()
```
Every Kaboom game's code will start with this - it initializes the library and gets everything set up. Here's what it looks like:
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
In Kaboom, each *game object* is composed of multiple *components*. Each component will give the game object certain functionality.

> A game object is basically any character in the game, like the player character, an enemy, a rock, or a cloud.

For example, there might be a component to decide the shape of an object, whether gravity affects it, its color or even how much health it has. Let's take a deeper look at that sample:
- The `const bean` part saves the object we're making, so we can refer to it later. You don't always need to do this, but for parts you need to use again later, it's super useful.
- The `add()` method wraps all the components together, a bit like the tortilla of your object burrito. 
- `sprite("bean")` tells Kaboom "render this object with the `bean` sprite I loaded earlier". 
- `pos(80, 40)` gives it a position, at X=80, Y=40.
- `area()` gives it an area that can collide with other objects.
- `body()` gives it a physical body, which makes it affected by gravity and lets it jump.

Now, head back to your code. You'll notice I've left a comment in the code with some steps to make the game work better. Try to fill them in! If you need help with one, check below.

<details>
<summary>1. Making Bean more floaty</summary>
  
           Do you see anything that changes the world's gravity? Try changing the value there.

</details>
<details>
<summary>2. Making coins collectible</summary>
  
           You might need to look at the [Kaboom docs](https://kaboomjs.com) for this one. Take a look at the methods under `Game Obj`. What looks like it does what you want?
           For where to put it, try to find a place where _collisions_ are handled. What looks right?

</details>
<details>
<summary>3. Make the level bigger</summary>
  
           There's a place in the code where the level is laid out with symbols. Can you try to add more?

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

But how does Bean get to the next level? I'll leave this as an exercise for you. 

<details>
<summary>I'm a little lost, give me some steps...</summary>
  
Here are the general steps you'll need to do in order to do this. You can pull down any of them for some guidance. (Hint: each one corresponds to about one line of code.)
<details>
<summary>1. Import a sprite to use for the goal</summary>
  
Pick a sprite you want to use for the goal. `https://kaboomjs.com/sprites/portal.png` works well. Then find the place in the code where we load in sprites. Add your new sprite!

</details>
<details>
<summary>2. Add it to each level (except the last one)</summary>
  
Remember when you added some more space to the previous level? Do that again, but use a _different_ symbol.

</details>
<details>
<summary>3. Map the symbol you used to your sprite</summary>
  
Now take a look at the `renderNewLevel` function in the code. This function includes a dictionary of all the sprites used in each map. Go ahead and add the portal to that dictionary, with a tag such as `"portal"` at the end! 

</details>
<details>
<summary>4. Add some code to move to the next level</summary>
  
Remember when you added code to make the coin collectable? Try to copy that for the portal. When the player hits the portal: you'll want to **increase the `levelID` counter** and **render the next level**.

</details>

</details>

---
## Add more stuff!

You can also add more sprites, [some sound effects](https://kaboomjs.com/play?example=audio), or even change the look of the entire game! Check out the Kaboom [docs](https://kaboomjs.com) for documentation on how to use every feature of the library, and the [playground](https://kaboomjs.com/play) for examples! 


--- 
## Sharing your game
Now that you've made the perfect game, it's time to let others play it. [Put your page online](/guides/place-to-code/#put-your-page-online), and send the link to your friends!
