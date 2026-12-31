---
title: "Make a WarioWare Game"
description: "Build a Godot game that tests how fast a player is across a string of mini-games."
type: guide
authors:
  - name: "Hack Club"
source: "https://stardance.hackclub.com/missions/wario-ware/guide"
license: none
ysws: stardance
topics: ["Games"]
category: "Game engines"
languages: ["GDScript"]
difficulty: intermediate
time: "5 hours"
finish: false
changed: improved
thumbnail: "https://cdn.hackclub.com/019e7531-d4f8-7ae2-8822-d79ce11875e8/wario-ware_style_game_3_.png"
---

## How to Make Your First WarioWare-style Game

![The title screen of a WarioWare game next to one of its minigames](https://cdn.hackclub.com/019e7531-d4f8-7ae2-8822-d79ce11875e8/wario-ware_style_game_3_.png)

Have you ever played WarioWare or any other really cool videogame? A WarioWare game just refers to a collection of little minigames that the user goes through one by one. Have you ever thought of making your own version of a game like this? This tutorial will cover the basics of everything you need to know for making your first WarioWare videogame!

> If you already are familiar with Godot, feel free to jump through the tutorial. Have any questions while going through the tutorial? Feel free to dm us through slack at @nonchalant ava (draws also) and/or @SuperCoolCodingGirlFNAF2014

Now lets get started, shall we? C:

## Setting Up Godot

> ### What is Godot?
> 
> Godot is an open-source game engine where anyone can make 2D and 3D games in. In other words, it is a free place where we are going to make our game. For this tutorial, we’re working with Godot 4. Try downloading the latest version.

### Downloading Godot

To download Godot, you need to consider the type of operating system your computer/laptop is using. Click the links below for the type you are using:

-   [Download for macOS](https://godotengine.org/download/macos/)
-   [Download for Windows](https://godotengine.org/download/windows/)
-   [Download for Linux](https://godotengine.org/download/linux/)
-   [Download for Android](https://godotengine.org/download/android/)

If the links above cannot be accessed or don’t fit your operating system, navigate to [https://godotengine.org/](https://godotengine.org/) and click “Download Latest”

![Godot's download page for macOS](https://cdn.hackclub.com/019e74bf-da12-762f-b3be-c89479f9fbbf/image.png)

Click the blue button in the middle of the screen that reads “Godot Engine”. Open the download and open the application. When you open Godot, it should look like this:

![Godot's project list without any projects](https://cdn.hackclub.com/019e74c4-8b1c-7604-ae3d-4fcc4fbc1162/image.png)

# Setting up a GitHub Repository

> ### What is GitHub?
> 
> GitHub is a place in which we are going to share our files from Godot so you have a backup of your project and can share it with other people.

### Downloading GitHub

Go to [github.com](https://github.com/). Click the “Enter your email” in the middle to sign up for GitHub and to create an account.

![GitHub's home page with the Sign up for GitHub button](https://cdn.hackclub.com/019e74c6-14f2-787d-a63f-2b130fc75977/image.png)

Once you create your account or enter into your existing one, click the plus sign on the top right and click “New repository” to create a new repository.

![An arrow to the plus button at the top right of GitHub](https://cdn.hackclub.com/019e74c6-223d-7956-8a30-49178b1caeda/image.png)

Name it whatever you like. For me, I am going to name it “WarioWareGame.” Make sure to make the repo public so other people can see your work. Finish creating the repo by clicking “create repository”

![GitHub's new repository page with arrows to the name, the visibility and the Create repository button](https://cdn.hackclub.com/019e74c6-4009-751f-9a22-dcbf7fb1e89e/image.png)

Now we have to get our repository on our own computer!

## Downloading GitHub Desktop

> If you struggle to download GitHub Desktop on your device, I recommend checking out [this guide](/guides/embassy-git-and-github/) for alternatives!

We need to download GitHub Desktop so we can actively save our work from our own computer. Go to [https://desktop.github.com/download/](https://desktop.github.com/download/). Click the download button that fits for your operating system.

![GitHub Desktop's download page for macOS](https://cdn.hackclub.com/019e74c7-ff35-7e38-bc1a-b50940fb320b/image.png)

> As you work on this project, you will want to make hourly commits and pushes as you work so your work is constantly saving to your repo. So, keep this application open. What do I mean by **commiting** and **pushing**? I will explain that in a later section. C:

## Putting the GitHub project into our Local Repository

> P.S. If at any time you need help navigating through this part or get stuck, ask in the Hack Club Slack, or send the author a DM: **@SuperCoolCodingFNAF2014**.

Now lets get started with clicking the “Set up in Desktop” button in the “Quick Setup” section in GitHub. This will prompt us to get the repository locally on our device. This will allow us to share our files onto GitHub.

![An arrow to the Set up in Desktop button in GitHub's Quick setup](https://cdn.hackclub.com/019e74c8-a238-798e-8d0e-4d1878739fce/image.png)

Now you don’t want to touch anything. Click “clone”

![GitHub Desktop's Clone a Repository window with an arrow to Clone](https://cdn.hackclub.com/019e74c9-2227-7124-aa4f-aaed218f079f/image.png)

If you get taken to the GitHub Desktop, that is exactly where we want to be.

You will now want to click the “show in Finder” button or “show in FileManager” button. This will show you where your repository is. Keep track of this location. If you are on macOS, you can click **option + command + c** at the same time to copy the file address. If on Windows, you can **hold shift and right click the file to then select “Copy as path.”** All these options save the file address, so we can later paste it into Godot.

![An arrow to the Show in Finder button in GitHub Desktop](https://cdn.hackclub.com/019e74ca-1f8a-7025-960d-71acb77cd084/image.png)

Now navigate to Godot and create your first project! (YAY) Type your game’s name into “Project Name:” and paste the address we had before into the project’s path. You can paste by clicking **control + v** on Windows, or **command + v** on macOS. Then click “create”.

![Godot's Create New Project window with the name and path filled in](https://cdn.hackclub.com/019e74ca-3701-7242-8a83-ecf7c72b11e9/image.png)

Now we can roll into the real fun stuff!

## Creating the Start Menu

> ### What is a Start Menu?
> 
> A start menu is pretty much the place where the player will go to once they open the game. It will consist of a:
> 
> -   Title
> -   Start Game Button
> -   Settings
> -   and a Quit Button
> 
> ![A yellow title screen with Wario and the buttons Start Game, Settings and Quit](https://cdn.hackclub.com/019e74cb-b1ae-7729-9b1e-2748791ddd2a/image.png)

> ### Before continuing..
> 
> To track your time coding on Godot, I recommend reading this short [article](https://hackatime.hackclub.com/docs/editors/godot) on how to download Wakatime as an extension so your Godot project can sync to hackatime.  
> To track your time making art for your game, use [Lapse](https://lapse.hackclub.com/) by Hack Club to record hours.

> ALSO, please complete this before starting your game: ![Godot's Project Settings: General, Window, then Mode & Aspect](https://cdn.hackclub.com/019f13f8-54a7-77e3-b54f-fdf998c7c7ca/ezgif.com-video-to-gif-converter_1_.gif) This will allow your game to be properly displayed like shown in the viewport.

### Creating the Title

Create a new “2D Scene.” Name that new node “TitleScreen” so we can easily navigate through our nodes. What are **nodes**? Nodes are the building blocks of Godot when you build the game.

![An arrow to the plus button that adds a node in Godot](https://cdn.hackclub.com/019e74cb-db55-7dac-ac10-14cbe805d38d/image.png)

Click the + button near the top left corner of the screen. We want to add a new node that will act as the background image of our game. Search up “TextureRect” in the search when you click the “+”. Name it “Background”

Now we want to change the texture of the TextureRect to the image we want the background to be. Click the “Background” node and go to the right of the screen. Click the file button next to “Texture.” Upload any image you want.

![The file button next to Texture circled in Godot's inspector](https://cdn.hackclub.com/019e74cb-f804-77f9-8d5b-b988c372f4e3/image.png)

> ### What is the difference between select, move, rotate, and scale?
> 
> **The Select Tool** allows you to select nodes but does not actually change their properties.  
> ![Selecting a node with the Select Tool](https://cdn.hackclub.com/019e7e0a-51ca-7851-896e-b4d44c867396/godot.gif)  
> **The Move Tool** allows one to change the position of their node as shown below.  
> ![Moving a node with the Move Tool](https://cdn.hackclub.com/019e7e0c-34da-7cf2-b80f-1ce9109edebb/godot_3_.gif)  
> **The Scale Tool** allows you change the width and height of the node. This is different from the select tool, because it is actual changing the width and height properties.  
> ![Stretching a node with the Scale Tool](https://cdn.hackclub.com/019e7e0c-3710-7f86-9c9b-a37df987051c/godot_2_.gif)  
> **The Rotate Tool** allows you to tilt the node.  
> ![Turning a node with the Rotate Tool](https://cdn.hackclub.com/019e7e0c-3956-7011-8e92-50282ec9b045/godot_1_.gif)

To fit the image to the screen size, drag the image to the edge of the blue lines with the scale tool. The blue lines represent the size of the game screen.

![Dragging the corner of the background to the edge of the game screen](https://cdn.hackclub.com/019e74cc-0900-759e-ae16-3ca1ca7feb79/image.png)

Now we want to display the title for our game. Create a new node by clicking the + again to make a new node and searching for the “RichTextLabel.” Name it “Title.” Drag the node on the background to position it where you want it on the screen. For me, I’m putting it in the almost top-center. Click the node, and on the right side of the screen, click the text box to type in the game’s name.

> **Tip:** To undo, press **Ctrl** + **Z**

![An arrow to the text box in the inspector, where you type the game's name](https://cdn.hackclub.com/019e74cc-1b08-7a2e-b619-de1d7cc49d26/image.png)

Scroll down to the “Control” section and click “Theme Overrides” and then “Font Sizes.” Check off “Normal” and change it to 108px. Can’t see your text box? Try dragging out the textbox to change its size. Move the textbox to where you want it to be.

Now click “Constants” and click “Outline Size.” Change it to 40. This adds a nice black outline to our text.

![The title WarioWare in white with a thick black outline](https://cdn.hackclub.com/019e74cc-37fc-7e47-a58a-1035f55ec201/image.png)

Notice how the text seems cut off on the left? To fix that, go to “Layout” under “Control” and turn off “Clip Content.” Now it should look like this:

![The title in the center of the screen, no longer cut off](https://cdn.hackclub.com/019e74cc-48ff-7637-ac91-6c5cd002b416/image.png)

### Creating a Button

Now we have to add our “Start Game,” “Settings,” and “Quit” buttons.

Add a new node with the plus button. Search for “Button” and name it “Start.” Click that node and go to the textbox on the right of the screen. Change what it says on the button to “Start Game.” Drag the button to the desired size and move it to under the title, as shown below:

![A Start Game button under the title](https://cdn.hackclub.com/019e74cc-5b87-71bb-8614-2291cc7e258c/image.png)

Now we want to change the font size. Go to “Control” on the right then to “Theme Overrides” and then to “Font Sizes.” Change the font size to 26px. Go to “Constants” and change the outline size to 14.

![The Start Game button with white text and a black outline](https://cdn.hackclub.com/019e74cc-7255-722d-9d3d-5d57a83765cc/image.png)

Now we need to vertically align our three buttons. Click the + button on the top left to add a new node and search for “VBoxContainer.” This container will help us align our buttons neatly in a vertical alignment. Drag the “Start” button into the container. It should look like this:

![The Start button inside the VBoxContainer in Godot's scene tree](https://cdn.hackclub.com/019e74cc-7989-7575-bbd9-e338c43a30b4/image.png)

Move the VBoxContainer to the middle. Drag out its height so more buttons can fit in the container.

![The VBoxContainer made taller, in the middle of the screen](https://cdn.hackclub.com/019e74cc-9a89-72e1-ba72-ba6feb43de59/image.png)

Click on the button node and click **control + d** to duplicate the buttons. Do this two times to have three buttons. Name the nodes “Start”, “Settings”, and “Quit.” Go to each node’s text box and change what they say to also either “Start”, “Settings”, and “Quit”. Should look like this:

![The title screen with the buttons Start Game, Settings and Quit](https://cdn.hackclub.com/019e74cc-b179-77bb-bf09-3dffc89707f2/image.png)

### Saving the Project

There will be times where Godot crashes and all the progress for your project will be unsaved. Don’t panic! I gotchu. To save a project, press **control + s.** A window will pop up asking you what to save the scene as. Create a new folder to save the scene in. Name the folder “scenes”, all in small letters. Save the scene in that folder as “title\_screen” and then click “Save.” Use exactly these names, because the code looks for them. Save every scene you make in this folder.

![Creating a new folder in Godot's Save Scene As window](https://cdn.hackclub.com/019e74cc-d082-7945-b4db-d72c60806137/image.png)

Make sure to do this often as you make your game. I don’t want to see you crying over your game.

### Programming the Buttons

Now lets put some code into these buttons! The programming language that Godot uses is **GDScript**. It is specific towards Godot, but is relatively simple to learn. In my opinion, it is similar to Python.

> We need to create a **script** for each node we want to add code to. A **script** is a set of written instructions for our nodes written in a programming language, specifically GDScript.

Click the + next to the Title scene to create a new scene. Save it in the “scenes” folder as “timer\_screen.” It’s the Level Scene, the screen between two minigames.

![An arrow to the plus button that adds a new scene](https://cdn.hackclub.com/019e74e9-0e64-79bb-9e7c-02e9643f8f41/image.png)

Go to the “TitleScreen” node and add a script by clicking the paper scroll button. Save that new script.

![The script button circled above the scene tree](https://cdn.hackclub.com/019e757e-ecdd-7e42-8cb9-15fb10b1f097/14.png)

Click the “Start” button node on the left. Go to the right of the screen and click “Signals” and double click “pressed()”

![The Signals tab circled at the top right of Godot](https://cdn.hackclub.com/019e757e-efdb-7c41-8eeb-371322c56d5e/15.png)  
![The Signals tab with an arrow to pressed()](https://cdn.hackclub.com/019e757e-f285-7e07-92eb-402157953806/16.png)

> What are **signals**? Signals track when changes are created so we can create code to make our game respond to it. In this case, we’re making the game react to the player pressing the button.

Connect the Script to the “TitleScreen” node, not the button. To make sure its connected, make sure TitleScreen is highlighted.

![The Connect a Signal to a Method window with TitleScreen selected](https://cdn.hackclub.com/019e757e-f54f-7d2f-96bf-aa9a3a34adc6/17.png)

It should have navigated you to the “TitleScreen” node’s script.

![The script with a new function for the start button](https://cdn.hackclub.com/019e757d-1669-71ef-805c-9dda5018136c/screenshot_2026-05-29_at_4.46.03___pm.png)

Under the “func \_on\_start\_pressed() -> void:” we want to add “get\_tree().change\_scene\_to\_file(”???”)” where ??? is the location of the next scene we created in your local computer. It should look like this:

```gdscript
func _on_start_pressed() -> void:
	get_tree().change_scene_to_file("res://scenes/timer_screen.tscn")
```

> OPTIONAL: It is your choice if you want to add a scene for the Settings button to navigate to. It would be preferred.

For the quit button, connect its “pressed()” signal to “TitleScreen” the same way. Under the “func \_on\_quit\_pressed() -> void:” we want to add “get\_tree().quit()” to quit our game.

```gdscript
func _on_quit_pressed() -> void:
	get_tree().quit()
```

> ### Playtesting your Game
> 
> While you make your game, you want to test your game throughout. We do this to catch any errors. How do you do that? Simple. Click the play button on the top of the screen.  
> ![The play button circled at the top of Godot](https://cdn.hackclub.com/019e7588-42ed-7d4a-b39d-e57c23397c83/godot.png)

## Committing and Pushing to GitHub

> Remember when I said that you have to constantly **push** and **commit** your game every hour? But what does that mean? To **commit** means to save your work on your computer. To **push** means to actually bring those saved changes to GitHub. I know, it can sound confusing at first. Just remember there is just two buttons to click.

First, you want to navigate to your GitHub Desktop. You will see that some changes have been made. These changes are the changes you made to your Godot files. Every time you made a change to the game, GitHub Desktop will point it out. Now go to the bottom and click **commit**. Remember this saves your changes. A summary may be required before hitting commit. In that case, just type what you did, like “Created a Menu Screen.”

![GitHub Desktop with the changed files and an empty summary box](https://cdn.hackclub.com/019e74e7-91ca-791c-a12a-5475dca9ebd9/image.png)

Now hit **push origin** or **publish branch**. This will put those saved changes from your project onto GitHub. And you’re all good!

![An arrow to the Publish branch button in GitHub Desktop](https://cdn.hackclub.com/019e74e7-fcda-74ef-851e-a66fd3cfdc44/image.png)

> Just remember to hit two buttons every hour you work on your project: **commit** and **push**. Try saying it 20 times fast!

## Creating a Global Script

Global scripts (autoloads) are scripts that can be accessed from any scene in your project. They’re useful for things like keeping track of money, player stats, settings, or anything else that needs to exist across multiple scenes.

### Step 1 - Create the Script

Create a new script in your project (you can go to the **Script tab -> File -> New Script**). I named mine `Global.gd`.

### Step 2 - Add it as an Autoload

1.  Open **Project Settings**
2.  Go to the **Globals** tab
3.  Select the folder button, and then your script
4.  Give it a name in the “Node Name:” area (I used `Global`)
5.  Press **Add**

Now Godot will load the script automatically when the game starts.

### Step 3 - Use it Anywhere

After adding it as an autoload, you can access it from any script.

Just an example:

```gdscript
Global.money += 10
print(Global.money)
```

You don’t need to get the node manually since Godot handles that for you.

> ### Why is a Global Script needed?
> 
> A global script is used to store values that needed to be shared between scenes. Instead of passing variables around or searching for nodes, we just use the global script directly.
> 
> For example:
> 
> ```gdscript
> Global.garlic_amount += 1
> ```
> 
> This made it easier to keep track of information no matter what scene the player was currently in.

You should put these two variables in your Global script:

```gdscript
extends Node

var minigames_done = 0 #track how many minigames done
var lives = 5 #track how many lives left, also effecting garlic appearing
```

## Creating the Level Scene

> In the Level Scene, it will be the screen displayed between each minigame level. The scene will display:
> 
> -   5 pieces of Garlic representing the player’s lives
> -   the Level Number
> -   and a Timer
> 
> ![The timer screen with five pieces of garlic, Level # and the time 0.0](https://cdn.hackclub.com/019e74e8-f458-73e3-ae7b-31b0832120aa/image.png)

### Creating a New Scene

Go to the “timer\_screen” scene.

Click “2D Scene.” Click the + and add in a “TextureRect” node and change the texture in the right side of the screen to the desired background. For me, I am going to keep it the same image.

![An arrow to the Texture setting of the background](https://cdn.hackclub.com/019e74e9-1962-7066-9b3e-5cf8dee393e8/image.png)

Resize the image to be the size of the screen. In other words, match it up to the blue lines again.

### Adding in the Garlic/Lives

In this game, the pieces of garlic will represent the lives of the player. Think of Minecraft and how the hearts in the game represented a player’s health. The garlic are similar to that concept.

We want the garlic to be displayed in a horizontal alignment. So, click the 2D Scene node and click the + to search for a new node called “HBoxContainer.”

![Godot's Create New Node window with HBoxContainer selected](https://cdn.hackclub.com/019e74e9-324b-7754-94f9-9354ce9af828/image.png)

Click the HBoxContainer and the + button and search for a TextureRect node. This TextureRect will hold a picture of each garlic/life. For now, change the texture to the icon.svg, which is the Godot logo. Rename the node to “Garlic.” Rename the HBoxContainer to “GarlicContainer” to make it easier to navigate.

![The Garlic node inside the GarlicContainer, with the Godot logo as its picture](https://cdn.hackclub.com/019e74e9-446f-7481-a23e-d4cd962dfe05/image.png)

Now click “Garlic” and press **control + d** to make 4 more pieces of garlic in the GarlicContainer. In total there should be 5. Can’t see them? Try dragging out the length of the container. Rename each piece of garlic to “Garlic#” where # is the number of garlic it is. For example, the second garlic is “Garlic2”

![Five Godot logos in a row at the top left of the screen](https://cdn.hackclub.com/019e74e9-5901-779c-bf98-366f8ec464e4/image.png)

Drag and move the GarlicContainer to where you want it to be on the screen. For me, I am going to keep it near the top-center.

![The five logos moved to the top center of the screen](https://cdn.hackclub.com/019e74e9-6c2f-7b42-bf3d-c7c35776fd7f/image.png)

### Adding in the Level Count & Timer

For the game, we need a piece of text saying what level number the player is on. We also need another piece of text stating how much time they have left between minigames, which will be the timer.

Click the + button and add in two “RichTextLabel” nodes. Name one “Level” and the other “Timer.”

![The scene tree with the Level and Timer nodes at the bottom](https://cdn.hackclub.com/019e74e9-7594-7cf0-81af-88149c486c46/image.png)

Click the “Level” node and go to the right of the screen. Change its text to “Level #” Do the same to the “Timer” node and change it to “0.0”. You can move these nodes to wherever you want them on the screen. Also, go to Theme Overrides and then Colors to change the default color to black.

![The default text color set to black under Theme Overrides](https://cdn.hackclub.com/019e74e9-9380-71c5-a80c-b16f9601ead3/image.png)

Now lets change the font size. Click “Timer” and go to Control then to Theme Overrides and then to Font Sizes. Change the normal font size to 42px. Do the same to “Level.”

![The Level and Timer text in a larger font, partly cut off](https://cdn.hackclub.com/019e74e9-a161-7e78-b1a0-80b4a420a08b/image.png)

Drag out the size of the nodes’ boxes on the screen to make sure the whole text is showing. Move them to where you seem fit.

![The Level and Timer text shown in full](https://cdn.hackclub.com/019e74e9-bde0-7ada-a6e6-6b7194979d74/image.png)

### Adding in the Garlic images

Change the texture for each piece of garlic to be a picture of garlic. If you don’t want it to be garlic, that’s okay. You can change it to a picture of a heart or anything else you would prefer. You change the picture by clicking each node and changing their texture on the right side of the screen.

![The window where you pick a new texture](https://cdn.hackclub.com/019e74e9-ce4c-7c66-ae1a-84ca9a80c7ed/image.png)

After adding the new textures, you might have to rescale the nodes by dragging the corner of the box. You might have to also reposition the pieces of garlic.

![Garlic pictures that are much larger than the screen](https://cdn.hackclub.com/019e74e9-e296-7bda-a56d-f6e0b2ec8b90/image.png)

Now we have 5 pieces of garlic. Yum!

![The timer screen with five small pieces of garlic](https://cdn.hackclub.com/019e74e9-f6ec-7461-84e0-29d65955b007/image.png)

## Programming the Level Scene

Now lets get started on the nerdy stuff. The timer, level count, and lives are not functional yet because they need code. So, lets get started on that.

### Programming the Timer

We need to create a **script** for each node we want to add code to. Remember, a **script** is a set of written instructions written in GDScript.

To add a script, click the 2D Scene and the paper scroll button above all your nodes. This adds a script attached to that 2D Scene.

Name it “timer\_screen” and press **Create**. Godot opens the new script in the script editor.

The resulting code should be exactly this for the “timer\_screen” script:

```gdscript
extends Node2D
@onready var garlic_container: HBoxContainer = $GarlicContainer
@onready var garlic: TextureRect = $GarlicContainer/Garlic
@onready var garlic_2: TextureRect = $GarlicContainer/Garlic2
@onready var garlic_3: TextureRect = $GarlicContainer/Garlic3
@onready var garlic_4: TextureRect = $GarlicContainer/Garlic4
@onready var garlic_5: TextureRect = $GarlicContainer/Garlic5
@onready var level: RichTextLabel = $Level
@onready var timer: RichTextLabel = $Timer

var time

func _ready() -> void:
	await Timer(5.0) # using the function created
	
	if Global.minigames_done < 2: # if you havent completed both minigames yet 
		Global.minigames_done = Global.minigames_done +1
		get_tree().change_scene_to_file("res://scenes/minigame_" + str(Global.minigames_done) + ".tscn") # changes your scene by arranging this frankenstein path. 
# Above, your script is being told to go to the next minigame. If the 
# current minigame is Level 1, then you would be on minigame 1. If you 
# complete that level, you have the minigames_done add one, and then you 
# look for the scene titled `minigame_` and then whatever minigame number 
# should be next. Make sure you name your minigame saves appropriately.

	else:
		get_tree().change_scene_to_file("res://scenes/title_screen.tscn") # changes your scene
	

func _process(delta: float) -> void: # runs EVERY FRAME
	match Global.lives: # asks or checks if lives is equal to one of 
#these values, cool hack. by the way this is a horrid way to illustrate the 
#lives visually so later you can always find alternative code. Now, dw abt it.

		4:
			garlic.hide()
		3:
			garlic.hide()
			garlic_2.hide()
		2:
			garlic.hide()
			garlic_2.hide()
			garlic_3.hide()
		1:
			garlic.hide()
			garlic_2.hide()
			garlic_3.hide()
			garlic_4.hide()
		0:
			garlic_container.hide() # just hides everything
	
	timer.text = str(time) # make ths text reflect the value of the time variable. this makes names easier. the str() converts the int to a String
	level.text = "Level " + str(Global.minigames_done) # this tells you want minigame you're on using concatenation (google the word yo)

func Timer(start_time: float): # making a new function for timer countdown!
	# we want the timer to go down, and when it reaches 0 it transitions 
	# to the next scene!
	
	time = start_time # make the timer, which is reflected through the timer text, start at your desired number
	
	while time > 0.0: # run if timer hasnt reached 0
		await wait(0.1) # asks script to wait on this function. the 'wait' name for the function does nothing here, as await is just telling the scrpit to wait for the function to complete before progressing
		time -= 0.1 # remove 0.1
		# progressively get the value smaller and smaller
	
	#when timer reaches 0
	return

func wait(seconds: float) -> void: # write this simple function out for wait!
	await get_tree().create_timer(seconds).timeout # makes u wait, dw abt this being complex '''
```

## Creating a Themed Timer

Now we need to make another timer. This will be for the minigames instead of the level scene beforehand.

You might notice a few similarities.

For our new timer, you’ll need to make a new scene, add a RichTextLabel, and attach a script to the whole scene’s node:

```gdscript
extends Node2D
@onready var timer: RichTextLabel = $timer #literally just the richlabeltext

var time : float

# Called when the node enters the scene tree for the first time.
func _ready() -> void:
	pass

# Called every frame. 'delta' is the elapsed time since the previous frame.
func _process(delta: float) -> void:
	timer.text = str(snapped(time, 0.10)) # this makes names easier

func Timer(start_time: float): # making a new function for timer countdown!
	# we want the timer to go down, and when it reaches 0 it transitions 
	# to the next scene!
	
	time = start_time
	
	while time > 0.0: # run if timer hasnt reached 0
		await wait(0.10)
		time = time - 0.10
	
	#when timer reaches 0
	return
	
func wait(seconds: float) -> void: # write this simple function out for wait!
	await get_tree().create_timer(seconds).timeout # makes u wait
```

Name the text node “timer” and the main node “ThemedTimer”, because the code uses those names. Then save the scene in the “scenes” folder as “themed\_timer.” You can now drag this scene from the FileSystem to wherever and use its timer abilities. This will be shown later.

## Creating a Platformer Minigame

> You are going to be making a minigame where you will have to collect a total of 3 garlics around a map on a platformer. We will need:
> 
> -   A Moving Player
> -   A Platform
> -   Garlic Object(s)
> -   and barriers
> 
> So, lets get right on it!

![The first minigame: Wario on yellow platforms, a piece of garlic and a timer](https://cdn.hackclub.com/019e76f2-9fff-75a0-a212-942231b96f2e/ezgif-5b392a49736051f9.gif)

### Creating the Player

Make a new scene called “Player.” Change its type to “CharacterBody2D” by right clicking the “Player” node.

![The right-click menu of the Player node with Change Type](https://cdn.hackclub.com/019e76b9-ff6e-7bd4-a528-9931b7442dc2/image.png)

Add a node called “Sprite2D” and another called “CollisionShape2D”

![The Player node with a Sprite2D and a CollisionShape2D](https://cdn.hackclub.com/019e76ba-5a07-7fb6-a8bd-257df697d31b/image.png)

Change the CollisionShape2D’s shape to CircleShape.

![The CollisionShape2D with its shape set to CircleShape](https://cdn.hackclub.com/019e76ba-5cd8-715e-b31d-f2face96333d/image.png)

Change Sprite2D’s texture to the image of the character you want. For me, I am doing a pixelated version of Wario I got from online.

Resize the CollisionShape2D to cover the whole player by dragging the red dot on the circle with your mouse. Afterwards, add a Area2D node and duplicate the same CollisionShape2D under it, so you’ll have two in your scene but one is under Area2D.

![The collision circle stretched over the player's picture](https://cdn.hackclub.com/019e76ba-5fc7-7f46-af44-20e28d2eb9b1/image.png)

Create a script for the “Player” node. Make sure its template is “CharacterBody2D: Basic Movement”

![The Attach Node Script window with the CharacterBody2D: Basic Movement template](https://cdn.hackclub.com/019e76bd-7d93-7c3b-ac66-de8780eac4b7/screenshot_2026-05-29_at_10.36.16___pm.png)

### Creating the Platform

Make a new 2D scene. Save it in the “scenes” folder as “minigame\_1.” Add a StaticBody2D node. To that node, add a ColorRect node and a CollisionShape2D node. Should look like the image below.

![The Minigame_1 scene with a StaticBody2D that holds a ColorRect and a CollisionShape2D](https://cdn.hackclub.com/019e76d9-5f49-76c8-8825-1e3330066e03/screenshot_2026-05-29_at_11.06.30___pm.png)

Change the color of the ColorRect node to the color you want it to be. The ColorRect will represent the barrier. Go to the CollisionShape2D and change its shape to rectangle.

![The CollisionShape2D with its shape set to Rectangle](https://cdn.hackclub.com/019e76c6-a411-7d03-9d6e-432b21370300/screenshot_2026-05-29_at_10.46.17___pm.png)

Stretch the CollisionShape2D to cover the whole ColorRect. Just like we did to the player previously.

![The collision shape stretched over the green ColorRect](https://cdn.hackclub.com/019e76d9-61c0-7071-8807-6a5095b5766b/screenshot_2026-05-29_at_11.06.47___pm.png)

Move and drag the CollisionShape2D to be on the bottom of the screen. Think of it as the ground of the game in which the player will stand on. Make the ColorRect match up to it as well, so they are in the same position and in the same shape.

![The ground: a long green rectangle](https://cdn.hackclub.com/019e76e5-8616-7538-bb38-90377b6c523f/screenshot_2026-05-29_at_11.20.01___pm.png)

Add a TextureRect to the 2D Scene. This will act as the background. Change its texture to its desired background and resize it to fit the screen. Drag the TextureRect node to be behind the StaticBody2D node so the background does not cover those nodes. It should look like this:

![The TextureRect above the StaticBody2D in the scene tree](https://cdn.hackclub.com/019e76e8-cc92-713a-bbd9-9512eda6b412/screenshot_2026-05-29_at_11.23.36___pm.png)

Name the TextureRect “Background” so we can navigate through our nodes easily. Add a “Parallax2D” node to our 2D scene. Add our “Background” node to it. The “Parallax2D” node is responsible for animating the background into having a scrolling effect, so rename it to “ScrollingBackground.” This is optional.

![The Background node inside a Parallax2D node](https://cdn.hackclub.com/019e770c-5da8-7492-9e83-f0b0f9d622dd/screenshot_2026-05-30_at_12.02.26___am.png)

For the Parallax2D node, go to the right of the screen and click the “Repeat” menu. Change the Repeat Size x to 1000.0. As you can notice it stretches the background image to the right. Now, Change its AutoScroll x setting to 100.0.

![The background repeated to the right, with the Repeat Size settings](https://cdn.hackclub.com/019e7a1b-d2e1-7aef-afca-ac8c96888e22/screenshot_2026-05-30_at_2.18.13___pm.png)

> ### How come my screen can’t be full screen? Let’s fix that!
> 
> ![The game running in a window with a yellow background that scrolls](https://cdn.hackclub.com/019e7a1e-05f3-7026-8ee1-7c1e0ec56fb1/screenshot_2026-05-30_at_2.20.39___pm.png)  
> Go to the Project menu on the top of your screen and go to your Project’s settings.  
> ![Godot's Project menu with Project Settings selected](https://cdn.hackclub.com/019e7a20-9fee-7608-a02a-b8ace602a544/screenshot_2026-05-30_at_2.21.22___pm.png)  
> Then go to Display and then Window. Change the mode to “viewport.”  
> ![The Window page of the Project Settings with an arrow to the viewport mode](https://cdn.hackclub.com/019e7a20-a1fa-7624-8ae3-5d2dfc40b776/godot_1_.png)  
> Now test your game and change the screen to be able to “Stretch to Fit” at the top of your screen.  
> ![The game window menu with Stretch to Fit](https://cdn.hackclub.com/019e7a24-5e7b-79e6-81c8-b3ccb185c385/screenshot_2026-05-30_at_2.27.34___pm.png)  
> Tada!!

### Adding Our Player Into The Game

Now drag the player file from the bottom left corner into your game just like so.

![Dragging the player's scene from the file list into the game](https://cdn.hackclub.com/019e7a2b-776a-79d4-8a3c-66d7563cc258/godot_2_.png)

Test the game out. Can you move the player with the arrow keys? Can you jump with the space button?

Now go into the player.gd script and change the const JUMP\_VELOCITY to equal -500.0. In Godot, up is negative, so the minus is what makes your player jump up. It should look like this:

```gdscript
const JUMP_VELOCITY = -500.0
```

### Making the Platforms

![Wario jumping from platform to platform](https://cdn.hackclub.com/019e7a35-3b89-7d0a-a7fb-2457d50a6abc/screenshot_2026-05-30_at_2.45.58___pm.png)

Name the `StaticBody2D` to be “Platform1” since the ground will technically be your first platform. Copy and paste that node and rename it to “Platform2” to make your second platform. Drag and resize it to where you want it to be. Make a new CollisionObject when resizing the platforms.

![A second platform placed above the ground](https://cdn.hackclub.com/019e7a51-a15a-7009-8eee-1821dddfe15b/screenshot_2026-05-30_at_3.16.58___pm.png)

Place as many as you want, where you want them. Make sure to test your game to see if your character can actually jump on each platform!

### Adding in Garlics

Add in a `TextureRect` node. Rename it to “Garlic.” Set its texture to a piece of garlic, or any image of your choice. Resize it and drag it to where you want your first piece of garlic to be.

![A piece of garlic placed on the ground](https://cdn.hackclub.com/019e7a65-194b-7e93-a62c-35fe39973717/screenshot_2026-05-30_at_3.38.14___pm.png)

Add an `AnimationPlayer` node. Rename it to be “animation.” Add a `Node2D` node and add the `animation` and `Garlic` node to it. It should look like this:

![The Garlic node with the garlic picture and the animation inside it](https://cdn.hackclub.com/019e7a6b-940e-7ff2-be4f-7ecbf30c6830/screenshot_2026-05-30_at_3.45.21___pm.png)

Now lets animate our garlic and give it some movement! Click the `animation` node and make a new animation at the bottom of your screen. Name it “floating,” since we’re making a floating effect.

![The Animation menu with New selected](https://cdn.hackclub.com/019e7a6f-be03-775a-ab27-03734410a7d6/screenshot_2026-05-30_at_3.49.42___pm.png)

Click on the `Garlic`. Go to the right side of the screen and click the key next to the Garlic’s position.

![The key button next to Position circled](https://cdn.hackclub.com/019e7b68-7ed2-747f-be56-f536bd2b0e2f/26.png)

Drag the animation track to 1 second.

![Dragging the animation's time to 1 second](https://cdn.hackclub.com/019e7b68-8182-7801-bce9-5eba51a326eb/27.png)

Move the garlic a little bit up and click the key button again. Now your animation track should have two dots just as shown below.

![The animation track with two dots](https://cdn.hackclub.com/019e7b68-8480-74d0-873b-10b41853d8ef/28.png)

Set the animation to “Cubic” as shown below.

![The animation's menu with Cubic selected](https://cdn.hackclub.com/019e7b68-87c9-7951-acbb-f7491131441c/29.png)

Double click the loop button in the animation track to make the animation loop! Then turn on “Autoplay on Load”, the button next to the animation’s name, so it starts by itself in the game.

![The loop button circled in the animation panel](https://cdn.hackclub.com/019e7b68-8a6b-7a57-b439-6b62b6d13bb0/30.png)

Now your simple animation is done! Now lets get started to adding in the garlic’s hitbox. Add a `Area2D` node to the `Garlic` node. Add a `CollisionShape2D` node to the `Area2D` node. It should look like the image below:

![The Garlic node with an Area2D that holds a CollisionShape2D](https://cdn.hackclub.com/019e7b70-1f81-7cf6-ac94-9b88aa29db32/screenshot_2026-05-30_at_8.29.55___pm.png)

Move the `Area2D` to cover the garlic image. Resize it to completely cover it.

![The collision circle over the garlic](https://cdn.hackclub.com/019e7b71-3116-7be3-85ad-0058aaa8f98c/screenshot_2026-05-30_at_8.31.07___pm.png)

Now, you can duplicate your Garlic all over your scene. Be sure to keep them in some kind of disorder to deter your player enough to create a challenge. You can do this after adding your script though if you want to save time. Keep in mind you;ll have to reconnect the signals for all of the garlic too.

> **Tip:** You can hit **Command+D** on your keyboard to duplicate nodes quickly.

## Programming the Platformer Minigame

For each garlic placed (just attach the same script to each by creating a script and dragging it from the menu under `Filter Scripts` to the chosen node in the Scene Tree):

```gdscript

# the onreadys below run immediately at the start of the game, preventing 
# errors related to variable that haven't been defined yet in later scripts 

extends Node2D
@onready var player: CharacterBody2D = $"../Player" # grabs the parent node
@onready var self_area = $Area2D
@onready var player_area = $"../Player/Area2D"

# make a signal
signal garlic_collected

func _process(delta: float) -> void: # this runs EVERY FRAME! 
	
	if player_area.overlaps_area(self_area): # checks if overlapping
		if self.visible:
			emit_signal("garlic_collected") #signal broadcast
			self.hide() #removed from player sight; collected
		

# Because you're emitting a signal here, you need to connect that signal to 
# something to actually make it do a function. To do that, go to the
# `Signals` menu next to the inspector tab and double click it. 
# You would then need to connect it to the parent script or scene script
# and also name it something. You can name it ` garlic_collect` as seen 
# below, in the next script.

```

This is for the entire minigame, under the script for the entire scene:

```gdscript
extends Node2D
@onready var themed_timer: Node2D = $ThemedTimer 
# ^^^ You dragged this in the scene by the way 



var garlic_collected = 0 # just keeping track of garlic collected
var timer_end = false # boolean (true or false) stating whether the timer ended

func _ready() -> void:

        #Below you can see that I have a function that I named. I grab a 
        #function from it that was created in it's script and use `await` to 
        # tell the script to wait for a signal, or for when a function finshes


	await themed_timer.Timer(10.0) #accessing a function from this node
	#after this is compeleted...
	timer_end = true # now we're saying "oh ye you ran out of time"

func _process(delta: float) -> void: # running every frame brochacho
	
	if garlic_collected == 3: # the double equals is just an argument asking if it's the same, with "=" it'll give an error
		if Global.minigames_done >= 2: # we access a global script and see if this was the last minigame
			get_tree().change_scene_to_file("res://scenes/done_screen.tscn") # change current play scene into another, but you make your own finish screen in a later challenge, dont worry abt this rn
		else:
			get_tree().change_scene_to_file("res://scenes/timer_screen.tscn") # go back to the intermission scene
	
	if timer_end: # if the timer does end...
		Global.minigames_done -=1 #go back a minigame
		Global.lives -= 1 # lose ur lives
		get_tree().change_scene_to_file("res://scenes/timer_screen.tscn") # back to intermission
		

func garlic_collect() -> void: # cool function that you connect to those garlics
	garlic_collected = garlic_collected +1
	return

```

## Creating a Clicker Minigame

> To create the Clicker Game (the second minigame), starting is simple.

![Create a new scene](https://cdn.hackclub.com/019e7a09-646c-7ae0-a6ea-e03e7abd0c21/screenshot_2026-05-30_at_1.57.15___pm.png)

First, create a new scene by pressing the **+** at the top of the viewport. Create a new **2D Scene** and save it in the “scenes” folder as **minigame\_2**.

> **Note:** Name the file exactly `minigame_2`, in small letters. Previously, in the timer screen code, we told Godot to load the next minigame by referencing a specific scene name. If the file is saved under a different name, the game won’t be able to find it and everybody dies.

![Copy the background and platform](https://cdn.hackclub.com/019e7a0d-43d5-74c0-980f-c1436a64c0a7/screenshot_2026-05-29_at_9.46.34___pm.png)

Next, return to the first minigame and copy the **background**. Paste it into your new minigame scene to save time.

Now, we need our buttons. We want the player to tap all the buttons within a certain timeframe, and have a life removed if all 4 weren’t pressed. To create a button, we can press the **+** in our Scene Tab, and look for a **TextureButton**.

> **Tip:** You can hit **Command+A** on your keyboard to automatically add to the scene.

![ur gonna add a button, new texture to it, and rename the thingie](https://cdn.hackclub.com/019e7a4b-136e-787f-8eab-a4f01dbfcd86/screenshot_2026-05-30_at_3.07.08___pm.png)

You are going to add a garlic texture by traveling to the **Inspector** and dropping down the `Textures` tab. You should also rename your button `Button_1`, for cleanliness’ sake.

Next, add a script to your Button. You don’t have to do anything more, as we’ll cover the programming in the next module. However, do know that the purpose of this script is to, first, detect a click and then hide the sprite so the player can focus on what’s left.

![The Attach a script button with the Button_1 node selected](https://cdn.hackclub.com/019e7a5f-7062-78fa-86b6-022e14aaa4f3/screenshot_2026-05-30_at_3.20.12___pm.png)

Ignore the multiple Garlics here, we’ll add them in our next module.

![The second minigame with three pieces of garlic and the time 0:00](https://cdn.hackclub.com/019e7a5f-a5ce-7f36-90b7-aef921780d01/screenshot_2026-05-30_at_3.25.57___pm.png)

Now we need to focus on our timer. We want the buttons to all be pressed within 5-7 seconds, so we need a timer that detects if the time has ended or not.

Go to the **FileSystem** and select `themed_timer.tscn`. You want to drag it into the scene, wherever is most convenient.

Now you’re done setting your scene up. Time to program!!!!

![A yellow face that cries and screams into a microphone](https://cdn.hackclub.com/01a2b495-a69e-745c-a3c3-74e6d85e1c09/rahhh.gif)

## Programming the Clicker Minigame

For this minigame, you need to remember we want the player to tap all the buttons within a certain timeframe, and have a life removed if all 4 weren’t pressed.

The purpose of your button scripts is to, first, detect a click and then hide the sprite so the player can focus on what’s left.

To do that, enter this code into your button script:

```gdscript
extends TextureButton
@onready var parent = $".."

func _on_pressed() -> void: #YOU NEED TO CONNECT THIS SIGNAL FROM THE TAB NEXT TO INSPECTOR!!
	hide()
	parent.buttons_pressed += 1
```

And add this in your Minigame 2 script (on the main parent node), which you’ll probably have to create if it’s not there already:

```gdscript
extends Node2D
@onready var themed_timer: Node2D = $ThemedTimer

var buttons_pressed := 0
var timer_end = false

func _ready() -> void:
	await themed_timer.Timer(7.0)
	#after this is completed...
	timer_end = true 


func _process(delta: float) -> void:
	if buttons_pressed == 4:
		if Global.minigames_done >= 2:
			get_tree().change_scene_to_file("res://scenes/done_screen.tscn")
		else:
			get_tree().change_scene_to_file("res://scenes/timer_screen.tscn")
	
	if timer_end:
		Global.lives -= 1
		Global.minigames_done -=1
		get_tree().change_scene_to_file("res://scenes/timer_screen.tscn")

```

Now, you can duplicate your Buttons all over your scene. Be sure to keep them in some kind of disorder to deter your player enough to create a challenge. Ignore the fact there’s no script connected in the image, there should be scripts.

![I’m too lazy to write a description](https://cdn.hackclub.com/019e7a51-ecbf-7cfa-83d4-1022f9a45530/screenshot_2026-05-30_at_3.14.58___pm.png)

> **Tip:** You can hit **Command+D** on your keyboard to duplicate nodes quickly.

## Challenge: Creating the Winner and Death Screens

> CHALLENGE: This is your responsibility to make, and use what you’ve learned already to create a unique and personal one for your game.

Here's what your two screens need so they work with the rest of the game:

- Save the winner screen as `done_screen` in the “scenes” folder. The minigames already open it after the last one.
- For the death screen, make a scene called `death_screen`. Then open it at the start of `_ready()` in your `timer_screen` script, when no lives are left:

```gdscript
	if Global.lives <= 0:
		get_tree().change_scene_to_file("res://scenes/death_screen.tscn")
		return
```

- Reset the game before someone plays again. Put these two lines in the function of your Start button, above the line that changes the scene:

```gdscript
	Global.lives = 5
	Global.minigames_done = 0
```

![Peppa Pig looking straight at you with tired eyes](https://cdn.hackclub.com/01a2b495-aed7-7f8d-ae49-abed77f6abcf/peppa-pig-meme-peppa-pig.gif)

## Expanding the Game

> Your game has 2 minigames now. Try thinking of others you can include! Save the third one as `minigame_3`, and change the `2` in the `timer_screen` script and in both minigame scripts to a `3`.

### Publishing Your Game

> You’re finally done with your project! Now, how do we get this project to be accessible online so you can share it to all your friends, family, or to other hackers? I gotchu.

First things first, go to the top of the screen and click “Project” and then “Export..”

![An arrow to Export in Godot's Project menu](https://cdn.hackclub.com/019e75d8-d9b6-7c0e-a324-532f45395f4d/19.png)

Add a preset called “Web.” You may have to download it. After it’s done, click “Export Project..”

![Godot's Export window with the Web preset](https://cdn.hackclub.com/019e75d4-4659-7333-9afd-11ba07969fd6/screenshot_2026-05-29_at_6.21.37___pm.png)

Create a folder called “exports” so we can keep track of all these files in one place. Name the file “index.html”

![Arrows to the exports folder and the file name index.html](https://cdn.hackclub.com/019e75d8-dbf3-7100-90cc-1f61ac6922cd/20.png)

Click Save. Then find the exports folder in your file manager.

![An arrow to Open in File Manager in the exports folder's menu](https://cdn.hackclub.com/019e75d8-dde4-74a9-b819-40193ba7adeb/21.png)

Go inside and zip/compress all the files together. You can do this by holding shift and selecting all the files, and then right clicking to find a “zip” or “compress” option.

![All the exported files selected, with an arrow to Compress](https://cdn.hackclub.com/019e75d8-e011-7434-97e9-c327cfdbc2b7/22.png)

### Putting it on itch.io

Go to [itch.io](https://itch.io). Make an account. Go to the arrow on the left and click “Upload new project.”

![An arrow to Upload new project in itch.io's menu](https://cdn.hackclub.com/019e75d8-e23a-7100-86b3-b3bee97757c3/23.png)

Make sure to:

1.  Give the game a creative title
2.  Make sure the Kind of Project is **HTML**
3.  Upload the Archive.zip or the compressed file, then tick **This file will be played in the browser** under it.
4.  Make the game a Draft, and then make the game public after saving.

![Arrows to the Title and Kind of project fields on itch.io](https://cdn.hackclub.com/019e7b91-c4ee-73ba-86a7-09b9705db506/6.png)  
![An arrow to the Public option under Visibility & access](https://cdn.hackclub.com/019e7b91-8af6-7e0a-b23c-9ebc7bd8c7d0/7.png)

> Test your game on itch.io. Does it work? If something appears broken, go back through this section and see if you missed something.

Congrats on finishing your game! You’re now like a Godot pro.  
![A white creature that makes a heart with its hands](https://cdn.hackclub.com/01a2b495-a7e6-70d9-b4e7-3b09922e614c/giphy.gif)
