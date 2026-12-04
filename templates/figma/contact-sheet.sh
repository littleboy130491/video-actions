#!/bin/bash
# usage: sheet.sh in.mp4 out.png "t1 t2 ..." [width]
in=$1; out=$2; ts=$3; w=${4:-180}; tmp=$(mktemp -d); i=0
for t in $ts; do ffmpeg -v error -ss $t -i $in -frames:v 1 -vf "scale=$w:-2,drawtext=text='$t':x=4:y=4:fontsize=14:fontcolor=white:box=1:boxcolor=black" $tmp/$(printf %03d $i).png; i=$((i+1)); done
ffmpeg -v error -y -pattern_type glob -i "$tmp/*.png" -vf "tile=${5:-8}x$(( (i+${5:-8}-1)/${5:-8} ))" -frames:v 1 $out; rm -r $tmp
