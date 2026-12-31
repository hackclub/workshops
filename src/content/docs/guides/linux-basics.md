---
title: "Linux basics"
description: "What Linux is and how to move around it from the terminal."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://guides.hackclub.app/index.php/Linux"
topics: [Terminal]
languages: ["Shell"]
difficulty: beginner
time: "30 minutes"
finish: false
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-d426-7336-8ee4-cb24f15b8fd2/linux-basics.png"
---

Every computer that you use has an _operating system_. It manages your computer's resources and makes sure that everything running on it, from the internal system tools to the web browser you're using to read this, has time to run. Popular operating systems include Windows, macOS, and Linux!

Linux isn't used as much as Windows and macOS for personal computers, but it's popular among developers and enthusiasts. For servers, it's the standard: most websites you visit run on a Linux computer somewhere.

Linux comes in many versions, called _distributions_ or distros, like Ubuntu, Debian and Fedora. Many of them have a desktop with windows and a mouse, just like Windows or macOS. But a server usually has no desktop, so you control it by typing commands. That's what you'll learn here, and it works the same on every distro.

## Open a terminal

A **terminal** is the window where you type commands. The program that reads them is called the **shell**.

- **Linux:** open the app called Terminal, or press Ctrl+Alt+T.
- **macOS:** open the app called Terminal. It isn't Linux, but all the commands in this guide work there too.
- **Windows:** the built-in PowerShell uses different commands. Install [Linux inside Windows](https://learn.microsoft.com/en-us/windows/wsl/install) by running `wsl --install` in PowerShell, restart your computer, then open the app called Ubuntu.

You'll be greeted with a prompt like this:

```text
username@hostname:~$
```

It may look a little different on your computer. It means that your terminal is ready for a command.

## Run your first command

Type a command and press Enter. The output shows up right below it. In this guide, lines that start with `$` are what you type, without the `$` itself. The other lines are the answer.

```text
$ echo "Hello, world!"
Hello, world!
```

The `echo` command repeats whatever comes after it. Try it with your own sentence.

Most commands look like this: `command options arguments`.

- **Options** change how a command works, and start with one or two dashes. One dash is for short options with a single letter, and you can join them: `-al` is the same as `-a -l`. Two dashes are for whole words, like `--help`.
- **Arguments** are what the command works on, like the name of a file.

Not every command has the same options. Run `man ls` to read the manual of the `ls` command, and press `q` to leave it. Many commands also explain themselves when you add `--help`.

## Look around

Your terminal is always in one folder, called the **working directory**. Folders are called _directories_ here. The tilde (`~`) in the prompt stands for your home directory, which is `/home/username` on Linux and `/Users/username` on macOS.

**`pwd`** prints the directory you're in:

```text
$ pwd
/home/username
```

**`ls`** lists what's in it. You can also give it another directory:

```text
$ ls
Desktop  Documents  Downloads
$ ls Documents
Contract.pdf  Taxes  Work
```

**`cd`** changes the directory:

```text
$ cd Documents
$ pwd
/home/username/Documents
```

A slash (`/`) separates directories inside each other, so `cd Documents/Work` goes down two at once. `cd ..` goes up one, and `cd` alone takes you back home.

Tip: press Tab while you type a name, and the terminal finishes it for you.

## Read the permissions

Add `-l` to `ls` for more details:

```text
$ ls -l Documents
-rw-r--r-- 1 username group  524288 Dec 18 22:22 Contract.pdf
drwxr-xr-x 2 username group    4096 Apr 21 07:32 Taxes
drwxr-xr-x 2 username group    4096 Dec 18 15:43 Work
```

The letters at the start say who may do what. Let's take `drwxr-xr-x` apart:

| Part | Who | What it means here |
| --- | --- | --- |
| `d` | | It's a directory. A file has a `-` instead, like `Contract.pdf` |
| `rwx` | The owner, here `username` | Can read, write and execute |
| `r-x` | The group, here `group` | Can read and execute, but not write |
| `r-x` | Everyone else | Can read and execute, but not write |

`r` stands for read, `w` for write and `x` for execute. A `-` means that this one isn't allowed. For a file, execute means running it as a program. For a directory, it means going into it.

Now you: what does `-rw-r--r--` say about `Contract.pdf`?

<details>
<summary>Show the answer</summary>

It's a file. The owner can read and change it, and everyone else can only read it.

</details>

## Make, read and remove files

**`mkdir`** makes a new directory, and **`touch`** makes an empty file:

```text
$ mkdir practice
$ cd practice
$ touch notes.txt
```

**`nano`** is a simple text editor. Open your file with it:

```text
$ nano notes.txt
```

Type something. Then press Ctrl+X to leave, `Y` to save, and Enter to keep the name.

**`cat`** prints what's in a file:

```text
$ cat notes.txt
My first file on Linux
```

**`cp`** copies a file, and **`mv`** moves or renames it:

```text
$ cp notes.txt backup.txt
$ mv backup.txt old-notes.txt
```

**`rm`** removes a file:

```text
$ rm old-notes.txt
```

:::caution
`rm` deletes right away. There is no trash to get the file back from, so read the line again before you press Enter.
:::

One day you'll end up in another editor, called `vim`, by accident. To get out, press Esc, type `:q!` and press Enter.

## Stop a program, or keep it running

Press Ctrl+C to stop the program that's running in your terminal.

On a server, a program usually stops when you close the connection. `nohup` keeps it running, and the `&` at the end puts it in the background:

```text
$ nohup python3 server.py > server.log &
```

Everything the program prints goes into `server.log`, so you can read it later with `cat server.log`.

## Test yourself

- [ ] Make a directory called `linux-test` in your home directory and go into it.
- [ ] Make a file in it with one line of text, without leaving the terminal.
- [ ] Print the file, then make a copy with another name.
- [ ] Look at the permissions of both files.
- [ ] Remove the copy, go back home and check where you are.

If you did all five without looking up, you know enough to follow any guide here that uses the terminal.
