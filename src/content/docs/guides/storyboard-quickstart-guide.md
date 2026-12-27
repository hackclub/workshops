---
title: "Storyboard Quickstart Guide"
description: "Set up Ren'Py and GitHub, write branching dialogue, and export a visual novel to share."
type: guide
authors:
  - { name: "kat", github: "ikealoverkat" }
  - { name: "kaylee", github: "kaylz-d" }
source: "https://github.com/hackclub/storyboard/blob/v3/src/lib/docs/quickstart.md"
license: none
ysws: storyboard
topics: [Games]
category: "Visual novels"
difficulty: beginner
time: "1 hour"
imported: true
---

This quickstart by @lilyn walks through setting up Ren'Py and GitHub, writing a short branching story, and exporting a visual novel. You can also use it as a reference while building your own project.

## Steps: 

### **1. Set up Github!**

1) Go to [GitHub](https://github.com/) and create an account if you don’t have one.
2) Install [GitHub Desktop](https://desktop.github.com/). It gives you a visual way to manage commits and publish your project.
   

| Tip just in case!: “I use OneDrive” |
| :---- |
| If you use OneDrive, STOP AND DON’T SAVE YOUR PROJECT THERE. Instead, go to “This PC” and then to “OS”. (Yeah yeah I know it’s in spanish) ![This PC and OS (C:) in Windows Explorer, in Spanish](https://cdn.hackclub.com/01a2b495-aab5-7663-8557-66a71c85cb37/image1.png) Go to where all the folders are and create a new one called something like “My Ren’Py projects” or however you want. create your project THERE.  **X: Hey but why are you saying this to us?**  JUST DO IT!!!! It will save you time when you are about to distribute, because if you use OneDrive, it will say “denied access to this project” or something like that so you won’t be able to distribute/export your project. So keep that in mind!!!! |

   

3) Now create a repository in **GitHub Desktop**! (If you don’t know what a repository on GitHub is, it is basically like a folder in which you will soon update everything you do! Take it as a Google Drive for programming :\] ) go to **File** and then click on **New Repository.** Name it with something cool! And don’t worry if you don’t have the name yet! Just type in whatever and later you can edit it. Now, the IMPORTANT PART, to choose the local path. DO NOT lose track of that local path PLEASE I BEG you that’s where Ren’Py will create all files. Oop, I almost forgot:   
   ![GitHub Desktop's Create a new repository window](https://cdn.hackclub.com/01a2b495-b591-7bb6-8751-cbcd03799df7/image2.png)  
   This is how it should look! I chose a local path as an example, named the repository and left everything as it is. You can add a description if you like! Something like “\[your game name\] game files”. **Now you can click on Create Repository**!  
4) You have to publish it on GitHub too! just go to the Publish Repository button on Github Desktop, near the top yeah you will find a button that says that, set the repository to public, but if you’d like, you can set it as private but for now, but keep in mind that when the time of submission comes, make sure to set it as public so out staff can see it! 

### **2. Set up Ren’Py!: What do I do now with GitHub installed?**

1) Download Ren'Py for your operating system from [the official Ren'Py site](https://www.renpy.org/). Unzip the download, then open the Ren'Py launcher.
2) Now open the Ren’Py launcher! It should look something like this:   
   ![The Ren'Py launcher with a list of projects](https://cdn.hackclub.com/01a2b495-bd65-7b43-bba3-11ad66af91b3/image3.png)  
     
  


3) On the launcher, click on the “+Create New Project” on the left sidebar. Give it a name you have thought of, but make sure to think of it carefully since changing the name might make you think you lost your project, but no, just in case if you want to change your project name later:   
     
   

| Tip in case of emergency!: If you change the name and it appears as if you have “deleted” the project… |
| :---- |
| Make sure to change the name **before** working on the project. If Hackatime sees you have changed the name of the project, it will automatically create a “new” project. Let’s say you first name it “The-water” and then you want to change it to just “Water”, yes, correct, you will have TWO projects now on your hackatime that say “The-water” and “Water”. In case you don’t want that because you feel it’s not aesthetically pleasing (my case lol), avoid changing the name. Oh, also! If you change the folder’s name, you are basically changing the local path of your project. Go to preferences on the bottom right, right down the Launch Project button and just change the local path to the new one! Ta-dah! Now it's not gone. (Also applies to GitHub desktop) |

   

