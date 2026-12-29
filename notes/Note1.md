# The Shell

```{admonition} In this chapter
:class: tip
Meet Linux, type your first commands, and find your way around the file system.
```

## What is Linux?

Linux is an operating system, like Windows or macOS. It is free, and anyone may read and change its code.

::::{grid} 1 1 3 3
:gutter: 2

:::{grid-item-card} Where is it?
Web servers, supercomputers, and the core of Android phones
:::
:::{grid-item-card} Why do we need it?
Most simulation codes are written for Linux
:::
:::{grid-item-card} Which one?
Ubuntu, Rocky Linux and others. The basic commands are the same
:::
::::

## GUI and CLI

```{figure} figures/n1_gui_cli.png
:width: 90%

One folder, two ways to look at it (simplified).
```

You already know how to do all of this with a mouse:

| Task | GUI: click | CLI: type |
|---|---|---|
| Open a folder | Double-click | `cd` |
| See what is inside | Look at the window | `ls` |
| Copy a file | Copy and paste | `cp` |
| Move or rename a file | Drag, or Rename | `mv` |
| Delete a file | Recycle bin | `rm` (no recycle bin!) |
| Do it for 1000 files | Click, click, click ... | One command |

```{admonition} Which one is better?
:class: note
Use a GUI to look at structures and plots. Use the CLI to run calculations, handle many files and work on servers. You will need both.
```

## What happens when you type a command?

```{figure} figures/n1_shell.png
:width: 90%

You type `ls`. The command goes to the right, and the answer comes back.
```

Imagine a phone call to an expert who speaks only a foreign language, with an interpreter on the line.

| Part | In one line | On the phone |
|---|---|---|
| Terminal | The window you type in. It only passes text on | The telephone |
| Shell | Understands your command and starts the right program | The interpreter |
| Kernel | Does the real work with the computer, such as reading the disk | The expert |

```{admonition} Remember only this
:class: important
The terminal is the window. The shell is the program in it that understands you. Ours is called bash.
```

```{admonition} Where do the names come from?
:class: note
Think of a nut. The kernel is the core, and the shell is the layer around it that you can touch.
```

## Read a line in the terminal

Open a terminal and you see a short piece of text, with the cursor blinking after it:

```text
student@laptop:~$
```

You did not type this. The computer shows it to say: "I am ready. Your turn." This text is called the prompt. You type your command right after it and press Enter. When the command has finished, the prompt appears again.

```{admonition} Not the same as an AI prompt
:class: note
In ChatGPT or Claude, the prompt is what **you** write. In a terminal, the prompt is what **the computer** shows before you write.
```

Here is a complete line, the prompt and a command together:

```{figure} figures/n1_command.png
:width: 100%

"Show the contents of linux-lab, with details."
```

| Part | Meaning |
|---|---|
| `student` | Your user name |
| `laptop` | The name of the computer. Useful when you work on several |
| `~` | The directory you are in. `~` is your home directory |
| `$` | Ready for your command. `#` instead means you are the administrator (root), so be careful |
| `ls` | The command: what to do |
| `-l` | An option: how to do it. Starts with `-` or, for long names, `--` as in `--help` |
| `linux-lab` | An argument: what to do it to |

Options and arguments are not always needed. `ls` alone works too.

```{admonition} Do not type the $
:class: warning
Many websites write commands as `$ ls -l`. The `$` is only the prompt. Type `ls -l`.
```

Two rules cause most beginner's errors:

| Rule | Works | Does not work |
|---|---|---|
| Put spaces between the parts | `ls -l` | `ls-l` |
| Upper and lower case are different | `ls` | `LS` |

## Your place on the computer

You are often not alone on a Linux computer. Each person has an account, and the system keeps their files apart.

```{figure} figures/n1_users.png
:width: 90%

Windows can have several accounts too. On a server this is the normal case.
```

So where are your files? Compare with Windows, where you probably keep things on the Desktop:

```{figure} figures/n1_home.png
:width: 100%

Each user has a separate folder. The dark path leads to yours.
```

| | Windows | Linux |
|---|---|---|
| Everything starts at | `C:\` | `/` (the root directory) |
| All users are in | `C:\Users` | `/home` |
| Your own folder | `C:\Users\student` | `/home/student`, in short `~` |
| Where you start | Your Desktop | Your home directory `~` |
| Names are separated by | `\` | `/` |

```{admonition} Remember only this
:class: important
`~` is your place. When you are lost, type `cd` and you are home again, just as you would go back to the Desktop.
```

On a Mac, the user folders are in `/Users` instead of `/home`.

## The directory tree

In Linux, folders are called directories. All of them hang on one tree that starts at `/`. There is no `C:` or `D:`; even a USB stick is just another branch.

```{figure} figures/n1_tree.png
:width: 80%

