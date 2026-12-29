# The Job Scheduler

```{admonition} In this chapter
:class: tip
Hand your calculation to a cluster, watch it run, and find out why it failed.
```

## Why do we need a scheduler?

A cluster is shared. If everybody started programs whenever they liked, all of them would be slow. A scheduler works like a waiting list: you say what you need, and it calls you when there is room.

```{figure} figures/n7_cluster.png
:width: 100%

You hand in a job on the login node. The scheduler decides where and when it runs.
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

This lecture uses PBS. Slurm is another common scheduler; the ideas are the same, but the commands have other names.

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

## The life of a job

```{figure} figures/n9_states.png
:width: 100%

The letters are the ones `qstat` shows.
```

| Step | Command |
|---|---|
| Submit | `qsub job.sh` |
| How is it doing? | `qstat -u $USER` |
| Watch the output | `tail -f output.log` (Ctrl + C to stop watching) |
| Cancel | `qdel` and the job ID |

You may also see `H` (held) and `E` (ending).

## Try it here

An imitation of a cluster in your browser. Jobs wait a few seconds and run a few seconds.

```{raw} html
<div class="practice-terminal" data-set="jobs"></div>
<noscript>This exercise needs JavaScript. You can do similar steps in Lab 9.</noscript>
```

## My job failed. What now?

Read the file whose name is the job name, `.o` and the job number, for example `lattice.o1234`. Everything the job wanted to print is in it.

| What you find | Usual cause |
|---|---|
| `No such file or directory` | The line `cd "$PBS_O_WORKDIR"` is missing, or a name is wrong |
| `command not found` | The program is not in `PATH`. Load its module in the job script |
| `ModuleNotFoundError` | The conda environment is not activated in the job script |
| A message about `walltime` | The job needed more time than you asked for |
| A message about memory, or `Killed` | It needed more memory |
| The job stays in `Q` for a long time | The cluster is full, or you asked for more than any node has |

```{admonition} Test first
:class: tip
Try a small case before the real one. A mistake that shows up after ten seconds is cheaper than one that shows up after ten hours.
```

## Many jobs at once

Put each calculation in its own directory with its own `job.sh`, then let a loop submit them:

```bash
for d in scan/a_*
do
    ( cd "$d" && qsub job.sh )
done
```

The round brackets make the `cd` count only for this one round. Test with `echo qsub job.sh` first, and ask how many jobs you may submit at the same time.

## Be a good neighbour

- Never calculate on the login node.
- Ask only for the cores, memory and time you need.
- Use the cores you asked for. Many programs need to be told, for example with `export OMP_NUM_THREADS=4`.
- Delete files you no longer need, and copy important results somewhere else. The server is not a backup.
- When you ask for help, send the job ID, the script and the exact error message.

## Quick check

:::{dropdown} 1. Why not simply run the program on the login node?
Everybody shares it. A heavy program there slows down all users.
:::

:::{dropdown} 2. `qstat` shows `Q` next to your job. What does it mean?
It is waiting in the queue. It starts when the resources you asked for are free.
:::

:::{dropdown} 3. A job stops at once: "No such file or directory". The file exists. What is missing?
Probably `cd "$PBS_O_WORKDIR"`.
:::

:::{dropdown} 4. What happens when a job reaches its walltime?
The scheduler stops it, finished or not.
:::

:::{dropdown} 5. Is it a good idea to ask for the longest walltime, just to be safe?
Usually not. The job may wait longer, because the scheduler has to find a bigger gap for it.
:::

Next: [Lab 9](../labs/Lab9.md), submit your first job.