4) Choose a size too! I would recommend 1920x1080, but it’s up to you. Also select the accent color. You can change this later though. However, the sprite sizes will depend on the size of the screen too! So here is a sprite guide to depending on what screen size you choose, a referent size for the sprites!: 

| Project resolution | Height (in px) | Width (in px) |
| :---- | :---- | :---- |
| 1280x720 | 615 | 475 |
| 1920x1080 (recommended) | 900  | 600  |
| 2560x1440 | 1225 | 950 |
| 3840x2160 | 1800 | 1400 |

(THIS IS AN ESTIMATE, not mandatory, you can size them however you want!)

5) Now, the important part! The line up! First, Ren’Py will ask you where to save the project, so choose the same repository folder you made with GitHub Desktop, so both synchronize with each other! In case it didn’t ask you, you can always change the path to whatever you want using the “preferences” button! Don’t worry. In case Ren’Py made its own folder, it’s fine too, just move everything into your repository folder. 

### **3. VS Code**

Yes, you heard me right. You will use VS Code. It’s a good manager for all the files you will have on your project (and even has fancy colors!). 

1) Download Visual Studio Code (the blue one) on this page!: [https://code.visualstudio.com/](https://code.visualstudio.com/). Wait until it downloads, open it, and select “Open Folder” on the “File” page on the top side:   
   ![VS Code's File menu with Open Folder](https://cdn.hackclub.com/01a2b495-cc09-7a41-8834-786e155595d9/image4.png)  
   Look for the one GitHub Desktop and Ren’Py are tracking, and select it. Wait a bit and hooray! The files will appear on the sidebar on the left! Yayyy!!!!

### **4. You have everything set up! Now commit!** 

In case you don’t know how to commit, here’s the step by step guide: 

1) Go to Github Desktop, now, because you have set up Ren’Py, you will see a lot of files on the left sidebar of Github Desktop. This is basically the fresh project, without anything done!   
2) Look at the bottom of the left sidebar, you will see something like this:   
   ![The commit box in GitHub Desktop with a summary and a description](https://cdn.hackclub.com/01a2b495-d70b-78ff-a61b-fddc28dc0e15/image5.png)  
   Write the summary, which is basically the name of the commit. You can add a description too but it’s not mandatory.   
3) Click on the blue button that says “Commit \[number\] files to main”   
4) Then look at the top! It will say something like “Push origin” (in mine it says pull because I was working on a different project lol):  
   ![GitHub Desktop's top bar with the Pull origin button](https://cdn.hackclub.com/01a2b495-e7d2-7797-85ec-4b9691f92049/image6.png)  
   Click it, and it will refresh your repository. You can go to the GitHub website and see that it is actually committed.   
5) Repeat this process EVERY TIME you update your project. You want to keep your project safe don’t you?   
   

### **5. Introduction to Ren’Py**

What matters the most right now is the file called **script.rpy** and the **images** folder. There's basically where the entire story is written, where it will live, etc, and the images folder ofc is where you will have your artwork! (scenes and sprites). Once you finish any artwork, give it an easy name (if you would like), you will see it later. 

Go to script.rpy, and OH! There’s already a story D: !! But what does it do? Let me break it down for you: 

1) #### **Character definitions:** 

Before a character can talk, it needs to be defined first, or basically tell Ren’Py that it exists. Something like this will show up: 

```
define e = Character("Eileen")
```

- define: a command used to make a character exist!   
- “e” is a tag given to the character to call them every time they speak! Preferably, give them just their starting letter of their name, so it’s easier to call them.   
- Character: the pre-programmed base Ren’Py already has for characters  
- Brackets: the parameters, first goes the name in quotation marks, then other parameters, but for now, we will just use the name. 