The dark boxes show the way to the practice folder.
```

```{admonition} Two things are called root
:class: note
The root **directory** `/` is the top of the tree. The root **user** is the administrator.
```

You will work almost only in `home`. The others belong to the system:

| Directory | What is in it |
|---|---|
| `/home` | The personal directories of all users |
| `/etc` | Settings of the system |
| `/usr` | Installed programs |
| `/var` | Data that changes all the time, such as logs |
| `/tmp` | Temporary files. They may be deleted without warning |

## Move around

Think of a building. Each directory is a room, and you are always in exactly one of them. Three commands are all you need:

| Command | Short for | Question it answers |
|---|---|---|
| `pwd` | **p**rint **w**orking **d**irectory | Which room am I in? |
| `ls` | **l**i**s**t | What is in this room? |
| `cd` | **c**hange **d**irectory | How do I get to another room? |

### pwd: where am I?

```bash
pwd
```

```text
/home/student
```

### ls: what is here?

```bash
ls linux-lab
```

```text
README.txt  data  results  structures
```

Without a name, `ls` shows the directory you are in. Options show more:

| Command | What you get |
|---|---|
| `ls -l` | Details: owner, size, date |
| `ls -a` | All files, also hidden ones. Their names start with a dot |
| `ls -lh` | Sizes that are easy to read: `4.0K`, `12M`, `3.1G` |
| `ls -lt` | Newest first |
| `ls -lS` | Largest first |
| `ls -R` | Also everything inside the directories |

You can combine the letters in any order: `ls -al` is the same as `ls -a -l`.

```{admonition} The one to remember
:class: tip
`ls -lt` answers the question you will ask most often: which file did my calculation write last?
```

### Read the output of ls -l

```{figure} figures/n1_ls.png
:width: 100%

One line for each file. Here `results` is a directory and `README.txt` an ordinary file.
```

| Column | Meaning |
|---|---|
| First letter | The type: `d` is a directory, `-` an ordinary file |
| `rwxr-xr-x` | Who may read, write and run it (Lecture 4) |
| Number | Number of links. You can ignore it |
| Owner and group | Whose file it is |
| Size | In bytes. Add `-h` for K, M and G |
| Date and time | When it was last changed |
| Name | Many terminals show directories in blue |

:::{dropdown} Other letters for the type
In Linux, nearly everything is treated as a file, even a disk. You will rarely meet the types below.

| Letter | Type |
|---|---|
| `l` | A symbolic link, like a shortcut in Windows |
| `b`, `c` | A device, such as a disk (`b`) or a terminal (`c`). They are in `/dev` |
| `p`, `s` | A named pipe or a socket, used by programs to talk to each other |
:::

### cd: go somewhere

| Command | Where you go |
|---|---|
| `cd linux-lab` | Into a directory that is here |
| `cd /home/student/linux-lab` | To an exact place, from anywhere |
| `cd ..` | One level up |
| `cd ~` or only `cd` | Home |
| `cd /` | To the root directory |
| `cd -` | Back to where you were before |

`cd` prints nothing when it works. Look at the prompt: it shows the new place.

## Paths: giving directions

A path tells the computer where something is. There are two ways to say it.

| | Absolute path | Relative path |
|---|---|---|
| Starts from | the root `/` | where you are now |
| Like saying | the full postal address | "two doors down" |
| Example | `/home/student/linux-lab/data` | `linux-lab/data` |

Four short names save a lot of typing:

| `.` | `..` | `~` | `/` |
|---|---|---|---|
| here | one level up | home | root |

```{admonition} Example
:class: note
You are in `linux-lab/data` and type `cd ../results`.

`..` goes up to `linux-lab`, then `results` goes down again.
```

## Try it here

No installation needed. Work through the tasks from top to bottom; a tick appears when one is done. Tab and the up arrow work too.

```{raw} html
<div class="practice-terminal" data-set="move"></div>
<noscript>This exercise needs JavaScript. You can do the same steps in Lab 1.</noscript>
```

This is only a small imitation with a few commands. Lab 1 does the same in a real terminal.

## Keys that save time

| Key | What it does |
|---|---|
| Tab | Completes a name for you |
| Up arrow | Brings back the last command |
| Ctrl + C | Stops a command |

For help, type `man ls`. Press `q` to leave.

## When something goes wrong

Error messages look scary but usually tell you what to do.

| Message | What to check |
|---|---|
| `command not found` | Is the command spelt correctly? |
| `No such file or directory` | Are you in the right place? Try `pwd` and `ls` |
| `Not a directory` | You tried to `cd` into a file |
| `Permission denied` | You are not allowed to do this (Lecture 4) |

## Quick check

Think of the answer first, then open it.

:::{dropdown} 1. You type `ls`. Which part is the window, and which part understands the command?
The terminal is the window. The shell understands the command.
:::

:::{dropdown} 2. You typed a command, but no new prompt appears. What does that mean?
The command is still running. Wait, or press Ctrl + C to stop it.
:::

:::{dropdown} 3. In `ls -l results`, what is `-l`?
An option. It asks for details. `results` is the argument.
:::

:::{dropdown} 4. You are in `linux-lab/results`. How do you get to `linux-lab/data`?
`cd ../data`, or with an absolute path `cd ~/linux-lab/data`.
:::

:::{dropdown} 5. You typed `cd Results` and got "No such file or directory". Why?
The directory is called `results`. Upper and lower case are different.
:::

:::{dropdown} 6. Your user name is `mina`. What does `~` mean for you?
`/home/mina`. For every user, `~` means their own home directory.
:::

:::{dropdown} 7. In `ls -l`, a line starts with `d`. What is it?
A directory.
:::

:::{dropdown} 8. A calculation has just written a file, but you forgot its name. How do you find it?
`ls -lt`. The newest file is at the top.
:::

:::{dropdown} 9. Why is `my results.txt` a bad file name?
The space splits it into two arguments, `my` and `results.txt`. Use `my_results.txt`.
:::

Next: [Lab 1](../labs/Lab1.md), the same steps in a real terminal.
