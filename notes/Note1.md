# The Shell

```{admonition} In this chapter
:class: tip
What Linux is, how a command line differs from a graphical interface, what happens when you type a command, how a command is built, how files are organised in a single tree, how to describe a location with a path, and how to find help.
```

## What is Linux?

Linux is an operating system, the software that manages a computer and lets other programs run on it. Windows and macOS are operating systems too. Linux differs from them in being open source: anyone may read, use and change its code, free of charge.

You may not have seen it on a laptop, but it is everywhere else. It runs most web servers and practically every supercomputer, and Android phones are built on its core. Simulation codes in physics, chemistry and materials science are usually written with Linux in mind.

Linux comes in many versions, called distributions. Ubuntu is common on personal computers, and Rocky Linux is often found on research servers. They look a little different and install software in different ways, but the commands in this course work on all of them.

## GUI and CLI

There are two common ways to tell a computer what to do. In a graphical user interface (GUI) you click icons and menus with a mouse. In a command-line interface (CLI) you type an instruction, press Enter and read the answer as text.

```{figure} figures/n1_gui_cli.png
:width: 90%

The same folder in a graphical file manager and in a terminal (simplified). Both show the same files on the same disk; only the way of working differs.
```

Everything you do with files in a window has a command that does the same:

| Task | GUI | CLI |
|---|---|---|
| Open a folder | Double-click it | `cd` |
| See what is inside | Look at the window | `ls` |
| Copy a file | Copy and paste | `cp` |
| Move or rename a file | Drag it, or choose Rename | `mv` |
| Delete a file | Drag it to the recycle bin | `rm` (deleted at once, no recycle bin) |
| Repeat a task for 1000 files | Click many times | One command |

The choice does not depend on the operating system. Ubuntu has a graphical desktop, and Windows and macOS have command lines. What is special about Linux is how much can be done from the command line, and that servers are often used in no other way.

## Why the command line?

Typing commands feels slow and unfamiliar at first. For research it is worth learning, for four reasons:

- It works everywhere. Most servers and supercomputers have no graphical interface, and a text connection is quick even over a slow network.
- It can be repeated. A command can be run again exactly, or saved in a script, so your work is reproducible.
- It scales. The same command handles one file or a thousand.
- It leaves a record. The commands you typed show what you did.

A GUI remains the better tool for looking at things, such as a crystal structure or a plot. In research you will use both: draw a structure in a graphical program such as VESTA, run the calculation from the command line, and view the result in a window again.

```{admonition} Worked example: one task, two ways
:class: note
You want to copy 200 output files whose names end in `.log` into a folder called `backup`. In a GUI you create the folder, select the files among all the others, copy, open the folder and paste. On the command line you type `mkdir backup` and then `cp *.log backup`. With 2000 files, the commands are exactly the same.
```

## What happens when you type a command?

Suppose you open a terminal, type `ls` and press Enter. A list of files appears. Three parts of the system worked together to make this happen:

1. The terminal is the window. It passes on what you type and shows the text that comes back. It does not understand commands itself.
2. The shell is the program inside that window. It reads `ls`, works out what you want, and starts the right program.
3. The kernel is the core of the operating system. It controls the hardware, and here it reads the list of files from the disk.

The answer then travels back the same way and appears in the window.

```{figure} figures/n1_shell.png
:width: 90%

The way of a command and its answer (simplified). The bottom row compares the parts with a restaurant.
```

It works like a restaurant. You sit at a table, which is where you order and where the food arrives. The waiter takes your order and understands what you mean. The kitchen does the work, but you never go in and speak to the cook. In the same way, you talk to the shell, and the shell passes your request on.

```{admonition} What you need to remember
:class: important
The terminal is the window, and the shell is the program in it that understands your commands. You will use both words often. The kernel works in the background, and you will hardly meet it again in this course.
```

In everyday speech people often say "terminal", "shell" and "command line" as if they were the same thing. That is fine; if somebody asks you to open a terminal or a shell, do the same thing in both cases.

There are several shells, just as there are several web browsers. This course uses bash, the most common one on Linux. Recent Macs start another one, called zsh. For the basics the two behave almost identically.

When the shell is ready it shows a prompt, such as

```text
student@laptop:~$
```

This prompt gives the user name, the computer name and the current directory. The `$` means that the shell is waiting for you. In these notes the prompt is left out, and only the command itself is shown.

## The anatomy of a command

