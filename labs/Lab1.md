# Lab 1. The Shell

In this lab you find your way around the file system using only the keyboard.

## Learning objectives

- Run commands with options and arguments
- Move through the directory tree with absolute and relative paths
- Use tab completion, history and the manual

Before you start, download the practice files as described on the [Setup](../Setup.md) page. Mac users: type `bash` first.

## First commands

Open a terminal. Ask the computer who you are and where you are.

```bash
whoami
pwd
```

```text
student
/home/student
```

`pwd` stands for print working directory. When you open a terminal you are in your home directory. On a Mac it is in `/Users` instead of `/home`.

Now list what is here.

```bash
ls
```

```text
linux-lab
```

Your list will be different, but `linux-lab` should be in it. If it is not, go back to the Setup page.

## Looking into a directory

Give `ls` an argument to look somewhere else, and the option `-l` to see details.

```bash
ls linux-lab
ls -l linux-lab
```

```text
README.txt  data  results  structures
total 16
-rw-r--r-- 1 student student  402 Dec 29 05:59 README.txt
drwxr-xr-x 2 student student 4096 Dec 29 05:59 data
drwxr-xr-x 2 student student 4096 Dec 29 05:59 results
drwxr-xr-x 2 student student 4096 Dec 29 05:59 structures
```

The long format shows, from left to right, the permissions, the number of links, the owner, the group, the size in bytes, the date of the last change and the name. A `d` at the start of the line marks a directory. Permissions are the subject of Lecture 4.

Names that start with a dot are hidden. The option `-a` shows them.

```bash
ls -a linux-lab
```

```text
.  ..  .hidden_note  README.txt  data  results  structures
```

The entries `.` and `..` are the directory itself and the one above it.

## Moving around

```bash
cd linux-lab
pwd
ls
```

```text
/home/student/linux-lab
README.txt  data  results  structures
```

Go into `data`, and then directly from there to `results`.

```bash
cd data
pwd
cd ../results
pwd
ls
```

```text
/home/student/linux-lab/data
/home/student/linux-lab/results
si_5.30.log  si_5.40.log  si_5.50.log  si_5.60.log
si_5.35.log  si_5.45.log  si_5.55.log
```

These files are the output of a calculation at seven lattice parameters. We use them throughout the course.

Three shortcuts save typing. `cd` alone always takes you home, `cd -` goes back to the previous directory, and `cd ..` goes up one level.

```bash
cd
pwd
cd -
```

```text
/home/student
/home/student/linux-lab/results
```

## The same folder in a window

The files you see in the terminal are ordinary files. Open the practice folder in the graphical file manager and compare.

| System | Command |
|---|---|
| Windows (WSL2) | `cd ~/linux-lab`, then `explorer.exe .` |
| Mac | `open ~/linux-lab` |
| Linux with a desktop | `xdg-open ~/linux-lab` |

Now create a directory in the terminal and watch it appear in the window.

```bash
mkdir ~/linux-lab/hello
```

Remove it again with `rmdir ~/linux-lab/hello` and watch it disappear. On a server without a desktop there is no window to open; skip this step.

## Typing less

Try each of these; they are the most useful habits you will learn today.

1. Type `cd ~/lin` and press Tab. The shell completes the name.
2. Type `ls ~/linux-lab/results/si` and press Tab. It completes as far as it can. Press Tab twice more to see all possibilities. Press Ctrl + C to cancel the line.
3. Press the up arrow several times to go through your earlier commands.
4. Press Ctrl + R and type `pwd`. The shell finds the last command that contains it. Press Ctrl + C to leave.

The command `history` lists everything you typed before.

## Making mistakes on purpose

Errors are easier to understand when you have caused them yourself.

```bash
cd ~/linux-lab
sl
ls result
cd README.txt
```

```text
bash: sl: command not found
ls: cannot access 'result': No such file or directory
bash: cd: README.txt: Not a directory
```

The first is a misspelt command, the second a wrong name (`results` has an s), and the third tries to enter a file as if it were a directory.

## Getting help

Open the manual page of `ls`:

```bash
man ls
```

Move with the arrow keys. Type `/size` and Enter to search for the word size, `n` for the next match, and `q` to leave.

## Exercises

1. Starting from your home directory, go to `linux-lab/structures` with one command and list its files. Then go to `linux-lab/data` with one command that uses a relative path.
2. List the files in `/etc` without leaving your current directory.
3. Use the manual to find the option of `ls` that sorts files by size. List the files in `results` in that order, with details.
4. There is a hidden file in `linux-lab`. What is its name?

````{dropdown} Solutions
Exercise 1:

```bash
cd ~/linux-lab/structures
ls
cd ../data
pwd
```

```text
GaAs.xyz  MgO.xyz  NaCl.xyz  Si.xyz
/home/student/linux-lab/data
```

Exercise 2: `ls /etc`. An absolute path works from anywhere.

Exercise 3: the option is `-S` (upper case).

```bash
ls -lS ~/linux-lab/results
```

```text
total 28
-rw-r--r-- 1 student student 738 Dec 29 05:59 si_5.60.log
-rw-r--r-- 1 student student 458 Dec 29 05:59 si_5.30.log
-rw-r--r-- 1 student student 458 Dec 29 05:59 si_5.35.log
-rw-r--r-- 1 student student 458 Dec 29 05:59 si_5.40.log
-rw-r--r-- 1 student student 458 Dec 29 05:59 si_5.45.log
-rw-r--r-- 1 student student 458 Dec 29 05:59 si_5.50.log
-rw-r--r-- 1 student student 458 Dec 29 05:59 si_5.55.log
```

The largest file belongs to the calculation that needed the most cycles. You will find out why in Lab 3.

Exercise 4: `ls -a ~/linux-lab` shows `.hidden_note`.
````

## Dive deeper

- [Navigating Files and Directories (Software Carpentry)](https://swcarpentry.github.io/shell-novice/02-filedir.html)
- [explainshell](https://explainshell.com): paste any command to see what each part means
