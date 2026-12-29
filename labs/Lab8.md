# Lab 8. Remote Access with SSH

In this lab you connect to a Linux server, set up a key and move files in both directions.

## Learning objectives

- Log in to a server with SSH
- Set up a key and a short name
- Copy files with `scp` and `rsync`

```{admonition} What you need
:class: note
Ask your instructor for the server address, your user name and, if needed, the port. In the commands below replace `username` and `server.example.ac.kr` with your own values. This page does not contain real server details, and you should not publish yours either.
```

If you did the earlier labs on the server, you already know how to log in and your practice files are already there. Start with the section on keys, and skip the step that sends `linux-lab` to the server.

## Logging in

On your own computer:

```bash
ssh username@server.example.ac.kr
```

If the server uses a special port, add `-p` and the number. Answer `yes` to the question about the fingerprint, then type your password. Nothing appears while you type.

Look around on the server:

```bash
hostname
pwd
ls
nproc
df -h ~
```

If you received a temporary password, change it now with `passwd`, unless your administrator told you to do it in another way. Leave with `exit`.

## Setting up a key

Again on your own computer, check first whether you already have a key.

```bash
ls ~/.ssh
```

If you see `id_ed25519` and `id_ed25519.pub`, skip the next command, because it would replace them. Otherwise create a key pair. Press Enter to accept the suggested file name and choose a passphrase.

```bash
ssh-keygen -t ed25519
```

Copy the public key to the server. Add `-p` and the port number if you need it.

```bash
ssh-copy-id username@server.example.ac.kr
```

Now make a short name for the server. Open the configuration file with `vi ~/.ssh/config`, press `i`, and add:

```text
Host mylab
    HostName server.example.ac.kr
    User username
    Port 22
```

Make the file private and test it.

```bash
chmod 600 ~/.ssh/config
ssh mylab
```

SSH now asks for the passphrase of your key instead of the server password.

## Transferring files

Log out, so that you are on your own computer. Send the practice folder to the server.

```bash
cd ~
scp -r linux-lab mylab:
```

The colon at the end is important. It means your home directory on the server. Without it, `scp` would make a local copy called `mylab`.

Check that the files have arrived. SSH can run a single command without opening a session:

```bash
ssh mylab ls linux-lab
```

Now fetch a file back. Run this on your own computer:

```bash
cd ~
scp mylab:linux-lab/data/materials.csv materials_copy.csv
```

`rsync` transfers only what has changed. Run it twice and compare what it prints.

```bash
rsync -av ~/linux-lab/results/ mylab:linux-lab/results/
```

## Exercises

1. Log in to the server, make a file `hello.txt` with `echo`, and log out. Fetch the file to your own computer.
2. Use `rsync -avn` to see which files would be transferred from `linux-lab/results/` on the server to your computer, without copying anything.
3. Run `hostname` on the server without opening a session.

```{dropdown} Solutions
Exercise 1: on the server `echo "Hello" > hello.txt` and `exit`, then on your own computer `scp mylab:hello.txt .`

Exercise 2: run `rsync -avn mylab:linux-lab/results/ ~/linux-lab/results/`. If the files are the same and have the same dates, no log file is listed. `scp` without `-p` does not keep dates, so files copied with it may be listed even though their contents are equal.

Exercise 3: `ssh mylab hostname`.
```