A command has up to three parts, separated by spaces:

```text
ls    -l    linux-lab
|     |     |
|     |     argument: what to act on
|     option: how to do it
command: what to do
```

The command is the name of a program. Options change its behaviour and usually start with a dash. Short options are one letter and can be combined, so `ls -l -a` and `ls -la` are the same. Long options are words with two dashes, such as `--help`. Arguments say what to act on.

```{admonition} Key idea
:class: important
Spaces separate the parts of a command, and upper and lower case are different. `ls -l` works, `ls-l` does not. `Data` and `data` are two different names on Linux.
```

Because spaces have a meaning, avoid them in file names. Use `band_gap.csv` rather than `band gap.csv`. If you meet a name with a space, put it in quotes: `"band gap.csv"`.

## One tree for all files

Folders are called directories on Linux. All of them belong to a single tree that starts at the root directory, written `/`. There are no drive letters such as `C:`. A USB stick or a network disk simply appears as another branch.

```{figure} figures/n1_tree.png
:width: 75%

Part of the directory tree on a Linux system. The dark branch leads from the root to the practice folder.
```

A few directories appear on almost every Linux system. Personal directories are in `/home`, system settings in `/etc`, installed programs in `/usr`, and temporary files in `/tmp`. Your own directory, for example `/home/student`, is your home directory. It is where you start when you open a terminal, and it has a short name: `~`. On a Mac, home directories are in `/Users` instead.

## Paths

A path describes the location of a file or directory. There are two kinds.

An absolute path starts from the root and therefore begins with `/`, as in `/home/student/linux-lab/data`. It means the same thing wherever you are.

A relative path starts from your current directory. If you are in `/home/student`, the relative path `linux-lab/data` leads to the same place. Relative paths are shorter, but their meaning depends on where you are.

Four short names are used all the time:

| Symbol | Meaning |
|---|---|
| `.` | the current directory |
| `..` | the directory one level up |
| `~` | your home directory |
| `/` | the root directory, and the separator between names |

Three commands are enough to move around. `pwd` prints the current directory, `ls` lists its contents, and `cd` changes to another directory.

```{admonition} Worked example: reading a relative path
:class: note
You are in `/home/student/linux-lab/data` and type `cd ../results`. The `..` takes you up to `/home/student/linux-lab`, and `results` takes you down again. You end in `/home/student/linux-lab/results`.
```

## Finding help

Nobody remembers every option. The manual page of a command is opened with `man`, for example `man ls`. Move with the arrow keys, search by typing `/` followed by a word, and leave with `q`. On Linux most commands also print a shorter summary with `--help`.

Two keys save the most typing. Tab completes a command or file name after the first few letters, and if there are several possibilities pressing it twice lists them. The up arrow brings back earlier commands so that you can edit and repeat them. Tab completion also prevents errors: if a name does not complete, it is probably misspelt or you are in the wrong directory.

## Reading error messages

Errors are normal and usually harmless. Read them; they nearly always say what is wrong.

| Message | Usual cause |
|---|---|
| `command not found` | The command is misspelt or not installed |
| `No such file or directory` | The path is wrong, or you are in another directory than you think |
| `Permission denied` | You are not allowed to read, change or run this file |
| `Is a directory` | The command expected a file |

When a command does not work, first run `pwd` and `ls`. Being in the wrong directory is the most common beginner's mistake.

## Key terms

Operating system, open source, distribution, graphical user interface (GUI), command-line interface (CLI), kernel, terminal, shell, bash, prompt, command, option, argument, directory, root directory, home directory, absolute path, relative path, manual page, tab completion.

## Check your understanding

1. Name one task that is easier in a GUI and one that is easier on the command line, and explain why.
2. You type `ls` and press Enter. What do the terminal, the shell and the kernel each do?
3. In `ls -l results`, which part is the option and which the argument?
4. You are in `/home/student/linux-lab/results`. Write a relative and an absolute path to `/home/student/linux-lab/data`.
5. What do `cd ..`, `cd ~` and `cd /` do?
6. Why is `my results.txt` an inconvenient file name?
7. A command reports `No such file or directory`, but you are sure that the file exists. What do you check first?

## Further reading

- Software Carpentry, [Navigating Files and Directories](https://swcarpentry.github.io/shell-novice/02-filedir.html).
- W. Shotts, [The Linux Command Line](https://linuxcommand.org/tlcl.php), Part 1.
