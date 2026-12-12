#!/bin/bash
# voiced.sh N : after ../epN/voice_take1.mp3 exists -> align, render, bed, mux with voice, cover, package
cd "$(dirname "$0")";N=$1
python3 align_silence.py ../ep$N && python3 align_timing.py ../ep$N timing$N.js ../ep$N/script.txt ${SP:-1.05} && \
D=$(python3 -c "import json;print(json.load(open('../ep$N/timing.json'))['duration'])") && \
node render.js ep$N.html ../ep$N/ep${N}_video.mp4 $D && python3 ep${N}_audio.py && ./finish.sh $N && python3 pkg.py $N && echo VOICED $N
