. /tmp/av/base6.sh
JKF=$(echo "$JK" | sed 's/"cut":true,/"cut":true,"rolled":0.2,"cuffw":0.13,"cuffup":0.01,/')
CLF='"clothes":["clothes/male_casualsuit06/male_casualsuit06.mhclo","clothes/shoes05/shoes05.mhclo"],"lowertint":"keep","uppercolor":"f2f0ec","teeprint":{"img":"/tmp/av/tees/sketch.png","rect":[-0.115,0.115,0.62,0.79]}'
MF=$(echo "$M" | sed 's/,"wristband":\["L"\]//')
FR(){ /tmp/bvenv/bin/python -I build.py -- "{\"out\":\"/tmp/av/$1.png\",$2,\"samples\":${S:-16},\"nosuit\":true,$MF,$JKF,\"assets\":{$AS,$CLF}}" 2>&1 | grep -E "SEAT|Traceback|Error|line " | head -6; }
GS='"fret":5,"lhv":-0.075,"lhw":-0.02,"lav":0.03,"law":0.05,"lroll":-60,"mic":true,"rhv":0.065,"rhu":0.02'
