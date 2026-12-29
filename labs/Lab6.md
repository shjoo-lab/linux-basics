# Lab 6. Shell Scripts

In this lab you write a script that prepares a set of calculations and another that collects the results.

## Learning objectives

- Write and run a shell script
- Use variables, arguments, loops and conditions
- Test a loop safely before it changes anything
- Automate a complete lattice-parameter scan

## Loops on the command line

You can type a loop directly in the terminal. After the first line the prompt changes to `>` until you type `done`.

```bash
cd ~/linux-lab
for f in structures/*.xyz
do
    echo "$f has $(head -n 1 "$f") atoms"
done
```

```text
$ cd ~/linux-lab
$ for f in structures/*.xyz
> do
>     echo "$f has $(head -n 1 "$f") atoms"
> done
structures/GaAs.xyz has 8 atoms
structures/MgO.xyz has 8 atoms
structures/NaCl.xyz has 8 atoms
structures/Si.xyz has 8 atoms
```

## A first script

Make a directory for scripts and create a file with `vi`.

```bash
mkdir -p scripts
```

```bash
vi scripts/energy.sh
```

Press `i`, type the following, then press Esc and save with `:wq`. For longer scripts you may copy with the button in the corner of the box. Press `i` **before** you paste.

```bash
#!/bin/bash
# Print the total energy from one output file
# Usage: bash energy.sh FILE

grep "Total energy" "$1" | awk '{print $4}'
```

Run it on two different files. If you see an error, compare your file with the box above, sign by sign: quotes, spaces and dollar signs matter.

```bash
bash scripts/energy.sh results/si_5.40.log
bash scripts/energy.sh results/si_5.45.log
```

```text
$ bash scripts/energy.sh results/si_5.40.log
-43.35900
$ bash scripts/energy.sh results/si_5.45.log
-43.36971
```

`$1` is replaced by the first word after the script name.

## Checking the input

What happens if you forget the argument? `grep` receives an empty file name and prints a confusing message. A good script checks its input and explains how to use it. Open the file again with `vi scripts/energy.sh` and add the new lines, so that it looks like this:

```bash
#!/bin/bash
# Print the total energy from one output file
# Usage: bash energy.sh FILE
set -euo pipefail

if [ $# -ne 1 ]
then
    echo "Usage: bash energy.sh FILE"
    exit 1
fi

grep "Total energy" "$1" | awk '{print $4}'
```

```bash
bash scripts/energy.sh
bash scripts/energy.sh results/si_5.50.log
```

```text
$ bash scripts/energy.sh
Usage: bash energy.sh FILE
$ bash scripts/energy.sh results/si_5.50.log
-43.36553
```

`$#` is the number of arguments, and `exit 1` ends the script and reports a failure.

## Test before you change

Suppose you want a copy of each log file with a new ending. Put `echo` in front of the command first.

```bash
mkdir -p copies
for f in results/si_5.3*.log
do
    echo cp "$f" "copies/$(basename "$f" .log).txt"
done
```

```text
$ mkdir -p copies
$ for f in results/si_5.3*.log
> do
>     echo cp "$f" "copies/$(basename "$f" .log).txt"
> done
cp results/si_5.30.log copies/si_5.30.txt
cp results/si_5.35.log copies/si_5.35.txt
```

The part in `$( )` makes the new name:

| Piece | For the first file |
|---|---|
| `$f` | `results/si_5.30.log` |
| `basename "$f" .log` | `si_5.30` (without the directory and without `.log`) |
| `copies/....txt` | `copies/si_5.30.txt` |

The printed commands look right, so remove `echo` and run the loop again.

```bash
for f in results/si_5.3*.log
do
    cp "$f" "copies/$(basename "$f" .log).txt"
done
ls copies
```

```text
$ for f in results/si_5.3*.log
> do
>     cp "$f" "copies/$(basename "$f" .log).txt"
> done
$ ls copies
si_5.30.txt  si_5.35.txt
```

## Preparing a scan

To find the equilibrium lattice parameter of silicon, you calculate the energy at several values. Each calculation needs its own directory and input file. The input format below is invented for this exercise, but real codes work in the same way.

Create a template in which the word `LATTICE` marks the place to be filled in:

```text
system    Si
lattice   LATTICE
kpoints   8 8 8
cutoff    500
```

Save it as `template.in` in `linux-lab`. Then write `scripts/prepare.sh`:

```bash
#!/bin/bash
# Create one directory and input file for each lattice parameter
set -euo pipefail

for a in 5.30 5.35 5.40 5.45 5.50 5.55 5.60
do
    dir="scan/a_$a"
    mkdir -p "$dir"
    sed "s/LATTICE/$a/" template.in > "$dir/si.in"
    echo "Created $dir/si.in"
done
```

