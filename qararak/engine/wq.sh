#!/bin/bash
# wq.sh : worker; claims next ep with voice and no lock, runs voiced.sh
cd "$(dirname "$0")"
for N in "$@"; do
  [ -f ../ep$N/voice_take1.mp3 ] || continue
  mkdir /tmp/vlock_$N 2>/dev/null || continue
  ./voiced.sh $N
done
