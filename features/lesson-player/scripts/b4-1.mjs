/* Bass b4-1: notes on the E and A strings. */
import { tips, bline } from "../lib.mjs";
export default { title:"Notes on the E and A strings", minutes:6,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Most bass lines start from roots on the E and A strings. Knowing every note on these two strings lets you find any chord's root instantly, anywhere on the neck.", do:async a=>{ await a.sleep(6500); await bline(a,[[4,0],[4,3,1],[4,5,1],[4,7,1],[4,8,1],[4,10,1],[4,12,1]],130,1,0); } } ]},
  { label:"The E string", shot:"neck", chord:null, steps:[
    { say:"On the E string: open E, G at three, A at five, B at seven, C at eight, D at ten, and E again at twelve. The dots at three, five, seven and twelve are your landmarks.", do:async a=>{ a.fretMark([3,5,7,8,10,12]); await a.sleep(3000); for(const f of [0,3,5,7,8,10,12]){ await bline(a,[[4,f,1]],60,1,f?f-1:0); await a.sleep(150); } a.fretMark(null); } } ]},
  { label:"The A string", shot:"neck", chord:null, steps:[
    { say:"On the A string: open A, B at two, C at three, D at five, E at seven, F at eight, G at ten, and A at twelve.", do:async a=>{ a.fretMark([2,3,5,7,8,10,12]); await a.sleep(2500); for(const f of [0,2,3,5,7,8,10,12]){ await bline(a,[[3,f,1]],70,1,f?f-1:0); await a.sleep(150); } a.fretMark(null); } } ]},
  { label:"Sharps and flats", shot:"face", chord:null, steps:[
    { say:"The sharps and flats sit in between: one fret above a note is its sharp, one below is its flat. So F sharp on the E string is fret two, and B flat on the A string is fret one.", do:async a=>{ a.board(tips("E and A strings",["E: E0 F1 G3 A5 B7 C8 D10 E12","A: A0 B2 C3 D5 E7 F8 G10 A12","Sharp = +1 fret · flat = −1 fret","Dots: 3 5 7 9 12"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Find the roots", text:"Open the note finder for bass. Find every C, then every G, on the E and A strings. Continue when you're ready." } },
    { say:"Know these two strings cold, and you'll never be lost.", do:async a=>{ await bline(a,[[3,3,1],[4,3,1],[3,0],[4,1,1]],100,1,0); } } ]}
 ]};
