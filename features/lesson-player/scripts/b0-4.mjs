/* Bass b0-4: four or five strings. */
import { tips, bline } from "../lib.mjs";
export default { title:"Four or five strings", minutes:5,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Basses come with four strings, five, or even six. The four-string is the classic, and is perfect to learn on. The five-string adds a low B below the E, for deeper notes.", do:async a=>{ await a.sleep(7500); for(const s of [4,3,2,1]){ a.pluck(s,0.6); await a.sleep(600); } } } ]},
  { label:"The four-string", shot:"neck", chord:null, steps:[
    { say:"E, A, D, G. Most bass lines in pop, rock and film songs sit comfortably on a four-string. The narrower neck is easier for small hands, and it's lighter." } ]},
  { label:"The five-string", shot:"face", chord:null, steps:[
    { say:"The low B string gives you notes down to a low B, useful in modern pop, metal, gospel and songs in low keys like D or E flat. It also lets you play more notes in one position without shifting. The trade-off is a wider neck and more strings to mute.", do:async a=>{ a.board(tips("4 or 5?",["4-string: E A D G · classic, simpler","5-string: B E A D G · deeper","Low B: low keys, modern styles","More to mute on a 5","Both read the same music"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Choose your bass", text:"In Settings, choose the instrument you play: 4-string or 5-string bass. The lessons and tuner will follow it. Continue when you're ready." } },
    { say:"Whichever you choose, the skills are the same. Let's keep going.", do:async a=>{ await bline(a,[[4,0],[3,0],[2,0],[1,0]],100,1,0); } } ]}
 ]};
