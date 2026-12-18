. /tmp/av/mrooms.sh
GO='"goatee":{"color":"%GC%","drop":0.046,"w":0.02,"taper":0.62,"vol":0.0008,"mous":false,"dz0":0.0,"amin":0.25,"dens":0.92}'
CLB=$(echo "$CLB" | sed 's/"lowertint":"keep"/"lowertint":"keep","lowerz":0.525/')
# face variant: $1 name, $2 macro extras, $3 targets, $4 eyes, $5 hair colour, $6 beard colour, $7 skin tint
BV(){ MV=$(echo "$MF" | sed "s/\"weight\":0.56}/\"weight\":0.5,$2}/; s|\"targets\":{[^}]*}|\"targets\":{$3,\"mouth-corner-puller\":0.45,\"mouth-upward-retraction\":0.15}|; s/\"skin\":\"b98258\"/\"skin\":\"$7\"/")
  AV=$(echo "$AS" | sed "s/,\"hairtint\":\"3a3632\"//; s#skins/middleage_caucasian_male/middleage_caucasian_male.mhmat#skins/young_caucasian_male/young_caucasian_male.mhmat#; s/\"skintint\":\"b07a55\",\"skinmix\":0.6/\"skintint\":\"$7\",\"skinmix\":0.35/; s/\"eyebrowstint\":\"5a5048\"/\"eyebrowstint\":\"$6\"/")",\"hairombre\":{\"top\":\"$5\",\"bottom\":\"$5\",\"z0\":0.5,\"z1\":0.6,\"lmax\":0.12}"
  G2=$(echo "$GO" | sed "s/%GC%/$6/")
  MV=$(echo "$MV" | sed 's/,"chain":0.842//')
  if [ -n "$SEATED" ]; then /tmp/bvenv/bin/python -I build.py -- "{\"out\":\"/tmp/av/$1_seat.png\",$GS3,$SEAT,\"shot\":\"g_front\",\"res\":[520,800],\"samples\":24,\"nosuit\":true,$MV,\"eyecolor\":\"$4\",$G2,$JKF,\"room\":$R1,\"assets\":{$AV,$CLB}}" 2>&1 | grep -E "Traceback|Error|line [0-9]" | head -4
  else /tmp/bvenv/bin/python -I build.py -- "{\"out\":\"/tmp/av/$1_face.png\",\"shot\":\"face\",\"yaw\":14,\"res\":[420,532],\"samples\":20,\"nosuit\":true,$MV,\"eyecolor\":\"$4\",$G2,\"bg\":\"e6dccd\",\"assets\":{$AV,$CLB}}" 2>&1 | grep -E "Traceback|Error|line [0-9]" | head -4; fi
}
