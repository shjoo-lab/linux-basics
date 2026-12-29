#!/bin/bash
# Count the converged calculations
# Run it from linux-challenge: bash scripts/broken.sh

count = 0
for f in work/log/*.log
do
    if grep -q "Status: CONVERGED" "$f"
        count=$((count + 1))
    fi
done
echo "Converged: $cout"
