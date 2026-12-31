---
title: "Sprig: Make a two-level maze game"
description: "Build a tile-based maze game by creating sprites and maps, adding movement, walls, goals, and level changes."
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/sprig/blob/main/games/maze_game_starter-0.md"
license: MIT
ysws: sprig
topics: ["Games"]
category: "Sprig"
languages: ["JavaScript"]
difficulty: beginner
time: "1 hour"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-e2e1-79ca-b177-88d060c02a7c/sprig-maze-game-characters-enemies-maps.png"
---

Open [Sprig](https://sprig.hackclub.com/) and start a new game. Clear the starter code in your new file. You’ll get a player through two mazes, then make the game restartable.

Keep the [Sprig toolkit reference](/guides/sprig-toolkit-reference/) handy. Try each step first, then open **Show solution** if you need a hand. Each solution adds to the code from the one before it. If you wrote your own version, compare the two instead of pasting the same step twice.

## The Plan!
1. Make some characters!
2. Draw up your levels
3. Add controls to move your player
4. Make walls actually work
5. Add logic to make levels and goals work
6. Wrap-up!

## 1. Make some characters!
![Drawing a smiling face in Sprig's bitmap editor](https://cdn.hackclub.com/01a295b1-f1ac-7cdb-a5b9-87851ce23434/0ezgif.com-video-to-gif.gif)
A sprite is an object you can draw on a tile, like your player or a wall.
Your game needs at least three sprites. **Create the sprites in code, and design their visuals!**

### Hints

**What sprites do I need to create?**

Each of the tiles/components of the game must be represented as a sprite, such as characters, blocks, enemies, targets, etc. - everything that is drawn on the screen, except for text and backgrounds. We’ll need a player, a wall and a goal.

**How do I create sprites?**

Search the toolkit for `setLegend` to create sprites and assign art to each.

<details>
<summary>Show solution</summary>

In Sprig, a sprite is represented by a single letter (a key) and a variable name. Each key and name must be unique!

Repeat for each of your sprites. For this first sprite, the variable name is `player` and the key is ``"p"``

```js
const player = "p";
const wall = "w";
const goal = "g";
```
Then, assign art to each sprite using `setLegend`; the characters after `bitmap` are backticks.
```js
setLegend(
    [ player, bitmap``],
    [ wall, bitmap``],
    [ goal, bitmap``]
);
```
Click each `bitmap` button to draw a different picture for that sprite. Save your drawings and click **Run** to load the legend before editing maps.

</details>

## 2. Draw up your levels
![Sprig's map editor with an empty map and four sprites](https://cdn.hackclub.com/01a295b1-ff94-7b98-9175-8fcbecf81d11/0image.png)
A maze game needs a variety of levels! Let's **make two levels** to play through. Put exactly one player and one goal on each map. Leave a path between them.

### Hints

**How do I create levels?**

Store the maps in an array called `levels`. Count from zero, so `levels[0]` is your first maze. Use `setMap` to load that maze when the game starts. Keep a separate `won` flag so you can pause movement at the end.

<details>
<summary>Show solution</summary>

First, we'll need a variable to keep track of which level we're on. Levels start from zero and count up!
```js
let level = 0;
let won = false;
```
We'll store our levels in an array. Arrays are lists of elements which we can use to store all our levels.
```js
const levels = [
    map`
p.w..
w.w.w
..w.g
....w`,
    map`
..w.g
.w.w.
.w...
p..ww`
];

setMap(levels[level]);
```

Click **Run**. The first maze should appear. Each dot is an empty tile. Click either `map` button to edit the walls and make the maze yours!

</details>

## 3. Add controls to move your player
![A blue watering can that moves around an empty level](https://cdn.hackclub.com/01a295b1-f93d-7a56-88d4-f5c4bfd24a53/0controls.gif)
You need to be able to move your player! **Add controls to move in all four directions and to reset the level.**

### Hints

**How do I add controls?**

Search the toolkit for `onInput` to react to button presses, and use `getFirst(player)` to find your sprite.

**How can I reset the current level?**

Use `setMap` with the current level (`levels[level]`) to reset the map. After a win, clear the text with `clearText()` and start over at level zero.


<details>
<summary>Show solution</summary>

For player movement, we'll want to use an onInput function for each direction, and in each move the player in a different way.
```js
onInput("w", () => {
    if (won) return;
    getFirst(player).y -= 1; // negative y is upwards
});

onInput("a", () => {
    if (won) return;
    getFirst(player).x -= 1;
});

onInput("s", () => {
    if (won) return;
    getFirst(player).y += 1; // positive y is downwards
});

onInput("d", () => {
    if (won) return;
    getFirst(player).x += 1;
});
```

To reset the level, we can set the current map to the original current level, like this:
```js
onInput("j", () => {
    if (won) level = 0;
    won = false;
    clearText();
    setMap(levels[level]);
});
```

</details>

## 4. Make walls actually work
![The watering can next to a wall of green plants](https://cdn.hackclub.com/01a295b1-f21d-7538-93ae-bfb500077337/0walls.gif)
If you've tried play-testing your game yet (click the green run button in the corner!), you might've noticed that your character can walk through the walls.
You'll want to **make your player and walls solid** in order to avoid this!

### Hints

**How do I make my sprites solid?**

Search the toolkit for `setSolids`!


<details>
<summary>Show solution</summary>

Pass your player and wall sprites into setSolids, like this:
```js
setSolids([ player, wall ]); // sprites cannot go inside of these blocks
```

</details>

## 5. Add logic to make levels and goals work

![The watering can in a maze of plants with a yellow flower as the goal](https://cdn.hackclub.com/01a295b1-f58e-7cd4-91ac-ca8a3d96b4a4/0walls.gif)

Let's make our game actually work! There's four parts to this step:
1. Detect if your player is overlapping with a goal
2. Check if there are more levels left.
3. If there are still more levels left, move to the next level
4. If you just finished the last level, show a win screen

### Hints

**How can I run code whenever my player overlaps with a goal?**

Search the toolkit for `afterInput` to run code after every button press! We can check if we're overlapping a goal in this code block.

Then, use `tilesWith` to count how many tiles there are that contain both the player and goal. If the length of this array > 0, the player is overlapping a goal.

**How do I check if there are more levels left?**

Check whether `level + 1` is less than `levels.length`. On the last level, set `won` to `true` and leave the level number alone. This keeps the reset button from looking for a map that doesn’t exist.

**How do I move to the next level?**

After you've incremented `level` by one to change the level number, reset the map by searching the toolkit for `setMap`, and using it with the current level! This is similar to how you added a reset button in step 3.

**How do I show a win screen?**

Search the toolkit for `addText` and have it display something like "you win"!


<details>
<summary>Show solution</summary>

```js
afterInput(() => {
    if (won || tilesWith(player, goal).length === 0) return;

    if (level + 1 < levels.length) {
        level += 1;
        setMap(levels[level]);
    } else {
        won = true;
        addText("You win!", { y: 4, color: color`7` });
    }
});
```

</details>

## 6. Wrap-up!

Hit **Run**. Walk into a wall with WASD and check that it stops you. Press **J** halfway through a maze to reset just that level. Reach the first goal to load the second maze, then reach the second goal. You should see “You win!” and the player should stay put until you press **J** to play again.

Try adding a third map to the array. Can you finish it without changing the code that handles the goals?

Something doesn't work? Here's everything together. The `bitmap` parts are empty, so click each one and draw your own pictures.

<details>
<summary>The whole game</summary>

```js
const player = "p";
const wall = "w";
const goal = "g";

setLegend(
    [ player, bitmap`.`],
    [ wall, bitmap`.`],
    [ goal, bitmap`.`]
);

setSolids([ player, wall ]); // sprites cannot go inside of these blocks

let level = 0;
let won = false;

const levels = [
    map`
p.w..
w.w.w
..w.g
....w`,
    map`
..w.g
.w.w.
.w...
p..ww`
];

setMap(levels[level]);

onInput("w", () => {
    if (won) return;
    getFirst(player).y -= 1; // negative y is upwards
});

onInput("a", () => {
    if (won) return;
    getFirst(player).x -= 1;
});

onInput("s", () => {
    if (won) return;
    getFirst(player).y += 1; // positive y is downwards
});

onInput("d", () => {
    if (won) return;
    getFirst(player).x += 1;
});

onInput("j", () => {
    if (won) level = 0;
    won = false;
    clearText();
    setMap(levels[level]);
});

afterInput(() => {
    if (won || tilesWith(player, goal).length === 0) return;

    if (level + 1 < levels.length) {
        level += 1;
        setMap(levels[level]);
    } else {
        won = true;
        addText("You win!", { y: 4, color: color`7` });
    }
});
```

</details>

Ready for keys, traps and portals? Go on with [Maze Game: adding gameplay mechanics](/guides/sprig-maze-game-mechanics/).