```bash
bash scripts/prepare.sh
cat scan/a_5.45/si.in
```

```text
$ bash scripts/prepare.sh
Created scan/a_5.30/si.in
Created scan/a_5.35/si.in
Created scan/a_5.40/si.in
Created scan/a_5.45/si.in
Created scan/a_5.50/si.in
Created scan/a_5.55/si.in
Created scan/a_5.60/si.in
$ cat scan/a_5.45/si.in
system    Si
lattice   5.45
kpoints   8 8 8
cutoff    500
```

The `sed` command uses double quotes, so that `$a` is replaced by its value.

## Collecting the results

The last script reads all output files, skips unconverged ones, and writes a table. Save it as `scripts/collect.sh`:

```bash
#!/bin/bash
# Collect energies of converged calculations
# Usage: bash collect.sh OUTPUT_FILE LOG_FILES...
set -euo pipefail

if [ $# -lt 2 ]
then
    echo "Usage: bash collect.sh OUTPUT_FILE LOG_FILES..."
    exit 1
fi

out="$1"
shift

echo "lattice_A,energy_eV" > "$out"
for f in "$@"
do
    if grep -q "Status: CONVERGED" "$f"
    then
        a=$(awk '/Lattice parameter/ {print $3}' "$f")
        e=$(awk '/Total energy/ {print $4}' "$f")
        echo "$a,$e" >> "$out"
    else
        echo "Skipped $f: not converged"
    fi
done
```

This is the longest script of the course. Read it in pieces:

| Lines | In words |
|---|---|
| `if [ $# -lt 2 ]` ... `fi` | If there are fewer than 2 arguments, explain and stop |
| `out="$1"` | The first argument is the name of the table |
| `shift` | Drop the first argument. Only the log files are left |
| `echo "lattice_A,energy_eV" > "$out"` | Start the table with a header |
| `for f in "$@"` | For each log file that is left ... |
| `if grep -q ...` | ... check that it converged |
| `a=$(...)`, `e=$(...)` | ... take out the two numbers |
| `echo "$a,$e" >> "$out"` | ... and add a line to the table |

```bash
bash scripts/collect.sh scan.csv results/*.log
cat scan.csv
```

```text
$ bash scripts/collect.sh scan.csv results/*.log
Skipped results/si_5.60.log: not converged
$ cat scan.csv
lattice_A,energy_eV
5.30,-43.28507
5.35,-43.33144
5.40,-43.35900
5.45,-43.36971
5.50,-43.36553
5.55,-43.34841
```

The first argument is the output file. Be careful: if you forget it, the script would use your first log file as the output and overwrite it. This is why a script should not take risks with original data. Exercise 3 adds a protection.

## Exercises

1. Write a script `atoms.sh` that takes any number of XYZ files as arguments and prints the name and number of atoms of each.
2. Extend `prepare.sh` so that it does not overwrite an input file that already exists, but prints a message instead.
3. Change `collect.sh` so that it stops with a message if the output file already exists. Why does this protect your log files?
4. Run `bash -x scripts/energy.sh results/si_5.40.log`. What do the lines that start with `+` show?

````{dropdown} Solutions
Exercise 1:

```bash
#!/bin/bash
# Print the number of atoms in each XYZ file
set -euo pipefail

for f in "$@"
do
    echo "$(basename "$f" .xyz) $(head -n 1 "$f")"
done
```

```bash
bash scripts/atoms.sh structures/*.xyz
```

```text
GaAs 8
MgO 8
NaCl 8
Si 8
```

Exercise 2: replace the `sed` and `echo` lines in the loop by

```bash
if [ -f "$dir/si.in" ]
then
    echo "$dir/si.in exists, not changed"
else
    sed "s/LATTICE/$a/" template.in > "$dir/si.in"
    echo "Created $dir/si.in"
fi
```

Exercise 3: add this after the line `out="$1"`.

```bash
if [ -e "$out" ]
then
    echo "$out already exists, stopping"
    exit 1
fi
```

If you forget the output name, the first log file takes its place. It exists, so the script stops before it can overwrite the file.

Exercise 4: with `-x`, bash prints every command after replacing the variables and before running it. This shows exactly what the script does and is the first thing to try when a script misbehaves.
````

## Dive deeper

- [Loops (Software Carpentry)](https://swcarpentry.github.io/shell-novice/05-loop.html)
- [ShellCheck](https://www.shellcheck.net): paste a script to have it checked
