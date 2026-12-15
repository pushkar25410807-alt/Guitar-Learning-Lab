/* Lesson 0-3: posture and both hands. */
import { tips } from "../lib.mjs";
export default { title:"Posture and both hands", minutes:8,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Good habits in your first weeks save years of fixing later. In this lesson: how to sit, where the guitar goes, and how both hands should look and move. Take it slowly, and check yourself in a mirror if you can.", do:async a=>{ await a.sleep(8000); await a.strum(6,1); } } ]},
  { label:"Sitting", shot:"wide", chord:null, steps:[
    { say:"Sit near the front of a chair without arms, with your back straight but relaxed, and both feet flat on the floor." },
    { say:"Rest the waist of the guitar, the narrow part in the middle, on your right leg. The back of the guitar touches your chest and tummy, so it stays steady without your hands holding it up." },
    { say:"Point the neck slightly upward, not flat and not dropping toward the floor. This lets your left hand reach the neck without bending the wrist sharply." },
    { say:"Classical players sit a little differently, with the guitar on the left leg and a footstool. If you play a classical guitar, there's a separate lesson for that. Either way, the goal is the same: relaxed shoulders, and both hands free to move.", do:async a=>{ a.board(tips("Checklist",["Front of the chair, back straight, feet flat","Guitar waist on your right leg","Back of the guitar against your body","Neck angled slightly up","Shoulders loose, not hunched"])); await a.sleep(9500); a.board(""); } } ]},
  { label:"Fretting hand", shot:"fret", chord:null, steps:[
    { say:"Now the fretting hand: your left hand, if you play right-handed. The fingers are numbered: one is the index, two the middle, three the ring, and four the little finger. The thumb is T." },
    { say:"Watch each finger take its turn on the third string: first finger on fret one, second finger on fret two, third on fret three, and the little finger on fret four. One finger per fret.", do:async a=>{ await a.sleep(5200); for(let i=0;i<4;i++){ await a.moveFinger(i,3,i+1,700); a.pluck(3); await a.sleep(500); } } },
    { say:"Keep your fingers curved, like you're holding a small ball, and press with the tips, just behind the fret wire. Not on top of the wire, and not in the middle of the space.", do:async a=>{ await a.sleep(3000); for(let i=3;i>=0;i--){ await a.moveFinger(i,null,null,500); } } },
    { say:"Your thumb rests behind the neck, roughly opposite your middle finger. It's a support, not a clamp. Press only as hard as you need for a clear note. Try pressing very lightly, and add pressure until the buzz disappears. That's the right amount.", do:async a=>{ await a.sleep(8000); await a.moveFinger(1,4,2,800); a.buzz(4); await a.sleep(1300); a.pluck(4); await a.sleep(800); await a.moveFinger(1,null,null,500); } },
    { say:"Keep your wrist fairly straight and your elbow relaxed by your side. If your hand starts to ache, stop, shake it out, and rest." } ]},
  { label:"Picking hand", shot:"pick", chord:null, steps:[
    { say:"Now the picking hand. Your forearm rests on the top edge of the guitar, near the elbow, so your hand hangs naturally over the strings near the sound hole." },
    { say:"Hold the pick between the pad of your thumb and the side of your first finger. Only a few millimetres of the tip should show. Too much tip, and it flaps around. Too little, and you'll miss strings." },
    { say:"Move from the wrist, not the elbow. Here are a few down strokes on one string, and then down and up, which is called alternate picking.", do:async a=>{ await a.sleep(5500); for(let k=0;k<4;k++){ a.pluck(6); await a.sleep(a.beat(80)); } for(let k=0;k<8;k++){ a.pluck(6,0.45); await a.sleep(a.beat(160)); } } },
    { say:"For fingerstyle, the picking fingers have letters from Spanish: p for the thumb, i for the index, m for the middle, and a for the ring finger. The thumb usually plays the three bass strings, and i, m and a play the top three.", do:async a=>{ a.board(tips("Picking-hand fingers",["p · thumb (pulgar): strings 6, 5, 4","i · index (índice): string 3","m · middle (medio): string 2","a · ring (anular): string 1"])); await a.sleep(4000); for(const s of [5,3,2,1,2,3]){ a.pluck(s,0.5); await a.sleep(380); } await a.sleep(1500); a.board(""); } } ]},
  { label:"Both hands", shot:"both", chord:"Em", steps:[
    { say:"Let's put it together. Left fingers curved, thumb behind the neck, right forearm resting, pick held lightly. Strum down slowly through all six strings.", do:async a=>{ await a.sleep(6500); for(let k=0;k<4;k++){ a.click(0,k===0); await a.strum(6,1); await a.sleep(a.beat(60)-160); } } },
    { say:"Notice there's no tension anywhere: not in the shoulders, not in the jaw, not in the grip. Tension is the enemy of good playing. When you notice it, pause, breathe out, and let it go." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Check your posture", text:"Sit with the guitar, curve your fingers and place one finger per fret on the third string. Then play a few slow down strokes. Continue when you're ready." } },
    { say:"Great. Come back to this checklist every week for the first month, because habits form quickly, good and bad. Next, we'll look at the different kinds of guitar and what makes each one special.", do:async a=>{ await a.sleep(5000); await a.strum(6,1); } } ]}
 ]};
