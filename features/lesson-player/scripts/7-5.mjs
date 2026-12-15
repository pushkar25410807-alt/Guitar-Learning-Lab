/* Lesson 7-5: roles in a Bollywood ensemble. */
import { tips, CHD } from "../lib.mjs";
export default { title:"Roles in a Bollywood ensemble", minutes:6,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"A film-song ensemble can have strings, flute, harmonium, keys, guitars, bass, dholak, tabla and drums. Each has a role. Knowing these roles helps you find yours as a guitarist." } ]},
  { label:"Who does what", shot:"face", chord:null, steps:[
    { say:"The singer carries the melody. Flute, violin or the strings answer the voice in the interludes, the musical pieces between lines. Harmonium or keys hold the harmony. Bass and dholak or tabla drive the rhythm.", do:async a=>{ a.board(tips("Ensemble roles",["Voice · melody","Strings, flute · fills and interludes","Harmonium, keys · harmony","Bass · roots and groove","Dholak, tabla, drums · taal","Guitar · rhythm, fills or lead"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"The guitar's jobs", shot:"neck", chord:null, steps:[
    { say:"The guitar can strum the rhythm, often with a capo in the singer's scale, play picked arpeggios in soft songs, or play a melodic fill in an interlude. In a big ensemble, choose one role and leave space for the others.", do:async a=>{ await a.sleep(9000); const c=CHD.Am; await a.shape(c[0],c[1],250); await a.pattern("D-DUxUDU",90,1,8,{click:false}); for(const s of [5,3,2,1,2,3]){ a.pluck(s,0.5); await a.sleep(230); } await a.clear(); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Find your role", text:"Listen to a film song you like. Name each instrument and its role. Decide what a guitar part would add without crowding. Continue when you're ready." } },
    { say:"Knowing your role makes the whole ensemble sound better, and you with it." } ]}
 ]};
