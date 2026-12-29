# Lab 4. Text and Pipes

In this lab you search a small materials table and collect energies from simulation output without copying a single number by hand.

## Learning objectives

- Redirect output to files
- Join commands with pipes
- Search with `grep`, and handle columns with `sort`, `cut` and `awk`
- Extract results from many output files at once

## The table

The file `data/materials.csv` lists approximate band gaps and densities. The columns are separated by commas.

```bash
cd ~/linux-lab
head -n 4 data/materials.csv
wc -l data/materials.csv
```

```text
$ cd ~/linux-lab
$ head -n 4 data/materials.csv
formula,band_gap_eV,density_g_cm3,structure
Si,1.12,2.33,diamond
Ge,0.66,5.32,diamond
C,5.47,3.52,diamond
$ wc -l data/materials.csv
16 data/materials.csv
```

There are 16 lines: one header and 15 materials. The band gap is an energy that tells you whether a material conducts electricity: metals have none, insulators have a large one. The last column is the type of crystal structure.

## Searching with grep

```bash
grep wurtzite data/materials.csv
grep -c zincblende data/materials.csv
grep -v diamond data/materials.csv | head -n 3
```

```text
$ grep wurtzite data/materials.csv
GaN,3.40,6.15,wurtzite
AlN,6.20,3.26,wurtzite
ZnO,3.30,5.61,wurtzite
CdS,2.42,4.82,wurtzite
$ grep -c zincblende data/materials.csv
4
$ grep -v diamond data/materials.csv | head -n 3
formula,band_gap_eV,density_g_cm3,structure
GaAs,1.42,5.32,zincblende
InP,1.34,4.81,zincblende
```

The option `-c` counts, and `-v` shows the lines that do not match.

Patterns can match more than you intend. Compare these two:

```bash
grep "Si" data/materials.csv
grep "^Si," data/materials.csv
```

```text
$ grep "Si" data/materials.csv
Si,1.12,2.33,diamond
SiC,2.36,3.21,zincblende
$ grep "^Si," data/materials.csv
Si,1.12,2.33,diamond
```

The first also finds silicon carbide. In the second, `^` ties the pattern to the start of the line and the comma marks the end of the formula.

## Building a pipeline

Which wurtzite material has the smallest band gap? Build the answer one step at a time and look at the output after each step.

```bash
grep wurtzite data/materials.csv | sort -t, -k2,2n
grep wurtzite data/materials.csv | sort -t, -k2,2n | head -n 1
```

```text
$ grep wurtzite data/materials.csv | sort -t, -k2,2n
CdS,2.42,4.82,wurtzite
ZnO,3.30,5.61,wurtzite
GaN,3.40,6.15,wurtzite
AlN,6.20,3.26,wurtzite
$ grep wurtzite data/materials.csv | sort -t, -k2,2n | head -n 1
CdS,2.42,4.82,wurtzite
```

`-t,` sets the comma as separator and `-k2,2n` sorts by column 2 as a number.

How many materials have each structure? Cut out column 4, sort it, and count equal neighbours.

```bash
tail -n +2 data/materials.csv | cut -d, -f4 | sort | uniq -c
```

```text
      3 diamond
      1 perovskite
      2 rocksalt
      1 rutile
      4 wurtzite
      4 zincblende
```

`tail -n +2` means "from line 2 to the end", which removes the header.

## Choose rows with awk

```bash
awk -F, 'NR > 1 && $2 < 1.5 {print $1, $2}' data/materials.csv
```

```text
Si 1.12
Ge 0.66
GaAs 1.42
InP 1.34
```

This prints the formula and band gap of all materials with a gap below 1.5 eV. `NR` is the line number, so `NR > 1` skips the header. `&&` means "and".

## Extracting energies

Now the task you will meet most often in research. Look at one output file.

```bash
cat results/si_5.45.log
```

```text
Synthetic SCF output for teaching
System: Si  Atoms: 8
Lattice parameter: 5.45 Angstrom

SCF cycle  1  E = -43.03954 eV  dE = 3.30e-01
SCF cycle  2  E = -43.31233 eV  dE = 5.74e-02
SCF cycle  3  E = -43.35974 eV  dE = 9.97e-03
SCF cycle  4  E = -43.36797 eV  dE = 1.73e-03
SCF cycle  5  E = -43.36941 eV  dE = 3.01e-04
SCF cycle  6  E = -43.36966 eV  dE = 5.23e-05
SCF cycle  7  E = -43.36970 eV  dE = 9.09e-06

Total energy = -43.36971 eV
Status: CONVERGED
```

First check whether all calculations have converged. This should always come before you use the numbers.

```bash
grep "Status" results/*.log
```

```text
results/si_5.30.log:Status: CONVERGED
results/si_5.35.log:Status: CONVERGED
results/si_5.40.log:Status: CONVERGED
results/si_5.45.log:Status: CONVERGED
results/si_5.50.log:Status: CONVERGED
results/si_5.55.log:Status: CONVERGED
results/si_5.60.log:Status: NOT CONVERGED
```

`si_5.60.log` did not converge, so its energy must not be used. Copy the files into a new directory and delete the bad one there. The originals stay untouched.

