# I Am Stuck

Getting stuck is normal. Nothing you did is likely to have damaged your computer.

## The screen looks strange

| What you see | What happened | What to do |
|---|---|---|
| A line that starts with `>` | The command is not finished. Often a closing quote `"` is missing | Ctrl + C, then type it again |
| No prompt at all | A command is still running, or it waits for input | Wait, or press Ctrl + C |
| `(END)` or `:` at the bottom | You are in `less` or a manual page | `q` |
| Many lines with `~` on the left | You are in vi | Esc, then type `:q!` and press Enter |
| Letters do strange things in vi | You are in normal mode | Esc, then `u` to undo. Press `i` before you type |
| `recording @...` at the bottom of vi | You pressed `q` by accident | Press `q` again |
| `Found a swap file ...` | vi was closed without saving, or the file is open in another window | Close the other window, or press `q` and ask |
| `^G Help  ^X Exit` at the bottom | Another editor, nano, was opened | Ctrl + X, then `N` |
| `>>>` | You started Python | Type `exit()` and press Enter |
| Typing shows nothing | A password is being asked. Nothing is shown while you type | Type it and press Enter |
| The window is frozen | You pressed Ctrl + S by accident | Ctrl + Q |
| Korean letters appear | The keyboard is in Korean mode | Switch to English |

If nothing helps, close the window and open a new one. Saved files are not lost.

## The computer complains

Read the **last** part of the message. It names the problem.

| Message | Meaning | Try this |
|---|---|---|
| `command not found` | The shell does not know this command | Check spelling, capital letters and spaces. Did you type the `$`? |
| `No such file or directory` | There is no such name **here** | `pwd`, then `ls`. Are you in the right directory? |
| `Is a directory` | The command wants a file | Add a file name, or use `-r` for `cp` and `rm` |
| `Not a directory` | You treated a file as a directory | `ls -l` shows what it is |
| `Permission denied` | You may not do this | For your own script: `chmod u+x script.sh` ([Lecture 5](notes/Note5.md)) |
| `File exists` | The name is already taken | `ls`, then use another name |
| `cannot stat ...` | The file you want to copy or move is not there | Check the name with `ls` |
| `missing operand` | You forgot to say which file | Add the name |
| `syntax error near ...` | A script is written wrongly | Look at the line number, and at the line before it ([Lecture 6](notes/Note6.md)) |
| `No module named ...` | Python does not find a package | `conda activate` ([Lecture 7](notes/Note7.md)) |

## I do not know where I am

```bash
pwd
ls
```

To start again from a safe place:

```bash
cd ~/linux-lab
```

## I deleted or changed a practice file

Get the originals back. This does not touch other files.

```bash
cd ~
tar -xzf linux-lab.tar.gz
```

## Setup problems

:::{dropdown} Windows: Ubuntu does not install or start
- Restart the computer once. The installation needs it.
- An error about virtualisation means that a setting in the BIOS/UEFI is switched off. Search for the name of your computer together with "enable virtualization".
- See Microsoft's [WSL installation guide](https://learn.microsoft.com/en-us/windows/wsl/install) for other errors.
:::

:::{dropdown} Windows: I forgot my Ubuntu password
Open PowerShell and start Ubuntu as administrator with `wsl -d Ubuntu -u root`. Then type `passwd` and your user name, for example `passwd mina`, and choose a new password. Type `exit` when you are done.
:::

:::{dropdown} Windows: I cannot find my Linux files
In the terminal, go to the directory and type `explorer.exe .` with the dot. Windows opens it as a folder.
:::

:::{dropdown} The download with curl fails
Check your internet connection and try again. If the file `linux-lab.tar.gz` is very small, the download was not complete. Delete it with `rm linux-lab.tar.gz` and repeat.
:::

## Ask for help

Try for a while on your own, but do not stay stuck for hours. A good question gets a fast answer. Send **text**, not only a photo of the screen:

1. What you wanted to do
2. The command you typed
3. The complete message you got
4. The output of `pwd` and `ls`
