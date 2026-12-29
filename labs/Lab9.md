# Lab 9. The Job Scheduler

In this lab you write a PBS job, test it, submit it and read its output.

## Learning objectives

- Write a job script and test it before submitting
- Submit, watch and delete jobs
- Find out why a job failed

```{admonition} What you need
:class: note
An account on a cluster that uses PBS, and `linux-lab` in your home directory there (Lab 8). Ask your instructor for the queue name if your cluster needs one. Without an account you can still write and test the script on your own computer.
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
$ cd ~/linux-lab
$ bash job.sh
Start: Tue Dec 29 18:22:18 UTC 2026
End: Tue Dec 29 18:22:49 UTC 2026
$ cat best.txt
5.45 -43.36971
```

## Submitting the job

If you wrote `job.sh` on your own computer, send it to the server and log in. `mylab` is the short name from Lab 8.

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
3. Find out which queues your cluster has with `qstat -Q`. Ask your instructor which one you should use for short tests.
4. Change the name of the job and ask for 2 cores and 10 minutes. Submit it and check the name in `qstat`.

```{dropdown} Solutions
Exercise 1: `qsub job.sh` prints the job ID, and `qdel` followed by that ID deletes the job.

Exercise 2: the job starts in your home directory, where there is no `results` directory. `grep` reports `No such file or directory`. `awk` therefore has no data to work on, and `best.txt` is created empty, in your home directory instead of `linux-lab`.

Exercise 3: the answer depends on your cluster. Columns such as `Que` and `Run` show how many jobs are waiting and running in each queue.

Exercise 4: `#PBS -N mytest`, `#PBS -l select=1:ncpus=2:mem=1gb` and `#PBS -l walltime=00:10:00`.
```

## Dive deeper

- [Introduction to High-Performance Computing (HPC Carpentry)](https://carpentries-incubator.github.io/hpc-intro/)
- [OpenPBS](https://openpbs.org)
