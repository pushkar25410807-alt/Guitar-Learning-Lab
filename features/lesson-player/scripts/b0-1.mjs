/* Bass b0-1: how the bass works in a band. */
import { tips, bline } from "../lib.mjs";
const groove=[[4,0],[4,0],[4,7,4],[4,5,2],[3,0],[3,0],[3,7,4],[3,5,2]];
export default { title:"How the bass works in a band", minutes:6,
 scenes:[
  { label:"Welcome", shot:"both", chord:null, steps:[
    { say:"Welcome to the bass! The bass guitar is the bridge between rhythm and harmony. It locks with the drums to make people move, and it plays the root of each chord so the harmony makes sense. Take it away, and the song feels empty.", do:async a=>{ a.rig("bassdi"); await a.sleep(9000); await bline(a,groove,100,2,4); a.rig(null); } } ]},
  { label:"Rhythm and harmony", shot:"face", chord:null, steps:[
    { say:"The bass has two jobs. Rhythm: play in time with the kick drum, steady and confident. Harmony: play the root, the note the chord is named after, so everyone hears where the music is.", do:async a=>{ a.board(tips("The bass's jobs",["Lock with the kick drum","Play the chord's root","Steady and confident","Simple is powerful","Felt as much as heard"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"The instrument", shot:"neck", chord:null, steps:[
    { say:"A standard bass has four strings, tuned E, A, D, G, the same as the lowest four strings of a guitar, but an octave lower. It has a long neck and thick strings, so notes are deep and sustain well.", do:async a=>{ await a.sleep(8000); for(const s of [4,3,2,1]){ a.pluck(s,0.6); await a.sleep(700); } } } ]},
  { label:"Less is more", shot:"both", chord:null, steps:[
    { say:"Great bass players often play very few notes. One well-timed root note, held for the right length, can move a whole room. Listen to just roots, in time.", do:async a=>{ a.rig("bassdi"); await a.sleep(7000); await bline(a,[[4,3,2],[4,3,2],[3,0],[3,0],[2,0],[2,0],[3,0],[3,0]],90,1,0); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Listen for the bass", text:"Play a favourite song and listen only to the bass. Hum along with it. Notice how it follows the kick drum and the chords. Continue when you're ready." } },
    { say:"You're the foundation of the band. Let's build it, step by step.", do:async a=>{ a.rig("bassdi"); await bline(a,groove,100,2,4); a.rig(null); } } ]}
 ]};
