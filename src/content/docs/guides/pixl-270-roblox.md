---
title: "Make a Roblox game in Luau"
description: "Make your first Roblox game with Roblox Studio, step by step."
topics: [Games]
category: "Game engines"
languages: [Luau]
difficulty: beginner
time: "1 hour"
source: https://github.com/hackclub/pixl/blob/main/docs/270-roblox.md
license: MIT
ysws: pixl
credits:
  - { name: "Pixl", for: "original guide and MIT copyright holder (2026)", url: "https://github.com/hackclub/pixl" }
changed: improved
---

^ Roblox hands you multiplayer networking, server hosting and cross-platform clients for free, which is most of the hard part of a multiplayer game.

## Getting started

Get **Roblox Studio** from [create.roblox.com](https://create.roblox.com), open it, and start a new project from the **Baseplate** template.

## Understanding the workspace

- **Workspace:** everything in 3D. Geometry, models, lights, physics parts.
- **ServerScriptService:** server-side scripts. Game logic, leaderboards and currency go here, where players can't tamper with them.
- **StarterGui:** the 2D interface (HUDs, buttons, inventory) that gets copied to each player when they spawn.

You find these in the **Explorer** window. If you can't see it, turn it on in the **Window** or **View** menu, together with **Properties** and **Output**.

## Creating player leaderstats

First, give every player a score. This is the standard way to get one onto the in-game scoreboard.

1. In the Explorer, hover over **ServerScriptService**, click the **+** and choose **Script**.
2. Rename the script to `Leaderstats`.
3. Delete what's in it and paste this:

```lua title="ServerScriptService/Leaderstats"
game.Players.PlayerAdded:Connect(function(player)
  local leaderstats = Instance.new("Folder")
  leaderstats.Name = "leaderstats"
  leaderstats.Parent = player

  local coins = Instance.new("IntValue")
  coins.Name = "Coins"
  coins.Value = 0
  coins.Parent = leaderstats
end)
```

The folder has to be called exactly `leaderstats`, in small letters. That's how Roblox knows to show it on the scoreboard.

## Making the coin

1. Add a new **Part** and choose the **Cylinder** shape.
2. In the Properties window, change its **Name** to `Coin` and its **Size** to `0.5, 4, 4`, so it's a flat disc.
3. Pick a yellow **Color**, and set the **Material** to Metal if you like it shiny.
4. Tick **Anchored**, so the coin stays in place, and untick **CanCollide**, so players can walk through it.
5. Move it so it floats a little above the ground, where a player can touch it.

## Scripting gameplay with Luau

Now make the coin collectable. Hover over your `Coin` in the Explorer, click the **+**, choose **Script** and paste this:

```lua title="Workspace/Coin/Script"
local coin = script.Parent

coin.Touched:Connect(function(hit)
  local character = hit.Parent
  local player = game.Players:GetPlayerFromCharacter(character)

  if player and player:FindFirstChild("leaderstats") then
    local coins = player.leaderstats:FindFirstChild("Coins")
    if coins then
      coins.Value = coins.Value + 1
      coin:Destroy()
    end
  end
end)
```

`Touched` runs whenever something bumps into the coin. The script checks if that something belongs to a player, adds 1 to their score and removes the coin.

## Test it

Press **Play** at the top, or F5.

- [ ] The scoreboard at the top right shows **Coins** with a 0.
- [ ] Walk into the coin. It disappears, and your score goes up to 1.
- [ ] The Output window shows no red text. If it does, it tells you the script and the line.

Press **Stop**, then select your coin and press Ctrl+D (Command+D on a Mac) to copy it. The script is copied too, so every new coin works right away. Move the copies around your map.

## Publishing your game

1. Go to **File > Publish to Roblox**.
2. Set a title, a description and a thumbnail.
3. Fill in the questions about what's in your game. Roblox uses them to give it an age rating.
4. Set who can play. You need to pass an age check in your account settings before you can make a game public.

Games for people aged 16 and up are free to publish. If you want younger players to see your game too, Roblox asks for more, and that can cost money. These rules change often, so read [Roblox's own page](https://create.roblox.com/docs/production/publishing/kids-and-select) before you publish.

## Make it yours

- Make the coin spin.
- Build an obstacle course with coins in the hard places.
- Open a door when a player has ten coins.

Adapted from the original guide by Pixl ([source](https://github.com/hackclub/pixl/blob/main/docs/270-roblox.md)), copyright (c) 2026 Pixl. The source [MIT License](/licenses/pixl-MIT.txt) is included here.
