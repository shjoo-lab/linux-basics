# Remote Access with SSH

```{admonition} In this chapter
:class: tip
Log in to the cluster from your own computer, and move files between the two.
```

## The idea

```{figure} figures/n8_ssh.png
:width: 100%

`ssh` takes you to the server. `scp` and `rsync` carry files back and forth.
```

The server is usually the entrance to an HPC cluster: many computers in a server room that do the heavy calculations. [Lecture 9](Note9.md) shows how to use them. First you have to get in.

A server has no screen for you. You use its shell through your own terminal, and everything you learned so far works there too.

```{admonition} Always check where you are
:class: warning
Look at the prompt. `student@laptop` is your computer, `student@server` is the server. With two windows open it is easy to delete a file in the wrong place.
```

## Log in with SSH

```bash
ssh username@server.example.ac.kr
```

| Part | Meaning |
|---|---|
| `username` | Your account on the server |
| `server.example.ac.kr` | Its address (this one is only an example) |
| `-p 2222` | Add this if the server uses a special port |

Nothing appears while you type your password. That is normal. Type `exit` to leave.

:::{dropdown} It asks about a "fingerprint". What should I do?
At the first connection, SSH shows the fingerprint of the server so that you can check it is the right one. Compare it with the one from your administrator, if you have it, and type `yes`.

If a warning says later that the host key has **changed**, stop and ask the administrator. The server may have been reinstalled, but somebody could also be imitating it.
:::

## Log in with a key

A key is safer than a password and saves typing.

```{figure} figures/n7_keys.png
:width: 100%

A key pair has two halves. Only the public half goes to the server.
```

| Step | On your own computer |
|---|---|
| 1. Make a key pair | `ssh-keygen -t ed25519` |
| 2. Copy the public half | `ssh-copy-id username@server.example.ac.kr` |

Choose a passphrase when you are asked. It protects the key if your laptop is lost.

You can also give the server a short name in the file `~/.ssh/config`. After that, `ssh mylab` is enough.

```text
Host mylab
    HostName server.example.ac.kr
    User username
```

## Send and fetch files

Run these on **your own computer**. The colon `:` marks the side that is on the server.

| Task | Command |
|---|---|
| Send a file | `scp input.txt mylab:project/` |
| Fetch a file | `scp mylab:project/output.log .` |
| Send a directory | `scp -r structures mylab:project/` |
| Fetch only what is new | `rsync -av mylab:project/results/ results/` |

Add `-n` to `rsync` to see what it would do without doing it.

## Keep working when the connection breaks

If the network fails, programs you started in that terminal are usually stopped. `tmux` keeps them alive on the server.

| Task | Command |
|---|---|
| Start a session with a name | `tmux new -s work` |
| Leave it running and go | Ctrl + B, then `d` |
| Come back later | `tmux attach -t work` |

This is for editing and small tasks. Real calculations go to the job scheduler ([Lecture 9](Note9.md)).

## When something goes wrong

| Message | What to check |
|---|---|
| `Connection timed out` | Is the address right? Do you need the campus network or a VPN? A special port? |
| `Connection refused` | Is the port right? Is the server running? |
| `Permission denied` | User name, password, or the key was not copied |
| `UNPROTECTED PRIVATE KEY FILE` | `chmod 600 ~/.ssh/id_ed25519` |

## Quick check

:::{dropdown} 1. Which key goes to the server?
The public one, `id_ed25519.pub`. The private key never leaves your computer.
:::

:::{dropdown} 2. You want to download a result. Where do you run `scp`?
On your own computer, not on the server.
:::

:::{dropdown} 3. You ran `scp file.txt mylab` and nothing arrived on the server. Why?
The colon is missing. Without it, `scp` makes a local copy called `mylab`. Write `scp file.txt mylab:`.
:::

:::{dropdown} 4. How do you know on which computer you are?
Look at the prompt, or type `hostname`.
:::

Next: [Lab 8](../labs/Lab8.md), log in and move some files.
