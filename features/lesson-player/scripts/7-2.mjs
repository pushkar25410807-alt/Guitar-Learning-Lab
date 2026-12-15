/* Lesson 7-2: clefs and transposing instruments. */
import { tips, score, N } from "../lib.mjs";
export default { title:"Clefs and transposing instruments", minutes:7,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Guitar music is written in the treble clef, but other instruments use other clefs, and some instruments read notes that sound different from what's written. In a band, that's useful to understand." } ]},
  { label:"Guitar sounds lower", shot:"face", chord:null, steps:[
    { say:"First, a secret about the guitar itself: it sounds an octave lower than written. The written middle C sounds as the C below. That keeps guitar music within the staff, without endless ledger lines.", do:async a=>{ a.score(score({notes:[N("C4","h"),N("C5","h")],label:"Guitar: written an octave higher"})); await a.sleep(9000); a.pluck(5,0.5); } } ]},
  { label:"Bass clef", shot:"face", chord:null, steps:[
    { say:"The bass clef is used for bass guitar, cello, piano left hand and low voices. Its lines from the bottom are G, B, D, F, A. Its two dots surround the F line.", do:async a=>{ a.score(score({clef:"bass",notes:[{p:"G2"},{p:"B2"},{p:"D3"},{p:"F3"},{p:"A3"}],label:"Bass clef lines: G B D F A"})); await a.sleep(9000); } },
    { say:"Viola uses the alto clef, where the middle line is middle C. You may meet it in a full score." } ]},
  { label:"Transposing instruments", shot:"face", chord:null, steps:[
    { say:"Some instruments are transposing: a trumpet or clarinet in B flat sounds a whole step lower than written, an alto sax in E flat sounds a major sixth lower. So when the trumpet player says C, it's your B flat. Always agree on concert pitch when talking about keys.", do:async a=>{ a.board(tips("Transposing instruments",["Guitar & bass: an octave lower","B♭ trumpet, clarinet, tenor sax: written C = B♭","E♭ alto sax: written C = E♭","F horn: written C = F","Agree on concert pitch"])); await a.sleep(15000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Clefs", text:"Work out: if a B♭ trumpet reads D, what concert note is that? Then try the transposing instruments quiz. Continue when you're ready." } },
    { say:"Now you can talk keys with any musician in the band." } ]}
 ]};
