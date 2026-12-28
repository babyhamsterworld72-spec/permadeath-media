#!/bin/bash
# voice.sh NN voice.mp3 [tempo=1.05] : after align.py + `build.py render NN` -> /tmp/p30/NN/final.mp4 (voice over ducked music/SFX) and ig.mp4 (cover as first frames, for Instagram)
set -e;D=/tmp/p30/$1
A="[1:a]aresample=48000,atempo=${3:-1.05},adelay=100:all=1,highpass=f=80,equalizer=f=250:t=q:w=1:g=-3,equalizer=f=3000:t=q:w=1:g=3,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,volume=1.6,apad,asplit=2[v][sc];[2:a]aresample=48000,volume=0.32[bd];[bd][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=300[duck];[v]aformat=channel_layouts=stereo[v2];[duck]aformat=channel_layouts=stereo[d2];[v2][d2]amix=inputs=2:normalize=0:duration=first"
I="-i $D/v.mp4 -i $2 -i $D/bed.wav"
T=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $D/v.mp4)
M=$(ffmpeg -hide_banner $I -t $T -filter_complex "$A,loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json[a]" -map "[a]" -t $T -f null - 2>&1 | tail -12)
g(){ echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -v error -y $I -filter_complex "$A,loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,alimiter=limit=0.7:level=false[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -t $T -movflags +faststart $D/final.mp4
ffmpeg -v error -y -loop 1 -framerate 30 -t 0.2 -i $D/cover.jpg -f lavfi -t 0.2 -i anullsrc=r=48000:cl=stereo -i $D/final.mp4 -filter_complex "[0:v]scale=1080:1920,setsar=1,fps=30,format=yuv420p[c];[2:v]setsar=1,fps=30,format=yuv420p[m];[c][1:a][m][2:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 17 -preset fast -c:a aac -b:a 192k -movflags +faststart $D/ig.mp4
echo "done $1 $T $(g input_i)"
