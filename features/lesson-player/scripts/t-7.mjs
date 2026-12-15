/* Lesson t-7: modulation. */
import { tips, TONE } from "../lib.mjs";
const A=[["amp",{model:0,gain:2}],["cab",{model:1}]];
export default { title:"Modulation: chorus, phaser, flanger, tremolo", minutes:7,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Modulation effects make the sound move: shimmering, swirling, sweeping or pulsing. They add life and space, especially to clean tones.", do:async a=>{ a.rig([["chorus",{rate:0.6,depth:5,mix:5}],...A]); await a.sleep(6000); await TONE.chord(a); a.rig(null); } } ]},
  { label:"Chorus", shot:"both", chord:null, steps:[
    { say:"Chorus adds a slightly detuned, delayed copy of the sound, like several guitars playing together. It's lush and shimmering, a classic for clean ballads.", do:async a=>{ a.rig([["chorus",{rate:0.6,depth:5,mix:5}],...A]); await a.sleep(7000); await TONE.chord(a); await TONE.lead(a); a.rig(null); } } ]},
  { label:"Phaser and flanger", shot:"both", chord:null, steps:[
    { say:"A phaser creates a swirling, whooshing sweep, great for funk and spacey leads.", do:async a=>{ a.rig([["phaser",{}],...A]); await a.sleep(4000); await TONE.chord(a); a.rig(null); } },
    { say:"A flanger is more dramatic: a jet-plane sweep, made by a very short moving echo.", do:async a=>{ a.rig([["flanger",{}],...A]); await a.sleep(4000); await TONE.riff(a); a.rig(null); } } ]},
  { label:"Tremolo", shot:"both", chord:null, steps:[
    { say:"Tremolo pulses the volume up and down. Slow, it's dreamy and vintage; fast, it's choppy and rhythmic. It's the sound of surf and old film songs.", do:async a=>{ a.rig([["tremolo",{rate:4.5,depth:6}],...A]); await a.sleep(7000); await TONE.chord(a); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Hear modulation", text:"Open the clean ballad preset with chorus. Then try phaser, flanger and tremolo. Try the modulation tone quiz. Continue when you're ready." } },
    { say:"A touch of movement can bring a simple part to life." } ]}
 ]};
