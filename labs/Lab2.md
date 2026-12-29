# Lab 2. Move Around

In this lab you find your way around the file system using only the keyboard.

## Learning objectives

- Find out where you are and what is there
- Move through the directory tree with absolute and relative paths
- Read the output of `ls -l`

## Where am I?

```bash
pwd
```

```text
/home/student
```

When you open a terminal you are in your home directory. On a Mac it is in `/Users` instead of `/home`.

## Looking into a directory

```bash
ls -l linux-lab
```

```text
total 16
-rw-r--r-- 1 student student  402 Dec 29 05:59 README.txt
drwxr-xr-x 2 student student 4096 Dec 29 05:59 data
drwxr-xr-x 2 student student 4096 Dec 29 05:59 results
drwxr-xr-x 2 student student 4096 Dec 29 05:59 structures
```

Find a directory and an ordinary file in this list. The first letter of each line tells you which is which.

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
$ cd linux-lab
$ pwd
/home/student/linux-lab
$ ls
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
$ cd data
$ pwd
/home/student/linux-lab/data
$ cd ../results
$ pwd
/home/student/linux-lab/results
$ ls
si_5.30.log  si_5.40.log  si_5.50.log  si_5.60.log
si_5.35.log  si_5.45.log  si_5.55.log
```

These files are the output of a calculation at seven lattice parameters. We use them throughout the course.

:::{dropdown} What is this calculation about?
You do not need chemistry to do the labs, but this is what the words mean:

| Word | Meaning |
|---|---|
| Si | Silicon, the material of computer chips |
| Lattice parameter | The size of the smallest repeating box of a crystal, in Angstrom |
| Total energy | The energy of the crystal. The lowest value belongs to the most stable size |
| SCF cycle | The computer improves its answer step by step. One step is a cycle |
| Converged | The answer no longer changes, so it can be used |
| Not converged | The computer gave up too early. Do not use the number |
:::

Three shortcuts save typing. `cd` alone always takes you home, `cd -` goes back to the previous directory, and `cd ..` goes up one level.

```bash
cd
pwd
cd -
```

```text
$ cd
$ pwd
/home/student
$ cd -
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

## Getting lost

```bash
cd ~/linux-lab
ls result
cd README.txt
```

```text
$ cd ~/linux-lab
$ ls result
ls: cannot access 'result': No such file or directory
$ cd README.txt
bash: cd: README.txt: Not a directory
```

The first error is a wrong name (`results` has an s). The second comes from trying to enter a file as if it were a directory.

If you do not know where you are, two commands always help: `pwd` shows the place, and `cd` takes you home.

## Exercises

1. Starting from your home directory, go to `linux-lab/structures` with one command and list its files. Then go to `linux-lab/data` with one command that uses a relative path.
2. List the files in `/etc` without leaving your current directory.
3. Which file in `results` is the largest? Let `ls` sort them for you.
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
$ cd ~/linux-lab/structures
$ ls
GaAs.xyz  MgO.xyz  NaCl.xyz  Si.xyz
$ cd ../data
$ pwd
/home/student/linux-lab/data
```

Exercise 2: `ls /etc`. An absolute path works from anywhere.

Exercise 3: `-S` sorts by size, largest first.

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

The largest file belongs to the calculation that needed the most cycles. You will find out why in Lab 4.

Exercise 4: `ls -a ~/linux-lab` shows `.hidden_note`.
````

## Dive deeper

- [Navigating Files and Directories (Software Carpentry)](https://swcarpentry.github.io/shell-novice/02-filedir.html)