2) #### **Scene** 

```
label start:

    scene bg room

```

   

Ok ok what is this??? First of all, as it says, “label start” is like the main in many programming languages. The “scene” line changes the background, but wait, what is “bg room”? Well, that’s why I told you to name your artworks with simple names! You have to drag them to the images folder and Ren’Py will automatically assume it’s one of your assets. So in short words, “scene bg room” changes the background to the image file called “bg room” (which can either be a .jpg or .png).  

3) #### **Show Eileen and give her dialogue to say!**

 


```
show eileen happy
    e "You've created a new Ren'Py game."

    e "Once you add a story, pictures, and music, you can release it to the world!"
```

- **show**: Puts the sprite of the character on screen.   
- (Here comes the tags I told you about!) Writing the **“e” tag** in front of a dialogue line means that the character we defined earlier, in this case, Eilleen, is going to say it.  
- **What happens if there’s no tag?** Well, that would be the narrator. Narration will look something like this:   
  ![A line of narration in a text box over a picture of fire](https://cdn.hackclub.com/01a2b495-f45f-715c-9b80-1757c8e2c1e3/image7.png)  
    
  No name on top of the textbox!   
    
  But HEY! What if I want to change her sprite, make her say other things, change the background, etc…How do I do that? X:   
    
  Don’t worry we are just about to do that, but first, test your project. Go back to the Ren’Py launcher and click on Launch Project. Just click with your mouse or whatever you use to click to read the dialogue.   
  


| USEFUL tip! |
| :---- |
| If you want to see the live changes of your Ren’py visual novel, on the game window press **shift+R**, this will set the game to autoreload so when you go back and edit the dialogue, you can see it live! Isn’t that wonderful? |


  

  Ok so moving on to what you guys asked, in order to change her sprite, you just write in “hide \[sprite name\]”! This will make the sprite disappear quickly and show another one, this is why the hide needs to be followed by a show again. Like this: 


  ![Ren'Py code that shows Eileen happy, hides her, and shows her sad](https://cdn.hackclub.com/01a2b495-ff5c-78dc-baf5-05f8959bc8db/image8.png)


  You get the point? Show and Hide, yes. 


4) #### **The menu statement**

Ok this part is a bit tricky if you are new to programming. But worry not! So basically the menu structure looks like this: 

```
menu: 
        "Hug them":
            jump hug
        "Run away crying":
            jump runaway

```

	  
But why am I teaching this “menu” thing? Well, in the case you want to add dialogue options to your visual novel, and making them appear on screen so the player chooses between option A or B, you HAVE to use this. Otherwise it won’t work. So basically it is:

- menu: To open a choice  
- “\[Write your option here\]:”  
- jump: what sends the player to a different label. 

5) #### **But what exactly is “jump”?** 

#### 

#### In programming, there’s something called “to call a function”. This is something like that. It’s basically to tell Ren’Py that you will (literally) jump to a label and execute that instead of re-writing code! Let’s see an example: 

```
label hug: 
    #write your code here
    show eileen openarms
    e "COME HERE GUYS WAHHHH"
    e "I NEED A HUG"
    return 

label runaway:
    #write your code here 
    show eileen scared
    e "You guys-"
    e "You aren't real!"
    e "My friends wouldn't do that!"
    hide eileen scared
    show eileen running
    e "Catch me if you can losers!"
    "Eileen ran away."
    return

```

The other labels you want to jump to need to be **outside** of the label start otherwise why are you creating them? 

6) #### **Now…How does it look all together? :0**

```
define e = Character("Eileen")


label start:


    scene bg room


    show eileen happy
    e "I am so happy to see you all!"
    hide eileen happy
    show eileen sad
    e "But why didn't you guys tell me you would all come back to me? Waaahh..."


    menu:
        "Hug them":
            jump hug
        "Run away crying":
            jump runaway




#OUTSIDE OF THE LABEL START


label hug:
    #write your code here
    show eileen openarms
    e "COME HERE GUYS WAHHHH"
    e "I NEED A HUG"
    return


label runaway:
    #write your code here
    show eileen scared
    e "You guys-"
    e "You aren't real!"
    e "My friends wouldn't do that!"
    hide eileen scared
    show eileen running
    e "Catch me if you can losers!"
    "Eileen ran away."
    return


```

