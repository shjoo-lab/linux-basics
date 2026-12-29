# Text and Pipes

```{admonition} In this chapter
:class: tip
How to send output to a file, how to join small commands with pipes, and how to search, sort and reshape text so that a few words of typing replace an hour of copying numbers by hand.
```

## Small tools that work together

Unix follows a simple design: each program does one job well, reads text and writes text. Because they share this common format, programs can be joined in ways their authors never planned. Learning ten small tools and one way to join them gives you hundreds of useful combinations.

## Three streams

Every command has three channels. Standard input is where it reads, standard output is where it writes results, and standard error is where it writes error messages. Normally both outputs appear on the screen, which hides the fact that they are separate.

Redirection sends a stream to a file instead:

| Syntax | Effect |
|---|---|
| `cmd > file` | write output to a file, replacing its contents |
| `cmd >> file` | add output to the end of a file |
| `cmd 2> file` | write error messages to a file |
| `cmd > file 2>&1` | write both to the same file |
| `cmd < file` | read input from a file |

```{admonition} The file is emptied first
:class: warning
`>` empties the target before the command even starts. `sort data.txt > data.txt` therefore destroys the data. Always write to a new file.
```

## Pipes

The pipe, `|`, sends the output of one command directly into the next. No temporary file is needed.

```{figure} figures/n3_pipe.png
:width: 100%

A pipeline that finds the wurtzite material with the smallest band gap. Each step passes a smaller or better ordered piece of text to the next.
```

Build a pipeline step by step. Run the first command, look at the output, add the next one, and look again. When the result is right, redirect it to a file.

## Searching with grep

`grep` prints the lines that contain a pattern. It is probably the command you will use most with simulation output.

| Option | Effect |
|---|---|
| `-i` | ignore upper and lower case |
| `-v` | print the lines that do not match |
| `-c` | count matching lines |
| `-n` | show line numbers |
| `-l` | show only the names of matching files |
| `-h` | leave out the file names |
| `-r` | search all files in a directory |
| `-A 3`, `-B 3` | also show 3 lines after or before |

The pattern can be more than a word. In a regular expression some characters have a special meaning: `^` is the start of a line, `$` is the end, `.` is any single character, and `[0-9]` is any digit. So `grep "^Si"` finds only lines that begin with Si. Put patterns in quotes so that the shell leaves them alone.

```{admonition} Two pattern languages
:class: note
Wildcards and regular expressions look similar but are different. In a wildcard, `*` alone means "anything". In a regular expression, `*` means "the previous character, repeated any number of times", and "anything" is written `.*`. The shell uses wildcards for file names; `grep`, `sed` and `awk` use regular expressions for text.
```

## Counting and sorting

`wc -l` counts lines. `sort` orders them alphabetically, or by value with `-n`, and `-r` reverses the order. For tables, `-t` sets the separator and `-k` selects the column, so `sort -t, -k2,2n` sorts a comma-separated file by the number in column 2.

`uniq` removes repeated lines, but only when they are next to each other. It is therefore nearly always used after `sort`. With `-c` it also counts them, and `sort | uniq -c` becomes a simple histogram.

## Columns with cut and awk

`cut` picks columns out of a table with a single-character separator: `cut -d, -f1,3` keeps columns 1 and 3 of a CSV file.

Simulation output is usually aligned with a varying number of spaces, and there `awk` is the better choice. It splits every line into fields at white space and names them `$1`, `$2` and so on. `$NF` is the last field and `$0` the whole line. The basic form is

```text
awk 'condition {action}' file
```

The action is carried out on every line for which the condition is true, and if there is no condition it is carried out on all lines. The option `-F,` sets the separator to a comma.

```{admonition} Worked example: extracting an energy
:class: note
A log file contains the line `Total energy = -43.36971 eV`. Split at the spaces, `$1` is `Total`, `$2` is `energy`, `$3` is `=`, `$4` is the number and `$5` the unit. So `awk '/Total energy/ {print $4}' file.log` prints only `-43.36971`.
```

awk can also calculate. `awk -F, 'NR > 1 {sum += $2} END {print sum/(NR-1)}'` averages column 2 of a table with one header line. `NR` is the number of the current line, so `NR > 1` skips the header, and the `END` action runs after the last line.

## Replacing text with sed

`sed 's/old/new/'` replaces the first match on each line, and a final `g` replaces every match. By default `sed` prints the changed text and leaves the file as it is, so you can check the result before saving it to a new file. This is a convenient way to make many input files from one template.

```{admonition} Key idea
:class: important
Never copy numbers from output files by hand. A pipeline is faster, makes no typing errors, and can be run again when the data change.
```

## When to stop

Command-line tools are best for quick questions about text. If a pipeline becomes longer than a line or two, or you need plots, fits or tables with several data types, write a short Python script instead. The two work well together: use the shell to collect the numbers into one clean file and Python to analyse them.

## Key terms

Standard input, standard output, standard error, redirection, pipe, pipeline, `grep`, regular expression, `sort`, `uniq`, `cut`, field, `awk`, `sed`.

## Check your understanding

1. What is the difference between `>` and `>>`?
2. Why does `sort names.txt > names.txt` lose the data?
3. Write a command that counts how many files in `results` contain the word `CONVERGED`. Which other files might it match by accident?
4. Why is `sort` normally used before `uniq`?
5. What does `awk '{print $NF}' file` print?
6. Explain in words what `grep -v "^#" input.txt | wc -l` does.

## Further reading

- Software Carpentry, [Pipes and Filters](https://swcarpentry.github.io/shell-novice/04-pipefilter.html) and [Finding Things](https://swcarpentry.github.io/shell-novice/07-find.html).
- [The GNU Awk User's Guide](https://www.gnu.org/software/gawk/manual/).
