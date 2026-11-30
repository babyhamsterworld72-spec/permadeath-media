#!/bin/bash
# build.sh N : render silent video, bed, no-voice mux, cover, package
cd "$(dirname "$0")";N=$1;D=$(python3 -c "import json;print(json.load(open('../ep$N/timing.json'))['duration'])")
node render.js ep$N.html ../ep$N/ep${N}_video.mp4 $D && python3 ep${N}_audio.py && ./finish_novo.sh $N && python3 pkg.py $N && echo BUILT $N
