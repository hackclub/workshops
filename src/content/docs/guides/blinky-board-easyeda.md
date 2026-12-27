---
title: "Blinky Board: design it in EasyEDA"
description: "Design a 555 timer and CD4017 LED chaser board in EasyEDA; this circuit has no microcontroller."
type: guide
authors:
  - { name: "CAN" }
  - { name: "Aarav J", github: "aaravjhamb" }
source: "https://github.com/hackclub/forge/blob/main/guides/blinkyeda/guide.md"
license: none
ysws: forge
topics: ["PCB", "Hardware"]
category: "Boards to build"
order: 2
thumbnail: "https://cdn.hackclub.com/01a2b487-5cf7-7520-98d6-20c974ee024e/766c5aee15a8c57b1bd57467f3382fc68c0a627c_unnamed.gif"
tags: ["555 timer"]
difficulty: beginner
time: "2 hours"
build_next: [twisted-docs-blinky-assembly]
imported: true
---

Made by @CAN

Hi there! This is a tutorial on how to make a 555 LED Chaser board otherwise known as a “Blinky Board”. You can follow this tutorial, customize your design and then order it and solder it together.

New to EasyEDA? Start with the [EasyEDA Tutorial](/guides/easyeda-tutorial/). Rather use KiCad? The same board is in [Blinky Board: design it in KiCad](/guides/blinky-board-kicad/). When your board arrives, [Blinky Board: solder it together](/guides/twisted-docs-blinky-assembly/) shows how to assemble it.

## Here is what we will be building:

We will all build this LED chaser which blinks 10 LEDs in a variable speed sequence. 

