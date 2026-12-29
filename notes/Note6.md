# Shell Scripts

```{admonition} In this chapter
:class: tip
Save your commands in a file, and let the computer repeat them for you.
```

## Your first script

A script is a text file with commands. The shell runs them from top to bottom.

```bash
#!/bin/bash
# Show the energy of one calculation
grep "Total energy" results/si_5.45.log
```

| Line | Meaning |
|---|---|
| `#!/bin/bash` | "Run this with bash". Always the first line |
| `# ...` | A comment for people. The computer ignores it |
| the rest | Ordinary commands |

Two ways to run it:

| Command | Needs |
|---|---|
| `bash energy.sh` | nothing |
| `./energy.sh` | `chmod +x energy.sh`, once |

## Variables

Give a value a name, then use it with `$`.

```bash
mat="Si"
echo "Material: $mat"
```

```text
Material: Si
```

| Write | Not | Because |
|---|---|---|
| `a=5` | `a = 5` | No spaces around `=` |
| `"$file"` | `$file` | Without quotes, a name with a space falls apart |
| `"${mat}_new"` | `"$mat_new"` | Braces show where the name ends |
| `"$mat"` | `'$mat'` | Single quotes print `$mat` literally |

Store the output of a command with `$( )`:

```bash
n=$(ls results/*.log | wc -l)
echo "There are $n files"
```

```text
There are 7 files
```

## Make it work for any file

`$1` is the first word you type after the script name.

::::{grid} 1 1 2 2
:gutter: 2

:::{grid-item-card} The script
```bash
#!/bin/bash
grep "Total energy" "$1"
```
:::
:::{grid-item-card} Use it
```bash
bash energy.sh results/si_5.40.log
```

```text
Total energy = -43.35900 eV
```
:::
::::

## Loops: do it for every file

```{figure} figures/n5_loop.png
:width: 100%

The loop takes the next file in each round and runs the same commands.
```

```bash
for f in results/si_5.3*.log
do
    echo "$f"
    tail -n 1 "$f"
done
```

```text
results/si_5.30.log
Status: CONVERGED
results/si_5.35.log
Status: CONVERGED
```

```{admonition} Test a loop first
:class: tip
Put `echo` in front of a dangerous command: `echo rm "$f"`. The loop then only shows what it would do. Remove `echo` when the list looks right.
```

## Decisions: if

```bash
if grep -q "Status: CONVERGED" "$f"
then
    echo "$f is fine"
else
    echo "$f needs attention"
fi
```

Common tests. The spaces inside the brackets are necessary.

| Test | True if |
|---|---|
| `[ -f name ]` | The file exists |
| `[ -d name ]` | The directory exists |
| `[ "$a" = "$b" ]` | Two texts are equal |
| `[ "$n" -gt 5 ]` | n is greater than 5 |

## Stop when something fails

By default a script carries on after an error. This can be dangerous:

::::{grid} 1 1 2 2
:gutter: 2

:::{grid-item-card} Dangerous
```bash
cd old_results
rm *.log
```

If `old_results` does not exist, the files **here** are deleted.
:::
:::{grid-item-card} Safe
```bash
cd old_results && rm *.log
```

`&&` runs the second command only if the first one worked.
:::
::::

Start longer scripts with these two lines. The script then stops at most errors and at variables you forgot to set.

```bash
#!/bin/bash
set -euo pipefail
```

To see what a script is doing, run it with `bash -x script.sh`.

```{admonition} Key idea
:class: important
If you do something three times, write a script. It never forgets a file, and it shows later what you did.
```

## Find the mistake

Everybody makes these mistakes. Read the script and the message, decide what is wrong, then open the answer.

**1.**

```bash
n = 7
echo $n
```

```text
a.sh: line 1: n: command not found
```

:::{dropdown} Answer
The spaces around `=`. The shell takes `n` for a command. Write `n=7`.
:::

**2.**

```bash
for f in results/*.log
    tail -n 1 "$f"
done
```

```text
b.sh: line 2: syntax error near unexpected token `tail'
```

:::{dropdown} Answer
`do` is missing after the first line. The message names line 2, because that is where the shell noticed it. The mistake is often **just before** the line in the message.
:::

**3.**

```bash
f=results/si_5.40.log
if [-f "$f"]
then
    echo "found"
fi
```

```text
c.sh: line 2: [-f: command not found
```

:::{dropdown} Answer
The spaces inside the brackets are missing. Write `[ -f "$f" ]`.
:::

**4.**

```bash
echo "Start
tail -n 1 results/si_5.40.log
```

```text
d.sh: line 1: unexpected EOF while looking for matching `"'
```

:::{dropdown} Answer
The closing quote after `Start` is missing. EOF means "end of file": the shell searched for the quote until the end.
:::

**5.**

```bash
file=results/si_5.40.log
grep "Total energy" "$fille"
```

```text
grep: : No such file or directory
```

:::{dropdown} Answer
A typing error: `fille`. A variable that does not exist is simply empty, so `grep` got an empty name. With `set -u` the script would have told you which variable is wrong.
:::

## Quick check

:::{dropdown} 1. Why does `n = 5` give an error?
Because of the spaces. The shell looks for a command called `n`. Write `n=5`.
:::

:::{dropdown} 2. What do `echo "$HOME"` and `echo '$HOME'` print?
The first prints your home directory. The second prints the text `$HOME`.
:::

::::{dropdown} 3. Write a loop that prints the first line of every `.xyz` file.
```bash
for f in structures/*.xyz
do
    head -n 1 "$f"
done
```
::::

:::{dropdown} 4. How do you check a loop before it deletes anything?
Put `echo` in front of the command.
:::

Next: [Lab 6](../labs/Lab6.md), automate a whole set of calculations.
