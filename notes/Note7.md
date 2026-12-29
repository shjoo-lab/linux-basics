# Remote Servers

```{admonition} In this chapter
:class: tip
How to log in to a remote Linux server with SSH, how to copy files to and from it, how a computing cluster is organised, and how to run calculations through the PBS job scheduler.
```

## Logging in with SSH

SSH (Secure Shell) opens an encrypted connection to another computer and gives you a shell there. You need three things: the address of the server, a user name and a password or key.

```bash
ssh username@server.example.ac.kr
```

The address here is only an example; use the one you were given. Some servers listen on a special port, which is set with `-p`, and many can be reached only from the campus network or through a VPN.

At the first connection SSH shows the server's fingerprint and asks whether you trust it. Compare it with the one from your administrator if you can, and answer `yes`. If a warning appears later that the host key has changed, do not ignore it. The server may have been reinstalled, but somebody could also be imitating it. Ask the administrator.

After login the prompt shows the name of the server. Look at it before you type: with several windows open, it is easy to run a command on the wrong machine. `exit` closes the connection.

## SSH keys

Keys are safer and more convenient than passwords. A key pair has two parts. The private key stays on your computer and must never be shared. The public key, whose name ends in `.pub`, is copied to the server. The server uses it to check that you hold the private key, without the key itself ever being sent.

```bash
ssh-keygen -t ed25519
ssh-copy-id username@server.example.ac.kr
```

Protect the private key with a passphrase when `ssh-keygen` asks for one. SSH refuses to use a private key that other users can read, so its permissions must be `600`.

Connection details can be saved in the file `~/.ssh/config` on your own computer:

```text
Host mylab
    HostName server.example.ac.kr
    User username
    Port 22
```

After this, `ssh mylab` is enough, and `scp` and `rsync` understand the same short name.

## Transferring files

Run these commands on your own computer, not on the server. The remote side is written as `user@host:path`, and a path without a leading `/` starts from your home directory there.

`scp` works like `cp`:

```bash
scp input.txt mylab:project/
scp mylab:project/output.log .
scp -r structures mylab:project/
```

The first line sends a file, the second fetches one into the current directory, and the third sends a directory.

`rsync` copies only what has changed and can continue after an interruption, which makes it the better choice for large or repeated transfers. The option `-a` keeps dates and permissions, `-v` lists the files, and `-n` performs a dry run that shows what would happen.

```bash
rsync -av mylab:project/results/ results/
```

A slash at the end of the source matters. `results/` means the contents of the directory, and `results` means the directory itself.

## What a cluster looks like

A cluster is a group of computers, called nodes, joined by a fast network. You log in to the login node, which is shared by everyone and meant for light work: editing files, preparing input and submitting jobs. The calculations run on compute nodes. A program called the scheduler decides when and where each one starts.

```{figure} figures/n7_cluster.png
:width: 90%

The path of a calculation. You connect to the login node, submit a job to the scheduler, and it runs on a compute node when resources are free.
```

```{admonition} Do not calculate on the login node
:class: warning
A heavy calculation on the login node slows down everybody who is logged in. Always submit it as a job. If you are not sure whether something is too heavy, ask first.
```

## Writing a PBS job script

PBS (Portable Batch System) is one of the common schedulers. Slurm is another; the ideas are the same, but the commands have different names. A PBS job is a shell script with extra lines that start with `#PBS`. Bash sees them as comments, and PBS reads them as requests.

```bash
#!/bin/bash
#PBS -N si_test
#PBS -l select=1:ncpus=4:mem=8gb
#PBS -l walltime=01:00:00
#PBS -j oe

cd "$PBS_O_WORKDIR"
echo "Running on $(hostname)"
./my_program > output.log
```

| Line | Meaning |
|---|---|
| `-N si_test` | name of the job |
| `-l select=1:ncpus=4:mem=8gb` | one block of resources with 4 cores and 8 GB of memory |
| `-l walltime=01:00:00` | maximum run time, here one hour |
| `-j oe` | put output and errors in one file |
| `-q name` | queue to use, if your cluster has several |

A job starts in your home directory, not where you submitted it. The variable `PBS_O_WORKDIR` holds the directory of submission, so the `cd` line belongs in nearly every job script.

If your calculation uses Python, activate the environment inside the job script. A job does not inherit the environment that is active in your terminal. With the installation from Chapter 6, add these lines before the program starts:

```bash
source ~/miniforge3/etc/profile.d/conda.sh
conda activate materials
```

The `select` form is used by OpenPBS and PBS Professional. Older Torque systems write `-l nodes=1:ppn=4` instead. Queue names and limits differ everywhere, so start from an example that is known to work on your cluster.

```{admonition} Worked example: how much to request
:class: note
A test shows that your calculation takes about 40 minutes on 4 cores and uses 5 GB of memory. A sensible request is 4 cores, 8 GB and one hour. If you ask for too little, the scheduler may stop the job before it is finished. If you ask for far too much, it waits longer in the queue and blocks resources that others could use.
```

## Submitting and watching jobs

`qsub job.sh` submits the script and prints a job ID. `qstat -u $USER` lists your jobs. The column S shows the state: `Q` is waiting in the queue, `R` is running, `H` is held, and `E` means that the job is ending. `qdel` with the job ID removes a job.

With `-j oe`, messages from the job are collected in a file such as `si_test.o1234`, where the number comes from the job ID. If a job ends at once, read this file first. `tail -f output.log` follows the output while the program runs; Ctrl + C stops following without affecting the job.

```{admonition} Key idea
:class: important
Test small, then scale up. Submit one short job, check that the output is right, and only then submit the full set.
```

## Sharing a server

A few rules make life easier for everyone. Do not share your account or your private key. Request only what you need. Check the size of your files with `du -sh` and remove what you no longer need. Copy important results to a second place, because a server disk is not a backup. Finally, when you ask for help, send the job ID, the job script and the exact error message.

## Key terms

SSH, host key, fingerprint, public and private key, passphrase, `scp`, `rsync`, cluster, login node, compute node, scheduler, PBS, job script, walltime, queue.

## Check your understanding

1. Which of the two keys is copied to the server, and which must stay private?
2. On which computer do you run `scp` to download a result?
3. What is the difference between `rsync -a results mylab:backup/` and `rsync -a results/ mylab:backup/`?
4. Why should calculations not run on the login node?
5. A job ends after a few seconds and reports `No such file or directory` for an input file that exists. Which line may be missing?
6. What happens to a job that reaches its walltime?

## Further reading

- HPC Carpentry, [Introduction to High-Performance Computing](https://hpc-carpentry.github.io/hpc-intro/).
- [OpenPBS](https://openpbs.org), project website.
- [OpenSSH manual pages](https://www.openssh.com/manual.html).
