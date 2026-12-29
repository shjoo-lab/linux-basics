# Shell Scripts

```{admonition} In this chapter
:class: tip
How to save commands in a file and run them again, how to use variables, arguments, loops and conditions, and how to write scripts that fail safely.
```

## From commands to scripts

A shell script is a text file that contains commands. Running it has the same effect as typing them one after another. Scripts are useful in research for two reasons. They save time when a task must be done for many files, and they are an exact record of what you did.

A minimal script looks like this:

```bash
#!/bin/bash
# Count the atoms in a structure file
head -n 1 structures/Si.xyz
```

The first line is called the shebang. It tells the system which program should read the script. Other lines that start with `#` are comments for human readers.

There are two ways to run it. `bash count.sh` always works. `./count.sh` needs execute permission, which you give once with `chmod +x count.sh`.

## Variables and quotes

A variable is set with `name=value` and used with `$name`. There must be no spaces around the equals sign, because `a = 5` would be read as a command called `a`.

Use braces when a name is followed directly by other text: `${name}_new.txt`. Without them the shell would look for a variable called `name_new`.

Quotes matter. In double quotes, variables are replaced by their values. In single quotes, everything is taken literally.

```{admonition} Worked example: three kinds of quoting
:class: note
After `mat="Si bulk"`, the command `echo "$mat"` prints `Si bulk`, and `echo '$mat'` prints `$mat`. Without quotes, `rm $mat` would try to delete two files, `Si` and `bulk`, while `rm "$mat"` deletes the single file `Si bulk`.
```

The habit to learn is simple: always put variables in double quotes.

The output of a command can be stored with `$( )`, as in `n=$(ls results/*.log | wc -l)`. Whole-number arithmetic is written `$(( ))`, as in `$((n + 1))`. The shell cannot calculate with decimals; use `awk` or Python for that.

## Arguments

A script becomes more useful if it does not contain fixed file names. Words typed after the script name are available inside it as `$1`, `$2` and so on. `$#` is their number, and `"$@"` stands for all of them.

If the script `energy.sh` contains `grep "Total energy" "$1"`, then `./energy.sh results/si_5.40.log` prints the energy from that file, and the same script works for every other file.

## Loops

A loop repeats commands for each item in a list. This is where scripts save the most time.

```bash
for f in results/*.log
do
    echo "Processing $f"
    tail -n 1 "$f"
done
```

The variable `f` takes each matching file name in turn. The list can also be written out, as in `for a in 5.30 5.40 5.50`.

A useful trick is to test a loop by putting `echo` in front of the command. The loop then prints what it would do without doing it. Remove the `echo` when the list looks right.

## Conditions

An `if` statement runs commands only when a test succeeds:

```bash
if grep -q "Status: CONVERGED" "$f"
then
    echo "$f is finished"
else
    echo "$f needs attention"
fi
```

The test is itself a command. Every command returns an exit status, which is 0 for success and another number for failure, and `if` checks this number. The option `-q` keeps `grep` quiet, because only its exit status is needed here.

Tests on files and values are written in square brackets, with spaces inside them:

| Test | True if |
|---|---|
| `[ -f name ]` | the file exists |
| `[ -d name ]` | the directory exists |
| `[ "$a" = "$b" ]` | two texts are equal |
| `[ "$n" -gt 5 ]` | the whole number n is greater than 5 (also `-lt`, `-eq`, `-ne`) |

Two short forms are common. `cmd1 && cmd2` runs the second command only if the first succeeded, and `cmd1 || cmd2` only if it failed. For example, `cd results && rm *.tmp` deletes nothing if the directory does not exist.

## Failing safely

By default, a script carries on after an error. This can be dangerous: if `cd` fails, the commands that follow run in the wrong directory. Start your scripts with

```bash
#!/bin/bash
set -euo pipefail
```

With `-e` the script stops at the first command that fails, with `-u` it stops when a variable has not been set, and `pipefail` makes a pipeline fail if any part of it fails. There are exceptions, for example commands tested by `if`, so this line is a safety net and not a guarantee.

```{admonition} An empty variable can be destructive
:class: warning
If `dir` is not set, `rm -r "$dir"/*` becomes `rm -r /*`, which tries to delete the whole system. `set -u` stops the script before this happens. Test any script that deletes files with `echo` first.
```

To see what a script does, run it with `bash -x script.sh`. Each command is printed before it runs. The free tool ShellCheck finds many typical mistakes automatically.

## Good habits

Write a comment at the top that says what the script does and how to use it. Do not change the original data; write results to a new directory. Test on one or two files before running on all of them. If a script grows beyond about fifty lines or needs decimal arithmetic, change to Python.

```{admonition} Key idea
:class: important
If you do something three times, write a script. It is faster, it does not forget a file, and it documents your work.
```

## Key terms

Shell script, shebang, comment, variable, quoting, command substitution, argument, loop, condition, exit status, `set -euo pipefail`, debugging.

## Check your understanding

1. Why does `n = 5` give an error?
2. What do `echo "$HOME"` and `echo '$HOME'` print?
3. Write a loop that prints the first line of every `.xyz` file.
4. What does an exit status of 0 mean?
5. Why is `cd data && rm *.tmp` safer than writing the two commands on separate lines?
6. How can you check what a loop will do before it changes any files?

## Further reading

- Software Carpentry, [Loops](https://swcarpentry.github.io/shell-novice/05-loop.html) and [Shell Scripts](https://swcarpentry.github.io/shell-novice/06-script.html).
- [ShellCheck](https://www.shellcheck.net), an automatic checker for shell scripts.
