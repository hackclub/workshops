---
title: "Create your GitHub repository"
description: "Make a GitHub account, install Git, create a public repository and push your first commit."
type: guide
authors:
  - name: "Hack Club"
source: "https://stardance.hackclub.com/resources/github_repository"
license: "No license in the source repo"
ysws: stardance
topics: ["Tools and resources"]
category: "Software"
languages: []
difficulty: beginner
time: "20 minutes"
finish: false
imported: true
---

This guide is written by [Carlisle](https://hackclub.enterprise.slack.com/team/U09879W4PG8). Feel free to message me on Slack if you have any questions or need help!

> [!NOTE]
> A GitHub repository is the home for your project's code. It shows what you built, how it changed over time, and lets anyone else read and run it.

First of all, what *is* Git, and why do we need it? To start, Git and Github are two different things:

-   Git is a tool for managing your code projects. You store each of your projects in a repository, and whenever you make an update to your project, you can "commit" the changes to the repository. Git will keep a history of every change you have made, so that in case your update accidentally broke something, you can easily undo your changes!
-   Git*hub* is a free service that allows you to host your Git repository -- which has all of your code -- in the cloud, which makes it easy to access your code from anywhere. It allows others to check out your project, makes sharing and collaborating on projects much easier, and serves as a backup in case your computer breaks and you lose all of your code (This has happened to me 😞... **back up your stuff!**) Git is used all the time by programmers, and using it is an essential skill to learn.

### To setup Github:

-   First up... Make an account! Go to [github.com](https://github.com) and sign up for an account (it's free, don't worry).
    
-   Now, create a new repository, like so:
    

![Image](https://raw.githubusercontent.com/bunnybunnybun/Python-GTK4-Tutorial/refs/heads/main/images/new-repository(small).png)

1.  Choose a name for your repository, and a short description. You can change these later.
2.  Set visibility to public and add README to on.
3.  If you don't know what the "Add .gitignore" option is, then just leave it set to "None".
4.  And lastly, you can optionally set a license. You can use any license you want, or none at all, but do know that if you don't set a license, then nobody is allowed to use and improve upon your code in their own projects. I personally like to use an open source license, such as the [MIT License](https://choosealicense.com/licenses/mit/), which allows others to use my code in their projects if they wish.

![Image showing the create repository page](https://github.com/bunnybunnybun/Python-GTK4-Tutorial/blob/main/images/create-repository.png?raw=true)

-   Now copy the URL of your repository, you will need this soon!

![Image showing where to copy repository URL.](https://github.com/bunnybunnybun/Python-GTK4-Tutorial/blob/main/images/copy-repostiory-url.png?raw=true)

So you have a repository on Github, but you also need to have Git installed on your computer. To install it, follow the instructions for your operating system:

<details>
<summary>Windows</summary>

#### To install the desktop app (recommended):

1.  Visit the [download page](https://github.com/apps/desktop) for GitHub Desktop.
2.  Click **Download now** and then **Download for Windows**.
3.  Double-click the **GitHub Desktop** file that you downloaded to start the installation. It is probably in your computer's `Downloads` folder.
4.  GitHub Desktop will launch after the installation is complete.

#### To install only the command line version (for advanced users):

Follow the instructions [here](https://git-scm.com/install/windows)

</details>

<details>
<summary>MacOS</summary>

#### To install the desktop app (recommended):

1.  Visit the [download page](https://github.com/apps/desktop) for GitHub Desktop.
2.  Click **Download now** and then **Download for MacOS**.
3.  Double-click the **GitHub Desktop** file that you downloaded to unzip it. It is probably in your computer's `Downloads` folder.
4.  Double click the unzipped **Github Desktop** file to start the installation.
5.  Github Desktop will launch after the installation is complete.

#### To install only the command line version (for advanced users):

Follow the instructions [here](https://git-scm.com/install/mac)

</details>

<details>
<summary>Linux</summary>

#### To install the desktop app (recommended):

Unfortunately, Github Desktop is only available on Windows and MacOS, so you will have to install and use Git through the terminal.

First, check to see if it is already installed:

1.  Open the terminal.
2.  Run this command: `git --version`. If it outputs something like `git version 2.54.0` (the number may be different), then it is installed. If it instead outputs something like `Unknown command: git`, then it is not installed.

To install Git, go to [this site](https://git-scm.com/install/linux) and find the command for the distribution of Linux you are using, and run the command in the terminal. Do not include the hashtag (#) when you type the command. It may ask you for your computer password.

</details>

### Clone your repository

After you've installed Git, you need to clone the repository onto your computer. This will let you do the coding in the local repository (the copy on your computer), and then synchronize your code onto the repository on Github (this action is referred to as "pushing" your code to Github) whenever you make a significant change to your code!

#### If you are using the Github Desktop app:

1.  Open the app.
2.  Sign in to Github and click the authorize Github Desktop button.
3.  In the app, you should see your repository on the left side of the screen. Click on it, then click the **clone** button.

#### If you are using Git through the terminal:

Open the terminal app.  
In the terminal, type `git clone <URL of Github repository>`. Obviously, replace `<URL of Github repository>` with the URL of your repository, which you copied earlier. Press <kbd>Enter ↩</kbd>, and Git will clone the repository onto your computer.

> [!NOTE]
> 💡Tip: Having trouble pasting the URL? Try right clicking and then clicking the paste option, or try doing <kbd>Control+Shift+V</kbd> instead of <kbd>Control+V</kbd>.

### Committing your code

You should put all of your code in your repository. Find your repository folder by clicking the **Show in File Explorer/Finder** button in Github Desktop.

![Image](https://raw.githubusercontent.com/bunnybunnybun/Python-GTK4-Tutorial/refs/heads/main/images/open-repository-folder.png)

That will open your repository folder in your file browser. If you have already started coding your project, move your code into that folder. If you haven't started yet, then put your code in there when you do start!

Whenever you make an update to your project, you should "commit" your code. Committing your code is basically making a progress checkpoint. It's generally recommended to commit around once per hour. These commits, or "checkpoints", are useful because they keep a history of your progress.

#### To commit your code using Github Desktop

Look for the sidebar on the left side of the Github Desktop app. It will show you all the files in your repository that are either new, edited, or deleted. It won't show files that haven't changed since your last commit. You can click on the files to see what exactly you changed in the file.

![Image](https://raw.githubusercontent.com/bunnybunnybun/Python-GTK4-Tutorial/refs/heads/main/images/commit-changes.png)

Make sure all the files are selected (have a checkmark beside them). Then in the little textbox below, put a message summarizing what you changed. If you want to put a longer explanation, put it in the larger textbox right below that. Then press the **commit** button at the bottom!

You've committed your changes, but the commit is only on your computer, not on the Github website. To upload it to Github (this action is referred to as "pushing" your code), click the **Push origin** button at the top of the app. That's it!

If you want to see a history of all of your commits/changes, check out the history tab at the top of the sidebar. It will show you every single commit you have ever made, and what you changed in each one!

<details>
<summary>Committing your code using the terminal instead of Github Desktop</summary>

Make sure you put all of your code into the repository folder.  
Navigate into the repository folder in your terminal. Then:

-   Type `git status`. This will show you all the changes that you haven't committed yet.
-   To add the files that you changed to the next commit, use `git add <file>`, replacing `<file>` with the name of the file you want to add. You can add multiple files at once, just put a space between each one. If you want to add *all* of the files, do `git add .`.
-   Do `git status` again to make sure everything looks right.
-   To commit, do `git commit -m "Summary of changes"` replacing `Summary of changes` with, well, a summary of your changes. If you want to also add a longer description going into more detail about the changes, do `git commit -m "Summary of changes" -m "Longer description of changes"` instead.
-   To upload the changes to the Github Website (the "remote repository"), do `git push`. It may ask for your Github credentials.

</details>

### Before you ship

-   Make sure the repo is public.
-   Commit meaningful chunks of work as you build.
-   Keep secrets, API keys, and .env files out of git.
-   Add a README that explains what the project is and how to run it.
