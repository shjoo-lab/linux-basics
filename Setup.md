# Setup

You need a terminal with a Unix-style shell. Follow the section for your operating system, then download the practice files at the end of this page.

| Operating system | What to do |
|---|---|
| Windows | Install [Ubuntu on WSL2](#windows-ubuntu-on-wsl2) |
| Mac | Open the [Terminal](#mac-terminal); nothing to install |
| Linux | Open a [terminal](#linux-terminal); nothing to install |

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

## Linux: Terminal

If your computer already runs Linux, you have everything you need. This applies to a desktop, a workstation and a server alike, and to any distribution, such as Ubuntu or Rocky Linux.

With a graphical desktop, open the application called **Terminal**. On Ubuntu, Ctrl + Alt + T also opens it. A server without a desktop shows a text login instead: type your user name and password, and you are in the shell.

Check which distribution you have and which shell you are using:

```bash
cat /etc/os-release
echo $SHELL
```

The second command normally prints `/bin/bash`. If it prints something else, type `bash` at the start of each lab.

The labs use `curl` and `nano`. If one of them is reported as `command not found`, install it. The command depends on the distribution.

| Distribution | Command |
|---|---|
| Ubuntu, Debian | `sudo apt install curl nano` |
| Rocky Linux, AlmaLinux, Fedora | `sudo dnf install curl nano` |

```{admonition} If other people use the same computer
:class: warning
On a shared machine you may not have administrator rights, and `sudo` will not work. Ask the administrator to install what is missing, or use `vi` instead of `nano`. Keep your files in your home directory.
```

If you use the Linux computer from another one over the network, connect with SSH first. [Lecture 7](notes/Note7.md) explains how.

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
