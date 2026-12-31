---
title: "Sprig: build a Sokoban puzzle game"
description: "Finish a half written box pushing puzzle game step by step in the Sprig editor."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/sprig/blob/main/games/getting_started-0.md"
license: MIT
ysws: sprig
topics: [Games]
languages: ["JavaScript"]
difficulty: beginner
time: "1 hour"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a29d4b-fbc7-7868-929e-3b43cf76f196/0image1.png"
---

You found the tutorial! 🎉

## READ ME FIRST❗

**After each edit, hit the "Run" button in the top right of the editor to see your changes.**  
*P.S.: you can also use the `shift + enter` shortcut.*

This is a debugging challenge. You'll get a half-finished box puzzle with missing controls, a blocked level and boxes that won't budge. Play it after each fix to see what changed!

In this game, your player’s objective will be to push the purple boxes onto all of the green goals.

We’ve started coding this game, but need your help to finish it! Follow the steps below, and edit along in the editor.

There are hints and solutions along the way. Hints are guidance and solutions will provide actual code.

One final thing before we get started: ensure the gameplay window is active if you’re playing it– just a simple click in the window will do it!

**And, if you get really stuck, come ask for help in the `#sprig` channel on the [Hack Club Slack](https://hackclub.com/slack).**

Are you ready? Let's get started! 🌠

## Starting code

Open a [new game](https://sprig.hackclub.com/~/new-game) in the Sprig editor, replace everything in it with the code below and press Run.

<details>
<summary>Show the starting code.</summary>

```js
// define the sprites in our game
const player = "p";
const box = "b";
const goal = "g";
const wall = "w";

// assign bitmap art to each sprite
setLegend(
  [ player, bitmap`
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
................`],
  [ box, bitmap`
................
................
................
...88888888888..
...8....8....8..
...8....8....8..
...8....8....8..
...8....8....8..
...88888888888..
...8....8....8..
...8....8....8..
...8....8....8..
...8....8....8..
...88888888888..
................
................`],
  [ goal, bitmap`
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
................`],
  [ wall, bitmap`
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
0000000000000000`]
);

// create game levels
let level = 0; // this tracks the level we are on
const levels = [
  map`
..p.
.b.g
....`,
  map`
p..
.b.
..g`,
  map`
p.wg
.bw.
..w.
..w.`,
  map`
p...
...b
...b
.bbg`,
  map`
...
.bg
p..`,
  map`
p.w.
.bwg
....
..bg`
];

// set the map displayed to the current level
const currentLevel = levels[level];
setMap(currentLevel);

setSolids([ player, box, wall ]); // other sprites cannot go inside of these sprites

// allow certain sprites to push certain other sprites
setPushables({
  [player]: []
});

// inputs for player movement control
onInput("s", () => {
  getFirst(player).y += 1; // positive y is downwards
});

onInput("d", () => {
  getFirst(player).x += 1;
});

// input to reset level
onInput("j", () => {
  const currentLevel = levels[level]; // get the original map of the level

  // make sure the level exists before we load it
  if (currentLevel !== undefined) {
    clearText();
    setMap(currentLevel);
  }
});

// these get run after every input
afterInput(() => {
  // count the number of tiles with goals
  const targetNumber = tilesWith(goal).length;
  
  // count the number of tiles with goals and boxes
  const numberCovered = tilesWith(goal, box).length;

  // if the number of goals is the same as the number of goals covered
  // all goals are covered and we can go to the next level
  if (level < levels.length && targetNumber > 0 && numberCovered === targetNumber) {
    // increase the current level number
    level = level + 1;

    const currentLevel = levels[level];

    // make sure the level exists and if so set the map
    // otherwise, we have finished the last level, there is no level
    // after the last level
    if (currentLevel !== undefined) {
      setMap(currentLevel);
    } else {
      addText("you win!", { y: 4, color: color`3` });
    }
  }
});
```
</details>

## Step 1

Try moving the character around with the `w`, `a`, `s`, and `d` keys on your keyboard. You'll notice that the player can only move down (when you press `s`) and right (when you press `d`).

**Your challenge is to add controls for the player to move up and left, use `w` and `a` as inputs.**

<details>
<summary>Stuck? Show Hint.</summary>

Scroll through the code to find `onInput`.
</details>

<details>
<summary>I've tried my best. Show Solution.</summary>

In JavaScript, a [function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions) is a block of code designed to do a specific task. In Sprig, an `onInput` function is used to detect when a keyboard input is given. In our code, we can see that there are two `onInput` functions for the keys `s` and `d`.

We'll need to add two more for the keys `w` and `a`. Type this out below your `onInput` functions for `s` and `d`.

```js
onInput("w", () => {
    getFirst(player).y -= 1;
});

onInput("a", () => {
    getFirst(player).x -= 1;
});
```

Note that the `y` and `x` values are to be subtracted (`-=`) instead of added (`+=`) because we are moving up and left. In most 2D game engines, like Sprig, decreasing the Y value moves the player up.
</details>

Now try moving your character again! It should move in all directions, congrats :)

## Step 2

As mentioned before, the goal of the game is to push the purple boxes into green goals.

**So, make your box pushable!**

<details>
<summary>Stuck? Show Hint.</summary>

Search the [toolkit](/guides/sprig-toolkit-reference/) for `setPushables` and edit the code in the editor accordingly.
</details>

<details>
<summary>I've tried my best. Show Solution.</summary>

In Sprig, a sprite is an image that represents a game asset such as your player, your purple boxes, and your green goal.

The `setPushables` function allows us to define which sprites can push other specified sprites. In our case, we want the player to be able to push boxes.

Part of `setPushables` has already been written. Find the lines with the `setPushables` function and add `box` inside the empty square brackets.

```js
setPushables({
    [player]: []
});
```

Your code should now look like this:

```js
setPushables({
    [player]: [ box ]
});
```

Note that in Sprig, all sprites in `setPushables` need to have a solid property, which means it can’t overlap another sprite. You can set a sprite as solid with `setSolids` (check the toolkit).

In this tutorial, we don't have to worry about this as it already has been done for us.
</details>

Now run your game, and you should be able to push your box!

## Step 3

Now play the game by pushing the purple boxes into the green goal! See how far you can get!

Tip: Press `j` to reset the current level if you get stuck.

Are you stuck? Are there walls blocking your path that you can’t pass?

**Try editing the map! Hint: it’s the third level.**

<details>
<summary>Stuck? Show Hint.</summary>

Check the code comments, which are denoted by `//` (and are in red). Is there anything that describes the game's levels?
</details>

<details>
<summary>I've tried my best. Show Solution.</summary>

In our game, the `levels` variable stores an [array](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps/Arrays) of levels. Each level is a Sprig `map`. By clicking on the green `map` text, you can enter the level editor. It should look like this

![Image of the level editor on level 3](https://cdn.hackclub.com/01a29d4b-fbc7-7868-929e-3b43cf76f196/0image1.png)

Right-click the two middle wall tiles to erase them. The second row should now read `.b..` and the third should read `....`. Push the box all the way to the right, then get underneath it and push up. The top-right goal is reachable now!
</details>

## Step 4

Congrats! You made it past the previous level. But you might be running into another problem now.

**Can you figure out a way to allow the purple boxes to push each other?**

<details>
<summary>Stuck? Show Hint.</summary>

Remember how you made the boxes pushable in step 2? You'll need to do something similar!
</details>

<details>
<summary>I've tried my best. Show Solution.</summary>

Similar to how we made the player push boxes, we'll need to make boxes push boxes.

So modify setPushables again to add ` [box]: [ box ]` and your code should now look like:

```js
setPushables({
    [player]: [ box ],
    [box]: [ box ]
});
```

P.S. If you’re curious, specifically the `setPushables` function takes in an [Object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_Objects) which links sprites (listed with an [array](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps/Arrays)) to other sprites (which are also listed using an array) that it can push using a colon. Each pair is separated by a comma.
</details>

## Step 5

You're almost there, but the game is still missing something… sound effects!

**Add sound effects when you move.**

<details>
<summary>Stuck? Show Hint.</summary>

Check the [toolkit](/guides/sprig-toolkit-reference/) for information on tunes, music, and sound effects.
</details>

<details>
<summary>I've tried my best. Show Solution.</summary>

You need to do 2 things: create a sprig `tune` and figure out a way to play it on movement keys.

Above the input handlers, add this empty tune. In Sprig, a `tune` is a set of musical notes created using our in-game music editor. Don’t worry, it’s really easy to navigate.

```js
const myTune = tune``;
```

Click the green `tune` text to enter the tune editor. Create something of your own!

Now that you have a tune, play it using Sprig's `playTune` function.

```js
playTune(myTune);
```

We want a sound when a movement key is pressed, even if the player bumps into a wall.

What is something that related to player movement? Our `onInput` function that runs every time the user presses `w`, `a`, `s`, or `d`.

So, let’s put the `playTune` function inside each of the `onInput` functions. Replace the four movement handlers with these. The result should be something like this.

```js
onInput("w", () => {
    getFirst(player).y -= 1;
    playTune(myTune);
});

onInput("a", () => {
    getFirst(player).x -= 1;
    playTune(myTune);
});

onInput("s", () => {
    getFirst(player).y += 1; // positive y is downwards
    playTune(myTune);
});

onInput("d", () => {
    getFirst(player).x += 1;
    playTune(myTune);
});
```

</details>

## Step 6

Congratulations! You just made your own game. 🥳

**Now solve the puzzle you just fixed!** Start on the first level and check that `j` restores a stuck box. On level five, press `w` then `d` to push the box onto its goal. The final level has two goals. Cover just one to make sure the game waits, then cover both to see “you win!”

## I'm done, now what?

**You’re now a Sprig game developer! You have a few options for how to continue on your Sprig journey:**



If you feel confident with the Sprig editor and ready to create your own games from scratch,
- Take a look at the [Sprig Gallery](https://sprig.hackclub.com/gallery) and collect ideas from games you look through
- [Click here](https://sprig.hackclub.com/~/new-game) to create a new Sprig game

If you're enjoying hacking on this Sokoban game, here are some ideas for how to expand on it:
- edit sprites to make them your own
- add two players.
- leave a trail as you move.
- have different boxes and goal types.
- come up with your own mechanic!

**If you need help, remember that the [Sprig toolkit](/guides/sprig-toolkit-reference/) is there for you. You can also ask in the `#sprig` channel in the [Hack Club Slack](https://hackclub.com/slack/).**
