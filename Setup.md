# Setup

You have typed your first commands in the browser. Now you get a real terminal. This page is the hardest part of the course because every computer is different, so take your time. If something fails, look at [I Am Stuck](Stuck.md).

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
4. Choose a user name and a password. This is a new account only for Ubuntu; it does not have to be the same as in Windows. Use lower-case English letters without spaces for the name, and remember the password.
5. You now see a prompt like `mina@DESKTOP-AB12CD:~$`. Bring the system up to date and install the editor by typing these three lines, one after the other.

   ```bash
   sudo apt update
   sudo apt upgrade
   sudo apt install vim
   ```

   `sudo` asks for the password you have just chosen. If the computer asks `Do you want to continue? [Y/n]`, press Enter to agree. This can take several minutes.

From now on, whenever the course says "open a terminal", open **Ubuntu** from the Start menu.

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

macOS may print a message saying that the default shell is now zsh. You can ignore it.

| | In zsh | In bash |
|---|---|---|
| Your prompt | `mina@MacBook ~ %` | `bash-3.2$` |

The bash prompt on a Mac does not show where you are. Type `pwd` when you want to know. Commands that exist only on Linux are marked in the labs.

## Linux: Terminal

If your computer already runs Linux, you have everything you need. This applies to a desktop, a workstation and a server alike, and to any distribution, such as Ubuntu or Rocky Linux.

With a graphical desktop, open the application called **Terminal**. On Ubuntu, Ctrl + Alt + T also opens it. A server without a desktop shows a text login instead: type your user name and password, and you are in the shell.

Check which distribution you have and which shell you are using:

```bash
cat /etc/os-release
echo $SHELL
```

The second command normally prints `/bin/bash`. If it prints something else, type `bash` at the start of each lab.

The labs use `curl` and `vi`. If one of them is reported as `command not found`, install it. The command depends on the distribution.

| Distribution | Command |
|---|---|
| Ubuntu, Debian | `sudo apt install curl vim` |
| Rocky Linux, AlmaLinux, Fedora | `sudo dnf install curl vim` |

```{admonition} If other people use the same computer
:class: warning
On a shared machine you may not have administrator rights, and `sudo` will not work. Ask the administrator to install what is missing. Keep your files in your home directory.
```

If you use the Linux computer from another one over the network, connect with SSH first. [Lecture 8](notes/Note8.md) explains how.

## Practice files

All labs use one small folder called `linux-lab`. Download it into your home directory and unpack it.

```bash
cd ~
curl -LO https://github.com/shjoo-lab/linux-basics/raw/main/linux-lab.tar.gz
tar -xzf linux-lab.tar.gz
ls linux-lab
```

If you see this, everything works:

```text
README.txt  data  results  structures
```

Copy the four lines with the button in the corner of the box. [Lecture 1](notes/Note1.md) shows how to paste into a terminal. Do not worry about what the commands mean yet; the course explains each of them.

```{admonition} Starting again
:class: tip
If you delete or damage a practice file, run the `tar` command again in your home directory. It restores the original files.
```

Next: [Lab 1](labs/Lab1.md), your first commands in this terminal.
