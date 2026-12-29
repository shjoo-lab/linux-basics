# Setup

You need a terminal with a Unix-style shell. Windows users install Ubuntu through WSL2. Mac users already have everything they need.

## Windows: Ubuntu on WSL2

WSL2 (Windows Subsystem for Linux) runs a real Linux system inside Windows 10 or 11.

1. Open the Start menu, type `PowerShell`, right-click it and choose **Run as administrator**.
2. Run the command below, then restart the computer when asked.

   ```powershell
   wsl --install -d Ubuntu
   ```

3. Open **Ubuntu** from the Start menu. The first start takes a few minutes.
4. Choose a user name (lower-case letters, no spaces) and a password.
5. Bring the system up to date.

   ```bash
   sudo apt update
   sudo apt upgrade
   ```

```{admonition} The password does not appear
:class: note
When you type a password in a terminal, nothing is shown, not even dots. This is normal. Type it and press Enter.
```

```{admonition} Keep your work in the Linux home directory
:class: warning
Your Windows files are visible in Ubuntu under `/mnt/c`, but working there is slow and file permissions behave differently. Keep course files in your Linux home directory, `~`. To open the current Linux directory in Windows Explorer, run `explorer.exe .` (the dot is part of the command).
```

If the installation fails, see Microsoft's [WSL installation guide](https://learn.microsoft.com/en-us/windows/wsl/install) and its troubleshooting page. A common cause is that virtualisation is switched off in the computer's BIOS/UEFI settings.

## Mac: Terminal

Press Command + Space, type `Terminal` and press Enter.

macOS is not Linux, but it is also a Unix system and the commands in this course work the same way. There is one difference to remember. The default shell on a Mac is zsh, while Linux servers normally use bash. At the start of each lab, type `bash` and press Enter to switch.

```bash
bash
```

macOS may print a message saying that the default shell is now zsh. You can ignore it. Commands that exist only on Linux are marked in the labs.

## Practice files

All labs use one small folder called `linux-lab`. Download it into your home directory and unpack it.

```bash
cd ~
curl -LO https://github.com/shjoo-lab/linux-basics/raw/main/linux-lab.tar.gz
tar -xzf linux-lab.tar.gz
ls linux-lab
```

You should see `README.txt` and three directories: `data`, `results` and `structures`. Do not worry about what these commands mean yet; every one of them is explained in the course.

```{admonition} Starting again
:class: tip
If you delete or damage a practice file, run the `tar` command again in your home directory. It restores the original files.
```
