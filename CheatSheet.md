# Command Summary

## Moving around

| Command | What it does |
|---|---|
| `pwd` | Print the current directory |
| `ls`, `ls -l`, `ls -a` | List files; with details; including hidden files |
| `ls -lh`, `ls -lt`, `ls -lS` | Readable sizes; newest first; largest first |
| `cd dir`, `cd ..`, `cd ~`, `cd -` | Go to a directory; up one level; home; back to the previous one |
| `man cmd`, `cmd --help` | Show help |

## Files and directories

| Command | What it does |
|---|---|
| `mkdir dir`, `mkdir -p a/b` | Make a directory; make nested directories |
| `touch f`, `echo "text" > f` | Make an empty file; make a file with one line |
| `cp a b`, `cp -r dir1 dir2` | Copy a file; copy a directory |
| `mv a b` | Move or rename |
| `rmdir dir` | Delete an empty directory |
| `rm file`, `rm -r dir` | Delete a file; delete a directory with everything in it. **There is no undo** |
| `cat f`, `less f` | Print a file; read it page by page (`q` quits) |
| `head -n 5 f`, `tail -n 5 f`, `tail -f f` | First lines; last lines; follow a growing file |
| `find . -name "*.log"` | Find files by name |
| `du -sh dir`, `df -h` | Size of a directory; free disk space |
| `tar -czf a.tar.gz dir`, `tar -xzf a.tar.gz` | Pack; unpack |

## vi

| Key | What it does |
|---|---|
| `vi f` | Open or make a file |
| `i`, Esc | Start typing; stop typing |
| `:wq`, `:w`, `:q!` | Save and leave; save; leave without saving (then Enter) |
| `o`, `x`, `dd`, `u` | New line below; delete a character; delete a line; undo |
| `yy`, `p` | Copy a line; paste it |
| `gg`, `G`, `:12` | First line; last line; line 12 |
| `/word`, `n` | Search; next match |

## Text

| Command | What it does |
|---|---|
| `grep word f`, `grep -i`, `-v`, `-c`, `-l`, `-r` | Find lines; ignore case; invert; count; list file names; search directories |
| `wc -l f` | Count lines |
| `sort -n f`, `sort -t, -k2,2n f` | Sort as numbers; sort a CSV file by column 2 |
| `uniq -c` | Count repeated neighbouring lines |
| `cut -d, -f1 f` | Take column 1 of a CSV file |
| `awk '{print $1, $3}' f` | Print columns 1 and 3 |
| `sed 's/old/new/g' f` | Replace text in the output |
| `cmd > f`, `cmd >> f`, `cmd 2> f` | Write output to a file; append; write errors to a file |
| `cmd1 \| cmd2` | Send the output of one command to the next |

## Permissions, processes, environment

| Command | What it does |
|---|---|
| `chmod u+x f`, `chmod go-w f`, `chmod 750 f` | Let the owner run it; group and others may not change it; set permissions exactly |
| `ps -u $USER`, `top` | List your processes; watch the system (`q` quits) |
| `cmd &`, `jobs`, `fg`, `kill PID` | Run in the background; list; bring back; stop |
| `echo $VAR`, `export VAR=value` | Show a variable; set it for programs you start |
| `which cmd` | Show where a command is |

## Python environments

| Command | What it does |
|---|---|
| `conda create -n name python=3.12 numpy` | Make an environment with packages |
| `conda activate name`, `conda deactivate` | Switch an environment on; off |
| `conda install pkg`, `conda list` | Add a package; list packages |
| `conda env list` | List all environments |
| `python -m pip install pkg` | Install with pip into the active environment |
| `conda env export --from-history > environment.yml` | Record the packages you asked for |
| `conda env create -f environment.yml` | Rebuild an environment from a file |
| `conda env remove -n name` | Delete an environment |

## Remote work

| Command | What it does |
|---|---|
| `ssh user@host` | Log in to a server |
| `scp f user@host:dir/` | Copy a file to a server |
| `rsync -av dir/ user@host:dir/` | Synchronise a directory |
| `qsub job.sh`, `qstat -u $USER`, `qdel ID` | Submit, list and delete PBS jobs |

## Keys

| Key | What it does |
|---|---|
| Tab | Complete a name |
| Up / Down | Earlier and later commands |
| Ctrl + R | Search earlier commands |
| Ctrl + C | Stop the running command |
| Ctrl + D | End the input, or log out |
| Ctrl + A / Ctrl + E | Jump to the start / end of the line |
