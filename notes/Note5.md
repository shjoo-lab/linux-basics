# Permissions & Processes

```{admonition} In this chapter
:class: tip
Fix "Permission denied", stop a program that runs wild, and find out why a command is "not found".
```

## Who may do what?

Every file and directory has permissions. They answer two questions: **who**, and **what**.

::::{grid} 1 1 2 2
:gutter: 2

:::{grid-item-card} Who?
| | |
|---|---|
| `u` | The owner (**u**ser), normally the person who made the file |
| `g` | The **g**roup, for example your lab |
| `o` | **O**thers, everybody else |
| `a` | **A**ll three together |
:::
:::{grid-item-card} What?
| | |
|---|---|
| `r` | **R**ead |
| `w` | **W**rite |
| `x` | E**x**ecute |
| `-` | Not allowed |
:::
::::

For directories the meaning is a little different:

| | File | Directory |
|---|---|---|
| `r` | See the contents | List the names |
| `w` | Change it | Create and delete files in it |
| `x` | Run it as a program | Enter it |

## See the permissions

`ls -l` shows them at the start of each line. Read them in groups of three.

```{figure} figures/n4_permissions.png
:width: 100%

The owner may do everything, the group may read and run it, and others may do nothing.
```

## Change permissions

There are two ways to say what you want. Both do the same.

::::{tab-set}
:::{tab-item} With letters
**who**, then `+`, `-` or `=`, then **what**:

| Command | In words |
|---|---|
| `chmod u+x script.sh` | Let the owner run it |
| `chmod go-w notes.txt` | Group and others may no longer change it |
| `chmod a=rx program` | Everybody may read and run it, and nothing else |
| `chmod -R u+w project` | Do it for a directory and everything in it |

`+` adds, `-` takes away, and `=` sets exactly this.
:::
:::{tab-item} With numbers
Read counts 4, write 2 and execute 1. Add them up for owner, group and others.

| Command | Means | Good for |
|---|---|---|
| `chmod 755 script.sh` | `rwxr-xr-x` | Programs that everybody may use |
| `chmod 644 notes.txt` | `rw-r--r--` | Ordinary files |
| `chmod 700 private.sh` | `rwx------` | Programs only for you |
| `chmod 600 id_ed25519` | `rw-------` | Private files, such as SSH keys |
:::
::::

```{admonition} The one you need most
:class: tip
`chmod u+x script.sh` makes your script runnable.
```

### Try it

Click the boxes and compare the two ways:

```{raw} html
<div class="permission-calculator"></div>
<noscript>This part needs JavaScript.</noscript>
```

```{admonition} Two bad habits
:class: warning
`chmod 777` lets everybody change your file. `sudo` runs a command as administrator, with no protection at all. Do not use either just to make an error disappear.
```

## Programs that are running

A running program is called a process. Each has a number, the PID.

| Task | Command |
|---|---|
| What is running? | `top` (`q` to leave) |
| List my processes | `ps -u $USER` |
| Stop the program in front of me | Ctrl + C |
| Stop another one | `kill PID` |
| Stop one that does not react | `kill -9 PID` (last resort) |
| Run in the background | `command &` |

On a shared computer, look at `top` before you start something big.

## Why is my command "not found"?

When you type a command, the shell looks for it in a list of directories. The list is called `PATH`.

```bash
echo $PATH
```

```text
/usr/local/bin:/usr/bin:/bin
```

The shell searches from left to right and takes the first match. If the program is in none of these directories, you get `command not found`, even if it is installed.

| Situation | Solution |
|---|---|
| Which program am I using? | `which python3` |
| My script is in this directory | Run it as `./run.sh` |
| My programs are in `~/bin` | `export PATH="$HOME/bin:$PATH"` |

```{admonition} Do not forget :$PATH
:class: warning
`export PATH="$HOME/bin"` replaces the whole list. After that even `ls` is not found. Open a new terminal to recover.
```

## Variables

`PATH` is a variable: a name with a value. `$` means "the value of".

```bash
echo $HOME
```

```text
/home/student
```

`export` also passes the variable on to the programs you start. Many simulation codes use this:

```bash
export OMP_NUM_THREADS=4
```

## Keep your settings

Settings are lost when you close the terminal. To keep them, write them into the file `~/.bashrc`, which bash reads every time it starts.

```bash
alias ll='ls -lh'
export PATH="$HOME/bin:$PATH"
```

An alias is a short name for a longer command. After editing the file, run `source ~/.bashrc`.

## Quick check

:::{dropdown} 1. `./run.sh` says "Permission denied". What now?
The script is not executable. Run `chmod u+x run.sh`.
:::

:::{dropdown} 2. What does `rwxr-x---` mean as a number?
`750`. Owner 4+2+1 = 7, group 4+1 = 5, others 0.
:::

:::{dropdown} 3. Only you should be able to read `notes.txt`. Which command?
`chmod 600 notes.txt`, or with letters `chmod go= notes.txt`, which leaves nothing for group and others.
:::

:::{dropdown} 4. A program does not stop. What do you try, and in which order?
Ctrl + C, then `kill PID`, and only then `kill -9 PID`.
:::

:::{dropdown} 5. You installed a program, but the shell says "command not found". What do you check?
Whether its directory is in `PATH`.
:::

For more messages, see [I Am Stuck](../Stuck.md).

Next: [Lab 5](../labs/Lab5.md), make your own command.
