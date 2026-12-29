# Permissions & Processes

```{admonition} In this chapter
:class: tip
How Linux decides who may read, change or run a file, how to watch and stop running programs, and how environment variables such as `PATH` control what the shell does.
```

## A system for many users

Linux was designed for computers shared by many people, and a research server still works this way. Every file has an owner and belongs to a group, and every running program belongs to a user. These rules keep one person's mistake from damaging everybody's work.

One special user, root, may do anything. On your own computer you can run a single command with root's rights by putting `sudo` in front of it, for example to install software. On a shared server you normally cannot, and do not need to.

```{admonition} Be careful with sudo
:class: warning
`sudo` removes the protection that permissions give you. Never use it just to make an error message disappear, and never paste a `sudo` command from the internet that you do not understand.
```

## Reading permissions

`ls -l` shows the permissions as ten characters at the start of each line. The first is the type: `-` for a file, `d` for a directory. The other nine are three groups of three, for the owner, the group and everybody else. In each group, `r` means read, `w` write and `x` execute. A dash means that the permission is not given.

```{figure} figures/n4_permissions.png
:width: 80%

Permissions of a script that its owner can read, change and run, its group can read and run, and others cannot use at all.
```

For directories the letters have a slightly different meaning. `r` allows listing the names, `w` allows creating and deleting files, and `x` allows entering the directory and reaching the files in it. One consequence is surprising: whether you can delete a file depends on the permissions of its directory, not on those of the file.

## Changing permissions

`chmod` changes permissions in two ways. The symbolic form adds or removes a permission: `chmod +x run.sh` makes a script executable, and `chmod go-r notes.txt` takes read permission from group and others.

The numeric form sets all nine at once. Read counts 4, write 2 and execute 1, and the sum is given for owner, group and others.

| Number | Permissions | Typical use |
|---|---|---|
| `755` | `rwxr-xr-x` | programs and directories that all may use |
| `644` | `rw-r--r--` | ordinary files that all may read |
| `700` | `rwx------` | private directories |
| `600` | `rw-------` | private files, such as SSH keys |

```{admonition} Worked example: from letters to numbers
:class: note
`rw-r-----` splits into `rw-`, `r--` and `---`. These add up to 4+2 = 6, 4 and 0, so the command is `chmod 640 file`.
```

Avoid `chmod 777`. It lets every user on the system change the file, and it is almost never the right solution to a permission problem.

## Processes

A running program is called a process, and each has a number, the process ID or PID. `ps` lists processes, and `top` shows a live view of processor and memory use. Leave `top` with `q`. Many servers also have `htop`, which is easier to read.

On a shared machine, look at the load before you start something large. On Linux `nproc` prints the number of processor cores, `free -h` the memory, and on machines with an NVIDIA graphics card `nvidia-smi` shows what the GPU is doing.

## Foreground, background and stopping

Normally a command runs in the foreground and the prompt returns when it has finished. Ctrl + C stops it. If you end the line with `&`, the command runs in the background and you can continue to work. `jobs` lists background commands and `fg` brings one back.

To stop a process that is not in the foreground, use `kill` with its PID. This politely asks the program to end, so that it can clean up. If it does not react, `kill -9` ends it at once, but files may be left incomplete. Use it only as a last resort.

A background job usually ends when you close the terminal. `nohup command > out.log 2>&1 &` keeps it running after you log out. For long interactive work on a server, `tmux` is better: it keeps a whole terminal session alive, and you can return to it later. For real calculations on a cluster, use the scheduler described in Chapter 6.

## Environment variables

The shell stores settings in variables. `echo $HOME` prints your home directory and `echo $USER` your user name. You set a variable with `NAME=value`, without spaces around the equals sign. With `export`, it is also passed to the programs you start. Simulation codes often read their settings this way. For example, `export OMP_NUM_THREADS=4` tells many parallel codes to use four threads.

The most important variable is `PATH`. It is a list of directories separated by colons. When you type a command, the shell looks through these directories in order and runs the first program with that name. `which` shows the one it found. If a program is installed but the shell says `command not found`, its directory is probably missing from `PATH`.

The current directory is not in `PATH`, for safety. This is why you run your own script as `./run.sh` and not `run.sh`.

## Making settings permanent

A variable disappears when you close the terminal. Settings that should always apply go into the file `~/.bashrc`, which bash reads at the start of each interactive session. It is also the place for aliases, which are short names for long commands:

```bash
alias ll='ls -lh'
export PATH="$HOME/bin:$PATH"
```

After editing the file, run `source ~/.bashrc` or open a new terminal. Make a copy of the file first, and always keep `$PATH` in the new value. Without it, the shell no longer finds even `ls`.

On clusters, software is often managed with environment modules. `module avail` lists what is installed and `module load name` adjusts `PATH` and related variables for you.

## Key terms

Owner, group, root, `sudo`, read, write and execute permission, `chmod`, process, PID, foreground, background, signal, environment variable, `PATH`, alias, `.bashrc`, environment module.

## Check your understanding

1. Translate `rwxr-x---` into a number, and `644` into letters.
2. A script gives `Permission denied` when you type `./run.sh`. What is the likely cause, and how do you solve it?
3. Why is `chmod 777` a bad habit on a shared server?
4. What is the difference between Ctrl + C, `kill PID` and `kill -9 PID`?
5. You installed a program, but the shell says `command not found`. Which variable do you check?
6. What happens if you write `export PATH="$HOME/bin"` in `.bashrc`?

## Further reading

- W. Shotts, [The Linux Command Line](https://linuxcommand.org/tlcl.php), chapters on permissions, processes and the environment.
- MIT Missing Semester, [Command-line Environment](https://missing.csail.mit.edu/2020/command-line/).
