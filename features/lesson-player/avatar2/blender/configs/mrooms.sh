. /tmp/av/p9.sh
R1='{"wall":"e6dccd","floor":"a27a55","guitars":[{"name":"g3","kind":"acoustic","mount":"floor","x":-0.6,"y":1.3,"lean":12,"top":"d9b27a","side":"7a4424"},{"name":"g2","kind":"electric","mount":"wall","x":0.62,"z":1.02,"top":"2f6f73","pick":"f4f1ea"}],"art":[{"name":"a1","img":"/tmp/av/art/waves.png","x":0.02,"z":1.92,"w":0.5,"h":0.62}],"plant":{"x":0.72,"y":1.35},"rug":{"w":2.2,"d":1.6,"color":"b9a48a"},"ceiling_light":40}'
GO='"goatee":{"color":"40382f","drop":0.04,"w":0.02,"vol":0.003,"mous":false,"dz0":0.0}'
ASH=$(echo "$AS" | sed "s#hair/culturalibre_hair_02/culturalibre_hair_02.mhclo#hair/short04/short04.mhclo#")
CLB=$(echo "$CLF" | sed 's/"uppercolor":"f2f0ec","teeprint":{[^}]*}/"uppercolor":"1d1d20"/')
JBLK=$(echo "$JKF" | sed 's/"color":"9a6634"/"color":"232326"/; s/"tape":"3a3b3e"/"tape":"232326"/; s/,"pockets":\[[^]]*\]//; s/"loft":0.021/"loft":0.01/')
RM(){ /tmp/bvenv/bin/python -I build.py -- "{\"out\":\"/tmp/av/$1.png\",$GS3,$SEAT,\"shot\":\"g_front\",\"res\":[${RES:-520,800}],\"samples\":${S:-24},\"nosuit\":true,$MF,$GO,$2\"room\":$R1,\"assets\":{$3}}" 2>&1 | grep -E "Traceback|Error|line [0-9]|RENDER" | head -5; }
