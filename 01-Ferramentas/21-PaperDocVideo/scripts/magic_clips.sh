#!/usr/bin/env bash
# Cut short clips from a finished render. Pick beat boundaries from `TIMES=1 python3 story.py`
# (add 0.35 s lead) so each clip starts on a fresh paper and ends on a full line.
#   scripts/magic_clips.sh in.mp4 out.mp4 START_SECONDS END_SECONDS
set -euo pipefail
ffmpeg -loglevel error -y -ss "$3" -to "$4" -i "$1" -c:v libx264 -crf 20 -preset medium \
  -af "afade=t=in:d=0.15,afade=t=out:st=$(python3 -c "print(max(0, $4-$3-0.4))"):d=0.4,loudnorm=I=-14:TP=-1.5:LRA=7" \
  -c:a aac -b:a 160k -movflags +faststart "$2"
echo "$2"
