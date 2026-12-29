"""Find the minimum of the energy curve in work/energies.txt."""
import numpy as np

a, energy = np.loadtxt("work/energies.txt", unpack=True)
x = a - a.mean()
curve = np.poly1d(np.polyfit(x, energy, 3))
fine = np.linspace(x.min(), x.max(), 2001)
best = fine[np.argmin(curve(fine))] + a.mean()
print(f"Points used: {len(a)}")
print(f"MgO lattice parameter: {best:.3f} Angstrom")
