# Setup

You need a terminal with a Unix-style shell. Choose the section that fits you, then download the practice files at the end of this page.

| You have | What to do |
|---|---|
| A Windows computer | Install [Ubuntu on WSL2](#windows-ubuntu-on-wsl2) |
| A Mac | Open the [Terminal](#mac-terminal); nothing to install |
| A Linux computer | Open a terminal; nothing to install |
| An account on a remote server | [Connect with SSH](#remote-server-ssh) from any computer |

If you have a server account, you can do Labs 1 to 6 there and do not need WSL2. A Linux system on your own computer is still useful, because it works without a network connection and you cannot disturb anyone else.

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

## Remote server: SSH

A remote server is a computer somewhere else, such as the cluster of a research group, that you use through the network. Research servers nearly always run Linux, so you only need a way to connect.

You need the server address and a user name from your instructor or administrator. Many servers can be reached only from the campus network or through a VPN, so ask about this too.

1. Open a terminal on your own computer. On Windows, open **PowerShell** from the Start menu; Windows 10 and 11 normally include the `ssh` program. On a Mac, open **Terminal**.
2. Log in. Replace the user name and address with your own.

   ```bash
   ssh username@server.example.ac.kr
   ```

   If you were given a port number, add it with `-p`, for example `ssh -p 2222 username@server.example.ac.kr`.
3. At the first connection, check the fingerprint if you were given one, and answer `yes`. Then type your password. Nothing appears while you type.
4. The prompt now shows the name of the server. Every command you type runs there, not on your own computer.
5. Type `exit` to log out.

Lecture 7 explains how SSH works and how to log in with a key instead of a password.

```{admonition} You are sharing this computer
:class: warning
The labs are light enough for a login node, but do not run real calculations there. You have no administrator rights, so commands that start with `sudo` will not work, and you do not need them for the labs. Keep all files in your home directory.
```

Some things differ from working on your own computer:

- If `nano` is not installed, use `vi` instead. Lecture 2 explains the basic keys.
- Windows and Mac programs cannot open files on the server directly. Copy a file to your own computer first, as shown in Lab 6.
- If the server has no internet access, download the practice files on your own computer and send them with `scp`:

  ```bash
  scp linux-lab.tar.gz username@server.example.ac.kr:
  ```

  With a special port, use a capital `-P`, as in `scp -P 2222`.

## Practice files

All labs use one small folder called `linux-lab`. Download it into your home directory and unpack it. If you work on a server, log in first and run the commands there.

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
