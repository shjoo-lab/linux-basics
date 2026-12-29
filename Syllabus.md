# Syllabus

Nine lectures, each paired with a hands-on lab. The labs can be done on Windows (WSL2), Mac or Linux.

## Schedule

### Stage 1: Your computer

| Lecture | Topics | Lab |
|---|---|---|
| 1. Linux and the Terminal | What Linux is, GUI and CLI, terminal and shell, the prompt, parts of a command | First commands, errors and help |
| 2. The File System | Users and home directories, the directory tree, `pwd`, `ls`, `cd`, paths | Move around the file system |
| 3. Working with Files | Create, view, copy, move and delete; wildcards; text editors; archives | Organise a project folder |
| 4. Text and Pipes | Redirection, pipes, `grep`, `sort`, `cut`, `awk`, `sed` | Extract energies from output files |
| 5. Permissions & Processes | Ownership, `chmod`, processes, environment variables, `PATH` | Control programs and set up your shell |
| 6. Shell Scripts | Variables, arguments, loops, conditions, safe scripting | Automate a lattice-parameter scan |
| 7. Python Environments | Miniforge, conda environments, `pip`, reproducible setups | Build an environment and fit an energy curve |
| Challenge | Everything above, without help | Checked automatically |

### Stage 2: A remote server

| Lecture | Topics | Lab |
|---|---|---|
| 8. Remote Access with SSH | Logging in, keys, `scp` and `rsync`, `tmux` | Connect to a server and move files |

### Stage 3: A cluster

| Lecture | Topics | Lab |
|---|---|---|
| 9. The Job Scheduler | Clusters, PBS job scripts, `qsub` and `qstat`, finding errors, many jobs | Submit and monitor a job |

## Learning outcomes

After the course you should be able to

- find your way around a Linux system without a graphical interface;
- manage files and directories safely;
- search, filter and summarise text output from simulations;
- write a short script that automates a repeated task;
- set up and share a Python environment for a project;
- log in to a remote server, transfer files and run jobs through a scheduler.

## Choosing what you need

Students who only need Linux for a course can stop after Stage 1. Students who join a research group should finish Stage 1 before they get a server account, and then continue with Stages 2 and 3.
