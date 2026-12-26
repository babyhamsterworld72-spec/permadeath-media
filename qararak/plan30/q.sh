#!/bin/bash
# q.sh a b c.. : render episodes, 3 at a time
printf '%s\n' "$@" | xargs -P3 -I{} sh -c 'python3 build.py render {} >> /tmp/p30/log.txt 2>&1'
echo "QDONE $*" >> /tmp/p30/log.txt