```bash
mkdir good
cp results/*.log good
rm good/si_5.60.log
grep -c "Status: CONVERGED" good/*.log
```

```text
$ mkdir good
$ cp results/*.log good
$ rm good/si_5.60.log
$ grep -c "Status: CONVERGED" good/*.log
good/si_5.30.log:1
good/si_5.35.log:1
good/si_5.40.log:1
good/si_5.45.log:1
good/si_5.50.log:1
good/si_5.55.log:1
```

Now get the energies, step by step. First the lines:

```bash
grep "Total energy" good/*.log
```

```text
good/si_5.30.log:Total energy = -43.28507 eV
good/si_5.35.log:Total energy = -43.33144 eV
good/si_5.40.log:Total energy = -43.35900 eV
good/si_5.45.log:Total energy = -43.36971 eV
good/si_5.50.log:Total energy = -43.36553 eV
good/si_5.55.log:Total energy = -43.34841 eV
```

Then only the number, which is the fourth word:

```bash
grep "Total energy" good/*.log | awk '{print $4}'
```

```text
-43.28507
-43.33144
-43.35900
-43.36971
-43.36553
-43.34841
```

The numbers alone are not much use. We also want the lattice parameter in front of each. It is in another line of the file, and `awk` can remember it:

```bash
awk '/Lattice/ {a = $3} /Total energy/ {print a, $4}' good/*.log
```

```text
5.30 -43.28507
5.35 -43.33144
5.40 -43.35900
5.45 -43.36971
5.50 -43.36553
5.55 -43.34841
```

Read this command in two parts:

| Part | In words |
|---|---|
| `/Lattice/ {a = $3}` | In a line with `Lattice`, remember the third word and call it `a` |
| `/Total energy/ {print a, $4}` | In a line with `Total energy`, print `a` and the fourth word |

It looks right, so press the up arrow and save it:

```bash
awk '/Lattice/ {a = $3} /Total energy/ {print a, $4}' good/*.log > energies.txt
```

Sort by energy to find the most stable lattice parameter. The most negative number comes first.

```bash
sort -k2,2n energies.txt | head -n 1
```

```text
5.45 -43.36971
```

Seven files are quick to read by eye. The same commands work for seven thousand.

## Replacing text with sed

Make a comma-separated version of the table for a spreadsheet.

```bash
sed 's/ /,/' energies.txt > energies.csv
head -n 2 energies.csv
```

```text
$ sed 's/ /,/' energies.txt > energies.csv
$ head -n 2 energies.csv
5.30,-43.28507
5.35,-43.33144
```

## Errors have their own stream

```bash
ls data nowhere > list.txt
cat list.txt
ls data nowhere > list.txt 2> errors.txt
cat errors.txt
```

```text
$ ls data nowhere > list.txt
ls: cannot access 'nowhere': No such file or directory
$ cat list.txt
data:
materials.csv
$ ls data nowhere > list.txt 2> errors.txt
$ cat errors.txt
ls: cannot access 'nowhere': No such file or directory
```

In the first command the error message still appeared on the screen, because `>` takes only the normal output. In the second, `2>` sent the error message to its own file.

## Exercises

1. Which material in the table has the highest density? Print only its line.
2. List the formulas of all oxides, that is, formulas that contain the letter O. Why does a plain `grep O` work here, and when would it fail?
3. Print the formula and density of all materials with a density above 5.
4. How many SCF cycles did each calculation need? Use `grep -c`.
5. Write the names of files that did not converge to `failed.txt`.

````{dropdown} Solutions
Exercise 1:

```bash
tail -n +2 data/materials.csv | sort -t, -k3,3nr | head -n 1
```

```text
GaN,3.40,6.15,wurtzite
```

Exercise 2:

```bash
cut -d, -f1 data/materials.csv | grep O
```

```text
ZnO
MgO
TiO2
SrTiO3
```

The pattern would also match other elements that begin with a capital O, such as Os. Cutting out column 1 first avoids matches in other columns.

Exercise 3:

```bash
awk -F, 'NR > 1 && $3 > 5 {print $1, $3}' data/materials.csv
```

```text
Ge 5.32
GaAs 5.32
CdTe 5.85
GaN 6.15
ZnO 5.61
SrTiO3 5.12
```

Exercise 4:

```bash
grep -c "SCF cycle " results/*.log
```

```text
results/si_5.30.log:7
results/si_5.35.log:7
results/si_5.40.log:7
results/si_5.45.log:7
results/si_5.50.log:7
results/si_5.55.log:7
results/si_5.60.log:12
```

The unconverged run stopped at the maximum of 12 cycles. That is why its file is the largest.

Exercise 5:

```bash
grep -l "NOT CONVERGED" results/*.log > failed.txt
cat failed.txt
```

```text
$ grep -l "NOT CONVERGED" results/*.log > failed.txt
$ cat failed.txt
results/si_5.60.log
```
````

## Dive deeper

- [Pipes and Filters (Software Carpentry)](https://swcarpentry.github.io/shell-novice/04-pipefilter.html)
- [regex101](https://regex101.com): test regular expressions with explanations
