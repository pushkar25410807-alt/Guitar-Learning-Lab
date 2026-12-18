. /tmp/av/rooms.sh
ORN='"chain":0.866,"pendant":true,"earrings":{"r":0.0065,"t":0.0008},"wristband":["L"],"bandc":"d8b25a","bandr":0.25,"bandm":1.0,"bandn":2,"bandR":0.027,"bandt":0.001'
BTP=$BT',"teeprint":{"img":"/tmp/av/tees/sketch_l.png","rect":[-0.06,0.06,0.745,0.825]}'
JS(){ echo '"jacket":{"color":"'$1'","rough":0.95,"fabric":true,"bump":0.08,"open":0.1,"neck":0.88,"len":'${2:-0.66}',"vee":0.1,"tape":"'$1'","loft":0.008,"cut":true,"rolled":0.12,"cuffw":0.1,"cuffup":0.01,"tapetop":0.0}'; }
FP(){ /tmp/bvenv/bin/python -I build.py -- "{\"out\":\"/tmp/av/$1.png\",$2,\"nosuit\":true,$F,$ORN,$3\"assets\":{$HB,$BTP}}" 2>&1 | grep -E "Traceback|Error|line [0-9]" | head -4; }
PS='"shot":"portrait","yaw":8,"res":[420,532],"samples":20,"bg":"e6dccd"'
