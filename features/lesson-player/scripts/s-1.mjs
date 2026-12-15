/* Lesson s-1: pickup selector, volume and tone (single-coil electric). */
import { tips } from "../lib.mjs";
export default { title:"Pickup selector, volume and tone", minutes:6, inst:"electric",
 scenes:[
  { label:"Welcome", shot:"body", chord:null, steps:[
    { say:"An electric guitar has its own built-in tone controls. Before you touch the amp, learn what the pickups and knobs on the guitar can do. Many great players shape almost all their sound right here." } ]},
  { label:"Pickups", shot:"body", chord:null, steps:[
    { say:"Pickups are magnets wrapped in fine wire. They sense the vibrating strings. Where a pickup sits changes the sound." },
    { say:"The neck pickup, near the fretboard, sounds warm and round. Listen.", do:async a=>{ a.pickup("neck"); await a.sleep(2500); await a.shape([-1,0,2,2,1,0],[0,0,2,3,1,0],400); await a.chordStrum(); await a.sleep(900); for(const s of [5,4,3,2]){ a.pluck(s); await a.sleep(300); } } },
    { say:"The bridge pickup, near the bridge, is brighter and thinner, with more bite. Great for cutting through a band.", do:async a=>{ a.pickup("bridge"); await a.sleep(3500); await a.chordStrum(); await a.sleep(900); for(const s of [5,4,3,2]){ a.pluck(s); await a.sleep(300); } } },
    { say:"And the middle pickup sits in between. On many single-coil guitars, the in-between switch positions combine two pickups for a glassy, slightly hollow sound.", do:async a=>{ a.pickup("middle"); await a.sleep(5000); await a.chordStrum(); a.pickup(null); } } ]},
  { label:"Volume", shot:"body", chord:null, steps:[
    { say:"The volume knob does more than change loudness. With a driven amp, rolling the volume down cleans up the sound, and rolling it back up brings the grit back. You can switch between rhythm and lead without touching a pedal." } ]},
  { label:"Tone", shot:"body", chord:null, steps:[
    { say:"The tone knob rolls off the treble. Fully up is bright and clear. Turned down, the sound becomes darker and smoother, lovely for slow melodies.", do:async a=>{ a.board(tips("Quick recipes",["Rhythm: bridge or middle, volume full","Warm melody: neck, tone at 6–7","Glassy clean: an in-between position","Clean up a driven amp: volume down to 6–7"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Try it in My rig", shot:"wide", chord:null, steps:[
    { say:"In this app, set the pickup position in My guitar, and build a whole sound in My rig. Every example in the app will then sound through your setup." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Explore your controls", text:"Play the same chord on each pickup position, then roll the tone knob down and up. Notice what changes. Continue when you're ready." } },
    { say:"Knowing your controls means you can find the right sound for every song in seconds. See you next time.", do:async a=>{ await a.sleep(3000); await a.chordStrum(); } } ]}
 ]};
