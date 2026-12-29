# Working with Files

```{admonition} In this chapter
:class: tip
Read, copy, move and delete files, and do it for a hundred files at once.
```

## Look inside a file

| You want to see | Command |
|---|---|
| Everything (short files) | `cat file` |
| The beginning | `head -n 5 file` |
| The end | `tail -n 5 file` |
| A long file, page by page | `less file` (`q` to leave) |

The result of a simulation is usually at the end, so start with `tail`:

```bash
tail -n 2 results/si_5.40.log
```

```text
Total energy = -43.35900 eV
Status: CONVERGED
```

## Copy, move, delete

```{figure} figures/n2_cpmv.png
:width: 80%

`cp` leaves two files, `mv` leaves one, `rm` leaves none.
```

| Task | Command |
|---|---|
| Make a directory | `mkdir project` |
| Copy a file into it | `cp Si.xyz project` |
| Copy a whole directory | `cp -r structures backup` |
| Rename a file | `mv old.txt new.txt` |
| Move a file | `mv new.txt project` |
| Delete a file | `rm new.txt` |
| Delete a whole directory | `rm -r project` |

```{admonition} There is no recycle bin
:class: warning
`rm` deletes at once and for ever. `cp` and `mv` replace an existing file without asking. Add `-i` to be asked first, for example `rm -i file`.
```

## Many files at once: wildcards

A wildcard is a pattern. The shell replaces it with all names that fit.

| Pattern | Means | Example | Matches |
|---|---|---|---|
| `*` | anything | `*.log` | every log file |
| `?` | exactly one character | `si_5.?5.log` | `si_5.35.log`, `si_5.45.log`, `si_5.55.log` |
| `[ ]` | one character from a list | `[MN]*.xyz` | `MgO.xyz`, `NaCl.xyz` |

Always look first, then delete:

::::{grid} 1 1 2 2
:gutter: 2

:::{grid-item-card} 1. Look
```bash
ls *.log
```
:::
:::{grid-item-card} 2. Then delete
```bash
rm *.log
```
:::
::::

```{admonition} One space can cost you everything
:class: warning
`rm *.log` deletes the log files. `rm * .log`, with a space, deletes **all** files in the directory.
```

## Try it here

```{raw} html
<div class="practice-terminal" data-set="files"></div>
<noscript>This exercise needs JavaScript. You can do the same steps in Lab 2.</noscript>
```

Made a mess? Type `reset` and everything is back. A real computer has no such command.

## Edit a file

::::{tab-set}
:::{tab-item} nano (start here)
```bash
nano notes.txt
```

| Key | What it does |
|---|---|
| Ctrl + O, Enter | Save |
| Ctrl + X | Leave |

The keys are shown at the bottom of the screen, where `^` means Ctrl.
:::
:::{tab-item} vim (know how to escape)
```bash
vim notes.txt
```

| Key | What it does |
|---|---|
| `i` | Start typing |
| Esc | Stop typing |
| `:wq` Enter | Save and leave |
| `:q!` Enter | Leave without saving |

Vim is on nearly every server, and some programs open it without asking.
:::
::::

## Find, measure, pack

| Task | Command |
|---|---|
| Find files by name | `find . -name "*.xyz"` |
| How big is this directory? | `du -sh results` |
| How full is the disk? | `df -h` |
| Pack a directory | `tar -czf results.tar.gz results` |
| Unpack it | `tar -xzf results.tar.gz` |

## Good names save time later

| Instead of | Write | Why |
|---|---|---|
| `my data.txt` | `my_data.txt` | Spaces split a name in two |
| `new_final2.log` | `2026-03-02_si_relax.log` | Tells you what and when, and sorts by date |
| everything in one folder | `input/`, `output/`, `scripts/` | You will find it again |

Keep raw data unchanged and work on copies.

## Quick check

:::{dropdown} 1. A calculation has finished. How do you see quickly whether it worked?
`tail` on the output file. The final result and status are at the end.
:::

:::{dropdown} 2. How do you rename a file?
With `mv`. Renaming is moving to a new name.
:::

:::{dropdown} 3. Which of these does `run_0?.log` match: `run_1.log`, `run_01.log`, `run_010.log`?
Only `run_01.log`. The `?` stands for exactly one character.
:::

:::{dropdown} 4. What do you do before `rm *.tmp`?
`ls *.tmp`, to see exactly which files will go.
:::

:::{dropdown} 5. You are stuck in vim. How do you get out?
Press Esc, type `:q!` and press Enter.
:::

Next: [Lab 2](../labs/Lab2.md), organise a small project.
