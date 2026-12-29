# Text and Pipes

```{admonition} In this chapter
:class: tip
Find the one number you need in a hundred output files, without opening any of them.
```

## The idea: small tools in a row

Each command does one small job. The pipe `|` hands the result to the next one.

```{figure} figures/n3_pipe.png
:width: 100%

Which wurtzite material has the smallest band gap? Three small tools find it.
```

```bash
grep wurtzite data/materials.csv | sort -t, -k2,2n | head -n 1
```

```text
CdS,2.42,4.82,wurtzite
```

Build such a line step by step: run the first command, look, add the next one, look again.

## grep: find lines

```bash
grep "Total energy" results/si_5.45.log
```

```text
Total energy = -43.36971 eV
```

| Option | What it does |
|---|---|
| `-i` | Ignore upper and lower case |
| `-v` | Show lines that do **not** match |
| `-c` | Count the lines |
| `-l` | Show only the file names |
| `-r` | Search a whole directory |

Two signs make a search more exact: `^` is the start of a line and `$` is the end. `grep "^Si,"` finds silicon but not SiC.

## A toolbox

::::{tab-set}
:::{tab-item} wc
Count lines.

```bash
wc -l data/materials.csv
```

```text
16 data/materials.csv
```
:::
:::{tab-item} sort
Put lines in order. `-n` sorts as numbers, `-r` reverses.

```bash
sort -t, -k2,2n data/materials.csv
```

`-t,` means the columns are separated by commas, and `-k2,2n` means sort by column 2 as a number.
:::
:::{tab-item} cut
Take a column out of a table.

```bash
cut -d, -f1 data/materials.csv | head -n 3
```

```text
formula
Si
Ge
```
:::
:::{tab-item} uniq
Count equal lines. It compares only neighbours, so sort first.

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
:::
:::{tab-item} awk
Take columns separated by any number of spaces. `$4` is the fourth word.

```bash
awk '/Total energy/ {print $4}' results/si_5.45.log
```

```text
-43.36971
```
:::
:::{tab-item} sed
Replace text.

```bash
sed 's/Si/Ge/' file.txt
```

The result appears on the screen; the file itself does not change.
:::
::::

## Save the result

You know `>` and `>>` from [Lecture 3](Note3.md). They work with every command, not only with `echo`.

```{figure} figures/n3_streams.png
:width: 100%

A command has two outputs. `>` sends the normal one to a file, and `2>` the error messages.
```

| Write | Effect |
|---|---|
| `cmd > file` | Save to a file. **Old contents are lost** |
| `cmd >> file` | Add to the end of a file |
| `cmd 2> file` | Save only the error messages |

```{admonition} Never write to the file you are reading
:class: warning
`sort data.txt > data.txt` leaves you with an empty file. Use a new name.
```

## Try it here

Seven tasks, from a simple search to a full pipeline.

```{raw} html
<div class="practice-terminal" data-set="text"></div>
<noscript>This exercise needs JavaScript. You can do the same steps in Lab 4.</noscript>
```

:::{dropdown} Need a hint?
1. `grep word file`
2. Add `-c`
3. A wildcard gives you all log files: `results/*.log`
4. `grep -l` prints file names. Look for `NOT CONVERGED`, in quotes
5. `sort -t, -k2,2n file`
6. Join the first and the fifth answer with `|`, then `| head -n 1`
7. Press the up arrow and add `> answer.txt`
:::

## Do not mix them up

| | Wildcard | Pattern for `grep` |
|---|---|---|
| Works on | file names | text inside files |
| "Anything" is | `*` | `.*` |
| Example | `ls si*.log` | `grep "si.*log" list.txt` |

```{admonition} Key idea
:class: important
Never copy numbers from output files by hand. A pipeline is faster, makes no typing errors, and can be run again tomorrow.
```

## Quick check

:::{dropdown} 1. What is the difference between `>` and `>>`?
`>` replaces the contents of the file. `>>` adds to the end.
:::

:::{dropdown} 2. `grep CONVERGED results/*.log` also shows the failed run. Why?
Its line says `NOT CONVERGED`, which contains the word too. Search for `"Status: CONVERGED"` instead.
:::

:::{dropdown} 3. Why do we write `sort | uniq -c` and not only `uniq -c`?
`uniq` compares only neighbouring lines. Sorting brings equal lines together.
:::

:::{dropdown} 4. What does `grep -v "^#" input.txt | wc -l` tell you?
How many lines do not start with `#`, for example the lines of an input file that are not comments.
:::

Next: [Lab 4](../labs/Lab4.md), collect energies from real-looking output files.