**WOAAHHHH YOU JUST MADE A SCRIPT USING REN’PY!!! HOORAY!!!!** Now **commit** it please hehe.

### **6. Shape it!** 

Now you know the basics, so it’s time you shape your story. Add…

- More choices!  
- More characters!  
- More assets!   
- If you know a different language well, generate a translation too!  
- Sfx! Music!  
- Point systems! For trust, love, hate, stress, etc. Just like the ones from dating sims!

 Just in case…HOW to add a point system? 

You can check out this video on Youtube!:[Awesome video explaining how to code endings and point systems](https://youtu.be/j0N_gSyJMHw?si=l8iv4Stv4gQCiEBu)

### **7. Export your project!**

Ok so…if you finished your project completely and want to show it to the world already, or you just want to export it to this point, you call this “build distributions”. 

![The Ren'Py launcher's actions with Build Distributions](https://cdn.hackclub.com/01a2b496-0bfe-7668-9052-c5be375145ba/image9.png)

AGAIN, IF YOU USE ONEDRIVE, READ THE BEGINNING OF THE QUICKSTART GUIDE!!! 

1) Ok so first click on “Build Distributions”, make sure the config name is just one line without spaces before exporting, since if it does, an error will pop up. 

| USEFUL tip!: What if the error pops up? |
| :---- |
| Go to options.rpy, look for something called “define config.name” Change it to something like “\[My\_new\_name\_for\_game\]” instead of “\[My new name for game\]. The error should disappear after that! |

2) Now, once you have your distributions done, you return to the launcher main page and click on “Web”.   
3) Don’t worry, Ren’Py will save every distribution in the same folder you are working on, but separately. 

### **8. SHOW YOUR VISUAL NOVEL TO THE WORLD!!!!!**

1) Go to [itch.io](https://itch.io) and make an account if you don’t have one. Itch is a platform for indie games, assets, and other creative work.
2) Once you have created your account, go to Dashboard, and click on “Create new project”. Give it a title, a short description, and then upload the files Ren’Py distributed.   
3) It’s preferable if you have a web playable game, so go to “kind of project” and select “HTML”, so you can have both downloadable files and the playable on browser.   
4) Upload your files! After it finishes uploading a window will appear down the upload, for you to tick on a box saying something like this: 

	![The itch.io file settings with Windows and Linux ticked](https://cdn.hackclub.com/01a2b496-173e-73cb-afe2-cd23bc6d2951/image10.png)

Tick on the boxes depending on the distribution type, like if it says PC tick on Windows and Linux, if it says Mac, click the Mac one. 

For the one that says “web” tick the box that says “This file will be played in the browser”. 

5) Now edit the options and everything from down the uploads! **I would recommend using a viewport dimension of 960x540**, so the game doesn’t look tiny. Edit the details by adding the real description of your game (if you want), edit the genre, and add the tags!   
6) At first it will be a draft, so click on “View page” to see how it looks, if you want it to have a background or banner, you can edit it (or if you missed something to add! Like sidebar screenshots, etc).   
     
   ![The itch.io bar with the Edit game and Edit theme buttons](https://cdn.hackclub.com/01a2b496-2140-7515-87d4-d184b1f9096d/image11.png)

In case you want to add background and a banner, use the “Edit theme” button. 

Ok ok, is it done? Are you satisfied with what you are about to publish?? Then go to the edit page again and set it to public!!!! 

![The itch.io visibility setting on Public](https://cdn.hackclub.com/01a2b496-2e59-7dc8-9eb1-67e60aa19f27/image12.png)

Click this button and then save! 

**HOORAY!!! YOU JUST FINISHED THE QUICKSTART!! NOW GO AND WRITE YOUR OWNNN STORY!!!! YOU CAN DO THIS!!!**
