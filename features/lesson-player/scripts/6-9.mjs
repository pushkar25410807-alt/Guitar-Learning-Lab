/* Lesson 6-9: accompanying a singer in their scale. */
import { tips, prog, CHD } from "../lib.mjs";
export default { title:"Accompanying a singer in their scale", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"In Indian music, every singer has their own Sa, their own scale, like safed char or kali paanch. Accompanying a singer means finding their Sa and playing the song in that key, comfortably.", do:async a=>{ a.pluck(5,0.4); a.pluck(4,0.3); await a.sleep(9000); } } ]},
  { label:"Find their Sa", shot:"both", chord:null, steps:[
    { say:"Ask the singer to sing Sa, and hold it. Find that note on the guitar by sliding up the fifth or sixth string until it matches. That note names the key.", do:async a=>{ await a.sleep(6000); for(const f of [0,1,2,3]){ await a.seq([[5,f,1]],60,f? f-1:0); } } },
    { say:"The scale names map to keys: safed ek is C, safed do is D, safed teen is E, safed char is F, safed paanch is G, safed chhe is A, safed saat is B. Kali ek is C sharp, kali do is E flat, kali teen is F sharp, kali char is A flat, and kali paanch is B flat.", do:async a=>{ a.board(tips("Scale → key",["Safed 1 C · 2 D · 3 E · 4 F","Safed 5 G · 6 A · 7 B","Kali 1 C♯ · 2 E♭ · 3 F♯","Kali 4 A♭ · 5 B♭"])); await a.sleep(16000); a.board(""); } } ]},
  { label:"Shapes and capo", shot:"neck", chord:null, steps:[
    { say:"If the song is in G with chords G, C and D, and the singer's Sa is A, put a capo at the second fret and play the same shapes. If their Sa is F, try C shapes with the capo at the fifth fret, or just play F with a barre.", do:async a=>{ await a.sleep(9000); await prog(a,["G","C","D","G"],{strums:1,gap:300}); await a.clear(); } } ]},
  { label:"Supporting the voice", shot:"wide", chord:null, steps:[
    { say:"Accompaniment should support, not compete. Play softer during the singing, and fill in the gaps between phrases. Follow the singer's tempo, even if it changes. Watch and listen to them.", do:async a=>{ a.board(tips("Good accompaniment",["Softer under the voice","Fill the gaps between phrases","Follow the singer's tempo","Simple is beautiful"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Match the singer", text:"Open Transpose for a singer. Enter a singer's scale, like kali do, and find the best capo and shapes for a song you know. Continue when you're ready." } },
    { say:"A guitarist who can follow any singer is always welcome at a gathering.", do:async a=>{ const c=CHD.G; await a.shape(c[0],c[1],300); await a.pattern("D-UD-U",90,2,8,{click:false}); await a.clear(); } } ]}
 ]};
