/* Lesson 3-7: lead sheets, chord charts, Nashville numbers, and turning sargam into staff notation. */
import { tips } from "../lib.mjs";
import { G, Gs, show } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label},x);
const CH={C:[[-1,3,2,0,1,0],[0,3,2,0,1,0]],G:[[3,2,0,0,0,3],[2,1,0,0,0,3]],Am:[[-1,0,2,2,1,0],[0,0,2,3,1,0]],F:[[1,3,3,2,1,1],[1,3,4,2,1,1]],D:[[-1,-1,0,2,3,2],[0,0,0,1,3,2]],Em:[[0,2,2,0,0,0],[0,2,3,0,0,0]]};
const sl=(ch)=>({p:"B4",d:"q",head:"/",ch,sound:false});
async function strumBars(a, chords, bpm=96){ for(const c of chords){ await a.shape(CH[c][0],CH[c][1],220); for(let i=0;i<4;i++){ await a.chordStrum(); await a.sleep(Math.max(60,a.beat(bpm)-140)); } } await a.clear(); }
export default { title:"Lead sheets, number charts and sargam to staff", minutes:12,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Most bands don't read full arrangements. They read a lead sheet: the melody on one staff, with chord symbols above and lyrics below. Or just a chart of chords. In this lesson you'll read a lead sheet, a slash chart and a number chart, and learn to turn sargam into staff notation.",
      do:async a=>{ const n=Gs("E5 E5 F5 G5 G5 F5 E5 D5"); n[0].ch="C"; n[4].ch="G"; a.mus(M(n,"Lead sheet: melody + chords")); } } ]},
  { label:"Reading a lead sheet", shot:"face", chord:null, steps:[
    { say:"Here's a lead sheet of Ode to Joy, a tune in the public domain. The melody is on the staff. Each chord symbol starts where it's written, and lasts until the next one. A singer reads the melody, and you play the chords.",
      do:async a=>{ const n=Gs("E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 E5q. D5e D5h"); [["C",0],["G",4],["C",8],["G",12]].forEach(([c,i])=>n[i].ch=c); await show(a, M(n,"Ode to Joy (public domain): lead sheet"), 100); } },
    { say:"Now listen as the guitar plays just the chords, while you follow the melody on the page. C for one bar, G for one bar, C, then G.",
      do:async a=>{ await strumBars(a, ["C","G","C","G"], 100); } } ]},
  { label:"Slash charts", shot:"face", chord:null, steps:[
    { say:"A chord chart drops the melody. Slashes show the beats. Here, each bar has four slashes: four beats. When two chords share a bar, each gets two slashes.",
      do:async a=>{ const n=[sl("C"),sl(),sl(),sl(),sl("Am"),sl(),sl(),sl(),sl("F"),sl(),sl("G"),sl(),sl("C"),sl(),sl(),sl()]; a.mus(M(n,"| C | Am | F  G | C |")); await a.sleep(5000);
        for(const [c,k] of [["C",4],["Am",4],["F",2],["G",2],["C",4]]){ await a.shape(CH[c][0],CH[c][1],220); for(let i=0;i<k;i++){ await a.chordStrum(); await a.sleep(Math.max(60,a.beat(96)-140)); } } await a.clear(); } },
    { say:"Some charts show rhythm slashes with stems and beams: hits that the whole band plays together. Here, the band hits on one, the and of two, and four.",
      do:async a=>{ const n=[{p:"B4",d:"q",head:"/",ch:"G",sound:false,art:">"},{p:"B4",d:"e",head:"/",sound:false},{p:"B4",d:"q",head:"/",sound:false,art:">"},{p:"B4",d:"e",head:"/",sound:false},{p:"B4",d:"q",head:"/",sound:false,art:">"}]; a.mus(M(n,"Rhythm slashes: band hits")); await a.shape(CH.G[0],CH.G[1],220);
        for(const d of [1,0.5,1,0.5,1]){ await a.chordStrum(); await a.sleep(Math.max(60,a.beat(90)*d-140)); } await a.clear(); } } ]},
  { label:"Nashville numbers", shot:"face", chord:null, steps:[
    { say:"The Nashville number system writes chords as numbers in the key. In C major, one is C, four is F, five is G, and six minor is A minor. The chart one, six minor, four, five works in any key: just say the key first.",
      do:async a=>{ a.board(tips("Number chart: | 1 | 6- | 4 | 5 |",["Key of C: C · Am · F · G","Key of G: G · Em · C · D","Key of D: D · Bm · G · A","Minus = minor · 5/7 = G over B"])); await a.sleep(10000); a.board(""); } },
    { say:"Here's that chart played in C, then in G. Same numbers, different key.",
      do:async a=>{ await strumBars(a, ["C","Am","F","G"], 110); await a.sleep(300); await strumBars(a, ["G","Em","C","D"], 110); } } ]},
  { label:"Sargam to staff", shot:"face", chord:null, steps:[
    { say:"Many film songs are taught in sargam. To write sargam on the staff, first choose where Sa is. With Sa on C, Sa Re Ga Ma Pa Dha Ni Sa is C D E F G A B C: the C major scale.",
      do:async a=>{ const L=["Sa","Re","Ga","Ma","Pa","Dha","Ni","Sa"]; const sc=Gs("C4 D4 E4 F4 G4 A4 B4 C5"); sc.forEach((x,i)=>x.lab=L[i]); await show(a, M(sc,"Sa = C: Sa Re Ga Ma Pa Dha Ni Sa"), 100); } },
    { say:"Komal notes become flats. With Sa on C, komal Re is D flat, komal Ga is E flat, komal Dha is A flat and komal Ni is B flat. Tivra Ma is F sharp. Here's the scale of raag Bhairavi, with all four komal notes.",
      do:async a=>{ const sc=Gs("C4 Db4 Eb4 F4 G4 Ab4 Bb4 C5"); ["Sa","re","ga","Ma","Pa","dha","ni","Sa"].forEach((l,i)=>sc[i].lab=l); sc[1].m=49; await show(a, M(sc,"Bhairavi with Sa = C: komal = flat"), 100); } },
    { say:"If Sa is on another note, say G, the same sargam moves up. Sa Re Ga becomes G A B, and the key signature has one sharp, because Ni is F sharp.",
      do:async a=>{ const sc=Gs("G4 A4 B4 C5 D5 E5 F#5 G5"); sc[6].acc=false; ["Sa","Re","Ga","Ma","Pa","Dha","Ni","Sa"].forEach((l,i)=>sc[i].lab=l); await show(a, M(sc,"Sa = G: one sharp in the key signature",{key:1}), 100); } } ]},
  { label:"A sargam tune", shot:"face", chord:null, steps:[
    { say:"Let's write a short sargam phrase on the staff. Sa Re Ga, Ga Re Sa, Re Ga Ma Ga Re, Sa. With Sa on C, it reads like this. Read the names under the notes and follow along.",
      do:async a=>{ const n=Gs("C5 D5 E5 E5 D5 C5h D5e E5e F5 E5 D5 C5"); const lab=["Sa","Re","Ga","Ga","Re","Sa","Re","Ga","Ma","Ga","Re","Sa"]; n.forEach((x,i)=>x.lab=lab[i]); await show(a, M(n,"Sargam on the staff (Sa = C)"), 92); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read charts", text:"Open the progression builder and play | 1 | 6- | 4 | 5 | in C and in G. Then write Sa Re Ga Ma Pa with Sa = G in the notation builder. Continue when you're ready." } },
    { say:"Lead sheets, charts and sargam are three windows onto the same music. Learn to move between them, and you can play with anyone." } ]}
 ]};
