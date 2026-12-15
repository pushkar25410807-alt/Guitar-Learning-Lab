/* Lesson t-3: amplifiers. */
import { tips, TONE } from "../lib.mjs";
const AMP=g=>[["amp",g],["cab",{model:1}]];
export default { title:"Amplifiers: clean, crunch, high-gain", minutes:7,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"The amplifier is the heart of an electric guitar's sound. It's not just about volume; the amp's character and its gain setting define the whole style, from sparkling clean to roaring metal.", do:async a=>{ await a.sleep(6500); a.rig(AMP({model:0,gain:2})); await TONE.chord(a); a.rig(AMP({model:2,gain:7})); await TONE.riff(a); a.rig(null); } } ]},
  { label:"Clean", shot:"both", chord:null, steps:[
    { say:"A clean amp keeps the sound clear, with every note of a chord distinct. Perfect for ballads, funk, jazz and arpeggios.", do:async a=>{ a.rig(AMP({model:0,gain:2,treble:6})); await a.sleep(5000); await TONE.chord(a); await TONE.lead(a); a.rig(null); } } ]},
  { label:"Crunch", shot:"both", chord:null, steps:[
    { say:"Turn the gain up, and the amp begins to break up: crunch. Play softly and it cleans up; dig in and it growls. That's the classic blues and rock sound.", do:async a=>{ a.rig(AMP({model:1,gain:5,mid:6})); await a.sleep(6000); await TONE.chord(a); await TONE.riff(a); a.rig(null); } } ]},
  { label:"High gain", shot:"both", chord:null, steps:[
    { say:"High-gain amps saturate heavily, with long sustain and compression. Ideal for metal riffs and singing leads, but chords get muddy, so use power chords.", do:async a=>{ a.rig(AMP({model:2,gain:8,mid:4})); await a.sleep(6500); await TONE.riff(a); await TONE.lead(a); a.rig(null); } } ]},
  { label:"Controls", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Amp controls",["Gain · how much it breaks up","Bass · Mid · Treble · tone shape","Master · overall volume","Mids help you cut through a band","Less gain than you think"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Hear the amps", text:"Open the crunch preset, then switch the amp model between clean, crunch and high-gain. Try the amp tone quiz. Continue when you're ready." } },
    { say:"Find the amp sound that suits the song. That's half your tone." } ]}
 ]};
