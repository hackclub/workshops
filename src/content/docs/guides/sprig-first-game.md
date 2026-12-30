---
title: "Build your first Sprig game!"
description: "Get started with Sprig and build a game!"
type: workshop
authors:
  - { name: "jianmin-chen", github: "jianmin-chen" }
  - { name: "leomcelroy", github: "leomcelroy" }
source: "https://workshops.hackclub.com/sprig_first_game/"
license: "CC BY-SA 4.0"
topics: [Games]
languages: ["JavaScript"]
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a29d4a-1311-7701-ac8f-66127fe51346/0image.png"
imported: true
changed: improved
---
Let's make our first game in Sprig!

[Sprig](https://sprig.hackclub.com/) is a tool developed by Hack Club to help people quickly get started making interesting tile games. It's a tiny game engine embedded in a web-based editor with integrated art and music tools.

We're going to build a [Sokoban game](https://www.mathsisfun.com/games/sokoban.html). To get started with Sprig, simply open [the Sprig editor](https://sprig.hackclub.com/).

[![Sprig's editor](https://cdn.hackclub.com/01a29d4a-0715-7b0e-add0-3978104228ad/0image.png)](https://sprig.hackclub.com)

On the left, we have an editor, and on the right, we have the actual game. We're going to be using the editor to write the code for our game.

You may want to watch this video to get acquainted with the editor:

<iframe width="560" height="315" src="https://www.youtube.com/embed/GEbDRR_cqJI" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

And this video to get to know the toolkit a bit:

<iframe width="560" height="315" src="https://www.youtube.com/embed/1UTLS4aO9bQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Creating Our Players

We are going to create 4 variables; a **p**layer, a **b**ox that you're going to push, the **g**oal of the level, and a **w**all that'll serve as an obstacle.
We then use `setLegend` to create the art (sprite) for each of these. Later you'll be using these variables to build maps.

Let's get rolling!

To start, let's assign a single character to a variable.

```js
const player = "p";
```

We can then set the image we want to use for our player, like so:

```js
const player = "p";

setLegend([player, bitmap`...`]);
```

`setLegend` allows us to set up a sprite for our character. We can click on `bitmap` to open up the pixel editor and draw an image for our sprite.

![Bitmap editor](https://cdn.hackclub.com/01a29d4a-0a24-738a-8f7f-b59aef6b53bb/020230306_175717.gif)

The bitmap is stored as a string. To take a look at it, click on the little arrow next to the line number. You can minimize it by clicking the area again.

Awesome! Now let's add some obstacles, boxes, and objectives to our game:

```js
const player = "p";
const box = "b";
const goal = "g";
const wall = "w";

setLegend(
    [
        player,
        bitmap`
................
................
................
.......0........
.....00.000.....
....0.....00....
....0.0.0..0....
....0......0....
....0......0....
....00....0.....
......00000.....
......0...0.....
....000...000...
................
................
................`
    ],
    [
        box,
        bitmap`
................
................
................
...888888888....
...8...8...8....
...8...8...8....
...8...8...8....
...8...8...8....
...888888888....
...8...8...8....
...8...8...8....
...888888888....
................
................
................
................`
    ],
    [
        goal,
        bitmap`
................
................
................
....444444......
...44....44.....
...4......4.....
...4.......4....
...4.......4....
...4.......4....
...44......4....
....4......4....
....44....44....
.....444444.....
................
................
................`
    ],
    [
        wall,
        bitmap`
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000`
    ]
);
```


Now let's create a level to get this game moving!

## Creating a Level

Ultimately, we'll want multiple levels, so let's store our current level in a variable and keep all our levels in a list.

```js
let level = 0;

const levels = [map`.`];
```

Right now we only have one level, so let's do something with it! Click on `map` to open up the map editor. **Make sure you hit run** to load the legend before editing the map.

![Map editor](https://cdn.hackclub.com/01a28ff1-6650-7eb5-b8f7-c30ccf553c5e/020230306_170018.gif)

To set the map so the player can see it, use `setMap`, another function that's provided by Sprig.

```js
let level = 0;

const levels = [
    map`
      p.w.
      .bwg
      ....
      ....
    `
];

const currentLevel = levels[level];
setMap(currentLevel);
```

Notice how the map is also represented as a string - `p` is a reference to our player, which is represented by `p`, and the same goes for the other characters that we see. `.` represents a space in our grid where there isn't a sprite.

## Adding Controls

Now let's add some controls to our player so we can start playing the game.

Sprig has eight inputs:

1. `up`, `down`, `left`, and `right`, which is `w`, `a`, `s`, and `d` on the keyboard respectively.
2. `i`, `j`, `k`, and `l`.

You can do something on a button press like so:

```js
onInput("w", () => {
    getFirst(player).y -= 1;
});
```

We're using `getFirst`, another function provided by Sprig, to retrieve our player sprite.

Repeating that pattern, we can add up/down/left/right movements to our player.

```js
onInput("w", () => {
    getFirst(player).y -= 1;
});

onInput("s", () => {
    getFirst(player).y += 1;
});

onInput("a", () => {
    getFirst(player).x -= 1;
});

onInput("d", () => {
    getFirst(player).x += 1;
});
```

![onInput demo](https://cdn.hackclub.com/01a29d4a-0990-7f70-b2f9-4710092c591c/020230306_173651.gif)

Now when you click "Run", you'll be able to move the player around with `w`, `a`, `s`, and `d`! Right now, the player can move through the wall and box. Let's fix that.

## Adding Behaviors

We want our player to push boxes and not be able to move through walls.

Let's make the player, boxes, and walls all solid so they can't move through each other. To do that, we're going to use Sprig's `setSolids`:

```js
setSolids([player, box, wall]);
```

Now those sprites won't overlap.

![setSolids demo](https://cdn.hackclub.com/01a29d4a-0f61-7451-9879-06b516433362/020230306_172547.gif)

We want the player to push boxes, though, so let's use Sprig's `setPushables`:

```js
setPushables({
    [player]: [box]
});
```

The argument passed to `setPushables` means that every sprite of type `player`, or in this case, `p`, can push sprites with type `box`, or in this case, `b`.

Let's try it out now!

![setPushables demo](https://cdn.hackclub.com/01a28ff1-6a2f-7242-abfa-e9f3a6787cd5/020230306_170757.gif)

## Win Condition

We have some mechanics - super cool! - but we don't really have a game unless there is an objective. Let's add a win condition. The objective will be to push boxes onto the green goals.

We can check if all of the green goals are covered after every input and if they are, let's move on to the next level. We'll use Sprig's `tilesWith` function to help with this. We can pass in the sprite types and it will return all tiles which have every sprite type we passed inside.

```js
afterInput(() => {
    const numberCovered = tilesWith(goal, box).length;
    const targetNumber = tilesWith(goal).length;

    if (numberCovered === targetNumber) {
        // increase the current level number
        level = level + 1;

        const currentLevel = levels[level];

        // make sure the level exists and if so set the map
        if (currentLevel !== undefined) setMap(currentLevel);
    }
});
```

Notice how we used `afterInput` - that's another Sprig function. We pass in a function to be run after the user presses a registered key.

Let's add another level to our game to see this in action.

```js
const levels = [
    map`
p.w.
.bwg
....
....`,
    map`
p.w.
.bwg
....
..bg`
];
```

![Win condition demo](https://cdn.hackclub.com/01a28ff1-6d1e-7186-b858-f80998eed3da/020230306_174220.gif)

Nice!

## Polish

Let's add some polish to our game. It's going to be annoying to have to restart the whole game when we get stuck on one level, so let's fix this by adding the ability to restart levels:

```js
onInput("j", () => {
    const currentLevel = levels[level];
    if (currentLevel !== undefined) setMap(currentLevel);
});
```

When our game is over, let's let the player know they've won by using Sprig's `addText`. We'll edit the function we wrote before to change the level:

```js
afterInput(() => {
    const numberCovered = tilesWith(goal, box).length;
    const targetNumber = tilesWith(goal).length;

    if (numberCovered === targetNumber) {
        // increase the current level number
        level = level + 1;

        const currentLevel = levels[level];

        // make sure the level exists and if so set the map
        if (currentLevel !== undefined) {
            setMap(currentLevel);
        } else {
            addText("you win!", { y: 4, color: color`3` });
        }
    }
});
```

## Hackin' on it

Make the game your own! You can try:

-   Drawing your own character art
-   Adding more levels to the game (aim for 10)
-   Changing the game mechanics
    -   What if you could push walls?
    -   What if you could move left and right two blocks instead of one?
    -   What if there were laser beams that destroyed the player?
    -   etc.

For inspiration, check out some of the cool games other Hack Clubbers have made!

-   [Sokoban](https://sprig.hackclub.com/gallery/sokoban)
-   [Penguin Slide](https://sprig.hackclub.com/gallery/penguin_slide)
-   [Nomis](https://sprig.hackclub.com/gallery/nomis)

Ready for more? In the [Sokoban tutorial](/guides/sprig-sokoban-tutorial/) you get the same kind of game, but it's broken and you repair it.

## Everything Together

Let's look at the final code:

```js
const player = "p";
const box = "b";
const goal = "g";
const wall = "w";

setLegend(
    [
        player,
        bitmap`
................
................
................
.......0........
.....00.000.....
....0.....00....
....0.0.0..0....
....0......0....
....0......0....
....00....0.....
......00000.....
......0...0.....
....000...000...
................
................
................`
    ],
    [
        box,
        bitmap`
................
................
................
...888888888....
...8...8...8....
...8...8...8....
...8...8...8....
...8...8...8....
...888888888....
...8...8...8....
...8...8...8....
...888888888....
................
................
................
................`
    ],
    [
        goal,
        bitmap`
................
................
................
....444444......
...44....44.....
...4......4.....
...4.......4....
...4.......4....
...4.......4....
...44......4....
....4......4....
....44....44....
.....444444.....
................
................
................`
    ],
    [
        wall,
        bitmap`
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000`
    ]
);

let level = 0;
const levels = [
    map`
p.w.
.bwg
....
....`,
    map`
p.w.
.bwg
....
..bg`
];

const currentLevel = levels[level];
setMap(currentLevel);

onInput("w", () => {
    getFirst(player).y -= 1;
});

onInput("s", () => {
    getFirst(player).y += 1;
});

onInput("a", () => {
    getFirst(player).x -= 1;
});

onInput("d", () => {
    getFirst(player).x += 1;
});

onInput("j", () => {
    const currentLevel = levels[level];
    if (currentLevel !== undefined) setMap(currentLevel);
});

setSolids([player, box, wall]);

setPushables({
    [player]: [box]
});

afterInput(() => {
    const numberCovered = tilesWith(goal, box).length;
    const targetNumber = tilesWith(goal).length;

    if (numberCovered === targetNumber) {
        // increase the current level number
        level = level + 1;

        const currentLevel = levels[level];

        // make sure the level exists and if so set the map
        if (currentLevel !== undefined) {
            setMap(currentLevel);
        } else {
            addText("you win!", { y: 4, color: color`3` });
        }
    }
});
```
