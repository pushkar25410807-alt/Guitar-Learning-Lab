/* Lesson 6-6: smart loops and chaining. */
import { tips, score, ODE1 } from "../lib.mjs";
const A=ODE1.slice(0,4), B=ODE1.slice(4,8), C=ODE1.slice(8,12), D=ODE1.slice(12);
export default { title:"Smart loops and chaining", minutes:6,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Most people practise a piece by playing it from the beginning again and again. The start gets very good, and the hard bits stay hard. Smart practice targets the weakest bars." } ]},
  { label:"Loop the hard bar", shot:"fret", chord:null, steps:[
    { say:"Find the bar where you stumble. Loop just that bar, slowly, five times in a row correctly. Then raise the tempo slightly.", do:async a=>{ a.score(score({notes:C,label:"Bar 3, looped"})); await a.sleep(6000); for(let i=0;i<3;i++) await a.playScore(C,70+i*10); } } ]},
  { label:"Chaining", shot:"fret", chord:null, steps:[
    { say:"Then chain it: play the bar before plus the hard bar. Then add the bar after. The joins between bars are where most mistakes happen, so practising the joins matters.", do:async a=>{ a.score(score({notes:[...B,...C],label:"Bars 2–3 chained"})); await a.sleep(8000); await a.playScore([...B,...C],80); a.score(score({notes:[...B,...C,...D],label:"Bars 2–4 chained"})); await a.playScore([...B,...C,...D],80); } } ]},
  { label:"Backwards", shot:"face", chord:null, steps:[
    { say:"Another trick is backward chaining: learn the last bar first, then the last two, and so on. That way, you're always playing towards music you know well, and the ending is your strongest part.", do:async a=>{ a.board(tips("Smart practice",["Loop the weakest bar","5 clean in a row, then a little faster","Chain the bar before and after","Practise the joins","Try learning from the end"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Practise smart", text:"Open a song and tap Practice weakest bars. Loop the suggested bar, then chain it with its neighbours. Continue when you're ready." } },
    { say:"Ten minutes of smart practice beats an hour of playing from the top.", do:async a=>{ a.score(score({notes:ODE1,label:"All together"})); await a.playScore(ODE1,96); } } ]}
 ]};
