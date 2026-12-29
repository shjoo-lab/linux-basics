# Python Environments

```{admonition} In this chapter
:class: tip
Why each project needs its own Python environment, how to create and use one with conda, when to use pip, and how to record an environment so that you and others can rebuild it.
```

## The problem

Python itself is only the beginning. Research code depends on packages such as NumPy, Matplotlib and ASE, and each of these depends on others. Sooner or later two projects need different versions of the same package. If there is only one Python on your computer, installing the version for the new project breaks the old one.

There is a second danger. Linux uses its own Python for system tools. Changing the packages of that system Python can damage the operating system, so recent versions of Ubuntu refuse to do it and report an `externally-managed-environment` error. The message is a protection, not a fault. The solution is not to force the installation, but to use an environment.

## What an environment is

An environment is a directory that contains its own Python and its own packages. Activating it puts this directory at the front of `PATH`, so that the command `python` now means the Python inside it. Nothing else changes, which is why you can have many environments side by side and delete one without affecting the others.

```{figure} figures/n6_envs.png
:width: 85%

Several environments on one computer. Activating an environment decides which Python and which packages the shell uses.
```

```{admonition} Key idea
:class: important
Make one environment for each project or type of work. If something goes wrong, delete the environment and build it again. Your files are not inside it and are not lost.
```

## conda and Miniforge

conda is a program that creates environments and installs packages into them. It is popular in science because it installs not only Python packages but also compiled libraries and programs, and it does not need `sudo`. You can therefore use it on a server where you have no administrator rights.

There are several ways to get conda. This course uses Miniforge, a small installer maintained by the community. It takes packages from conda-forge, a free public collection. You may also meet Anaconda and Miniconda. They use the same commands, but by default they download from Anaconda's own collection, whose terms of use restrict some organisations. Install only one of them, because two conda installations on one computer interfere with each other.

## Everyday commands

The commands you need fit on a few lines:

```bash
conda create -n materials python=3.12 numpy matplotlib ase
conda activate materials
conda install pandas
conda list
conda deactivate
```

The first line makes an environment called `materials` with the packages listed. The name of the active environment appears in brackets at the start of the prompt, as in `(materials) student@laptop:~$`. Look at it before you install anything.

After installation you begin in an environment called `base`, which contains conda itself. Do not install your packages there. If `base` is damaged, conda stops working and every environment is affected.

```{admonition} Worked example: which Python am I using?
:class: note
A script fails with `ModuleNotFoundError: No module named 'ase'`, although you installed ASE yesterday. Run `which python`. If it prints `/usr/bin/python` or a path in `base`, the environment is not active. After `conda activate materials` it prints a path that contains `envs/materials`, and the script runs.
```

## conda or pip?

pip is Python's own installer. It takes packages from the Python Package Index (PyPI), which contains many that conda-forge does not. Both can be used together if you follow a simple order: install everything you can with conda first, and use pip afterwards for what is missing.

Write the command as `python -m pip install name`. This uses the pip that belongs to the active Python, so the package cannot end up in the wrong place. Never use `sudo pip`.

Python also has a built-in tool called venv, which makes light environments for pip packages only:

```bash
python3 -m venv myenv
source myenv/bin/activate
```

This is enough for small projects that need only Python packages. On Ubuntu it may first require `sudo apt install python3-venv`.

## Recording an environment

A result can be reproduced only if others know which software produced it. conda can write the contents of an environment to a file:

```bash
conda env export --from-history > environment.yml
conda env create -f environment.yml
```

The first line records the packages you asked for by name, which gives a short file that works on different systems. Without `--from-history`, the file lists every package with its exact version. That is a more precise record, but it often works only on the same type of computer. Packages installed with pip are missing from the short form, so add them by hand. For a publication, keep both files with your scripts.

The second line rebuilds an environment from the file. This is also the easiest way to move your setup from a laptop to a server.

## Environments on a server

Two things are different on a cluster. First, conda environments contain many thousands of small files and can fill your quota. Check with `du -sh ~/miniforge3`, run `conda clean --all` from time to time to remove downloaded archives, and delete environments you no longer use. Second, a job started by the scheduler does not know which environment is active in your terminal. It must be activated in the job script, as shown in Chapter 7.

Ask before you install: many servers already provide conda or Python through the module system.

## Key terms

Package, dependency, version conflict, environment, activation, conda, channel, conda-forge, Miniforge, `base`, pip, PyPI, venv, `environment.yml`, reproducibility.

## Check your understanding

1. Why should you not install packages into the system Python?
2. What does activating an environment change in `PATH`?
3. Why is `python -m pip install` safer than `pip install`?
4. You need NumPy, ASE and a package that exists only on PyPI. In which order do you install them, and with which tools?
5. What is the difference between `conda env export` with and without `--from-history`?
6. A script works in your terminal, but as a job it fails with `ModuleNotFoundError`. What is the likely cause?

## Further reading

- [conda user guide: Managing environments](https://docs.conda.io/projects/conda/en/stable/user-guide/tasks/manage-environments.html).
- [Python documentation: venv](https://docs.python.org/3/library/venv.html).
