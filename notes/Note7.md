# Python Environments

```{admonition} In this chapter
:class: tip
Give each project its own Python, so that installing something new never breaks something old.
```

## The problem

::::{grid} 1 1 3 3
:gutter: 2

:::{grid-item-card} Project A
needs version 1 of a package
:::
:::{grid-item-card} Project B
needs version 2 of the same package
:::
:::{grid-item-card} One Python for both
Fix one project and the other breaks
:::
::::

## The solution: environments

An environment is a separate box with its own Python and its own packages. You switch between boxes.

```{figure} figures/n6_envs.png
:width: 100%

`conda activate` chooses the box you work in.
```

If a box is broken, delete it and make a new one. Your own files are not inside it.

## conda in five commands

conda makes the boxes and fills them. It does not need `sudo`, so it also works on a server. We install it with [Miniforge](https://github.com/conda-forge/miniforge) in Lab 7.

| Step | Command |
|---|---|
| 1. Make a box | `conda create -n materials python=3.12 numpy ase` |
| 2. Go in | `conda activate materials` |
| 3. Add a package | `conda install pandas` |
| 4. See what is inside | `conda list` |
| 5. Go out | `conda deactivate` |

The prompt shows which box you are in:

```text
(materials) student@laptop:~$
```

```{admonition} Leave base alone
:class: warning
The box called `base` contains conda itself. Do not install your packages there. If `base` breaks, everything breaks.
```

## "No module named ase", but I installed it!

You are probably in the wrong box. Ask which Python you are using:

```bash
which python
```

| Answer contains | Meaning |
|---|---|
| `envs/materials` | Right box |
| `/usr/bin` | No box is active. Run `conda activate materials` |

## conda or pip?

| | conda | pip |
|---|---|---|
| Installs | Python packages and other programs | Python packages only |
| Use it | first | for what conda does not have |
| Command | `conda install name` | `python -m pip install name` |

Always activate your environment before you use pip, and never use `sudo pip`.

:::{dropdown} What does "externally-managed-environment" mean?
You tried to install a package into the Python that belongs to the Linux system. Ubuntu refuses, because this could damage the system. Activate an environment and try again.
:::

:::{dropdown} I have heard of Anaconda, Miniconda and venv
Anaconda and Miniconda use the same `conda` commands, but by default they download from Anaconda's own collection, whose terms of use restrict some organisations. Miniforge uses the free community collection, conda-forge. Install only one of them.

venv is a smaller tool built into Python. It works with pip only: `python3 -m venv myenv`, then `source myenv/bin/activate`.
:::

## Share your setup

Write down what is in the box:

```bash
conda env export --from-history > environment.yml
```

Build the same box again, here or on another computer:

```bash
conda env create -f environment.yml
```

The file lists the packages you asked for. Send it to a friend, or use it to build the same environment on a server. Packages installed with pip are not in this short list, so add them by hand. For a publication, also save the full list with exact versions: leave out `--from-history`.

## On a server

| Remember | How |
|---|---|
| Is conda already there? | Ask, or try `module avail` |
| Environments are big | Check with `du -sh ~/miniforge3`, clean with `conda clean --all` |
| A job does not know your environment | Activate it inside the job script ([Lecture 9](Note9.md)) |

## Quick check

:::{dropdown} 1. Why not one environment for everything?
Projects need different versions, and one installation can break another project.
:::

:::{dropdown} 2. How do you see which environment is active?
Look at the start of the prompt, or run `which python`.
:::

:::{dropdown} 3. You need NumPy and a package that only pip has. What is the order?
Activate the environment, install NumPy with conda, then the other package with `python -m pip install`.
:::

:::{dropdown} 4. Your environment is broken. What do you do?
Delete it with `conda env remove -n name` and build it again. Your files are safe.
:::

Next: [Lab 7](../labs/Lab7.md), build an environment and fit an energy curve.
