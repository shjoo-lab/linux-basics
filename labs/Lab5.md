# Lab 5. Permissions & Processes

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
echo "echo Hello from my script" > hello.sh
cat hello.sh
ls -l hello.sh
```

```text
$ cd ~/linux-lab
$ mkdir -p practice
$ cd practice
$ echo "echo Hello from my script" > hello.sh
$ cat hello.sh
echo Hello from my script
$ ls -l hello.sh
-rw-rw-r-- 1 student student 26 Dec 29 18:22 hello.sh
```

You have made a file that contains one command. That is already a script.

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
$ chmod u+x hello.sh
$ ls -l hello.sh
-rwxrw-r-- 1 student student 26 Dec 29 18:22 hello.sh
$ ./hello.sh
Hello from my script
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
$ echo "private data" > secret.txt
$ chmod 600 secret.txt
$ ls -l secret.txt
-rw------- 1 student student 13 Dec 29 18:22 secret.txt
$ chmod 644 secret.txt
$ ls -l secret.txt
-rw-r--r-- 1 student student 13 Dec 29 18:22 secret.txt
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
$ chmod 000 secret.txt
$ cat secret.txt
cat: secret.txt: Permission denied
$ chmod 600 secret.txt
$ cat secret.txt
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

`ps` prints a small table. The first column is the PID and the last one the name. Find the line with `sleep` and stop the process. Replace `12345` with your number.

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
$ echo $HOME
/home/student
$ MATERIAL=Si
$ echo "The material is $MATERIAL"
The material is Si
```

A plain variable is known only to your shell. Programs that you start do not see it until you use `export`. Make a small script to test this:

```bash
echo 'echo "The script sees: $MATERIAL"' > show.sh
bash show.sh
export MATERIAL
bash show.sh
```

```text
$ echo 'echo "The script sees: $MATERIAL"' > show.sh
$ bash show.sh
The script sees:
$ export MATERIAL
$ bash show.sh
The script sees: Si
```

The single quotes around the whole text keep `$MATERIAL` as it is, so that it is filled in only when the script runs.

## PATH

`PATH` is a list of directories, separated by colons. `tr` replaces each colon by a new line, so that it is easier to read. Your list will be different.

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
$ mkdir -p ~/bin
$ cp hello.sh ~/bin/hello
$ export PATH="$HOME/bin:$PATH"
$ cd ~
$ hello
Hello from my script
```

It works from every directory, without `./`.

## Making it permanent

The change to `PATH` is lost when you close the terminal. To keep it, make a backup of `~/.bashrc` and open the file. If `cp` reports that the file does not exist, just continue; vi will create it.

```bash
cp ~/.bashrc ~/.bashrc.backup
vi ~/.bashrc
```

Press `G` to go to the end of the file and `o` to start a new line. Add these lines:

```bash
export PATH="$HOME/bin:$PATH"
alias ll='ls -lh'
```

Press Esc, save and leave with `:wq`, and load the file again.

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
$ cd ~/linux-lab/practice
$ chmod 750 hello.sh
$ ls -l hello.sh
-rwxr-x--- 1 student student 26 Dec 29 18:22 hello.sh
```

Exercise 2:

```bash
chmod a-w secret.txt
echo "more" >> secret.txt
```

```text
$ chmod a-w secret.txt
$ echo "more" >> secret.txt
bash: secret.txt: Permission denied
```

The system protects the file even from its owner. This is a simple way to protect raw data from accidental changes.

Exercise 3: `pkill sleep` stops all your processes called sleep. Be careful with it: it matches by name, so it also stops processes you may have forgotten.

Exercise 4: `~/bin` is in `PATH` and contains a file called `hello`. No directory in `PATH` contains `hello.sh`, and the shell does not search the current directory.
````

## Dive deeper

- [Command-line Environment (MIT Missing Semester)](https://missing.csail.mit.edu/2020/command-line/)
