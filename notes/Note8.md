# Remote Servers

```{admonition} In this chapter
:class: tip
Use a powerful computer that is somewhere else: log in, send files, and run calculations.
```

## The big picture

```{figure} figures/n7_cluster.png
:width: 100%

You connect to the login node and hand in a job. The scheduler decides where and when it runs.
```

| Part | What it is for |
|---|---|
| Login node | Editing files and submitting jobs. Everybody shares it |
| Scheduler | Puts jobs in a queue and starts them. Ours is called PBS |
| Compute node | Does the calculation |

```{admonition} Never calculate on the login node
:class: warning
It slows down everybody who is logged in. Submit a job instead.
```

## Log in with SSH

```bash
ssh username@server.example.ac.kr
```

| Part | Meaning |
|---|---|
| `username` | Your account on the server |
| `server.example.ac.kr` | Its address (this one is only an example) |
| `-p 2222` | Add this if the server uses a special port |

Nothing appears while you type your password. That is normal. Type `exit` to leave.

:::{dropdown} It asks about a "fingerprint". What should I do?
At the first connection, SSH shows the fingerprint of the server so that you can check it is the right one. Compare it with the one from your administrator, if you have it, and type `yes`.

If a warning says later that the host key has **changed**, stop and ask the administrator. The server may have been reinstalled, but somebody could also be imitating it.
:::

## Log in with a key

A key is safer than a password and saves typing.

```{figure} figures/n7_keys.png
:width: 100%

A key pair has two halves. Only the public half goes to the server.
```

| Step | On your own computer |
|---|---|
| 1. Make a key pair | `ssh-keygen -t ed25519` |
| 2. Copy the public half | `ssh-copy-id username@server.example.ac.kr` |

Choose a passphrase when you are asked. It protects the key if your laptop is lost.

You can also give the server a short name in the file `~/.ssh/config`. After that, `ssh mylab` is enough.

```text
Host mylab
    HostName server.example.ac.kr
    User username
```

## Send and fetch files

Run these on **your own computer**. The colon `:` marks the side that is on the server.

| Task | Command |
|---|---|
| Send a file | `scp input.txt mylab:project/` |
| Fetch a file | `scp mylab:project/output.log .` |
| Send a directory | `scp -r structures mylab:project/` |
| Fetch only what is new | `rsync -av mylab:project/results/ results/` |

Add `-n` to `rsync` to see what it would do without doing it.

## Write a job script

A job script is a shell script with a few extra lines that tell PBS what you need.

```bash
#!/bin/bash
#PBS -N si_test
#PBS -l select=1:ncpus=4:mem=8gb
#PBS -l walltime=01:00:00
#PBS -j oe

cd "$PBS_O_WORKDIR"
./my_program > output.log
```

| Line | Tells PBS |
|---|---|
| `-N si_test` | The name of the job |
| `select=1:ncpus=4:mem=8gb` | I need 4 cores and 8 GB of memory |
| `walltime=01:00:00` | It takes at most one hour |
| `-j oe` | Put output and errors in one file |
| `cd "$PBS_O_WORKDIR"` | Go to the directory where I submitted the job |

Forgetting the `cd` line is a classic mistake. The job then starts in your home directory and does not find its files.

:::{dropdown} How much should I ask for?
Run a short test first. If it takes 40 minutes and 5 GB, ask for one hour and 8 GB.

Too little: the scheduler may stop your job before it is finished. Far too much: you wait longer, and others cannot use what you blocked.
:::

:::{dropdown} My program needs a conda environment
Activate it in the job script, before the program starts:

```bash
source ~/miniforge3/etc/profile.d/conda.sh
conda activate materials
```
:::

:::{dropdown} My cluster does not accept these lines
Clusters differ. `select=` is used by OpenPBS and PBS Professional. Older Torque systems write `-l nodes=1:ppn=4`, and some clusters also need a queue name with `-q`. Slurm is a different scheduler with its own commands. Ask for an example script that works on your cluster.
:::

## Run it

| Step | Command |
|---|---|
| Submit | `qsub job.sh` |
| How is it doing? | `qstat -u $USER` |
| Watch the output | `tail -f output.log` (Ctrl + C to stop watching) |
| Cancel | `qdel` and the job ID |

`qstat` shows one letter for the state:

| `Q` | `R` | `H` | `E` |
|---|---|---|---|
| waiting | running | held | ending |

If a job ends at once, read the file whose name ends in `.o` and the job number, for example `si_test.o1234`. The error message is usually there.

## Be a good neighbour

- Test small first, then submit the big set.
- Ask only for what you need.
- Delete files you no longer need, and copy important results somewhere else. The server is not a backup.
- When you ask for help, send the job ID, the script and the exact error message.

## Quick check

:::{dropdown} 1. Which key goes to the server?
The public one, `id_ed25519.pub`. The private key never leaves your computer.
:::

:::{dropdown} 2. You want to download a result. Where do you run `scp`?
On your own computer, not on the server.
:::

:::{dropdown} 3. A job stops at once: "No such file or directory". The file exists. What is missing?
Probably `cd "$PBS_O_WORKDIR"`.
:::

:::{dropdown} 4. What happens when a job reaches its walltime?
The scheduler stops it, finished or not.
:::

Next: [Lab 8](../labs/Lab8.md), submit your first job.
