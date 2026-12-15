/* Lesson 8-1: advanced techniques. */
import { tips } from "../lib.mjs";
export default { title:"Advanced techniques", minutes:7,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Bends, vibrato, slides, hammer-ons and pull-offs: these are the techniques that make a guitar talk. In this lesson we'll refine each one, so they sound musical, in tune and controlled.", do:async a=>{ await a.sleep(7000); await a.bend(2,8,2,3,true); await a.slide(2,8,10,3); await a.vibrato(2,10,3,0.35,1400); } } ]},
  { label:"Bends in tune", shot:"fret", pip:true, chord:null, steps:[
    { say:"A bend must reach a real note. First play the target note two frets higher, then bend up to match it. Use three fingers together, and push with the wrist, not just the finger.", do:async a=>{ await a.sleep(8000); await a.seq([[3,9,3]],60,6); await a.sleep(400); await a.bend(3,7,2,3,false); await a.sleep(400); await a.seq([[3,9,3]],60,6); } },
    { say:"Practise half-step bends, whole-step bends, and the release back down, all in pitch.", do:async a=>{ await a.sleep(4000); await a.bend(2,8,1,3,true); await a.bend(2,8,2,3,true); } } ]},
  { label:"Vibrato", shot:"fret", chord:null, steps:[
    { say:"Vibrato is a regular, even wobble in pitch. Narrow and fast sounds intense; wide and slow sounds vocal. Keep it in time with the music.", do:async a=>{ await a.sleep(6500); await a.vibrato(2,8,3,0.2,1400); await a.sleep(300); await a.vibrato(2,8,3,0.5,1800); } } ]},
  { label:"Legato", shot:"fret", chord:null, steps:[
    { say:"Hammer-ons, pull-offs and slides connect notes without picking. The goal is that every note is as loud as a picked note. Hammer firmly; pull off with a slight downward pluck.", do:async a=>{ await a.sleep(8000); await a.hammer(1,5,7,1,3); await a.hammer(1,7,8,3,4); await a.pull(1,8,7,4,3); await a.pull(1,7,5,3,1); await a.slide(1,5,7,1); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Expression checklist",["Bends: check against the target note","Vibrato: even and in time","Legato: equal volume","Mute strings you're not playing","Use each technique on purpose"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Technique studio", text:"Open the technique studio. Use the bend meter to check whole-step bends land in pitch, then practise vibrato and legato. Continue when you're ready." } },
    { say:"Control is what turns technique into music. Take your time with these.", do:async a=>{ await a.bend(3,7,2,3,true); await a.vibrato(3,7,3,0.35,1400); } } ]}
 ]};
