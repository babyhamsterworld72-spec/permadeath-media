#!/bin/bash
# vq.sh N1 N2 ... : waits for each voice file then runs voiced.sh
cd "$(dirname "$0")";for N in "$@";do while [ ! -f ../ep$N/voice_take1.mp3 ];do sleep 5;done;./voiced.sh $N;done
