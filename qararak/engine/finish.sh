#!/bin/bash
# usage: finish.sh NN "boost_t0,boost_t1;..."  -> muxes voice+bed (voice dominant), builds IG cover version
set -e;N=$1;B=${2:-};D=../ep$N;cd "$(dirname "$0")"
VEXPR=1;IFS=';' read -ra R <<< "$B";for r in "${R[@]}";do [ -z "$r" ]&&continue;a=${r%,*};b=${r#*,};VEXPR="if(between(t,$a,$b),2.4,$VEXPR)";done
ffmpeg -v error -y -i $D/ep${N}_video.mp4 -i $D/voice_take1.mp3 -i bed$N.wav -filter_complex "[1:a]atempo=${SP:-1.05},adelay=100|100,highpass=f=80,equalizer=f=250:t=q:w=1:g=-3,equalizer=f=3000:t=q:w=1:g=4,volume='$VEXPR':eval=frame,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,volume=1.6,apad,asplit=2[v][sc];[2:a]volume=0.32[bd];[bd][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[duck];[v][duck]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest $D/ep${N}_final.mp4
node shootcover.js cover$N.html $D/cover.png
ffmpeg -y -v error -loop 1 -t 0.5 -i $D/cover.png -f lavfi -t 0.5 -i anullsrc=r=48000:cl=stereo -vf "scale=1080:1920,fps=30,format=yuv420p" -c:v libx264 -crf 17 -c:a aac -b:a 192k $D/cov.mp4
ffmpeg -v error -y -i $D/cov.mp4 -i $D/ep${N}_final.mp4 -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 17 -preset fast -c:a aac -b:a 192k $D/ep${N}_ig_cover.mp4
rm $D/cov.mp4;echo done $N $(ffprobe -v error -show_entries format=duration -of csv=p=0 $D/ep${N}_final.mp4)
