/* Bass b0-3: posture and both hands. */
import { tips, bline } from "../lib.mjs";
export default { title:"Posture and both hands", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"A relaxed, balanced posture lets you play for hours without strain, and makes everything easier. Let's set up the body, the plucking hand and the fretting hand.", do:async a=>{ await a.sleep(6500); await bline(a,[[4,0],[4,3,4],[3,0],[3,2,2]],90,1,0); } } ]},
  { label:"Body", shot:"wide", chord:null, steps:[
    { say:"Sit up straight, with the bass resting on your right leg, the neck angled slightly upwards. Standing, adjust the strap so the bass sits at the same height as when you sit. Keep your shoulders relaxed." } ]},
  { label:"Plucking hand", shot:"pick", chord:null, steps:[
    { say:"Rest the thumb on the pickup, or on the E string. Pluck with the index and middle fingers, alternating, pulling the string across, towards the next string, not upwards. The finger comes to rest on the next string.", do:async a=>{ await a.sleep(9000); for(let i=0;i<8;i++){ a.pluck(3,0.55); await a.sleep(350); } } },
    { say:"Pluck with the soft pad of the finger, not the tip, for a round, full tone." } ]},
  { label:"Fretting hand", shot:"fret", chord:null, steps:[
    { say:"The thumb sits behind the neck, around the middle, opposite the second finger. Press just behind the fret with the fingertip. Bass frets are wide, so we use one finger per fret in a position, and on low frets, the ring and little fingers work together.", do:async a=>{ await a.sleep(10000); await bline(a,[[4,1,1],[4,2,2],[4,3,4]],70,1,0); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Set-up",["Neck angled slightly up","Thumb on pickup or E string","Alternate index and middle","Pluck across, rest on the next string","Fingertips just behind the fret"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Both hands", text:"Pluck the open A string with alternating index and middle fingers, eight times, evenly. Then fret notes at frets 1, 2 and 3 on the E string. Continue when you're ready." } },
    { say:"Good posture now saves you from strain later. Great start.", do:async a=>{ await bline(a,[[4,0],[4,1,1],[4,2,2],[4,3,4]],90,1,0); } } ]}
 ]};