![Ten LEDs on a Blinky Board lighting up one after another](https://cdn.hackclub.com/01a2b487-5cf7-7520-98d6-20c974ee024e/766c5aee15a8c57b1bd57467f3382fc68c0a627c_unnamed.gif)

Here’s the schematic: 

![Schematic of the LED chaser: 9 volts in, an NE555 timer as the clock, a variable resistor for the speed, and a CD4017 that drives 10 LEDs](https://cdn.hackclub.com/01a2b487-6d97-76a1-a189-fbf7cf458adc/e089878c0586cfaaef00bc5f3b7da4044525edf6__3A16B0A8-2A46-4CCC-9F58-228AC47FAB86_.webp)

## What we’ll be doing

- Set up [EasyEDA](https://easyeda.com/)/[GitHub](https://github.com/)
- Design a Schematic
- Create a Printed Circuit Board (PCB)
- Submit your board for manufacturing at JLCPCB
- Get a PCB grant from Hack Club Blueprint
- Wait a week for your board to come back
- Solder your board
- Test your board and enjoy!

## Set up accounts

If you haven’t already, you should create an account on [EasyEDA](https://easyeda.com/) and [GitHub](https://github.com/). EasyEDA is what you will use to design the PCB and GitHub is where you will share it.

## Creating your GitHub Repo

Create a repository on [Github.com](http://Github.com). (you may need to create an account)

![The GitHub home page with the green New button circled](https://cdn.hackclub.com/01a2b487-7739-74ad-97d9-c8bd35b386c3/8c2a28ed6838101ae8c5def10c9115042637a201_image.webp)

You need to 

- **Name it** - I named it 555 Chaser but you can do whatever
- **Write a nice description** - this can be short
- **Make it public**
- **Enable  a README** so others can see what you made

![GitHub's Create a new repository form filled in, with the Create repository button circled](https://cdn.hackclub.com/01a2b487-848a-771b-970f-79410ce2e40a/86cd75d246e16ce3a172caa472c49f2648ee92eb_image.webp)

Now copy the URL for your repo. You will need it for your next step.

## Creating your project on Blueprint

Now, you just need to create your project on Blueprint. Blueprint not only allows people to share projects, but acts as a gallery of all the projects made. 

First, create your Blueprint account on [https://blueprint.hackclub.com/](https://blueprint.hackclub.com/) (⇒ Sign in). In the future, you will be able to log into your account anywhere, anytime to make your project. 

![The Blueprint home page with tasks, announcements and your projects](https://cdn.hackclub.com/01a2b487-900a-7149-96ae-746e7adec811/b7cf34ff897d78ad13372226165e67814934dae3_image.webp)

Your screen should look something like this.

Click the “+ Start a Project” button at the bottom of your screen. You need to fill out the form (you can just copy the name and description from your GitHub repo). Don’t worry about the banner for now. You can put that in later.

![Blueprint's Start a new project form with a title, description, repo link and the LED Chaser guide chosen](https://cdn.hackclub.com/01a2b487-9c64-7f1c-86ee-5aabfe446a48/84fa13d1537256ffdb6f5fd9939f96f4f0603bd3_image.webp)

IMPORTANT: 
Make sure you select the LED Chaser as your guide. Doing this will bypass the need for a journal in order to ship. For your future Blueprint projects, you will need to make an updated guide with what you are making.

Also, make sure you click “I need funding”

Now click “Create Project”

![Blueprint's question about needing a grant, with I need funding ticked above the Create project button](https://cdn.hackclub.com/01a2b487-a5c8-7b5a-a271-b96319e80a4b/283a56a17d26ee6e3d42a9d20975cbaa25b04964_image.webp)

Once your project is created, click into it on the project screen.

![The Your projects page on Blueprint with the 555 LED Chaser project](https://cdn.hackclub.com/01a2b487-b138-7b5a-a2f5-7c5f0f20b928/a73a0deeb8dbf8e604f0ebfda1f95f6f6ccd6daa_image.webp)

## Create your project on EasyEDA

Go to [easyeda.com/editor](http://easyeda.com/editor) and click Design Online > STD edition. We are using the standard edition for simplicity sake but the pro edition is nice and its free!

![EasyEDA's editor chooser with Design Online and the Std Edition circled](https://cdn.hackclub.com/01a2b487-bc2a-7f8d-a7ef-1dc5156b3d18/a83f8d3eb5790cd6666ed4bf6600e5985f8cd87a__A476BF7E-89EE-422E-B563-63182A7A19B7_.webp)

Now click New Project > Name your Project > Save

![EasyEDA's New Project steps: click New Project, name the project, then save](https://cdn.hackclub.com/01a2b487-c76f-7419-8e4d-a1e04ae90a97/49fcf0556cda7a369c0949d7fa8d21f5f6df16d8__188E0BAB-5E62-4FD4-9D15-9791E8A4DB0C_.webp)

## Create your schematic

You should see something like the image below. That is the schematic editor where you will be making your circuit diagram. Below are some useful tools.

![The EasyEDA schematic editor with labels for the library menu, main canvas, wiring tools and canvas window](https://cdn.hackclub.com/01a2b487-d1b8-71d2-9055-a21dee35080f/8cc3b535f214f0b6be2e74aa564047dd41c72dd7__21B71484-212D-4F6E-BE33-5CC7F8DD864B_.webp)

Here are the components we will be using: (IC stands for Integrated Circuit)

![The parts and what they do: resistors, timer IC, LED control IC, capacitors, LED and potentiometer](https://cdn.hackclub.com/01a2b487-dc5a-7909-bc65-8d6ca7e8e212/d91b426a709588e2ab5803427c3624a753450f45__771DD54A-39E4-4922-9E2C-BAE6DBCC179B_.webp)

In schematic, things are represented as symbols. Here are the symbols for the components above:

![Schematic symbols for the resistor, NE555 timer, CD4017, capacitor, potentiometer and LED](https://cdn.hackclub.com/01a2b487-e7af-771c-8951-65d113cdf5d1/ca8bd830950c4bf32c887793df420ea52141425e__83C593DD-25FA-4281-B875-CDAFA65B4C39_.webp)

In order to place components (aka symbols), you need to click “Library” and search for a component number such as “CD4017BCN”.

![The EasyEDA library: open Library, search for the part, choose it and place it](https://cdn.hackclub.com/01a2b487-f4bc-74c0-8d11-00debdf78714/4f0fc7ce84b7e363a93d6c04860ce5dfc76e45d4__A96120AA-08F2-49DF-AB22-62FBFAA633F5_.webp)

You will now need to go through and find all of your components. Luckily, we already compiled a list of everything you need to place. Go to Library>Click on the part number>Place for each of the parts below:

- **C46749** (this is your 555 IC which is famous in circuitry)
- **C32710674** (this is your main 4017 IC. It controls all of the LED’s flashing given an input from the 555)
- **C492401** (this is your header, or little pins which you will use to power your circuit)
- **C81276** (this is another little header which you can use for debugging your circuit)
- **C62934** (this is an electrolytic capacitor, it is directional so be careful!)
- **C249157** (this is another cap)
- **C713997** (this is a 1k ohm resistor)
- **C58592** (this is a 470 ohm resistor)
- **C118912** (this is a potentiometer otherwise known as a variable resistor. You can use this to control the speed of the flashes)

You will also need to place a total of 10 LED below. You will get 10 of each color in the kit so don’t worry about assigning their color right now!

- **C2895480** (normal LED)

In the kit, you will be given 
- 10x Red LED's 
- 10x Orange LED' s
- 10x Yellow LED's 
- 10x Emerald LED's 
- 10x Blue LED's

Here is a good point to remind you. If you ever need help, ask in #blueprint-support on the Hack Club Slack. 

## Place your components

Now that you have placed all of your components, you should arrange it as below. This will make it easier when you wire.

- You can use ‘r’ to rotate them
- Use Copy and Paste when you need more, E.g. to make 10  LED’s
- Remember to save (Control-S or  ⌘-S) often !!!!

![All the LED chaser parts placed on the schematic without wires](https://cdn.hackclub.com/01a2b487-fff8-71ec-9454-100d4d637cc6/b86449f89ce3fbcc4dfb37cfea56d0e402fbd122__0B589CAB-0E7F-403F-90D3-7350DD6C9C88_.webp)

## Wire your components

Don’t mess this up! Make sure your wiring matches the diagram below. The little red dots indicate that two wires are connected. Make sure that the wires which are supposed to pass over each other are not connected!

- Click “w” or the wire button, or click on a terminal of a component
- Wire together GND of all the LEDs
- Check out Shortcut keys (Settings-> Shortcut key settings)
- Remember to save (Control-S or  ⌘-S) often !!!!

![The LED chaser schematic with every part wired together](https://cdn.hackclub.com/01a2b488-0c9c-7d55-ac8d-f74c66c54670/778ce6cb2c018696f8354aabb15b7112f4873a99__BBC27CE3-7A26-4E46-AFA7-E725BDBB9552_.webp)

Your schematic is complete! 

Reminder: ⌘+ S OR Ctrl + S to save your design often!

![The finished LED chaser schematic open in EasyEDA](https://cdn.hackclub.com/01a2b488-1a14-7ada-a190-7e82eb83203c/5aaf335b6f95cb2efb09573d6b4c74a52d61f8ed__534392E2-01CF-42B4-B1E8-7F2185EB0ACD_.webp)

## Create a Printed Circuit Board (PCB)

Now, its time to convert your schematic (circuit connection guide) into a PCB (the physical layout of the connections).

At the top of your screen, click 

**Design > Convert Schematic to PCB**

![EasyEDA's Design menu with Convert Schematic to PCB selected](https://cdn.hackclub.com/01a2b488-24ce-7f02-b899-57f6f6212b96/111cd17b9f2a14453f1ba78ca456d652ccda152b__D27CDDB5-8BEC-4FF4-880A-04901B93BCE1_.webp)

<aside>

Note if you are trying to make changes to your PCB later:

Use Update PCB! It preserves your PCB layout!

</aside>

## Create an outline for your PCB

For this tutorial, I will be making a rectangular for simplicity sake. However, 

**YOU NEED TO CUSTOMIZE YOUR BOARD WITH A CUSTOM OUTLINE AND ART**

![A collection of circuit boards in many shapes, including a bat](https://cdn.hackclub.com/01a2b488-2fd1-7d7d-bd17-b1bdb7ab42a3/d3c10a29dc99ea3ab31c5ff7d3d893319974b98d__BA6D32FD-B511-4C8B-AAD5-D6D800E09D17_.webp)

First, select the “Board Outline” on the sidebar. 

![The Layers and Objects panel in EasyEDA with BoardOutLine circled](https://cdn.hackclub.com/01a2b488-3b6f-7054-801a-826cd07a8bad/9f20de70d8fa423169ec12cf1fb5fd9318276b63__1841ADE8-E6F4-47D0-8E13-D9BB8295298E_.webp)

Next, you can either make your own board outline using the “Line” and other features in the toolbar.

…or you can find a custom DXF online to have a custom outline.

File→Import→DXF

(you can also convert an image to a DXF using an online converter such as convertio) 

One thing about the DXF’s you may need to scale it online. Make sure to always keep your board below 100x100mm. 

## PCB Layout

Once you have your board outline, you need to organize and wire your components. You should get familiar with the PCB tools:

![The EasyEDA PCB editor with labels for the PCB tools, board outline, ratlines and component symbols](https://cdn.hackclub.com/01a2b488-45b2-73a6-aaba-d9238230ef4d/cac16711c0f9702ef11d943fd693658a2e30f9ed_image.webp)

A PCB is made out of multiple layers. Our boards are “two layer” meaning that they have two layers of copper wire. 

The layers include: 

Top and bottom solder mask: the white ink where you can do art 

Top and bottom copper layer: the layers where you make your copper wires 

Substrate: The actual plastic (usually green) which makes up your board

Via: the tunnels which connect the top and bottom copper layers

![Cross-section of a PCB: silkscreen, soldermask, top copper, substrate with a via, bottom copper, soldermask and silkscreen](https://cdn.hackclub.com/01a2b488-523b-7f44-88e1-717d44b95178/c2ec73f247fdb1f466903fc86d345fe0f4b47b6f_image.webp)

## Place your components

Place all of your components inside the Board Outline. Move components to shorten ratlines, which are are the straight blue lines. You can use ‘r’ to rotate.

Remember to save (Control-S or  ⌘-S) often !!!!

![Parts arranged inside the board outline with thin ratlines still between them](https://cdn.hackclub.com/01a2b488-5cb2-7183-ba1e-0f513b8b1541/066ff9acb3435c5bd772890417b8702c9edde7a7_image.webp)

(remember that your board outline, the purple lines, should not be a rectangle but some custom shape)

## Wiring your components

The ratlines (the blue straight lines) in-between your components is not the complete wiring. They are just telling you where connections should happen. 

On the side bar, you can choose either top layer (red) or bottom layer (blue), or a combination of both to wire your components. 

![Choosing the top or bottom layer, and the wire and via tools in the PCB tools](https://cdn.hackclub.com/01a2b488-6add-7031-a525-51817d010019/8ea222f123d51cdd5bf2cac00b055ce98718d1d0_image.webp)

If it is impossible to make a connection in one layer, you can add a via. A via acts as a tunnel to connect between the two copper layers. As you are wiring you can click ‘v’ to place a via and switch to the other side.

Your PCB is routed!

![The board with all its traces routed](https://cdn.hackclub.com/01a2b488-7861-7db2-b05c-6525857cd383/a8846471c379ddc28fc84b366451824d841dfee6_image.webp)

## Customization

You may have already added some text and art to customize your board. if not, you can click “TopSilkLayer” and use the text tool.

![Adding text to the board with the TopSilkLayer and the Text tool](https://cdn.hackclub.com/01a2b488-848b-79bf-8580-c34e1daea08e/28771d826d2ce20407a101f5c342212a67b547f8_image.webp)

To add art, just select the “Top Silkscreen Layer” or “Bottom Silkscreen Layer” in the sidebars. Then you can do: 

File→import→image 

to add custom art. 

![Importing a rocket picture: select the image, then change its dimensions](https://cdn.hackclub.com/01a2b488-8e10-7d0f-9230-34b189db46eb/0eb5896b961ad09975eeb0ae08aec282107ba53c_image.webp)

Your board is now beautiful

![The board with its name, a rocket and a GitHub link on the silkscreen](https://cdn.hackclub.com/01a2b488-9a39-759f-b6fb-1cebfc87e5ce/e2462343267cd8a90cd643b0eea6dac4adb34b28_image.webp)

## Run Design Rules Check

Click Design → Run Design Rules Check 

This runs a script which makes sure that your board has no interference errors, no components are off the board, and no wires are intersecting. It does not however confirm that your board works.

![Running the Design Rule Check in EasyEDA and where its errors are listed](https://cdn.hackclub.com/01a2b488-a6ba-7e6b-9de7-0611a9479973/45d9dc52ccf5d311e8105d5d6b5498618cd0dd0f_image.webp)

Using the output, correct any errors. 

![A Design Rule Check error because the track is too narrow, with the track properties open](https://cdn.hackclub.com/01a2b488-b130-7ae1-b85b-12ce0013ad17/ac4cbd4a863e01e5f5b6609f40a1945a42a3481e_image.webp)

Once your PCB passes the DRC, it is finished!

In PCB editor click View > 3D View to see your finished work!

![3D render of the blue LED chaser board with ten red LEDs and a rocket](https://cdn.hackclub.com/01a2b488-bc66-77bf-8c3d-3d90dd37c7ad/50638b1bb956cd429eab5755e7aaf142ffe088db_image.webp)

## Add your files to your GitHub Repo

Now it is time to order your board.

Get the following files of your project: 

- A screenshot of your 3d view (see above)
- A PDF of your schematic (In your schematic editor do File → Export → PDF)
- Your schematic (in your schematic editor do File → Export → EasyEDA)
- Your Gerber (in your PCB editor do File → Generate PCB Fabrication File (Gerber))
- Your PCB (in your PCB editor do File → Export → EasyEDA)

A PDF of your schematic (In your schematic editor do File → Export → PDF)

![Exporting the schematic as a PDF from EasyEDA's File menu](https://cdn.hackclub.com/01a2b488-c866-7234-9d66-b7c3de7ccdee/5e6decf5d2fa92253b9a567b15b92ab3e684266d_image.webp)

Your schematic (in your schematic editor do File → Export → EasyEDA)

![Exporting the schematic as an EasyEDA file from the File menu](https://cdn.hackclub.com/01a2b488-d59a-766b-890a-a31726145f68/4066809bebc778265301e03e75d70c686cb5e6ed_image.webp)

Your Gerber (in your PCB editor do File → Generate PCB Fabrication File (Gerber))

![Generate PCB Fabrication File (Gerber) circled in EasyEDA's File menu](https://cdn.hackclub.com/01a2b488-dfa1-7b71-ab68-aded38218fb0/647519e77f09584480f0cefe7b8ed5b6f21d96f3_image.webp)

Your PCB (in your PCB editor do File → Export → EasyEDA)

![Exporting the PCB as an EasyEDA file from the File menu](https://cdn.hackclub.com/01a2b488-e85a-7d90-9761-53e93508f2b9/ab6f09e8041e0c5eb56a74e34a87aab1e8a936c6_image.webp)

## Upload your files to GitHub

Go back to the GitHub repo you created at the start.

Click Add File → Upload files 

![A GitHub repository with Add file and Upload files circled](https://cdn.hackclub.com/01a2b488-f194-75a7-8c05-f4b47b18a4fc/470145098fd2379b9385c1f49ddf795fbadfa1a3_image.webp)

Drag in your: 

- PCB Screenshot
- Schematic PDF
- Gerber
- PCB EasyEDA file
- Schematic EasyEDA file

(you should have downloaded all of these before)

![GitHub's upload page with the Commit changes button circled](https://cdn.hackclub.com/01a2b488-fd1e-7874-9cd6-36fdcd3e94d4/8116375daf649aa342be5d409e010a5769f5ed81_image.webp)

You can then click to commit your changes.


Finally, edit your ReadME
![The GitHub repository with the Gerber file, README and schematic uploaded](https://cdn.hackclub.com/01a2b489-07bb-7cad-9738-aab48559e337/383215c7b9b871788025c40fd95b2cab387938d2_image.webp)

Drag in your PCB screenshot (this should be the same screenshot).
![Dragging a photo from the Downloads folder into the README editor on GitHub](https://cdn.hackclub.com/01a2b489-1358-7b57-8f7a-a71d7f1d1780/11e08e488bc6c1098c1bc86ea0699b3e83aface1_image.webp)

Commit this change as well. 

NOTE: ALL projects you make for Blueprint must have a project photo in your ReadME. 

## Getting a JLCPCB Price

Go to [https://jlcpcb.com/](https://jlcpcb.com/) and make an account. Then, add your Gerber file for the instant quote. 

![The JLCPCB home page with its instant quote box](https://cdn.hackclub.com/01a2b489-1f41-7842-a9d4-6b1ad9f8a26f/baaa0ca887d51110c30cba9d862968acbef618f8_image.webp)

Settings: 

You should keep the default settings for everything. The only thing you should/can change is the PCB Color. I did black as seen below:

![JLCPCB's order settings with black chosen as the PCB colour](https://cdn.hackclub.com/01a2b489-29a5-7b30-8843-dda197d7f10c/2b2ea8e606d05ddff382fdcc7934da4bff70615c_image.webp)

For high-spec options, also keep the default. Do not click PCB assembly as we will give you a kit to hand-solder your board.

![JLCPCB's high-spec options left at their defaults, with PCB Assembly turned off](https://cdn.hackclub.com/01a2b489-3590-738d-aa0a-98cdd2235a69/053061912ca84c66c46323ccef5b12cb71c7d721_image.webp)

Once you have successfully *Not* changed any of the settings (except the board color), on the right, change the shipping method to Global Standard Direct (or Air Registered Mail if it is cheaper), and take a screenshot (this is very important). 

![The JLCPCB quote page with the price and shipping method on the right](https://cdn.hackclub.com/01a2b489-40f7-7b80-9d59-b7c492571bb7/6f538d5f301eae997544c43c1d6ce6daca01331d_image.webp)

## Submitting your Blueprint project to get funding

You are almost done! At this stage you should have: 

- A completed board
- A GitHub repo for your board
- A Blueprint project for your board
- A price estimate and screenshot for your board

Go back to your Blueprint project screen from before. You should edit the project so the banner is your 3D render.

![The Your projects page on Blueprint with the 555 LED Chaser project](https://cdn.hackclub.com/01a2b487-b138-7b5a-a2f5-7c5f0f20b928/a73a0deeb8dbf8e604f0ebfda1f95f6f6ccd6daa_image.webp)

Now, click “Ship It”

![The Blueprint project page with the Ship it button](https://cdn.hackclub.com/01a2b489-512a-73b1-bf54-23a89bcb7ce7/6d1688e2383ca416db27b57942698e7f24a88da9_image.webp)

Blueprint will run some checks. If any are red, you need to fix them. (you may need to upload your project banner)

![Blueprint's list of checks, all passed](https://cdn.hackclub.com/01a2b489-5b76-77e5-9e3f-8e9e217533b7/0e646bc3c854746bfd51172fa68cdba8a9df1625_image.webp)

Enter the dollar amount which you previously screenshotted on JPCLCB (don’t worry, we will give you extra for any fluctuations). 

![Blueprint's question about the project tier and how much funding it needs](https://cdn.hackclub.com/01a2b489-66d3-747a-9f8e-894739d49561/22dfe9ac0998e14b4f9418b118f37eeee29a5561_image.webp)

Click “No” for 3d print

![Blueprint's question about 3D printing, with No ticked](https://cdn.hackclub.com/01a2b489-725b-7f26-a66f-1ba96d20a945/cd0755158d34ae939d044a3d350e0ca6c4cb6ea7_image.webp)

Upload your JLCPCB screenshot from earlier

![Blueprint's cart screenshots step with a JLCPCB screenshot uploaded](https://cdn.hackclub.com/01a2b48b-652e-7d8f-92d1-aa6db82c2faa/0aaa8f8f94dab1567dfdaff06ca5ac755b07f131_image.webp)

Check your project…. and ship!

![Blueprint's last checklist with every box ticked and the Ship it button](https://cdn.hackclub.com/01a2b5be-40ae-7c0e-bef1-3677144cae51/9306e1f8bb9e33f20e757051d90f47fe1f8035e0_image.webp)

You may need to verify your Hack Club identity if you have not already.

You are done!

You should wait for  a reviewer to approve your project! Once it is approved, you can complete the checkout on JLCPCB (making sure to use Global Standard Direct (or Air Registered Mail if it is cheaper), and your kit/soldering iron will be sent to you! 

While you wait….

Check out more Blueprint projects on [https://blueprint.hackclub.com/explore](https://blueprint.hackclub.com/explore)! You can also make any hardware project you want on Blueprint, and get up to $400 to make it. For future Blueprint projects, you will need to make a journal throughout your development process. Again, if you have any questions, ask in #blueprint-suppport on Slack.
