#!/bin/bash
# mux.sh video.mp4 out.mp4  (voice + sfx + music, voice-dominant, two-pass linear loudnorm -14)
V=$1;O=$2;D=39.505
FC="[1:a]apad,asplit=2[v][vsc];[3:a]volume=0.55[m];[2:a]volume=0.9[s];[m][s]amix=inputs=2:normalize=0[bed];[bed][vsc]sidechaincompress=threshold=0.03:ratio=8:attack=15:release=250[bd];[v][bd]amix=inputs=2:normalize=0:duration=first,atrim=0:$D,asetpts=N/SR/TB"
ffmpeg -y -loglevel error -i /mnt/project-files/relaunch/voice/ep47_voice.mp3 -af "atempo=1.07,highpass=f=80,equalizer=f=250:t=q:w=1:g=-3,equalizer=f=3000:t=q:w=1:g=4,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,volume=1.6,adelay=delays=2400:all=1" -ac 1 -ar 44100 voice_proc.wav
IN="-i $V -i voice_proc.wav -i sfx.wav -i music.wav"
I=$(ffmpeg -hide_banner $IN -filter_complex "$FC,ebur128[a]" -map "[a]" -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
G=$(python3 -c "print(-14.5-($I))"); echo "measured $I LUFS, gain $G dB"
ffmpeg -y -loglevel error $IN -filter_complex "$FC,volume=${G}dB,alimiter=limit=0.84:attack=3:release=60:level=false,aresample=44100[a]" -map 0:v -map "[a]" -c:v libx264 -crf 20 -maxrate 6M -bufsize 12M -pix_fmt yuv420p -c:a aac -b:a 192k "$O"
