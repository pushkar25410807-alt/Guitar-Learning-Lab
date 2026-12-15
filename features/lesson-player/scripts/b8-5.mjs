/* Bass b8-5: melody and soloing on bass. */
import { tips, bline, BSC } from "../lib.mjs";
export default { title:"Melody and soloing on bass", minutes:6,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"Sometimes the bass steps into the spotlight: playing the melody, or taking a solo. The secret is to play higher on the neck, with a clear tone, and to phrase like a singer.", do:async a=>{ a.rig("bassdi"); await a.sleep(7000); await bline(a,[[2,9,1],[2,12,4],[1,9,1],[1,11,3],[1,12,4],[1,11,3],[1,9,1]],140,1,8); a.rig(null); } } ]},
  { label:"Melody up high", shot:"fret", chord:null, steps:[
    { say:"Melodies sound clearest on the D and G strings, from the fifth fret up. Use the bridge pickup or plucking near the bridge for definition, and let notes sing with vibrato.", do:async a=>{ a.rig("bassdi"); await a.sleep(8000); await bline(a,[[1,5,1],[1,7,3],[1,9,4],[1,7,3]],100,1,4); await a.vibrato(1,7,3,0.3,1400); a.rig(null); } } ]},
  { label:"Soloing", shot:"fret", chord:null, steps:[
    { say:"For a solo, start with the pentatonic box, short phrases and space, just as guitarists do. Mix in slides and hammer-ons, and always keep a sense of the groove underneath.", do:async a=>{ a.rig("bassrock"); await a.sleep(8000); await bline(a,BSC.Apent,160,1,4); await a.hammer(1,5,7,1,3); await a.slide(1,7,9,3); a.rig(null); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Sing on bass", text:"Play a simple melody, like Twinkle Twinkle, on the D and G strings above the 5th fret. Then improvise four bars with the pentatonic. Continue when you're ready." } },
    { say:"The bass has a voice of its own. Let it be heard.", do:async a=>{ a.rig("bassdi"); await bline(a,[[2,9,1],[2,12,4],[1,9,1],[1,11,3]],140,1,8); a.rig(null); } } ]}
 ]};
