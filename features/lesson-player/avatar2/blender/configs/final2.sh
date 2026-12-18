. /tmp/av/tee.sh
R1=$(grep "^R1=" /tmp/av/mrooms.sh | sed "s/^R1='//; s/'$//")
RS=$(echo "$R1" | sed 's/}$/,"cam_t":[0.04,-0.05,0.95],"cam_o":[0.05,-3.1,0.1]}/')
MPR=',"teeprint":{"img":"/tmp/av/tees/sketch_l.png","rect":[-0.07,0.07,0.73,0.82]}'
MALE(){ /tmp/bvenv/bin/python -I build.py -- "{\"out\":\"/tmp/av/$1.png\",$GS3,$2,\"shot\":\"g_front\",\"res\":[600,900],\"samples\":32,\"strap\":true,\"strapout\":0.03,\"strapfront\":0.07,\"nosuit\":true,$MV,\"eyecolor\":\"grey\",$JKF,\"room\":$3,\"assets\":{$AV,$CLB$MPR}}" 2>&1 | grep -E "Traceback|Error|line [0-9]" | head -4; }
FEM(){ . /tmp/av/fem2.sh; R1=$(grep "^R1=" /tmp/av/mrooms.sh | sed "s/^R1='//; s/'$//"); RS=$(echo "$R1" | sed 's/}$/,"cam_t":[0.04,-0.05,0.95],"cam_o":[0.05,-3.1,0.1]}/')
  ORN='"chain":0.862,"chaindrop":0.075,"chainoff":0.007,"pendant":true,"earrings":{"drop":0.02,"r":0.0028}'
  local room="$3"; [ "$room" = R1 ] && room=$R1; [ "$room" = RS ] && room=$RS
  /tmp/bvenv/bin/python -I build.py -- "{\"out\":\"/tmp/av/$1.png\",$GS3,$2,\"shot\":\"g_front\",\"res\":[600,900],\"samples\":32,\"strap\":true,\"strapout\":0.02,\"strapfront\":0.05,\"nosuit\":true,$F,$ORN,$(JS b98a86),${4}\"room\":$room,\"assets\":{$HB,$BTP,\"hidetee\":false}}" 2>&1 | grep -E "Traceback|Error|line [0-9]" | head -4; }
