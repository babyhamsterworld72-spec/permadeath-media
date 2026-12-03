#!/bin/bash
# Hybrid: finishH.sh NN -> render epNNh.html, reuse the audio of epNN_final.mp4, IG version with existing cover first
set -e;N=$1;D=../ep$N;cd "$(dirname "$0")"
node render.js ep${N}h.html $D/ep${N}h_video.mp4 $(python3 -c "import json;print(json.load(open('$D/timing.json'))['duration'])")
ffmpeg -v error -y -i $D/ep${N}h_video.mp4 -i $D/ep${N}_final.mp4 -map 0:v -map 1:a -c:v libx264 -crf 22 -maxrate 6M -bufsize 12M -preset fast -pix_fmt yuv420p -c:a copy -shortest $D/ep${N}h_final.mp4
ffmpeg -y -v error -loop 1 -t 0.5 -i $D/cover.png -f lavfi -t 0.5 -i anullsrc=r=48000:cl=stereo -vf "scale=1080:1920,fps=30,format=yuv420p" -c:v libx264 -crf 17 -c:a aac -b:a 192k $D/covh.mp4
ffmpeg -v error -y -i $D/covh.mp4 -i $D/ep${N}h_final.mp4 -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 22 -maxrate 6M -bufsize 12M -preset fast -c:a aac -b:a 192k $D/ep${N}h_ig_cover.mp4
rm $D/covh.mp4 $D/ep${N}h_video.mp4;echo done $N $(ffprobe -v error -show_entries format=duration -of csv=p=0 $D/ep${N}h_final.mp4)
