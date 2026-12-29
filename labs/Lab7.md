# Lab 7. Python Environments

In this lab you install conda, build an environment for materials science, and use it to find the equilibrium lattice parameter from the silicon scan.

## Learning objectives

- Install Miniforge in your home directory
- Create, activate and inspect an environment
- Run a Python script with the right packages
- Save an environment to a file

The downloads need a good internet connection and about 3 GB of free disk space.

## Do you already have conda?

```bash
conda --version
```

If this prints a version number, conda is already installed. Do not install it a second time; go straight to the section "Creating an environment". If it prints `command not found`, continue here.

On a server, ask first whether conda is already provided, for example through `module avail`, and whether you may install it in your home directory.

## Installing Miniforge

Download the installer. The parts in `$( )` insert the name of your system, so the same command works on Linux and Mac.

```bash
cd ~
curl -L -O "https://github.com/conda-forge/miniforge/releases/latest/download/Miniforge3-$(uname)-$(uname -m).sh"
bash Miniforge3-$(uname)-$(uname -m).sh
```

The installer asks some questions:

1. Press Enter to read the licence, move to the end with the space bar, and type `yes`.
2. Press Enter to accept the suggested location, `miniforge3` in your home directory.
3. Answer `yes` when it asks whether to initialise your shell.

Close the terminal and open a new one. The prompt now begins with `(base)`. You can delete the installer with `rm ~/Miniforge3-*.sh`.

```{admonition} If conda is not found in the new terminal
:class: tip
Linux and WSL2: run `~/miniforge3/bin/conda init bash`. Mac: run `~/miniforge3/bin/conda init zsh`. Then open a new terminal. On a Mac, stay in the normal zsh shell for this lab and do not type `bash` first.
```

If you do not want `base` to be active in every new terminal, switch this off:

```bash
conda config --set auto_activate false
```

## Creating an environment

```bash
conda create -n materials python=3.12 numpy matplotlib ase
```

conda lists what it will install and waits. Press Enter to agree. This takes a few minutes. Then activate the environment.

```bash
conda activate materials
```

The prompt changes to `(materials)`. Check which Python you are using now, and compare it with the system Python.

```bash
which python
python --version
conda deactivate
which python3
conda activate materials
```

```text
$ which python
/home/student/miniforge3/envs/materials/bin/python
$ python --version
Python 3.12.16
$ conda deactivate
$ which python3
/usr/local/bin/python3
$ conda activate materials
```

Your paths will differ, but the first must contain `envs/materials`. The last line switches the environment on again.

```bash
conda env list
```

```text

# conda environments:
#
# * -> active
# + -> frozen
base                     /home/student/miniforge3
materials            *   /home/student/miniforge3/envs/materials
```

The star marks the active environment.

## Testing the packages

`python -c` runs one line of Python.

```bash
python -c "import numpy, ase; print('ASE', ase.__version__)"
python -c "from ase.build import bulk; print(bulk('Si', cubic=True))"
```

```text
$ python -c "import numpy, ase; print('ASE', ase.__version__)"
ASE 3.30.0
$ python -c "from ase.build import bulk; print(bulk('Si', cubic=True))"
Atoms(symbols='Si8', pbc=True, cell=[5.43, 5.43, 5.43])
```

The version may be newer on your computer. The second command builds the same eight-atom silicon cell that the practice files describe.

## A real task

In Lab 4 the lowest energy was at 5.45 Angstrom, but only because that was one of the seven values calculated. The true minimum lies between the points. A fit finds it.

Create the program with `vi ~/linux-lab/fit.py`. Copy it with the button in the corner of the box, press `i` in vi, and paste. Then press Esc and save with `:wq`. If the lines are shifted to the right, see "How do I paste a long text into vi?" in [Lecture 3](../notes/Note3.md). You do not have to understand every line; the aim is to run a program that needs packages.

