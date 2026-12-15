/* Bass b0-5: strings, setup and care. */
import { tips } from "../lib.mjs";
export default { title:"Strings, setup and care", minutes:5,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"A well set-up bass with good strings is easier to play and sounds better. A little care keeps it that way for years." } ]},
  { label:"Strings", shot:"face", chord:null, steps:[
    { say:"Roundwound strings are bright and punchy, the most common. Flatwound strings are smooth, warm and thumpy, the classic sound of old records. Change them when they sound dull and lose sustain, typically every few months.", do:async a=>{ a.board(tips("Bass strings",["Roundwound · bright, punchy","Flatwound · warm, smooth, vintage","Gauge: heavier = fuller, firmer","Change when dull","Wipe them after playing"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"Setup", shot:"face", chord:null, steps:[
    { say:"A setup adjusts the neck relief, the string height and the intonation. If the strings feel high and hard to press, or notes buzz, or the twelfth fret is out of tune with the open string, a setup by a technician will help a lot." } ]},
  { label:"Care", shot:"face", chord:null, steps:[
    { say:"Wipe the strings and neck after playing. Keep the bass away from heaters, direct sun and damp. Use a padded case or a stand, never lean it on a wall where it can fall.", do:async a=>{ a.board(tips("Care",["Wipe strings after playing","Avoid heat, sun and damp","Case or stand, not a wall","Setup once or twice a year"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Check your bass", text:"Play the 12th-fret note and the 12th-fret harmonic on each string. If they differ, note it for a setup. Wipe the strings. Continue when you're ready." } },
    { say:"Look after your bass, and it will look after you.", do:async a=>{ await a.harmonic(4,12); await a.harmonic(1,12); } } ]}
 ]};
