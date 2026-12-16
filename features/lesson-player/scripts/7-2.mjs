/* Lesson 7-2: clefs and transposing instruments, with the same notes shown in each clef and as each instrument reads them. */
import { tips } from "../lib.mjs";
import { mus } from "../notation.mjs";
import { G, Gs, Bs } from "../rd.mjs";
const two=(a1,a2)=>`<div id="t0">${mus(Object.assign({width:310},a1))}</div><div id="t1" style="margin-top:6px">${mus(Object.assign({width:310},a2))}</div>`;
export default { title:"Clefs and transposing instruments", minutes:11,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Every instrument reads from a staff, but not every staff uses the same clef, and some instruments read notes that sound different from what's written. In a band, knowing this lets you talk about keys with everyone. Let's see each clef, and how the same melody looks to different players." } ]},
  { label:"Treble and the guitar's octave", shot:"face", chord:null, steps:[
    { say:"The treble clef, or G clef, curls around the second line, which is G. Guitar music uses the treble clef, but the guitar sounds an octave lower than written. Sometimes you'll see a small 8 under the clef to show this. Here's middle C as written for guitar, on the ledger line below the staff. Listen: the guitar plays it an octave lower than a piano would.",
      do:async a=>{ a.mus({notes:Gs("C4w"),label:"Written middle C: sounds an octave lower on guitar"}); await a.sleep(1500); await a.playScore(Gs("C4w"),60); } } ]},
  { label:"Bass clef", shot:"face", chord:null, steps:[
    { say:"The bass clef, or F clef, has two dots around the fourth line, which is F. Its lines from the bottom are G, B, D, F, A, and its spaces are A, C, E, G. Bass guitar, cello and the piano's left hand use it.",
      do:async a=>{ const n=Bs("G2 B2 D3 F3 A3 A2 C3 E3 G3"); n.forEach((x,i)=>{ x.lab=["G","B","D","F","A","A","C","E","G"][i]; x.s=undefined; }); a.mus({clef:"bass",notes:n,label:"Bass clef: lines G B D F A · spaces A C E G"}); await a.sleep(2000); await a.playScore(n,90); } },
    { say:"Here's the same melody written in treble clef and in bass clef, one octave apart. The shapes look different, but it's the same tune.",
      do:async a=>{ const t=Gs("C5 D5 E5 C5 G4w"), b=Bs("C3 D3 E3 C3 G2w").map(x=>Object.assign(x,{s:undefined})); a.board(two({notes:t,label:"Treble clef"},{clef:"bass",notes:b,label:"Bass clef, an octave lower"})); await a.sleep(5000); await a.playScore(t,90,{root:"#t0"}); await a.playScore(b,90,{root:"#t1"}); } } ]},
  { label:"Alto and tenor clefs", shot:"face", chord:null, steps:[
    { say:"There are also C clefs, which mark middle C on whichever line they're centred on. The alto clef puts middle C on the middle line, and is used by the viola. The tenor clef puts it on the fourth line, and is used for high cello and trombone parts. You'll only meet them in full orchestral scores." } ]},
  { label:"Transposing instruments", shot:"face", chord:null, steps:[
    { say:"Some instruments are transposing: what they read is not what sounds. A trumpet, clarinet or tenor sax in B flat sounds a whole step lower than written. So when the trumpet reads D, the sound is C, which we call concert C.",
      do:async a=>{ const con=Gs("C5 D5 E5 F5 G5w"), tr=Gs("D5 E5 F#5 G5 A5w"); tr[2].acc=false; a.board(two({notes:con,label:"Concert pitch (what sounds)"},{notes:tr,key:2,label:"B♭ trumpet part: written a step higher"})); await a.sleep(7000); await a.playScore(con,96,{root:"#t0"}); await a.playScore(con,96,{root:"#t1"}); } },
    { say:"An alto sax in E flat reads a major sixth higher than concert pitch. A French horn in F reads a fifth higher. That's why, in rehearsal, it's best to name chords and keys in concert pitch, so everyone agrees.",
      do:async a=>{ a.board(tips("Written C sounds as…",["B♭ trumpet, clarinet, tenor sax → B♭","E♭ alto sax → E♭","F horn → F","Guitar and bass → C, an octave lower","Talk in concert pitch"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"Quick check", shot:"face", chord:null, steps:[
    { say:"Try this. A B flat clarinet player reads the note G. What concert note sounds? Pause and think: one whole step lower. The answer is F.",
      do:async a=>{ a.board(two({notes:[G("G5","w")],label:"Clarinet reads G…"},{notes:[G("F5","w")],label:"…concert pitch is F"})); await a.sleep(9000); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Clefs and transposing", text:"In the notation trainer, switch to bass clef and name ten notes. Then work out the concert pitch for a B♭ trumpet reading E, and an E♭ alto sax reading A. Continue when you're ready." } },
    { say:"Clefs and transposing instruments sound complicated, but a few rules cover almost everything you'll meet." } ]}
 ]};
