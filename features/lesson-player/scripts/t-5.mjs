/* Lesson t-5: drive pedals. */
import { tips, TONE } from "../lib.mjs";
const D=p=>[p,["amp",{model:0,gain:3}],["cab",{model:1}]];
export default { title:"Drive pedals: overdrive, distortion, fuzz", minutes:7,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Drive pedals add grit and sustain before the amp. There are three families: overdrive, distortion and fuzz. They sound very different, and choosing the right one is part of every style.", do:async a=>{ await a.sleep(7000); a.rig(D(["overdrive",{drive:5}])); await TONE.riff(a); a.rig(null); } } ]},
  { label:"Overdrive", shot:"both", chord:null, steps:[
    { say:"Overdrive is gentle and warm, like a pushed amp. It responds to your touch: soft playing stays cleaner. Great for blues and classic rock.", do:async a=>{ a.rig(D(["overdrive",{drive:5,tone:5,level:6}])); await a.sleep(6000); await TONE.chord(a); await TONE.lead(a); a.rig(null); } } ]},
  { label:"Distortion", shot:"both", chord:null, steps:[
    { say:"Distortion clips harder: thicker, more compressed and aggressive. Rock and metal riffs live here.", do:async a=>{ a.rig(D(["distortion",{dist:7,tone:6,level:5}])); await a.sleep(5000); await TONE.riff(a); a.rig(null); } } ]},
  { label:"Fuzz", shot:"both", chord:null, steps:[
    { say:"Fuzz is the oldest and wildest: a buzzy, woolly, almost square-wave sound. Psychedelic, vintage and stoner rock.", do:async a=>{ a.rig(D(["fuzz",{fuzz:8,tone:4}])); await a.sleep(5000); await TONE.riff(a); await TONE.note(a); a.rig(null); } } ]},
  { label:"Tips", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Drive pedals",["Overdrive · warm, touch-sensitive","Distortion · thick, aggressive","Fuzz · buzzy, vintage","Drive into a clean amp, or boost a crunchy one","Use the guitar's volume to clean up"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Hear the drives", text:"Open the crunch preset and swap the overdrive for distortion, then fuzz. Try the drive tone quiz. Continue when you're ready." } },
    { say:"Each drive has a personality. Pick the one that fits the song." } ]}
 ]};
