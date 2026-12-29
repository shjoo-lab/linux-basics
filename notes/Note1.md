# Linux and the Terminal

```{admonition} In this chapter
:class: tip
Find out what Linux is, open a terminal, and type your first commands.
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
:width: 100%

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
:width: 100%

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
| `$` | Ready for your command. On a Mac you may see `%`. `#` means that you are the administrator (root), so be careful |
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

## Try it here

No installation needed. Work through the tasks from top to bottom; a tick appears when one is done.

```{raw} html
<div class="practice-terminal" data-set="first"></div>
<noscript>This exercise needs JavaScript. You can do the same steps in Lab 1.</noscript>
```

This is only a small imitation with a few commands. Lab 1 does the same in a real terminal.

## Keys that save time

| Key | What it does |
|---|---|
| Tab | Completes a name for you |
| Up arrow | Brings back the last command |
| Ctrl + C | Stops a command, or throws away the line you are typing |

### Copy and paste

Ctrl + C does not copy in a terminal. It stops the running command.

| System | Copy | Paste |
|---|---|---|
| Windows (Ubuntu) | Select the text, then right-click | Right-click, or Ctrl + Shift + V |
| Mac | Command + C | Command + V |
| Linux | Ctrl + Shift + C | Ctrl + Shift + V |

### Signs that are hard to find

| Sign | Name | On most keyboards |
|---|---|---|
| `~` | tilde | Shift + the key left of `1` |
| `\|` | pipe | Shift + the key above Enter |
| `\` | backslash | The key above Enter. Korean keyboards show ₩ |
| `` ` `` | backtick | The key left of `1` |

```{admonition} Switch to English input
:class: warning
If your keyboard is set to Korean, commands come out as Korean letters and nothing works. Switch to English before you type.
```

## When something goes wrong

Error messages look scary but usually tell you what to do. For more, see [I Am Stuck](../Stuck.md).

| Message | What to check |
|---|---|
| `command not found` | Is the command spelt correctly? Upper and lower case? Spaces? |
| `No such file or directory` | Is the name spelt correctly? Are you in the right place? (Lecture 2) |
| `Permission denied` | You are not allowed to do this (Lecture 5) |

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

:::{dropdown} 4. Why is `my results.txt` a bad file name?
The space splits it into two arguments, `my` and `results.txt`. Use `my_results.txt`.
:::

Next: [Setup](../Setup.md), get a real terminal on your own computer.
