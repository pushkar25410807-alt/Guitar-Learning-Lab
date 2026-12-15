/* Lesson 6-7: import your own sheet music. */
import { tips, score, MIN1 } from "../lib.mjs";
export default { title:"Import your own sheet music", minutes:5,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"You're not limited to the songs in the app. You can import a photo or a PDF of sheet music, and practise it with all the same tools: playback, loops, tempo control and the five stages." } ]},
  { label:"Getting a good scan", shot:"face", chord:null, steps:[
    { say:"For the best result, photograph the page flat, in good light, straight on, without shadows. One line or one page at a time works best. Clearly printed music is read far more reliably than handwriting.", do:async a=>{ a.board(tips("Good imports",["Flat page, even light","Straight on, no shadows","Printed music works best","Public-domain or your own music"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Check and correct", shot:"face", chord:null, steps:[
    { say:"After importing, always listen back while following the page. If a note sounds wrong, tap it and fix it. Check the key signature and the time signature first; they affect everything else.", do:async a=>{ a.score(score({key:1,time:"3/4",notes:MIN1,label:"Imported: check it by ear"})); await a.sleep(5000); await a.playScore(MIN1,110); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Import", text:"Go to Songs, tap Import, and bring in a photo or PDF of a simple piece. Listen back and correct any wrong notes. Continue when you're ready." } },
    { say:"Now any music you find can become a practice piece." } ]}
 ]};
