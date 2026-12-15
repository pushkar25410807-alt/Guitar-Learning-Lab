/* Bass b0-2: tuning your bass. */
import { tips } from "../lib.mjs";
export default { title:"Tuning your bass", minutes:6,
 scenes:[
  { label:"Welcome", shot:"head", chord:null, steps:[
    { say:"Every practice starts with tuning. An out-of-tune bass makes the whole band sound wrong, because everyone builds on your notes. Standard tuning is E, A, D, G, from the thickest string to the thinnest.", do:async a=>{ await a.sleep(9000); for(const s of [4,3,2,1]){ a.pluck(s,0.6); await a.sleep(700); } } } ]},
  { label:"The tuner", shot:"head", chord:null, steps:[
    { say:"Use the app's tuner. Pluck one string and let it ring. The needle shows if you're flat, too low, or sharp, too high. Turn the tuning key slowly until the needle is in the centre and the string turns green.", do:async a=>{ await a.sleep(4000); await a.tune(4,[-30,-15,-5,0],"E"); } },
    { say:"Always tune up to the note: if you're sharp, go below the note first, then come up. The string holds its tuning better that way.", do:async a=>{ await a.sleep(2000); await a.tune(3,[20,-10,0],"A"); } } ]},
  { label:"Low notes and harmonics", shot:"neck", chord:null, steps:[
    { say:"Low bass notes can be hard for a tuner to read. Pluck firmly with the finger, not the nail, and let it ring. Or use the harmonic at the twelfth fret: it sounds an octave higher and reads more easily.", do:async a=>{ await a.sleep(9000); await a.harmonic(4,12); await a.harmonic(3,12); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Tuning the bass",["E · A · D · G, thick to thin","Tune up to the note","Pluck firmly, let it ring","12th-fret harmonic reads easily","Check again after the first song"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Tune up", text:"Open the tuner and press Start tuning. Tune each string from E to G until it turns green. Continue when you're ready." } },
    { say:"In tune, and ready to play. Well done.", do:async a=>{ for(const s of [4,3,2,1]){ a.pluck(s,0.6); await a.sleep(500); } } } ]}
 ]};
