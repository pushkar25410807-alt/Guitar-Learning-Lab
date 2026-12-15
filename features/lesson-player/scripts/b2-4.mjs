/* Bass b2-4: chromatic warm-up, one finger per fret. */
import { tips, bline } from "../lib.mjs";
const chrom=(p)=>[4,3,2,1].flatMap(s=>[[s,p,1],[s,p+1,2],[s,p+2,3],[s,p+3,4]]);
export default { title:"Chromatic warm-up, one finger per fret", minutes:6,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"The one-finger-per-fret warm-up is the bass player's daily stretch. It builds strength, independence and coordination between both hands.", do:async a=>{ await a.sleep(6500); await bline(a,chrom(5),200,1,4); } } ]},
  { label:"The pattern", shot:"fret", pip:true, chord:null, steps:[
    { say:"Start at the fifth fret, where the frets are closer. Fingers one, two, three, four, one per fret, on each string from E to G. Keep each finger down until you need it.", do:async a=>{ await a.sleep(8500); await bline(a,chrom(5),90,1,4); } },
    { say:"Then come back down from the G string to the E string, four, three, two, one.", do:async a=>{ await a.sleep(3500); await bline(a,chrom(5).reverse(),90,1,4); } } ]},
  { label:"Moving down the neck", shot:"neck", chord:null, steps:[
    { say:"Shift down one fret each time, towards the nut, as the stretch gets wider. If the first position is too wide, use the ring and little fingers together on low frets.", do:async a=>{ await a.sleep(8000); for(const p of [4,3]) await bline(a,chrom(p).slice(0,8),140,1,p-1); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Chromatic warm-up",["One finger per fret","Fingertips just behind the frets","Keep fingers close to the strings","Alternate plucking fingers","Relax; stop if it hurts"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Warm up", text:"Play the 1-2-3-4 pattern from the 5th fret across all strings and back, at 70, then shift down one fret. Continue when you're ready." } },
    { say:"Do this every day for a few minutes. Your hands will thank you.", do:async a=>{ await bline(a,chrom(5),200,1,4); } } ]}
 ]};
