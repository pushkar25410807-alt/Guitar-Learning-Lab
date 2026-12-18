. /tmp/av/brit.sh
MV=$(echo "$MF" | sed 's/"weight":0.56}/"weight":0.5,"african":0.0,"asian":0.0,"caucasian":1.0}/; s|"targets":{[^}]*}|"targets":{"head/head-oval":0.45,"nose/nose-scale-vert-incr":0.3,"chin/chin-prominent-incr":0.3,"nose/nose-point-width-decr":0.3,"mouth-corner-puller":0.45,"mouth-upward-retraction":0.15}|; s/"skin":"b98258"/"skin":"e8c2a8"/; s/,"chain":0.842//')
AV=$(echo "$AS" | sed 's/,"hairtint":"3a3632"//; s#skins/middleage_caucasian_male/middleage_caucasian_male.mhmat#skins/young_caucasian_male/young_caucasian_male.mhmat#; s/"skintint":"b07a55","skinmix":0.6/"skintint":"e8c2a8","skinmix":0.35/; s/"eyebrowstint":"5a5048"/"eyebrowstint":"4a3a2e"/')',"hairombre":{"top":"6a5240","bottom":"6a5240","z0":0.5,"z1":0.6,"lmax":0.12}'
# $1 name  $2 shot json  $3 jacket ("" or "$JKF,")  $4 print json ("" or ',"teeprint":{...}')
BP(){ /tmp/bvenv/bin/python -I build.py -- "{\"out\":\"/tmp/av/$1.png\",$2,\"nosuit\":true,$MV,\"eyecolor\":\"grey\",$3\"assets\":{$AV,$CLB$4}}" 2>&1 | grep -E "Traceback|Error|line [0-9]" | head -4; }
PS='"shot":"portrait","yaw":8,"res":[420,532],"samples":20,"bg":"e6dccd"'
