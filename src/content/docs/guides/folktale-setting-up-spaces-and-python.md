---
title: "Setting up Spaces and Python"
description: "Create a Hack Club Spaces coding environment and set up Python in its browser-based VS Code editor."
type: guide
authors:
  - name: "Hack Club"
source: "https://folktale.hackclub.com/guide/3"
license: "No license in the source repo"
ysws: folktale
topics: ["Tools and resources"]
category: "Software"
languages: ["Python"]
difficulty: beginner
time: "45 minutes"
finish: false
imported: true
---

## Setting up Spaces and Python

Before you can get started on your project, you've got to set up the spot where you can put your code into. But first, how does code even work?

Code is just text with a bunch of fancy rules telling a computer what to do. Since it's just text though, we have to have a special piece of software that reads that text and turns it into instructions that a computer can understand. Hack Club has a browser-based tool called Spaces that lets you set up this special piece of software without having to worry about downloading anything.

Click the big "Get Started" button on the homepage of [spaces.hackclub.com](https://spaces.hackclub.com). Choose the "Continue with Hack Club" signup option, which will prompt you to sign in and authorize with the Hack Club Auth account that you just created.

![Hack Club Spaces login](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/7-space-login.png)

Now, you should be in the Spaces dashboard. It's time to make our coding environment!

Click the "+ Create New Space" button. Set the three fields there like this:

- **Space Type**: Make sure this is set to VS Code Server
- **Password**: Pick a password that you can remember
- **Home Directory**: Setting this will let you pick the name of your project. This field should be set to `/config/PROJECTNAME`, but swap out PROJECTNAME here with whatever you'll want to call your project.

![Create a new Space](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/11-create-space.png)

If your identity is successfully verified in Hack Club Auth, Spaces should let you click the big "Create Space" button!

![Verify your identity](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/6-idv.png)

![Open the new Space](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/13-open-space.png)

If all goes well, you should see a card with a blue "Open" button. Click it!

After entering your password, you'll be brought to an instance of Visual Studio Code. This is one of the most popular code editors out there, but it can look a bit intimidating to get into.

First, close out a bit of the clutter. I would X out of the notification at the top complaining about restricted mode (if there is one).

Look in the bottom left corner. You might see a "Restricted Mode" card there. If you click it, it'll open up a window where you can trust the folder. You'll need to do this to access needed features.

![Trust the folder](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/14-trust-folder.png)

If you don't like light theme, you can switch to dark. First open the Command Palette (this lets you run special editor commands) by either pressing F1 or clicking the three-lines (☰) and going to View > Command Palette. Search "Toggle theme" and select the option that reads "Preferences: Toggle between Light/Dark Themes".

![Open the Command Palette](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/17-open-cmd.png)
![Change the theme](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/18-change-theme.png)

At some point, you might get some reconnection errors with the instance popping up on your screen. Go back to the Hack Club Spaces dashboard, click "Start", and then click "Open".

![Start the Space again](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/12-start-space.png)

Now, think back to earlier in this section when we were learning about the special software that turns our rules-based text into something that a computer can understand. We'll actually set that up now. I'm going to throw a few definitions at you:

- **Python**: This is the programming language that we will be using. Programming languages are the rules that our text has to be able to follow in order for a computer to be able to understand it. Python is known to be one of the easier programming languages to pick up because its rules are more forgiving.
- **Python code**: Text that follows Python's rules, so it can be turned into something a computer can understand.
- **The Python interpreter**: This is the piece of software that looks at your Python code, makes sure it follows Python's rules, then tells the computer what to do based on the code you gave it.

Thankfully, the Visual Studio Code instance you're looking at right now in Hack Club Spaces makes it really easy to install and use the Python interpreter. To install it:

1. Go to the Extensions tab by clicking the button in the sidebar with four squares but one is rotated, or doing Ctrl + Shift + X.

   ![Open the Extensions tab](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/19-extensions-tab.png)

2. Search "python" and install the Python extension by ms-python.

   ![Install the Python extension](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/20-install-python.png)

3. Click back to the Explorer tab that you started on by clicking the two pieces of paper icon in the sidebar.

   ![Return to Explorer](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/21-back-to-explorer.png)

4. All done! You might see a yellow warning in the bottom right corner saying something like `Select Interpreter`. You might be able to ignore this. If not, the path you should enter is `/bin/python3`.

**If Step 4 Fails**

For some people, step 4 has not been working and Python has not be available. If this happens, first try stopping then restarting the Space. If this doesn't work, then that means that for whatever reason, your Space failed to install Python when it was created. The only solution at the moment is unfortunately to make a brand new Space following the same steps.

We've now set up the Python interpreter. Let's test it out!

![Create a new file](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/22-new-file.png)

Hover over your project's name in the Explorer tab. There should be a few buttons that pop up. The one furthest on the left lets you create a new file, click it. Name your file `game.py`.

![Name the file](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/23-rename-file.png)

Let's put some code in there. This will follow Python's rules and correspond to a specific instruction the computer will handle. We'll look at this in more detail in the next chapter, so for now, just type out this code to make sure everything's working:

```python
print("Hello, world!")
```

For all code snippets in this guide, I would encourage you to type them out yourself rather than copy-pasting. This will help you retain the Python code better.

![Run the Python file](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/24-run-file.png)

Visual Studio Code also makes it pretty easy to run the Python interpreter on this bit of code. Click the triangular play button in the top right corner, and you should see the words "Hello, world!" be printed out in the window that popped up at the bottom of your screen. There will be some other scary looking text, this is the command that the play button ran. Just focus on the "Hello World" bit, that's the important one.

![Hello world output](https://raw.githubusercontent.com/hackclub/folktale/main/guide/images/25-helloworld-output.png)
