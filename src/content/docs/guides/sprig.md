---
title: "Make Your First 2D Game with Sprig"
description: "Learn Sprig and JavaScript by building a Sokoban puzzle, then expanding it into a maze game with your own mechanics."
type: batch
authors:
  - { name: "recursiveforte", github: "recursiveforte" }
source: "https://jams.hackclub.com/batch/sprig"
topics: [Games]
category: "Sprig"
languages: [JavaScript]
difficulty: beginner
time: "5 hours"
thumbnail: "https://cdn.hackclub.com/01a28ff1-a1d4-721a-b93c-35ed18b5918b/00003__1_-2.webp"
imported: true
parts:
  - part: 1
    slides: "https://www.figma.com/proto/mYayY1K4DjZxj8cGsWLdAC/Sprig-%231?page-id=236%3A2&node-id=236-1250&scaling=contain&starting-point-node-id=236%3A1250"
    slides_source: "https://www.figma.com/file/mYayY1K4DjZxj8cGsWLdAC/Sprig-%231?node-id=236%3A2"
    slides_pdf: "https://raw.githubusercontent.com/fazin-ahamed/hackclub-guides/09590d2a78fbcd438f5df5797ba00a312b8c64e5/d10/sprig__1.pdf"
  - part: 2
    slides: "https://www.figma.com/proto/Csn3pewJwcY5zk1mD8TnKS/Sprig-%232?page-id=236%3A2&node-id=236-1250&scaling=contain&starting-point-node-id=236%3A1250"
    slides_source: "https://www.figma.com/file/Csn3pewJwcY5zk1mD8TnKS/Sprig-%232?node-id=236%3A2"
    slides_pdf: "https://raw.githubusercontent.com/fazin-ahamed/hackclub-guides/09590d2a78fbcd438f5df5797ba00a312b8c64e5/d11/sprig__1.pdf"
  - part: 3
    slides: "https://www.figma.com/proto/9BNjIY4eHfIaCEtt5wDRem/Sprig-%232?page-id=236%3A2&node-id=236-1250&scaling=contain&starting-point-node-id=236%3A1250"
    slides_source: "https://www.figma.com/file/9BNjIY4eHfIaCEtt5wDRem/Sprig-%232?node-id=236%3A1250"
    slides_pdf: "https://raw.githubusercontent.com/fazin-ahamed/hackclub-guides/09590d2a78fbcd438f5df5797ba00a312b8c64e5/d12/sprig__2.pdf"
  - part: 4
    slides: "https://www.figma.com/proto/gJEGgAKoD7IWe3JlWvyuJy/Sprig-%233?page-id=236%3A2&node-id=236-1250&scaling=contain&starting-point-node-id=236%3A1250"
    slides_source: "https://www.figma.com/file/gJEGgAKoD7IWe3JlWvyuJy/Sprig-%233?node-id=236%3A2"
    slides_pdf: "https://cdn.hackclub.com/019c5900-8a17-7cb4-aa50-9a28d444599b/sprig__3.pdf"
---



## Part 1: Getting familiar with the Sprig Engine + Make your first puzzle!

Sprig is Hack Club's browser-based editor and game engine for making tile-based games in JavaScript. This series starts with a Sokoban-style push-block puzzle, then turns it into a maze game you can customize.

