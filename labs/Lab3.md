# Lab 3. Working with Files

In this lab you read, copy, move and delete files, and build a tidy project folder.

## Learning objectives

- Read text files with `cat`, `less`, `head` and `tail`
- Create, copy, move and delete files safely
- Use wildcards to act on many files
- Write a file with `vi`, and pack a directory

## Reading files

```bash
cd ~/linux-lab
cat README.txt
```

```text
$ cd ~/linux-lab
$ cat README.txt
Practice files for the Linux Basics course

structures/  small crystal structures in XYZ format
results/     output of a lattice-parameter scan for silicon
data/        a table of semiconductors and insulators

The files in results/ are synthetic. They imitate the output of a
simulation code so that you can practise on them. Do not use the
energies for research. The values in data/ are approximate.
```

The note about synthetic data is important: the energies in this folder are made up for practice.

A structure file in XYZ format is also plain text. The first line is the number of atoms, the second a comment, and then follows one line per atom with its coordinates in Angstrom.

```bash
cat structures/NaCl.xyz
```

```text
8
Sodium chloride, rock salt structure, a = 5.640 Angstrom
Na    0.0000    0.0000    0.0000
Na    0.0000    2.8200    2.8200
Na    2.8200    0.0000    2.8200
Na    2.8200    2.8200    0.0000
Cl    2.8200    0.0000    0.0000
Cl    2.8200    2.8200    2.8200
Cl    0.0000    0.0000    2.8200
Cl    0.0000    2.8200    0.0000
```

For output files, the end is usually the most interesting part.

```bash
head -n 3 results/si_5.40.log
tail -n 2 results/si_5.40.log
```

```text
$ head -n 3 results/si_5.40.log
Synthetic SCF output for teaching
System: Si  Atoms: 8
Lattice parameter: 5.40 Angstrom
$ tail -n 2 results/si_5.40.log
Total energy = -43.35900 eV
Status: CONVERGED
```

Open the same file with `less results/si_5.40.log`, look around, and press `q` to leave.

## Creating and copying

Make a directory for your own work so that the original files stay untouched.

```bash
mkdir -p project/input project/output
cp structures/Si.xyz project/input
cp structures/NaCl.xyz project/input/salt.xyz
ls project/input
```

```text
$ mkdir -p project/input project/output
$ cp structures/Si.xyz project/input
$ cp structures/NaCl.xyz project/input/salt.xyz
$ ls project/input
Si.xyz  salt.xyz
```

In the first copy the target is a directory, so the file keeps its name. In the second the target is a new name.

## Moving and renaming

```bash
cd project/input
mv salt.xyz NaCl.xyz
mkdir old
mv NaCl.xyz old
ls
ls old
```

```text
$ cd project/input
$ mv salt.xyz NaCl.xyz
$ mkdir old
$ mv NaCl.xyz old
$ ls
Si.xyz  old
$ ls old
NaCl.xyz
```

## Wildcards

Go back to the practice folder. First look at what a pattern matches, then use it.

```bash
cd ~/linux-lab
ls results/si_5.3*.log
ls results/si_5.?5.log
ls structures/[A-M]*.xyz
```

```text
$ cd ~/linux-lab
$ ls results/si_5.3*.log
results/si_5.30.log  results/si_5.35.log
$ ls results/si_5.?5.log
results/si_5.35.log  results/si_5.45.log  results/si_5.55.log
$ ls structures/[A-M]*.xyz
structures/GaAs.xyz  structures/MgO.xyz
```

Now copy all log files in one step.

```bash
cp results/*.log project/output
ls project/output
```

```text
$ cp results/*.log project/output
$ ls project/output
si_5.30.log  si_5.40.log  si_5.50.log  si_5.60.log
si_5.35.log  si_5.45.log  si_5.55.log
```

## Deleting

```{admonition} No undo
:class: warning
Files deleted with `rm` are gone. Run `ls` with the same pattern first.
```

