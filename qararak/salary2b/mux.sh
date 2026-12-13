#!/bin/bash
# mux.sh out.mp4 [voice_raw.mp3 tempo]
O=$1;VO=$2;TP=${3:-1.0};D=$(python3 -c "import json;print(json.load(open('tl.json'))['END'])")
ffmpeg -v error -y -i base.mp4 -i ov.mov -filter_complex "[0:v][1:v]overlay=format=auto,format=yuv420p" -c:v libx264 -crf 18 -preset fast -t $D vid.mp4
if [ -n "$VO" ]; then
ffmpeg -y -loglevel error -i $VO -af "atempo=$TP,volume=2.2:enable='between(t,26.0,28.8)',highpass=f=80,equalizer=f=250:t=q:w=1:g=-3,equalizer=f=3000:t=q:w=1:g=4,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,volume=1.6" -ac 1 -ar 44100 voice_proc.wav
else ffmpeg -y -loglevel error -f lavfi -i anullsrc=r=44100:cl=mono -t 1 voice_proc.wav; fi
FC="[1:a]apad,asplit=2[v][vsc];[3:a]volume=0.5[m];[2:a]volume=0.9[s];[m][s]amix=inputs=2:normalize=0[bed];[bed][vsc]sidechaincompress=threshold=0.03:ratio=8:attack=15:release=250[bd];[v][bd]amix=inputs=2:normalize=0:duration=first,atrim=0:$D,asetpts=N/SR/TB"
IN="-i vid.mp4 -i voice_proc.wav -i sfx.wav -i music.wav"
I=$(ffmpeg -hide_banner $IN -filter_complex "$FC,ebur128[a]" -map "[a]" -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
G=$(python3 -c "print(-14.5-($I))"); echo "measured $I gain $G"
ffmpeg -y -loglevel error $IN -filter_complex "$FC,volume=${G}dB,alimiter=limit=0.84:attack=3:release=60:level=false,aresample=44100[a]" -map 0:v -map "[a]" -c:v libx264 -crf 21 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -c:a aac -b:a 192k "$O"
