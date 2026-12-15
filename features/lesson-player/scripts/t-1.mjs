/* Lesson t-1: the signal chain. */
import { tips, TONE } from "../lib.mjs";
export default { title:"The signal chain", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Your sound travels a path: from the strings, through the pickups, cable, pedals, amplifier, speaker, and finally the air or a microphone. That path is the signal chain. Understanding it is the key to great tone.", do:async a=>{ a.rig("natural"); await a.sleep(5000); await TONE.chord(a); a.rig("rock"); await TONE.riff(a); a.rig(null); } } ]},
  { label:"The links", shot:"face", chord:null, steps:[
    { say:"Here's the chain. Strings vibrate. Pickups turn the vibration into an electrical signal. Pedals shape it. The amp makes it loud and adds character. The speaker cabinet turns it back into sound, and a microphone or the room carries it to the listener.", do:async a=>{ a.board(tips("Signal chain",["Strings → pickups","→ cable → pedals","→ amp (preamp + power)","→ speaker cabinet","→ mic / room → ears"])); await a.sleep(15000); a.board(""); } } ]},
  { label:"Each link counts", shot:"both", chord:null, steps:[
    { say:"Change one link, and the sound changes. Here's the same phrase with no gear, then through a clean amp, then with a drive pedal added, then with reverb.", do:async a=>{ await a.sleep(7000); a.rig("natural"); await TONE.lead(a); a.rig([["amp",{model:0,gain:2}],["cab",{model:1}]]); await TONE.lead(a); a.rig([["overdrive",{drive:5}],["amp",{model:1,gain:4}],["cab",{model:1}]]); await TONE.lead(a); a.rig([["overdrive",{drive:5}],["amp",{model:1,gain:4}],["cab",{model:1}],["reverb",{size:3,mix:5}]]); await TONE.lead(a); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Explore My rig", text:"Open My rig. Look at your chain from guitar to speaker, and switch each link on and off while you play. Continue when you're ready." } },
    { say:"Tone starts in your hands, and the chain shapes the rest. Let's explore each link in the next lessons." } ]}
 ]};
