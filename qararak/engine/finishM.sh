#!/bin/bash
# Moda-still version: finishM.sh NN -> ../epNN/epNNm_final.mp4, epNNm_ig_cover.mp4, cover_m.png (same voice mix as finish.sh, atempo 1.05)
set -e;N=$1;D=../ep$N;cd "$(dirname "$0")"
node render.js ep${N}m.html $D/ep${N}m_video.mp4 $(python3 -c "import json;print(json.load(open('$D/timing.json'))['duration'])")
ffmpeg -v error -y -i $D/ep${N}m_video.mp4 -i $D/voice_take1.mp3 -i bed$N.wav -filter_complex "[1:a]atempo=1.05,adelay=100|100,highpass=f=80,equalizer=f=250:t=q:w=1:g=-3,equalizer=f=3000:t=q:w=1:g=4,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,volume=1.6,apad,asplit=2[v][sc];[2:a]volume=0.32[bd];[bd][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[duck];[v][duck]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[a]" -map 0:v -map "[a]" -c:v libx264 -crf 22 -maxrate 6M -bufsize 12M -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -shortest $D/ep${N}m_final.mp4
node shootcover.js cover${N}m.html $D/cover_m.png
ffmpeg -y -v error -loop 1 -t 0.5 -i $D/cover_m.png -f lavfi -t 0.5 -i anullsrc=r=48000:cl=stereo -vf "scale=1080:1920,fps=30,format=yuv420p" -c:v libx264 -crf 17 -c:a aac -b:a 192k $D/covm.mp4
ffmpeg -v error -y -i $D/covm.mp4 -i $D/ep${N}m_final.mp4 -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 22 -maxrate 6M -bufsize 12M -preset fast -c:a aac -b:a 192k $D/ep${N}m_ig_cover.mp4
rm $D/covm.mp4 $D/ep${N}m_video.mp4;echo done $N $(ffprobe -v error -show_entries format=duration -of csv=p=0 $D/ep${N}m_final.mp4)
