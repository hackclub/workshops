---
title: "Setting up Spaces and Python"
description: "Check Python in a browser-based VS Code workspace and run your first Python file."
type: guide
authors:
  - name: "Hack Club"
source: "https://folktale.hackclub.com/guide/3"
license: none
ysws: folktale
topics: ["Tools"]
category: "Software"
languages: ["Python"]
difficulty: beginner
time: "30 minutes"
finish: false
imported: true
changed: rewritten
---

## Setting up Spaces and Python

Before you can get started on your project, you've got to set up the spot where you can put your code into. But first, how does code even work?

Code is just text with a bunch of fancy rules telling a computer what to do. Since it's just text though, we have to have a special piece of software that reads that text and turns it into instructions that a computer can understand. Hack Club has a browser-based tool called Spaces that lets you set up this special piece of software without having to worry about downloading anything.

## Open a place to code

Go to [Hack Club Spaces](https://spaces.hackclub.com) and sign in. **Continue with HCA** uses your Hack Club account. If Spaces asks you to verify your identity before you can create or start a Space, you can work locally while you wait. Follow [the Python setup steps](/docs/place-to-code/#python), open a new file in IDLE and skip down to [your first program](#your-first-program).

1. On the dashboard, click **New space** and choose **VS Code**.
2. Give it a name like `my-game`. Leave the optional GitHub repository blank and click **Create VS Code space**.
3. Once it's running, open it from the dashboard. If you come back later and it's stopped, start the same Space again to get back to your files.

You should now see the VS Code editor. If it opens in Restricted Mode, only trust a folder if you created it yourself or know what's in it.

If you don't like light theme, you can switch to dark. First open the Command Palette (this lets you run special editor commands) by either pressing F1 or clicking the three-lines (☰) and going to View > Command Palette. Search "Toggle theme" and select the option that reads "Preferences: Toggle between Light/Dark Themes".

![Open the Command Palette](https://cdn.hackclub.com/01a2b496-9440-736d-bccf-0a1cd3fea563/17-open-cmd.png)
![Change the theme](https://cdn.hackclub.com/01a2b496-9cc4-7beb-816e-1f15e808c68a/18-change-theme.png)

## Check for Python

Remember the special software that reads your code? Let’s give it a name.

- **Python**: This is the programming language that we will be using. Programming languages are the rules that our text has to be able to follow in order for a computer to be able to understand it. Python is known to be one of the easier programming languages to pick up because its rules are more forgiving.
- **Python code**: Text that follows Python's rules, so it can be turned into something a computer can understand.
- **The Python interpreter**: This is the piece of software that looks at your Python code, makes sure it follows Python's rules, then tells the computer what to do based on the code you gave it.

Open **☰ → Terminal → New Terminal**. In the panel that opens, type this and press Enter.

```sh
python3 --version
```

If the reply starts with `Python 3.`, you’re good to go! If the command is missing, try `python --version`. If that reports Python 3, use `python` instead of `python3` below. If neither command finds Python 3, [set up Python locally](/docs/place-to-code/#python) and use IDLE for the rest of this guide.

You can also install the [Python extension for VS Code](https://code.visualstudio.com/docs/python/python-tutorial) from **Extensions**. It adds editor tools like a play button. The terminal command works without the extension.

## Your first program

![Create a new file](https://cdn.hackclub.com/01a2b496-c742-75e9-9a1d-1ab90e4763f6/22-new-file.png)

In VS Code's Explorer, hover over your project's name, click the new file icon and name the file `game.py`. In IDLE, use **File → New File** and save it as `game.py`.

![Name the file](https://cdn.hackclub.com/01a2b496-d07a-75a1-b8e0-03e7491e06ef/23-rename-file.png)

Let's put some code in there. This will follow Python's rules and correspond to a specific instruction the computer will handle. `print` shows whatever is between the quotes, so it's a quick way to make sure everything's working. Type out this code:

```python
print("Hello, world!")
```

For all code snippets in this guide, I would encourage you to type them out yourself rather than copy-pasting. This will help you retain the Python code better.

Save the file. In the terminal you opened in your project folder, run:

```sh
python3 game.py
```

If you're using IDLE, choose **Run → Run Module** instead. Either way, you should see `Hello, world!`.

Now change the text between the quotes, save and run it again. If the new message appears, your setup works and you're ready to build your project. If you get a `SyntaxError`, check that both quotes and both brackets are there.

![Hello world output](https://cdn.hackclub.com/01a2b496-e076-7862-b828-5b55b1967dfd/25-helloworld-output.png)

Ready to do something with your new file? Try [making a text adventure game](/guides/making-a-text-adventure-game/).
