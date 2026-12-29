# Lab 1. First Commands

In this lab you open a real terminal and type your first commands.

## Learning objectives

- Run commands with options and arguments
- Use tab completion and history to type less
- Read error messages and find help

You need a terminal and the practice files from the [Setup](../Setup.md) page. Open the terminal: **Ubuntu** on Windows, **Terminal** on Mac and Linux. Mac users: type `bash` first.

When a grey box has several lines, type them one at a time and press Enter after each. The text below shows how your screen looks: lines with `$` are what you typed, and the others are the answers.

If something goes wrong, open [I Am Stuck](../Stuck.md).

## First commands

Ask the computer who you are, then let it say something.

```bash
whoami
echo "Hello, Linux!"
```

```text
$ whoami
student
$ echo "Hello, Linux!"
Hello, Linux!
```

`echo` prints what you give it. Now ask for the date and the name of the computer:

```bash
date
hostname
```

Compare the answers of `whoami` and `hostname` with your prompt. Both names are in it.

## Options and arguments

List the files in your home directory.

```bash
ls
```

```text
linux-lab
```

Your list will be different, but `linux-lab` should be in it. If it is not, go back to the Setup page.

Add an argument to look into that directory, and then an option to see details.

```bash
ls linux-lab
ls -l linux-lab
```

```text
$ ls linux-lab
README.txt  data  results  structures
$ ls -l linux-lab
total 16
-rw-r--r-- 1 student student  402 Dec 29 05:59 README.txt
drwxr-xr-x 2 student student 4096 Dec 29 05:59 data
drwxr-xr-x 2 student student 4096 Dec 29 05:59 results
drwxr-xr-x 2 student student 4096 Dec 29 05:59 structures
```

Lecture 2 explains how to read these lines.

## Typing less

Try each of these; they are the most useful habits you will learn today.

1. Type `ls lin` and press Tab. The shell completes the name.
2. Type `ls linux-lab/results/si` and press Tab. It completes as far as it can. Press Tab twice more to see all possibilities. Press Ctrl + C to cancel the line.
3. Press the up arrow several times to go through your earlier commands.
4. Press Ctrl + R and type `who`. The shell finds the last command that contains it. Press Ctrl + C to leave.

`history` lists everything you typed before, and `clear` empties the screen.

## Making mistakes on purpose

Errors are easier to understand when you have caused them yourself.

```bash
sl
LS
ls-l
ls linux_lab
```

```text
$ sl
bash: sl: command not found
$ LS
bash: LS: command not found
$ ls-l
bash: ls-l: command not found
$ ls linux_lab
ls: cannot access 'linux_lab': No such file or directory
```

The first is a misspelt command, the second has the wrong case, the third has no space, and the fourth has a wrong name (`linux-lab` has a dash).

Now start a command that takes a long time:

```bash
sleep 100
```

No prompt appears, because the command is still running. Press Ctrl + C to stop it.

## Getting help

Open the manual page of `ls`:

```bash
man ls
```

Move with the arrow keys. Type `/size` and Enter to search for the word size, `n` for the next match, and `q` to leave.

## Exercises

1. Print your name with `echo`.
2. Use the manual of `ls` to find the option that sorts files by size. Try it on `linux-lab/results`, with details.
3. What is the difference between `ls -l linux-lab` and `ls -llinux-lab`? Try both.
4. Run the command from exercise 2 again without typing it.

````{dropdown} Solutions
Exercise 1: for example `echo "Mina"`.

Exercise 2: the option is `-S` (upper case).

```bash
ls -lS linux-lab/results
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

The largest file belongs to the calculation that needed the most cycles. You will find out why in Lab 4.

Exercise 3: without the space, `ls` reads every letter as an option and does not understand them.

Exercise 4: press the up arrow until it appears, then press Enter.
````

## Dive deeper

- [explainshell](https://explainshell.com): paste any command to see what each part means
