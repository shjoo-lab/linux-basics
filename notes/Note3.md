# Working with Files

```{admonition} In this chapter
:class: tip
Create, read, copy, move and delete files, and do it for a hundred files at once.
```

Six short names do most of the work:

| Command | Short for | What it does |
|---|---|---|
| `mkdir` | **m**a**k**e **dir**ectory | Makes a directory |
| `rmdir` | **r**e**m**ove **dir**ectory | Deletes an empty directory |
| `touch` | touch a file | Makes an empty file |
| `cp` | **c**o**p**y | Copies |
| `mv` | **m**o**v**e | Moves or renames |
| `rm` | **r**e**m**ove | Deletes |

## Make directories

| Task | Command |
|---|---|
| Make one | `mkdir project` |
| Make several | `mkdir input output scripts` |
| Make one inside another, all at once | `mkdir -p project/2026/silicon` |

Why `-p`? Without it, the directory above must already exist:

::::{grid} 1 1 2 2
:gutter: 2

:::{grid-item-card} Without -p
```bash
mkdir a/b/c
```

```text
mkdir: cannot create directory
'a/b/c': No such file
or directory
```
:::
:::{grid-item-card} With -p
```bash
mkdir -p a/b/c
```

No message: `a`, `a/b` and `a/b/c` were made.
:::
::::

## Make a file

| You want | Command |
|---|---|
| An empty file | `touch notes.txt` |
| Several empty files | `touch a.txt b.txt c.txt` |
| A file with one line in it | `echo "Hello, Linux!" > notes.txt` |
| Add a line at the end | `echo "Second line" >> notes.txt` |
| A longer text | Open an editor: `vi notes.txt` (see below) |

```bash
echo "Hello, Linux!" > notes.txt
echo "Second line" >> notes.txt
cat notes.txt
```

```text
Hello, Linux!
Second line
```

```{admonition} One arrow or two?
:class: warning
`>` starts a new file. If the file already exists, **its old contents are lost**. `>>` adds to the end.
```

## Look inside a file

| You want to see | Command |
|---|---|
| Everything (short files) | `cat file` |
| The first 10 lines, or the first 5 | `head file`, `head -n 5 file` |
| The last 10 lines, or the last 5 | `tail file`, `tail -n 5 file` |
| A long file, page by page | `less file` (arrow keys to move, `q` to leave) |
| What kind of file it is | `file data.txt` |

The result of a simulation is usually at the end, so start with `tail`:

```bash
tail -n 2 results/si_5.40.log
```

```text
Total energy = -43.35900 eV
Status: CONVERGED
```

## Copy and move

```{figure} figures/n2_cpmv.png
:width: 100%

`cp` leaves two files, `mv` leaves one, `rm` leaves none.
```

Both work in the same way: first **what**, then **where to**.

| Task | Copy | Move |
|---|---|---|
| To a new name | `cp a.txt b.txt` | `mv a.txt b.txt` (this is renaming) |
| Into a directory | `cp a.txt backup/` | `mv a.txt backup/` |
| Several files into a directory | `cp a.txt b.txt backup/` | `mv a.txt b.txt backup/` |
| A whole directory | `cp -r project project_copy` | `mv project old_project` |

```{admonition} Write the / after a directory
:class: tip
`cp a.txt backup/` gives an error if `backup` does not exist. Without the `/`, you would get a **file** called `backup` instead.
```

If a file with the new name already exists, it is replaced without a question. Add `-i` to be asked first.

## Delete

| Task | Command |
|---|---|
| Delete a file | `rm old.txt` |
| Delete several files | `rm a.txt b.txt c.txt` |
| Be asked before each one | `rm -i old.txt` |
| Delete an **empty** directory | `rmdir empty_folder` |
| Delete a directory **with everything in it** | `rm -r old_folder` |

`rmdir` is the safe choice: it refuses if something is still inside.

```{admonition} There is no recycle bin
:class: warning
What `rm` deletes is gone at once and for ever.

You will see `rm -rf` on the internet. The `-f` (force) switches off all questions and error messages. Do not use it as a habit, and check the path twice when you do.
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
<noscript>This exercise needs JavaScript. You can do the same steps in Lab 3.</noscript>
```

Made a mess? Type `reset` and everything is back. A real computer has no such command.

## Edit a file with vi

`vi` is a text editor inside the terminal. You find it on nearly every Linux computer, so it is worth learning.

It feels strange at first for one reason: the same keys do different things in two modes.

```{figure} figures/n3_vi.png
:width: 100%

`i` lets you type. `Esc` brings you back. Everything else is done in normal mode.
```

### Five steps are enough

| Step | You type |
|---|---|
| 1. Open the file. It is made if it does not exist | `vi notes.txt` |
| 2. Go to insert mode. `-- INSERT --` appears at the bottom | `i` |
| 3. Write your text. Move with the arrow keys | |
| 4. Go back to normal mode | Esc |
| 5. Save and leave | `:wq` and Enter |

```{admonition} Lost? Press Esc
:class: important
Esc always brings you to normal mode, and pressing it twice does no harm. From there, `:q!` and Enter leaves without saving.
```

### Practise vi here

```{raw} html
<div class="practice-terminal" data-set="vi"></div>
<noscript>This exercise needs JavaScript. You can do the same steps in Lab 3.</noscript>
```

You need a real keyboard for this one; it does not work well on a phone.

### Useful in normal mode

| Key | What it does |
|---|---|
| `o` | Start a new line below and type there |
| `x` | Delete one character |
| `dd` | Delete the whole line |
| `yy`, then `p` | Copy the line, then paste it below |
| `u` | Undo |
| `gg`, `G` | Go to the first line, the last line |
| `/word` and Enter | Search. `n` goes to the next match |
| `:12` and Enter | Go to line 12. Handy when an error message names a line |
| `:w` and Enter | Save without leaving |

:::{dropdown} How do I paste a long text into vi?
Press `i` **first**, then paste. Without `i`, vi takes your text for commands and does strange things. If that happens, press Esc and leave with `:q!`.

If the pasted lines move further and further to the right, undo with Esc and `u`, type `:set paste` and Enter, then press `i` and paste again.
:::

:::{dropdown} vi or vim?
Vim is an improved vi. On most computers `vi` opens Vim or a small version of it. If the arrow keys produce letters in insert mode, install the full version: `sudo apt install vim` on Ubuntu, `sudo dnf install vim` on Rocky Linux.
:::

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

:::{dropdown} 3. `mkdir data/2026/january` fails, but `mkdir data` works. Why?
`data/2026` does not exist yet. Use `mkdir -p data/2026/january`.
:::

:::{dropdown} 4. You want to add a line to a file. `>` or `>>`?
`>>`. A single `>` would delete what is already in the file.
:::

:::{dropdown} 5. Which of these does `run_0?.log` match: `run_1.log`, `run_01.log`, `run_010.log`?
Only `run_01.log`. The `?` stands for exactly one character.
:::

:::{dropdown} 6. What do you do before `rm *.tmp`?
`ls *.tmp`, to see exactly which files will go.
:::

:::{dropdown} 7. You are stuck in vi. How do you get out?
Press Esc, type `:q!` and press Enter.
:::

:::{dropdown} 8. You opened a file with `vi`, typed "hello", and strange things happened. Why?
You were in normal mode, where letters are commands. Press Esc, then `u` until everything is undone, or leave with `:q!`. Press `i` before you type.
:::

Next: [Lab 3](../labs/Lab3.md), organise a small project.
