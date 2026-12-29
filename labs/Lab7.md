# Lab 7. Remote Servers

In this lab you connect to a Linux server, transfer files and run a job through the PBS scheduler.

## Learning objectives

- Log in to a server with SSH and set up a key
- Copy files in both directions
- Write, submit and monitor a PBS job

```{admonition} What you need
:class: note
Ask your instructor for the server address, your user name and, if needed, the port and queue name. In the commands below replace `username` and `server.example.ac.kr` with your own values. This page does not contain real server details, and you should not publish yours either.
```

Without a server account you can still do the first part of the section on job scripts, which runs on your own computer.

If you did the earlier labs on the server, you already know how to log in and your practice files are already there. Start with the section on keys, and skip the step that sends `linux-lab` to the server.

## Logging in

On your own computer:

```bash
ssh username@server.example.ac.kr
```

If the server uses a special port, add `-p` and the number. Answer `yes` to the question about the fingerprint, then type your password. Nothing appears while you type.

Look around on the server:

```bash
hostname
pwd
ls
nproc
df -h ~
```

If you received a temporary password, change it now with `passwd`, unless your administrator told you to do it in another way. Leave with `exit`.

## Setting up a key

Again on your own computer, check first whether you already have a key.

```bash
ls ~/.ssh
```

If you see `id_ed25519` and `id_ed25519.pub`, skip the next command, because it would replace them. Otherwise create a key pair. Press Enter to accept the suggested file name and choose a passphrase.

```bash
ssh-keygen -t ed25519
```

Copy the public key to the server. Add `-p` and the port number if you need it.

```bash
ssh-copy-id username@server.example.ac.kr
```

Now make a short name for the server. Open the configuration file with `nano ~/.ssh/config` and add:

```text
Host mylab
    HostName server.example.ac.kr
    User username
    Port 22
```

Make the file private and test it.

```bash
chmod 600 ~/.ssh/config
ssh mylab
```

SSH now asks for the passphrase of your key instead of the server password.

## Transferring files

Log out, so that you are on your own computer. Send the practice folder to the server.

```bash
cd ~
scp -r linux-lab mylab:
```

The colon at the end is important. It means your home directory on the server. Without it, `scp` would make a local copy called `mylab`.

Check that the files have arrived. SSH can run a single command without opening a session:

```bash
ssh mylab ls linux-lab
```

## Writing a job script

Create `job.sh` in `linux-lab`. It does a small real task: it finds the lattice parameter with the lowest energy.

```bash
#!/bin/bash
#PBS -N lattice
#PBS -l select=1:ncpus=1:mem=1gb
#PBS -l walltime=00:05:00
#PBS -j oe

cd "${PBS_O_WORKDIR:-.}"

echo "Start: $(date)"
awk '/Lattice parameter/ {a = $3} /Total energy/ {print a, $4}' \
    $(grep -l "Status: CONVERGED" results/*.log) | sort -k2,2n | head -n 1 > best.txt
sleep 30
echo "End: $(date)"
```

Two details are worth noting. `${PBS_O_WORKDIR:-.}` means "the value of `PBS_O_WORKDIR`, or the current directory if it is not set", so the script also works without PBS. The line `sleep 30` is there only to give you time to see the job in the queue.

Because `#PBS` lines are comments for bash, you can test the script on your own computer first. This finds most mistakes before you use the cluster. It takes 30 seconds.

```bash
cd ~/linux-lab
bash job.sh
cat best.txt
```

```text
Start: Tue Dec 29 16:14:39 UTC 2026
End: Tue Dec 29 16:15:09 UTC 2026
5.45 -43.36971
```

## Submitting the job

If you wrote `job.sh` on your own computer, send it to the server and log in.

```bash
scp ~/linux-lab/job.sh mylab:linux-lab/
ssh mylab
```

On the server:

```bash
cd ~/linux-lab
qsub job.sh
```

PBS answers with a job ID. If it complains about a missing or unknown queue, add the line `#PBS -q` followed by the queue name you were given. Watch the job:

```bash
qstat -u $USER
```

The column S changes from `Q` (waiting) to `R` (running). When the job has finished, it disappears from the list. Then look at the results.

```bash
ls
cat best.txt
cat lattice.o*
```

The file `lattice.o` followed by the job number contains everything the job printed to the screen.

## Bringing results home

On your own computer:

```bash
cd ~/linux-lab
rsync -av mylab:linux-lab/best.txt .
```

## Exercises

1. Submit the job again and delete it with `qdel` while it is running. Check with `qstat` that it has gone.
2. Remove the `cd` line from a copy of the script and submit it. Read the output file of the job. What went wrong?
3. Use `rsync -avn` to see which files would be transferred from `linux-lab/results/` on the server to your computer, without copying anything.
4. Find out which queues your cluster has with `qstat -Q`. Ask your instructor which one you should use for short tests.

```{dropdown} Solutions
Exercise 1: `qsub job.sh` prints the job ID, and `qdel` followed by that ID deletes the job.

Exercise 2: the job starts in your home directory, where there is no `results` directory. `grep` reports `No such file or directory`. `awk` therefore has no data to work on, and `best.txt` is created empty, in your home directory instead of `linux-lab`.

Exercise 3: run `rsync -avn mylab:linux-lab/results/ ~/linux-lab/results/`. If the files are the same and have the same dates, no log file is listed. `scp` without `-p` does not keep dates, so the files may be listed even though their contents are equal.

Exercise 4: the answer depends on your cluster. Columns such as `Que` and `Run` show how many jobs are waiting and running in each queue.
```

## Dive deeper

- [Introduction to High-Performance Computing (HPC Carpentry)](https://carpentries-incubator.github.io/hpc-intro/)
- [OpenPBS](https://openpbs.org)
