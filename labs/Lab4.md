# Lab 4. Permissions & Processes

In this lab you control who can use a file, manage running programs, and adjust your shell to your needs.

## Learning objectives

- Read and change file permissions
- Start, list and stop processes
- Use environment variables and understand `PATH`
- Make a setting permanent in `.bashrc`

## Reading permissions

```bash
cd ~/linux-lab
mkdir -p practice
cd practice
echo 'echo "Hello from $USER"' > hello.sh
ls -l hello.sh
```

```text
-rw-rw-r-- 1 student student 24 Dec 29 16:14 hello.sh
```

The owner may read and write the file, but nobody may execute it. The group permissions may differ on your system. Try to run it:

```bash
./hello.sh
```

```text
bash: ./hello.sh: Permission denied
```

Give yourself execute permission and try again.

```bash
chmod u+x hello.sh
ls -l hello.sh
./hello.sh
```

```text
-rwxrw-r-- 1 student student 24 Dec 29 16:14 hello.sh
Hello from student
```

## Numeric permissions

```bash
echo "private data" > secret.txt
chmod 600 secret.txt
ls -l secret.txt
chmod 644 secret.txt
ls -l secret.txt
```

```text
-rw------- 1 student student 13 Dec 29 16:14 secret.txt
-rw-r--r-- 1 student student 13 Dec 29 16:14 secret.txt
```

`600` lets only the owner read and write. `644` lets everybody read.

Now remove your own read permission and see what happens.

```bash
chmod 000 secret.txt
cat secret.txt
chmod 600 secret.txt
cat secret.txt
```

```text
cat: secret.txt: Permission denied
private data
```

You can still change the permissions because you own the file.

## Processes

`sleep` does nothing for a given number of seconds. It is a harmless program to practise on.

Start it in the foreground, wait a moment and stop it with Ctrl + C:

```bash
sleep 100
```

Now start it in the background. The prompt returns at once, and the shell prints a job number and the process ID (PID).

```bash
sleep 300 &
jobs
ps
```

Find the PID of `sleep` in the list and stop the process. Replace `12345` with your number.

```bash
kill 12345
jobs
```

Run `jobs` a second time. The job has disappeared from the list.

Look at the whole system with `top`. The busiest processes are at the top. Press `q` to leave.

## How big is this computer?

These commands exist on Linux only. On a Mac, use `sysctl -n hw.ncpu` for the number of cores.

```bash
nproc
free -h
```

The first prints the number of processor cores and the second the memory. This works on both systems and shows the free disk space:

```bash
df -h ~
```

## Environment variables

```bash
echo $HOME
MATERIAL=Si
echo "The material is $MATERIAL"
```

```text
/home/student
The material is Si
```

A plain variable is known only to the current shell. A program started from it, here a second bash, sees the variable only after `export`.

```bash
bash -c 'echo "Inside: $MATERIAL"'
export MATERIAL
bash -c 'echo "Inside: $MATERIAL"'
```

```text
Inside:
Inside: Si
```

## PATH

`PATH` is a list of directories. Show it with one directory per line. Your list will be different.

```bash
echo $PATH | tr ':' '\n'
```

```text
/usr/local/bin
/usr/bin
/bin
```

`which` tells you where a command was found.

```bash
which ls
```

```text
/usr/bin/ls
```

Now make your own command. Put the script into a directory `~/bin` and add that directory to `PATH`.

```bash
mkdir -p ~/bin
cp hello.sh ~/bin/hello
export PATH="$HOME/bin:$PATH"
cd ~
hello
```

```text
Hello from student
```

It works from every directory, without `./`.

## Making it permanent

The change to `PATH` is lost when you close the terminal. To keep it, make a backup of `~/.bashrc` and open the file. If `cp` reports that the file does not exist, just continue; nano will create it.

```bash
cp ~/.bashrc ~/.bashrc.backup
nano ~/.bashrc
```

Go to the end of the file and add these lines:

```bash
export PATH="$HOME/bin:$PATH"
alias ll='ls -lh'
```

Save, leave, and load the file again.

```bash
source ~/.bashrc
ll ~/linux-lab
```

```{admonition} If something goes wrong
:class: tip
A mistake in `.bashrc` can make ordinary commands disappear. Restore the backup using full paths, which do not need `PATH`: `/bin/cp ~/.bashrc.backup ~/.bashrc`. Then open a new terminal.
```

## Exercises

1. Which numeric permission gives the owner full access and the group read and execute access, with nothing for others? Apply it to `practice/hello.sh` and check it with `ls -l`.
2. Remove write permission from `practice/secret.txt` for everybody, then try to add a line with `echo "more" >> secret.txt`. What happens?
3. Start two `sleep 200 &` processes and stop both with one command. Hint: look up `pkill`.
4. Explain why `hello` worked from your home directory but `hello.sh` would not.

````{dropdown} Solutions
Exercise 1:

```bash
cd ~/linux-lab/practice
chmod 750 hello.sh
ls -l hello.sh
```

```text
-rwxr-x--- 1 student student 24 Dec 29 16:14 hello.sh
```

Exercise 2:

```bash
chmod a-w secret.txt
echo "more" >> secret.txt
```

```text
bash: secret.txt: Permission denied
```

The system protects the file even from its owner. This is a simple way to protect raw data from accidental changes.

Exercise 3: `pkill sleep` stops all your processes called sleep. Be careful with it: it matches by name, so it also stops processes you may have forgotten.

Exercise 4: `~/bin` is in `PATH` and contains a file called `hello`. No directory in `PATH` contains `hello.sh`, and the shell does not search the current directory.
````

## Dive deeper

- [Command-line Environment (MIT Missing Semester)](https://missing.csail.mit.edu/2020/command-line/)
