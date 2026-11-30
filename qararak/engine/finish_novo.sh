#!/bin/bash
# usage: finish_novo.sh NN -> preview without voiceover (music bed only) + cover + IG version. Real voice later via finish.sh
set -e;N=$1;D=../ep$N;cd "$(dirname "$0")"
ffmpeg -v error -y -i $D/ep${N}_video.mp4 -i bed$N.wav -filter_complex "[1:a]volume=0.55,loudnorm=I=-16:TP=-1.5[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest $D/ep${N}_novoice.mp4
node shootcover.js cover$N.html $D/cover.png
ffmpeg -y -v error -loop 1 -t 0.5 -i $D/cover.png -f lavfi -t 0.5 -i anullsrc=r=48000:cl=stereo -vf "scale=1080:1920,fps=30,format=yuv420p" -c:v libx264 -crf 17 -c:a aac -b:a 192k $D/cov.mp4
ffmpeg -v error -y -i $D/cov.mp4 -i $D/ep${N}_novoice.mp4 -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 17 -preset fast -c:a aac -b:a 192k $D/ep${N}_ig_cover_novoice.mp4
rm $D/cov.mp4;echo done-novo $N
