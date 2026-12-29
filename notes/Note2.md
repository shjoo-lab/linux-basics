# Working with Files

```{admonition} In this chapter
:class: tip
How to create, read, copy, move and delete files, how to act on many files at once with wildcards, how to edit text in the terminal, how to find and pack files, and how to keep a research folder in order.
```

## Reading files

Much scientific data is plain text: input files, structures, logs and tables. Plain text can be opened by any program on any system, which is why simulation codes use it.

For a short file, `cat` prints everything on the screen. For a long one, `less` shows one page at a time. Move with the arrow keys or the space bar, search with `/word`, and leave with `q`. Often you need only one end of a file. `head` shows the first ten lines and `tail` the last ten, and `-n` changes the number. The result of a simulation is usually at the end of its output, so `tail` is often the first command to try.

The ending of a file name, such as `.txt` or `.log`, is only a hint for people. Linux does not depend on it. The command `file` looks inside a file and reports what it really contains.

## Creating, copying, moving and deleting

`mkdir` makes a directory, and `mkdir -p` makes a whole nested path at once. `touch` makes an empty file, or updates the date of an existing one.

`cp` copies, `mv` moves and `rm` deletes. Renaming is the same as moving to a new name, so there is no separate command for it. To copy or delete a directory with everything in it, add `-r` for recursive.

```{figure} figures/n2_cpmv.png
:width: 80%

The effect of `cp`, `mv` and `rm`. After `cp` both files exist, after `mv` only the new name exists, and after `rm` nothing is left.
```

If the last argument of `cp` or `mv` is an existing directory, the files are put inside it and keep their names. If it is not, it becomes the new name.

```{admonition} There is no recycle bin
:class: warning
`rm` deletes at once and there is no undo. `cp` and `mv` replace an existing file of the same name without asking. Add `-i` to be asked first, as in `rm -i` or `cp -i`, and run `ls` on the same names before you delete them. Never run `rm -r` on a path you have not checked.
```

## Wildcards

Wildcards let one command act on many files. The shell replaces the pattern with the list of matching names before the command starts.

| Pattern | Matches |
|---|---|
| `*` | any number of characters, including none |
| `?` | exactly one character |
| `[abc]` | one character from the list |
| `[0-9]` | one character from the range |

```{admonition} Worked example: what a wildcard matches
:class: note
The directory contains `si_5.30.log`, `si_5.35.log`, `si_5.40.log` and `summary.txt`.
`*.log` matches the first three. `si_5.3?.log` matches `si_5.30.log` and `si_5.35.log`. `s*` matches all four.
```

Because the shell expands the pattern, you can always preview the result: `ls *.log` shows exactly what `rm *.log` would delete. Watch out for stray spaces. `rm *.log` deletes the log files, but `rm * .log` deletes everything in the directory.

## Editing text

On a server you edit files inside the terminal. Two editors are found almost everywhere.

nano is the easier one. Run `nano file.txt`, type your text, press Ctrl + O and Enter to save, and Ctrl + X to leave. The available keys are listed at the bottom of the screen, where `^` means Ctrl.

vim is more powerful, but it needs practice because it has separate modes. It opens in normal mode, where keys are commands. Press `i` to insert text and Esc to return to normal mode. Then type `:wq` to save and leave, or `:q!` to leave without saving. Learn at least this much, because some programs open vim without asking.

```{admonition} Windows line endings
:class: note
Windows ends each line with two invisible characters, and Linux with one. A script edited in Windows Notepad may therefore fail on Linux with a message that contains `^M` or `\r`. Convert it with `dos2unix file`, or edit it on Linux.
```

## Finding files and checking space

`find` searches a directory and everything below it. For example, `find . -name "*.xyz"` lists all files ending in `.xyz` below the current directory. Put the pattern in quotes so that `find`, not the shell, handles the wildcard.

Simulations can fill a disk quickly. `du -sh dir` gives the total size of a directory and `df -h` the free space on each disk. The option `-h` stands for human-readable and prints sizes in K, M or G.

## Packing files

Many small files are easier to store or send as one archive. `tar` packs a directory into a single file, usually compressed with gzip:

```bash
tar -czf results.tar.gz results
tar -tzf results.tar.gz
tar -xzf results.tar.gz
```

The options mean create (`c`), list (`t`) and extract (`x`), with gzip compression (`z`) and a file name (`f`) that must follow directly. List an unknown archive before you extract it.

## Keeping a project in order

A good layout costs a minute and saves hours. Keep raw data, scripts and results in separate directories, and never edit raw data by hand. Give files names that sort well and explain themselves: `2026-03-02_si_relax.log` is better than `new_final2.log`. Dates written as year-month-day sort in the right order. Add a short `README.txt` that says what the folder contains and how the results were made. You will be grateful for it when you write your report.

## Key terms

Plain text, `cat`, `less`, `head`, `tail`, recursive, wildcard, pattern expansion, text editor, archive, compression, line ending, README.

## Check your understanding

1. Which command would you use to see how a simulation ended, and why not `cat`?
2. What is the difference between `cp a.txt backup` when `backup` is an existing directory and when it is not?
3. Which files does `run_0?.log` match: `run_1.log`, `run_01.log`, `run_010.log`?
4. How can you check what `rm *.tmp` will delete before running it?
5. You opened vim by accident. How do you leave without saving?
6. Why should raw data never be edited by hand?

## Further reading

- Software Carpentry, [Working With Files and Directories](https://swcarpentry.github.io/shell-novice/03-create.html).
- G. Wilson et al., [Good enough practices in scientific computing](https://doi.org/10.1371/journal.pcbi.1005510), PLOS Computational Biology 13, e1005510 (2017).
