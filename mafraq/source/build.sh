#!/bin/bash
# build.sh v1 -> out/v1_final.mp4
cd "$(dirname "$0")"; v=$1
node render.cjs $v && python3 audio.py out/${v}_sfx.json out/${v}_audio.wav && \
ffmpeg -y -v error -i out/${v}_video.mp4 -i out/${v}_audio.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out/${v}_final.mp4 && echo BUILT $v
