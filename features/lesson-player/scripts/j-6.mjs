/* Lesson j-6: archtop tone and controlling feedback. */
import { tips, CHD } from "../lib.mjs";
export default { title:"Archtop tone and controlling feedback", minutes:6, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"The classic jazz sound is warm, round and clean, with the neck pickup, tone rolled down a little, and a clean amp. A hollow archtop guitar adds air, but it can also feed back. Let's shape the tone.", do:async a=>{ a.rig("ballad"); a.pickup("neck"); await a.sleep(8000); for(const n of ["Dm7j","G7j","Cmaj7j"]){ const c=CHD[n]; await a.shape(c[0],c[1],300); await a.chordStrum(); await a.sleep(700); } } } ]},
  { label:"The warm tone", shot:"wide", chord:null, steps:[
    { say:"Neck pickup. Tone knob around half. Amp clean, with bass and middle up and treble a little down. A touch of reverb at most. Pick with the side of the pick, or the thumb, for a softer attack.", do:async a=>{ a.board(tips("Jazz tone",["Neck pickup","Tone knob about half","Clean amp, treble down a little","Little or no reverb","Soft attack: thumb or side of pick"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Feedback", shot:"face", chord:null, steps:[
    { say:"Feedback is a loud howl when the guitar picks up its own sound from the amp. Hollow bodies are prone to it. Stand to the side of the amp, not in front of it, keep the volume moderate, and cut the bass frequency that rings. Your hand on the strings stops it instantly.", do:async a=>{ a.board(tips("Taming feedback",["Don't face the amp","Moderate volume","Cut the booming bass","Mute strings when not playing","Feedback buster or semi-hollow guitar"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Warm tone", text:"Open My rig, choose the clean ballad preset and the neck pickup. Play shell voicings and a single-note melody with your thumb. Continue when you're ready." } },
    { say:"Warm, round and clear: that's the voice of jazz guitar.", do:async a=>{ await a.seq([[2,5,1],[2,6,2],[2,8,4],[1,5,1]],120,4); await a.clear(); a.rig(null); a.pickup(null); } } ]}
 ]};
