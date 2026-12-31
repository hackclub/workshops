---
title: "Getting started with Unreal Engine"
description: "Install Unreal Engine 5, create a project and learn the editor, Blueprints and input."
type: guide
authors:
  - { name: "Utkarsh Chandel", github: "utkarshimo" }
source: "https://github.com/hackclub/Alchemize/blob/main/src/routes/docs/markdown/Software/UnrealEngine/GettingStartedWithUnrealEngine/GettingStarted.md"
ysws: alchemize
topics: [Games]
languages: []
difficulty: beginner
time: "1 hour plus the download"
finish: false
imported: true
changed: rewritten
thumbnail: "https://cdn.hackclub.com/01a2b5bd-fae8-7373-9301-04a776f10dfa/NewProject.png"
---

## Installation

This walkthrough uses Unreal Engine 5 on Windows and the Blueprint editor. By the end your level will respond when you press and release a key.

Follow Epic’s [installation guide](https://dev.epicgames.com/documentation/en-us/unreal-engine/install-unreal-engine) to install the Epic Games Launcher and sign in. In **Unreal Engine → Library**, add a UE5 version with **+** and click **Install**. Check the space required for the components you select. The download can take a while.

## Creating Your First Project

1. In the Epic Games Launcher, click **Launch** on the installed engine.
2. In the Unreal Project Browser, choose **Games → Blank**.

![Project Defaults settings](https://cdn.hackclub.com/01a2b5bd-f96a-7195-bf34-23090703a6ec/ProjectTemplates.png)

3. Choose **Blueprint** so you can follow along without a C++ toolchain.
4. Choose a project name and folder.

![Project Defaults](https://cdn.hackclub.com/01a2b5bd-fa3e-7d2e-bbd1-9e3600d94271/ProjectDefaults.png)

5. Click **Create**.

## Make a level

When you open the editor, you might see something like this.

![The main Unreal Editor window](https://cdn.hackclub.com/01a2b5bd-fae8-7373-9301-04a776f10dfa/NewProject.png)

Let’s start with a simple floor and sky. Choose **File → New Level**.

![Create new level](https://cdn.hackclub.com/01a2b5bd-fba6-7a9f-a779-bbd66304f196/NewLevel.png)

Select **Basic** and click **Create**.

![Unreal Engine's New Level window with Basic selected](https://cdn.hackclub.com/01a2b5bd-fc52-7a7e-87f0-94b61d951fb7/CreateNewLevel.png)

Press **Ctrl+S** to save the map as `Practice` in your **Content** folder.

![Save Map](https://cdn.hackclub.com/01a2b5bd-fd39-72c2-8b63-ebb2583320e1/SaveMap.png)

Go to **Edit → Project Settings → Maps & Modes**.

![Maps and modes](https://cdn.hackclub.com/01a2b5bd-fdbc-73dd-b6b4-5694a84de198/MapsAndModes.png)

Set both **Editor Startup Map** and **Game Default Map** to `Practice`.

![Selecting New Map](https://cdn.hackclub.com/01a2b5bd-fe5f-73d0-a5a3-b76b9b3b482a/SettingNewMap.png)

The editor and the game will now start in the same level.

## The Editor Interface

### Viewport

The viewport is your 3D view of the level. Hold the **right mouse button**, move your mouse to look around and use **WASD** to fly.

![Moving Around Viewport](https://cdn.hackclub.com/01a2b5bd-ff07-7e8a-bdbb-750893547e36/MovingAround.gif)

Let go of the mouse button. Use **Add → Shapes → Cube** in the toolbar to put a cube in the level. Select the cube and try these three tools.

- **W** moves it.
- **E** rotates it.
- **R** scales it.

![Moving, Rotating and Scaling](https://cdn.hackclub.com/01a2b5bd-fff0-7414-88ca-199e13f1ed11/AddingCube.gif)

You can also duplicate objects with **Ctrl+C** and **Ctrl+V**, or hold **Alt** while dragging a move gizmo arrow.

![Moving, Rotating and Scaling](https://cdn.hackclub.com/01a2b5be-0104-7771-a425-648759bf1430/DetailsPanel.gif)

Try arranging your cubes into a staircase.

### Outliner

The Outliner lists the Actors in your current level, including the cubes you just added.

![Outliner](https://cdn.hackclub.com/01a2b5be-01c3-7366-99cd-abc05419944d/Outliner.png)

Click a cube in the list to select it and see its properties in the Details panel.

My UE5 layout might look a little different from yours. Drag the tabs to rearrange your panels.

![WindowDocking](https://cdn.hackclub.com/01a2b5be-028a-78ac-a940-bd9f75f70b76/WindowDocking.gif)

### Details Panel

Use **Transform** in the Details panel to type in an exact location, rotation or scale for the selected cube.

![DetailsPanel](https://cdn.hackclub.com/01a2b5be-0104-7771-a425-648759bf1430/DetailsPanel.gif)

### Content Browser

The Content Browser holds your project assets, from textures and models to Blueprints. Click **Content Drawer** at the bottom left to open it.

![Content Drawer button](https://cdn.hackclub.com/01a2b5be-0350-7004-8639-e52fa769f120/ContentBrowser.png)

![ContentBrowser](https://cdn.hackclub.com/01a2b5be-041d-7393-8174-bfd4ae67a0a3/NewMapContentDrawer.png)

Right-click in the browser to create an asset or folder. Give your folders names that make it easy to find things again.

![ContentBrowser](https://cdn.hackclub.com/01a2b5be-04b8-759f-986b-05921d6529c1/ContentDrawer.gif)

To peek at the built-in assets, open the Content Browser settings and enable **Show Engine Content**. Leave those assets alone while you experiment.

![EngineContentEnable](https://cdn.hackclub.com/01a2b5be-059e-7d7f-822d-6142ab8004d4/EngineContent.png)

Uncheck it to hide those assets again.

### Play in editor

Click the green **Play** button or press **Alt+P**.

![PlayIcon](https://cdn.hackclub.com/01a2b5be-063d-7ff1-a7b6-23b95f15e6f3/PlayButton.png)

Press **Shift+F1** to free your mouse cursor. **Eject** lets you look around the level without controlling the player.

![Detach](https://cdn.hackclub.com/01a2b5be-06cb-72ac-9719-97290f5adf21/DetachButton.png)

You can also choose **Simulate** in the Play menu to watch the level run without taking control.

![SimulateButton](https://cdn.hackclub.com/01a2b5be-075a-7b74-aa5e-30c0851920bc/SimulateLevel.png)

Here’s what that looks like in action.

![SimulateButton](https://cdn.hackclub.com/01a2b5be-080c-7e62-87ba-dac6b4567e53/PlayTest.gif)

When you’re done playing, press **Esc** to stop the session.

## Blueprints

Blueprints let you program by connecting nodes. A Blueprint Class defines something reusable, like a door. The Level Blueprint handles events specific to one level.

### Level Blueprint

On the Level Editor toolbar, open **Blueprints → Open Level Blueprint** for your `Practice` map.

![BlueprintIcon](https://cdn.hackclub.com/01a2b5be-0977-780e-8cf3-25ad3e2542cd/BlueprintClassDropdown.png)

### A little extra setting

Want the Blueprint editor to open as a tab instead of a separate window?

![BadWindow](https://cdn.hackclub.com/01a2b5be-0a5d-74a9-ad4c-1ecdc997faaa/BadLayout.png)

In **Edit → Editor Preferences**, search for **Asset Editor Open Location** and select **Main Window**.

![Set Asset editor to main window](https://cdn.hackclub.com/01a2b5be-0b54-7241-8402-6c552700635a/EditorPreferences.png)

Reopen the Level Blueprint and look for the Event Graph.

![LevelBlueprint](https://cdn.hackclub.com/01a2b5be-0be9-72b7-bb9f-81217fb8517f/LevelBlueprint.png)

Zoom with the scroll wheel. Hold the right mouse button and drag to move around the graph.

- **Event BeginPlay** fires once when the level starts playing.
- **Event Tick** normally fires every frame. **Delta Seconds** tells you how long it’s been since the last tick.
- **Functions** group a set of instructions. Pure functions get their inputs from data pins. Impure functions also use execution pins to control when they run.

![Functions](https://cdn.hackclub.com/01a2b5be-140f-7ddc-befa-2d1e0609a024/Function.png)

- **Variables** store values like a score (integer) or a name (string). You can keep a single value or use a collection like an array, set or map.

![Variables](https://cdn.hackclub.com/01a2b5be-149b-7ae0-9f82-4d897d5aa2be/VariableDetails.png)

A **local variable** belongs to one function and can only be used there.

### Print a message

Find **Event BeginPlay** in the graph. If it’s missing, right-click empty space and search for it. Drag from its little white execution pin. An execution wire tells Unreal what to run next.

![BeginPlayExecutionPin](https://cdn.hackclub.com/01a2b5be-1560-742f-a877-3177060e575b/ExecutionPin.png)

Release the wire in empty space, search for **Print String** and select it. Expand the node to see its settings.

![BeginPlayExecutionPin](https://cdn.hackclub.com/01a2b5be-1613-7d53-ac5b-27f984b177eb/PrintString.gif)

- **In String** holds your message. Leave it at `Hello` for now.
- **Print to Screen** must be checked to see the text.
- **Text Color** sets the color.
- **Duration** sets how many seconds it stays on screen.

![PrintSettings](https://cdn.hackclub.com/01a2b5be-16c6-7810-8abb-7f9febbbbc8a/PrintStringSettings.png)

Click **Compile**, then **Play**. You should see your message at the top left.

![PlayMessage](https://cdn.hackclub.com/01a2b5be-175a-72d7-8550-23c0db726d27/EventBeginPrintString.png)

Press **Esc** to stop. To add a delay before the message, first disconnect the execution wire. There are two ways to change a connection.

1. **Alt+click** the execution pin to break the connection.

![RemovePin](https://cdn.hackclub.com/01a2b5be-1839-7a9a-9af1-aaf175f3858a/RemovePin.gif)

2. **Ctrl+drag** a connected pin to move its wire to another pin.

![RemovePin](https://cdn.hackclub.com/01a2b5be-18fc-754b-8a7e-8e8c557bc4cf/ChangeExecPin.gif)

Drag from **BeginPlay**, add **Delay** and set **Duration** to `2.0`. Connect **Completed** on Delay to the execution input of Print String.

![DelayNodeAddedPrint](https://cdn.hackclub.com/01a2b5be-1a30-7138-81a4-dd3f8cad60cd/DelayPrint.png)

Compile and play again. The message should appear after two seconds. If you connect **Event Tick** directly to Print String instead, you’ll see a new message every frame!

![PrintStringEventTick](https://cdn.hackclub.com/01a2b5be-1ae2-798a-a793-3ca9df3fb64e/EventTickPrint.png)
![EventTickPrint](https://cdn.hackclub.com/01a2b5be-1ba8-7744-9525-cf2994a8350a/TickPrint.png)

## Make a key do something

Let’s give the player control over when the message appears.

1. Stop playing. If you tried Tick, disconnect its wire so the screen won’t fill with messages.
2. Right-click empty space in the Level Blueprint graph. Search for **F** and pick the [F keyboard event](https://dev.epicgames.com/documentation/unreal-engine/BlueprintAPI/Input/KeyboardEvents/F) under **Input → Keyboard Events**. It has two white output pins.
3. Drag from **Pressed** to create a new **Print String** node. Set **In String** to `Key down`.
4. Drag from **Released** to a second **Print String** node. Set it to `Key up`. Give the two messages different colors.
5. **Compile**, save the level and choose **Play**. Click inside the game viewport, hold **F** for a moment and let go. You should see one message when you press and another when you release.

If you see neither, check that you're playing the `Practice` map in **Play** mode and that the game has keyboard focus. If only one message appears, trace both execution wires back to the F event.

## Some Extra Stuff

### Compiling Blueprints

Click **Compile** after editing the graph. If it reports an error, click the message to find the node that needs attention.

![CompileButton](https://cdn.hackclub.com/01a2b5be-1c69-785c-9d50-072400aa2365/CompileButton.png)

### Saving your project

Use **Ctrl+S** to save what you’re editing or **Ctrl+Shift+S** to save all changed assets.

### Adding nodes in between

You can also right-click an execution wire to see which actions are available on that connection.

![AddingBluePrintInBetween](https://cdn.hackclub.com/01a2b5be-1d19-7425-a2f9-0fe7be6a309e/AddingBlueprintsToExec.gif)

## Wrapping Up

Now your level can react to a player! Try adding a second key with its own messages. Can you make a message appear two seconds after you let go?

Till then, have a fantastic day!

![Magic](https://cdn.hackclub.com/01a2b5be-1dd0-73c0-b7d4-94d843ce0aec/Magic.gif)
