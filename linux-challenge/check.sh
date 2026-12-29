#!/bin/bash
# Checks the Linux Basics challenge. It only reads your files.
# Usage: bash check.sh   (inside linux-challenge)

cd "$(dirname "$0")" || exit 1
passed=0
ok()  { echo "[ OK ]  $1"; passed=$((passed + 1)); }
no()  { echo "[ -- ]  $1"; echo "        $2"; }

# 1
t="1. Collect the files"
n=$(ls work/logs 2>/dev/null | wc -l | tr -d ' ')
raw=$(ls raw/*/*.log 2>/dev/null | wc -l | tr -d ' ')
if [ "$raw" != 16 ]; then no "$t" "raw/ has $raw log files instead of 16. Copy, do not move. Unpack the challenge again."
elif [ ! -d work/logs ]; then no "$t" "There is no directory work/logs."
elif ls work/logs | grep -qv '\.log$'; then no "$t" "work/logs contains something that is not a .log file."
elif [ "$n" != 16 ]; then no "$t" "work/logs has $n files, but 16 are needed."
else ok "$t"; fi

# 2
t="2. Find the failed calculations"
if [ ! -s work/failed.txt ]; then no "$t" "work/failed.txt does not exist or is empty."
elif [ "$(wc -l < work/failed.txt | tr -d ' ')" != 2 ]; then no "$t" "work/failed.txt has $(wc -l < work/failed.txt | tr -d ' ') lines, but 2 files failed."
elif grep -q 'mgo_4.10.log$' work/failed.txt && grep -q 'mgo_4.32.log$' work/failed.txt; then ok "$t"
else no "$t" "These are not the names of the files that did not converge."; fi

# 3
t="3. Make a table"
if [ ! -s work/energies.txt ]; then no "$t" "work/energies.txt does not exist or is empty."
elif awk 'NF != 2 || $1 !~ /^4\.[0-9]+$/ || $2 !~ /^-47\.[0-9]+$/ {bad = 1} END {exit !bad}' work/energies.txt; then no "$t" "Every line must have two numbers, for example: 4.20 -47.61056"
elif grep -qE '^4\.(10|32) ' work/energies.txt; then no "$t" "A calculation that did not converge is in the table."
elif [ "$(wc -l < work/energies.txt | tr -d ' ')" != 14 ]; then no "$t" "The table has $(wc -l < work/energies.txt | tr -d ' ') lines, but 14 are needed."
elif ! awk 'NR > 1 && $2 < last {bad = 1} {last = $2} END {exit bad}' work/energies.txt; then no "$t" "Sort by energy, lowest first."
else ok "$t"; fi

# 4
t="4. Protect the raw data"
open=$(ls -l raw/*/*.log | cut -c1-10 | grep -c w)
if [ "$open" != 0 ]; then no "$t" "$open log files in raw/ can still be changed by somebody."
elif [ ! -r raw/monday/mgo_4.08.log ]; then no "$t" "You can no longer read the files. Give back read permission."
else ok "$t"; fi

# 5
t="5. Repair a script"
out=$(bash scripts/broken.sh 2>&1)
if [ "$out" = "Converged: 14" ]; then ok "$t"
else no "$t" "It should print only 'Converged: 14'. It prints:"; echo "$out" | head -n 4 | sed 's/^/          /'; fi

# 6
t="6. Write a script"
s=scripts/cycles.sh
if [ ! -f "$s" ]; then no "$t" "There is no $s."
elif [ ! -x "$s" ]; then no "$t" "$s is not executable."
else
    good=1
    for a in monday/mgo_4.08 tuesday/mgo_4.10 wednesday/mgo_4.18
    do
        want=$(grep -c "^SCF cycle " "raw/$a.log")
        got=$("./$s" "raw/$a.log" 2>/dev/null | tr -d ' ')
        [ "$want" = "$got" ] || good=0
    done
    if [ "$good" = 1 ]; then ok "$t"; else no "$t" "It must print only the number of SCF cycles, for any file you give it."; fi
fi

# 7
t="7. Run a Python program"
if [ ! -s work/result.txt ]; then no "$t" "work/result.txt does not exist or is empty."
elif grep -q "Points used: 14" work/result.txt && grep -q "MgO lattice parameter: 4\.23[0-9] Angstrom" work/result.txt; then ok "$t"
else no "$t" "work/result.txt does not contain the expected output of fit.py. Is task 3 done?"; fi

# 8
t="8. Pack your work"
if [ ! -f work.tar.gz ]; then no "$t" "There is no work.tar.gz in linux-challenge."
elif tar -tzf work.tar.gz 2>/dev/null | grep -q '^\(\./\)\{0,1\}work/result.txt$'; then ok "$t"
else no "$t" "work.tar.gz does not contain work/result.txt."; fi

echo
echo "$passed of 8 done"
if [ "$passed" = 8 ]; then echo "You can use Linux. Well done!"; fi
