# The Shell

```{admonition} In this chapter
:class: tip
What Linux, a terminal and a shell are, how a command is built, how files are organised in a single tree, how to describe a location with a path, and how to find help.
```

## Why the command line?

Linux is a free, open-source operating system. It runs most web servers and practically every supercomputer, so simulation codes in physics, chemistry and materials science are written with Linux in mind.

Most of these machines have no desktop and no mouse. You control them by typing commands. That seems slow at first, but it has three advantages for research. A command can be repeated exactly, so your work is reproducible. A command can be applied to a thousand files as easily as to one. And a command works in the same way on your laptop and on a machine at the other side of the world.

## Terminal, shell and kernel

Three words are often mixed up. The terminal is the window in which you type. The shell is the program running inside that window: it reads your command, finds the right program and starts it. The kernel is the core of the operating system. It shares the processor, memory and disks among all running programs.

```{figure} figures/n1_shell.png
:width: 95%

What happens when you type a command. The shell stands between you and the operating system.
```

There are several shells. The most common on Linux is bash, which this course uses. Recent Macs start zsh by default; for the basics the two behave almost identically.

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

Operating system, kernel, terminal, shell, bash, prompt, command, option, argument, directory, root directory, home directory, absolute path, relative path, manual page, tab completion.

## Check your understanding

1. What is the difference between a terminal and a shell?
2. In `ls -l results`, which part is the option and which the argument?
3. You are in `/home/student/linux-lab/results`. Write a relative and an absolute path to `/home/student/linux-lab/data`.
4. What do `cd ..`, `cd ~` and `cd /` do?
5. Why is `my results.txt` an inconvenient file name?
6. A command reports `No such file or directory`, but you are sure that the file exists. What do you check first?

## Further reading

- Software Carpentry, [Navigating Files and Directories](https://swcarpentry.github.io/shell-novice/02-filedir.html).
- W. Shotts, [The Linux Command Line](https://linuxcommand.org/tlcl.php), Part 1.