By the end of today's session, we'll be making our first project in Sprig: a [Sokoban](https://en.wikipedia.org/wiki/Sokoban)-style push block game!

#### Outline:
1. What's Sprig?
2. Let's explore the Sprig editor!
3. Build Your First Game!
4. Wrap-up!

### 1. What's Sprig?

![A Sprig console held in two hands](https://cdn.hackclub.com/01a2b495-c11b-700d-add4-34d036c16bc9/sprig-front.jpeg)

Sprig is a game editor, game engine and handheld gaming console all built by Hack Club. To learn more about how these were made, take a look at [Sprig's GitHub](https://github.com/hackclub/sprig)!

#### What level of programming is required to make Sprig games?

You will be learning and using JavaScript, and no previous experience with it is required. These are some examples of two games made by beginners:
1. [Lava and Water](https://sprig.hackclub.com/gallery/Lava_and_Water) by Akeel
2. [QuadraPedal](https://sprig.hackclub.com/gallery/QuadraPedal) by Jamarkis

For those of you with more JS experience, designing and building games can stretch and challenge your skills. Check out these games that really push what Sprig can do:
1. [Raycasting](https://sprig.hackclub.com/gallery/raycasting) by Henry
2. Chess by Thomas

There are hundreds more games in the [Sprig Gallery](https://sprig.hackclub.com/gallery), made by other teenagers, to learn from and take inspiration from!

#### Why should I bother with Sprig?
Sprig is an awesome tool to get started in programming! Sprig uses the [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) programming language, which is one of the most popular in the world. By coding games in Sprig, you'll get familiar with the language used to code many of the world's websites, apps, and games. Additionally, many of the concepts you'll learn are applicable to all of programming.

Sprig also has an open-source DIY handheld. Check the [Sprig hardware repository](https://github.com/hackclub/sprig-hardware) for current console information and eligibility; publishing a game alone does not guarantee a console.

### 2. Let’s explore the world of Sprig

<video src="https://cdn.hackclub.com/019c5a94-c3a8-77ce-9bf4-06c514df952d/untitled.mp4" controls="controls" style="max-width: 720px"></video>

This video shows you around the world of sprig.

Start in the [Sprig editor](https://sprig.hackclub.com/) and browse the [Sprig Gallery](https://sprig.hackclub.com/gallery) for games and examples.

Note that you can open any game in the gallery to see its code. In fact, this is a great way to learn coding– see how other hackers solved their game design problems!  
Try clicking on one now!

You’re now in the Sprig code editor! Hitting the RUN button runs the current code, and allows you to play the game.  
Fun hint: the size of your editor and play window can be adjusted.


#### Make sure you don't lose your progress

You'll want to register with Sprig to save your work! Otherwise, logging out of your computer could clear your work (this is not fun!!).

In the login page, enter your email. A login code will be sent.

![The Log In to Sprig form](https://cdn.hackclub.com/01a28ff1-8df7-7d54-bc19-cccfa16c05ac/0log_in___sprig.png)

Use the code sent to you to log in (can't find it... check spam folders?).

![The Your Games page of a new Sprig account](https://cdn.hackclub.com/01a28ff1-90cf-7499-b0a4-3d28f4400a5c/0your_games___sprig.png)

Congrats! You’re now logged in. To access your saved games, use the same email to log in.

### 3. Build Your First Game!
Click on the gallery up top.

![The Sprig gallery](https://cdn.hackclub.com/01a28ff1-93ac-7012-9d10-43f3d33afd69/0gallery___sprig.png)

We’ll be following Sprig’s [Getting Started tutorial](https://sprig.hackclub.com/gallery/getting_started). Open it from the gallery if it does not appear in the editor.

![The Getting Started tutorial in the Sprig editor](https://cdn.hackclub.com/01a28ff1-963d-7462-91a5-f1647c4010f0/0getting_started___sprig.png)

In the **Help** screen, you can find both a toolkit of Sprig functions and the **Getting Started** tutorial. Follow it to build your first Sokoban puzzle.

Click **Remix** in the top-right corner before editing so the game is saved to your account.

### 4. Wrap-up!
Congratulations! By finishing this session, you just made your first game in Sprig!  

![A cheering minion with the text Time to celebrate](https://cdn.hackclub.com/01a28ff1-994b-717e-97e0-1eff6d6b09d0/0image.png)
The next three parts build on this puzzle and guide you through creating and customizing a maze game.

## Part 2: Maze Game (Part 1/3): Characters, Enemies and Maps.

### (tips for club leaders)
Try to make this club session as collaborative as possible! Collaboration and interaction is what makes meetings fun and keeps people coming back.  
Here's some ideas to encourage this:
- Encourage people to ask the people around them from help as a first resort!
- Have everyone design sprites, then pair up with someone else who creates a story and game around it

### Get Started
Last session, you built a push block game in Sprig (if you haven't, check out part 1 of this jam!). Let's build off that experience and make something even more awesome!

![A level with a blue watering can, green plants and a yellow flower](https://cdn.hackclub.com/01a28ff1-9c35-7a3a-a947-2f467f53ad3c/0sprig.gif)
*This is a sample of what your base game might look like! I made mine about a watering can who needs to get to a flower, but your game's story, levels, sprites, etc. will be your very own :)*

Today, we'll be learning to make a maze game in Sprig! By the end of this jam, you'll have created your very own maze game from scratch! Next session we'll be adding custom game mechanics and getting ready to share your game with the world! (how exciting is that??)

The tutorial includes hidden hints that you can use if you need. Try your best to work through the challenges using your resources (using the Sprig help, Google, and asking the people around you is all encouraged!) but don't be afraid to use the hints if you need to.

Use the [maze game starter](https://sprig.hackclub.com/gallery/maze_game_starter) to preview the project for this part.

Important note: If you’re interested in getting a free Sprig game console for a Game submission, you’ll need to make unique gameplay mechanics beyond the scope of this tutorial (click [here](https://github.com/hackclub/sprig/blob/main/docs/GET_A_SPRIG.md) for the criteria to get a console). We suggest expanding this game to make it more original, or creating a new one once you’ve learned the basics here!

### Brainstorming & sketching
Let's think about how you can make your game unique while following this tutorial! After you take a look at the demo, take a few minutes with a piece of paper and make some sketches for what your game's characters and objects could look like, what kind of story/theme could be crafted around them, and how you can make your own maze game that is unique to you.

### Starting the tutorial
Open the [maze game starter tutorial](https://sprig.hackclub.com/gallery/maze_game_starter). Use **Remix** in the top-right corner to save your own copy before changing the code.

### Wrap-up!
Congratulations!! By finishing this tutorial, you just made your own game from scratch!

![A cat in a party hat with the text Congratulations, that was a-MAZE-ing](https://cdn.hackclub.com/01a28ff1-9f2c-7f2e-a849-44736678e13a/0screenshot_2023-07-26_at_15.27.47.png)
Next session, we'll be adding custom game mechanics to our game! Take a look at the game mechanics list in part 3 for some examples of what you can make.

## Part 3: Maze Game (Part 2/3): Adding Gameplay Mechanics

Last session, you built your very own maze game from scratch! (if this isn't true, check out session 2 of this jam!) Today, we'll be expanding on our game by adding various game mechanics, or features. Take a look at the list of examples below, and make note of what seems fun/interesting/inspiring to you!

This jam should take two one-hour sessions to complete when run in a club.

#### List of game mechanics
- Beginning
  - Keys and locks
  - Pushboxes
  - Step limit
  - Traps
- Intermediate
  - Portals
  - Fragile tiles
  - Two player
- Advanced
  - Moving obstacles
  - Sliding movement

During these next two sessions, you'll be choosing two game mechanics to implement in your own game! Choose two of varying difficulty levels, and try your best to figure out how to implement them on your own, but don't be afraid to make use of the hints and those around you! Think about how you can combine different game mechanics to play into a cohesive game, and think about how you can build a story around the ones you choose.


### Starting the tutorial
Let's open your game back up from part 2 of this jam (if you haven't done this yet, check out part 2!), click the "next" button at the bottom of the tutorial page, and get started with the second part of this game!

### Wrap-up
Great job with finishing this section of the jam and adding some custom game mechanics!

Next session, we'll be polishing our game and making a submission to the Sprig gallery through GitHub.

## Part 4: Maze Game (Part 3/3): Polish & Submit a Pull Request to the Gallery

Congratulations! If you finished the last part of the Jam and implemented two different game mechanics, you've just created an entirely unique game and learned to implement different game mechanics on your own!

I encourage you to keep working on your game - work on making your sprites look great, add some sound effects, and keep working on creating a narrative that tells the story of your characters and why they're trying to solve your maze to get to the goal. What significance does the goal have? What do the individual challenges/game mechanics correspond to?

Once you're done, you can make a PR, or pull request, to add your game to the gallery. It likely won't qualify you to get a free Sprig console (unless you take your game in a truly different direction), but it's still really awesome to finish a game and be able to finally publish it in a gallery that can be seen by everyone.

Follow this link to get started with making a PR! Happy hacking :)  
https://sprig.hackclub.com/get
