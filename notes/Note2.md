# The File System

```{admonition} In this chapter
:class: tip
Find out where your files are, and move around without a mouse.
```

## Your place on the computer

You are often not alone on a Linux computer. Each person has an account, and the system keeps their files apart.

```{figure} figures/n1_users.png
:width: 100%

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
:width: 100%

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
| `rwxr-xr-x` | Who may read, write and run it (Lecture 5) |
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
<noscript>This exercise needs JavaScript. You can do the same steps in Lab 2.</noscript>
```

This is only a small imitation with a few commands. Lab 2 does the same in a real terminal.

## When something goes wrong

| Message | What to check |
|---|---|
| `No such file or directory` | Are you in the right place? Try `pwd` and `ls`. Then check the spelling |
| `Not a directory` | You tried to `cd` into a file |

## Quick check

Think of the answer first, then open it.

:::{dropdown} 1. You are in `linux-lab/results`. How do you get to `linux-lab/data`?
`cd ../data`, or with an absolute path `cd ~/linux-lab/data`.
:::

:::{dropdown} 2. You typed `cd Results` and got "No such file or directory". Why?
The directory is called `results`. Upper and lower case are different.
:::

:::{dropdown} 3. Your user name is `mina`. What does `~` mean for you?
`/home/mina`. For every user, `~` means their own home directory.
:::

:::{dropdown} 4. In `ls -l`, a line starts with `d`. What is it?
A directory.
:::

:::{dropdown} 5. A calculation has just written a file, but you forgot its name. How do you find it?
`ls -lt`. The newest file is at the top.
:::

Next: [Lab 2](../labs/Lab2.md), move around in a real terminal.
