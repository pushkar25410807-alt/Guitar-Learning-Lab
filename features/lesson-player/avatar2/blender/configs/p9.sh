. /tmp/av/final.sh
GS3=$(echo "$GS" | sed 's/,"lroll":-60//; s/"lhv":-0.075,"lhw":-0.02,"lav":0.03,"law":0.05,//'),'"lhv":-0.1,"lhw":0.0,"lfw":0.35,"curlL":[55,75,50]'
SEAT='"pose":"seated","neckup":34'; STND='"pose":"standing","neckup":40,"gz":0.1'
Q(){ /tmp/bvenv/bin/python -I build.py -- "{\"out\":\"/tmp/av/x.png\",$GS3,$1,\"res\":[16,16],\"samples\":1,\"nosuit\":true,$MF,$JKF,\"assets\":{$AS,$CLF}}" 2>&1 | grep -E "TWIST|WRIST BEND" | tr '\n' ' '; echo; }