```bash
cd project/output
ls si_5.5*.log
rm si_5.5*.log
ls
```

```text
$ cd project/output
$ ls si_5.5*.log
si_5.50.log  si_5.55.log
$ rm si_5.5*.log
$ ls
si_5.30.log  si_5.35.log  si_5.40.log  si_5.45.log  si_5.60.log
```

To delete a directory with everything in it, add `-r`.

```bash
cd ~/linux-lab/project
rm -r input/old
ls input
```

```text
$ cd ~/linux-lab/project
$ rm -r input/old
$ ls input
Si.xyz
```

## Editing with vi

Create a file that describes your project.

```bash
vi README.txt
```

Press `i`. When `-- INSERT --` appears at the bottom, type a few lines, for example:

```text
Silicon lattice-parameter scan
Author: your name
input/   structure file
output/  log files
```

Move with the arrow keys, not with the mouse. When you are done, press Esc, type `:wq` and press Enter. Check the result.

```bash
cat README.txt
```

```text
Silicon lattice-parameter scan
Author: your name
input/   structure file
output/  log files
```

Now change it. Open the file again with `vi README.txt` and try these keys **in normal mode**, that is, without pressing `i`:

| Do this | Keys |
|---|---|
| Go to the last line | `G` |
| Add a line below and type a date | `o`, type, Esc |
| Go to the first line | `gg` |
| Delete the line, then bring it back | `dd`, then `u` |
| Save and leave | `:wq` and Enter |

## Finding and packing

`find` searches through all subdirectories.

```bash
cd ~/linux-lab
find . -name "Si.xyz"
```

```text
$ cd ~/linux-lab
$ find . -name "Si.xyz"
./structures/Si.xyz
./project/input/Si.xyz
```

Pack the project into one compressed file and list its contents without unpacking it.

```bash
tar -czf project.tar.gz project
tar -tzf project.tar.gz
```

```text
$ tar -czf project.tar.gz project
$ tar -tzf project.tar.gz
project/
project/input/
project/input/Si.xyz
project/README.txt
project/output/
project/output/si_5.30.log
project/output/si_5.45.log
project/output/si_5.40.log
project/output/si_5.60.log
project/output/si_5.35.log
```

The order of the list may differ on your computer.

## Exercises

1. Make a directory `backup` in `linux-lab` and copy the whole `structures` directory into it with one command.
2. In the copy, rename `Si.xyz` to `silicon.xyz`.
3. Write a pattern that matches `si_5.40.log`, `si_5.45.log` and no other file in `results`. Test it with `ls`.
4. Show only line 3 of `results/si_5.50.log`. Hint: `head` and `tail` can be joined with `|`, which is the subject of the next lecture.
5. Delete `backup` again.

````{dropdown} Solutions
Exercises 1 and 2:

```bash
cd ~/linux-lab
mkdir backup
cp -r structures backup
mv backup/structures/Si.xyz backup/structures/silicon.xyz
ls backup/structures
```

```text
$ cd ~/linux-lab
$ mkdir backup
$ cp -r structures backup
$ mv backup/structures/Si.xyz backup/structures/silicon.xyz
$ ls backup/structures
GaAs.xyz  MgO.xyz  NaCl.xyz  silicon.xyz
```

Exercise 3:

```bash
ls results/si_5.4*.log
```

```text
results/si_5.40.log  results/si_5.45.log
```

Exercise 4:

```bash
head -n 3 results/si_5.50.log | tail -n 1
```

```text
Lattice parameter: 5.50 Angstrom
```

Exercise 5:

```bash
rm -r backup
```
````

## Dive deeper

- [Working With Files and Directories (Software Carpentry)](https://swcarpentry.github.io/shell-novice/03-create.html)
- Type `vimtutor` in the terminal: a 30-minute lesson that lets you practise inside the editor. Worth your time
