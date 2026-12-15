/* Lesson h-3: bends that hit the pitch. */
import { tips } from "../lib.mjs";
export default { title:"Bends that hit the pitch", minutes:6, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"A bend that hits the right pitch sounds powerful and vocal. One that falls short sounds sour. With distortion, out-of-tune bends are even more obvious. Let's make every bend land.", do:async a=>{ a.rig("crunch"); await a.sleep(7000); await a.bend(3,7,2,3,true); await a.sleep(300); await a.bend(2,8,2,3,true); a.rig(null); } } ]},
  { label:"Reference first", shot:"fret", pip:true, chord:null, steps:[
    { say:"Play the target note first, two frets up. Then go back and bend until you hear the same pitch. Alternate: target, bend, target, bend.", do:async a=>{ a.rig("crunch"); await a.sleep(6000); for(let i=0;i<2;i++){ await a.seq([[3,9,3]],70,6); await a.bend(3,7,2,3,false); await a.sleep(300); } a.rig(null); } } ]},
  { label:"Support and wrist", shot:"fret", chord:null, steps:[
    { say:"Put the first and second fingers behind the third finger to help push. Hook the thumb over the neck for leverage, and rotate the wrist, like turning a door handle. The fingers stay firm; the wrist does the work.", do:async a=>{ await a.sleep(11000); a.rig("crunch"); await a.bend(2,8,2,3,true); a.rig(null); } } ]},
  { label:"Pre-bends and unison", shot:"fret", chord:null, steps:[
    { say:"A pre-bend is bent silently, then picked and released: a crying sound. A unison bend plays a note on the next string while bending up to match it: a powerful rock sound.", do:async a=>{ a.rig("rock"); await a.sleep(8000); await a.bend(2,8,2,3,true); await a.sleep(300); await a.seq([[2,5,1]],120,4); await a.bend(3,7,2,3,false); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Bend to pitch", text:"Open the bend demo with the meter. Make whole-step bends on strings 3 and 2 land exactly on the target pitch. Continue when you're ready." } },
    { say:"In tune bends are what make a solo sing. Keep checking your ear.", do:async a=>{ a.rig("crunch"); await a.bend(2,8,2,3,true); a.rig(null); } } ]}
 ]};