```python
"""Fit the energy curve of the silicon scan and plot it."""
import glob

import matplotlib
matplotlib.use("Agg")  # draw to a file, no window needed
import matplotlib.pyplot as plt
import numpy as np

a, energy = [], []
for name in sorted(glob.glob("results/*.log")):
    text = open(name).read()
    if "NOT CONVERGED" in text:
        print("Skipped", name)
        continue
    for line in text.splitlines():
        if line.startswith("Lattice parameter"):
            a.append(float(line.split()[2]))
        if line.startswith("Total energy"):
            energy.append(float(line.split()[3]))

a = np.array(a)
energy = np.array(energy)

x = a - a.mean()  # centring the data makes the fit more stable
curve = np.poly1d(np.polyfit(x, energy, 3))
fine = np.linspace(x.min(), x.max(), 1001)
best = fine[np.argmin(curve(fine))] + a.mean()
print(f"Lowest calculated point: {a[np.argmin(energy)]:.2f} Angstrom")
print(f"Minimum of the fit:      {best:.3f} Angstrom")

plt.plot(a, energy, "o", label="calculated")
plt.plot(fine + a.mean(), curve(fine), label="cubic fit")
plt.xlabel("Lattice parameter (Angstrom)")
plt.ylabel("Energy (eV)")
plt.legend()
plt.savefig("fit.png", dpi=150)
```

```bash
cd ~/linux-lab
python fit.py
```

```text
$ cd ~/linux-lab
$ python fit.py
Skipped results/si_5.60.log
Lowest calculated point: 5.45 Angstrom
Minimum of the fit:      5.460 Angstrom
```

Look at the plot. On WSL2 run `explorer.exe fit.png`, on a Mac `open fit.png`. If you work on a server, copy the plot first. Run this in a terminal on your own computer, then open the file there:

```bash
scp username@server.example.ac.kr:linux-lab/fit.png .
```

```{figure} figures/fit.png
:width: 100%

The plot written by `fit.py`. The data are synthetic.
```

The line `matplotlib.use("Agg")` matters on servers. They have no screen, so a script that tries to open a window would fail.

## Seeing an environment fail

Leave the environment and run the script with the system Python.

```bash
conda deactivate
python3 fit.py
```

Unless NumPy and Matplotlib happen to be installed there, you get a `ModuleNotFoundError`. You will meet this message often, and the first thing to check is the environment. Activate it again before you continue.

```bash
conda activate materials
```

## Saving the environment

```bash
conda env export --from-history > environment.yml
cat environment.yml
```

```text
$ conda env export --from-history > environment.yml
$ cat environment.yml
name: materials
channels:
  - conda-forge
dependencies:
  - python=3.12
  - numpy
  - ase
  - matplotlib
prefix: /home/student/miniforge3/envs/materials
```

The file lists only what you asked for. The last line, `prefix`, is the location on your computer. It is not needed and can be deleted before you share the file.

Another person, or you on the server, can now build the same environment with one command:

```bash
conda env create -f environment.yml
```

## Exercises

1. Install pandas into `materials`. Then print the average band gap for each structure in `data/materials.csv` with a short Python command or script.
2. Create a second environment called `test` with Python 3.11 only. Show that `python --version` differs between the two, then delete `test`.
3. Use `conda list` and a pipe to count how many packages `materials` contains. Why are there many more than you asked for?
4. Find out how much disk space your Miniforge installation uses.

````{dropdown} Solutions
Exercise 1: run `conda install pandas`, then

```bash
python -c "import pandas as pd; print(pd.read_csv('data/materials.csv').groupby('structure')['band_gap_eV'].mean())"
```

```text
structure
diamond       2.416667
perovskite    3.250000
rocksalt      8.150000
rutile        3.000000
wurtzite      3.830000
zincblende    1.655000
Name: band_gap_eV, dtype: float64
```

One line of Python replaces a lot of shell work here. Choose the tool that fits.

Exercise 2:

```bash
conda create -n test python=3.11
conda activate test
python --version
conda activate materials
python --version
conda env remove -n test
```

Exercise 3: `conda list | grep -v "^#" | wc -l`. The others are dependencies, that is, packages needed by the ones you asked for.

Exercise 4: `du -sh ~/miniforge3`. The size is usually 2 GB or more. `conda clean --all` removes downloaded archives that are no longer needed.
````

## Dive deeper

- [conda: Managing environments](https://docs.conda.io/projects/conda/en/stable/user-guide/tasks/manage-environments.html)
- [ASE tutorials](https://wiki.fysik.dtu.dk/ase/)
