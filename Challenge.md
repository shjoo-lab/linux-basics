# Stage 1 Challenge

A colleague has left you three days of calculations in a mess. Clean up, find the result, and repair what is broken.

Nobody tells you which commands to use. That is the point: if you can do this, you can use Linux.

## Get the files

```bash
cd ~
curl -LO https://github.com/shjoo-lab/linux-basics/raw/main/linux-challenge.tar.gz
tar -xzf linux-challenge.tar.gz
cd linux-challenge
```

Look around first. There is a `README.txt`.

## Check your work

Run this as often as you like. It tells you what is done and what is wrong, and it never changes your files.

```bash
bash check.sh
```

## The tasks

All paths start from `linux-challenge`.

| | Task | Result |
|---|---|---|
| 1 | Copy all `.log` files from the three days into one directory. Leave the `.tmp` files behind | `work/logs` with 16 files |
| 2 | Some calculations did not converge. Write the names of these files into a list, one per line | `work/failed.txt` |
| 3 | Make a table of the **converged** calculations: lattice parameter, a space, energy. Lowest energy first | `work/energies.txt` with 14 lines |
| 4 | Make sure that nobody, not even you, can change the `.log` files in `raw` by accident | You can still read them |
| 5 | `scripts/broken.sh` should count the converged calculations, but it has several mistakes. Repair it | It prints `Converged: 14` |
| 6 | Write a script that prints the number of SCF cycles of any output file you give it | `./scripts/cycles.sh raw/monday/mgo_4.08.log` prints a number |
| 7 | Run `fit.py`. It reads your table and needs NumPy. Save what it prints | `work/result.txt` |
| 8 | Pack the directory `work` into one file | `work.tar.gz` |

## If you get stuck

First read the message on the screen, then [I Am Stuck](Stuck.md). If that does not help, go back to the right lecture:

| Task | Lecture |
|---|---|
| 1, 8 | [3. Working with Files](notes/Note3.md) |
| 2, 3 | [4. Text and Pipes](notes/Note4.md) and Lab 4 |
| 4 | [5. Permissions & Processes](notes/Note5.md) |
| 5, 6 | [6. Shell Scripts](notes/Note6.md) |
| 7 | [7. Python Environments](notes/Note7.md) |

Want to start again? Run the `tar` command from above. If it complains about permission, run `chmod -R u+w linux-challenge` first.

## Solutions

There are many correct ways. If the checker says `OK`, yours is one of them.

::::{dropdown} Open only after you have tried
**Task 1**

```bash
mkdir -p work/logs
cp raw/*/*.log work/logs
```

**Task 2**

```bash
grep -l "NOT CONVERGED" work/logs/*.log > work/failed.txt
```

**Task 3.** Make a second directory without the failed files, as in Lab 4.

```bash
mkdir work/good
cp work/logs/*.log work/good
rm work/good/mgo_4.10.log work/good/mgo_4.32.log
awk '/Lattice/ {a = $3} /Total energy/ {print a, $4}' work/good/*.log | sort -k2,2n > work/energies.txt
```

**Task 4**

```bash
chmod a-w raw/*/*.log
```

**Task 5.** Four mistakes:

- `count = 0` must be `count=0`, without spaces.
- `then` is missing after the `if` line.
- `work/log` must be `work/logs`.
- `$cout` must be `$count`.

**Task 6**

```bash
#!/bin/bash
# Count the SCF cycles in one output file
grep -c "SCF cycle " "$1"
```

Save it as `scripts/cycles.sh` and run `chmod u+x scripts/cycles.sh`.

**Task 7**

```bash
conda activate materials
python fit.py > work/result.txt
```

**Task 8**

```bash
tar -czf work.tar.gz work
```
::::

## Done?

You are ready for [Stage 2](notes/Note8.md). Tell your instructor that you have finished, and ask for an account on the cluster.
