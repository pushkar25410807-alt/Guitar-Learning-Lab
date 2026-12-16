/* Lesson 3-12: tempo, dynamics and articulation, shown on the staff and heard. */
import { tips } from "../lib.mjs";
import { Gs, show } from "../rd.mjs";
const M=(notes,label,x={})=>Object.assign({notes,label},x);
const set=(arr,key,vals)=>{ vals.forEach((v,i)=>{ if(v!==undefined && arr[i]) arr[i][key]=v; }); return arr; };
const TUNE="C5 D5 E5 C5 D5 E5 F5 D5 E5 F5 G5 E5 C5w";
export default { title:"Tempo, dynamics and articulation terms", minutes:15,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"The notes and rhythm tell you what to play. Tempo, dynamics and articulation tell you how to play it: how fast, how loud, and how each note is shaped. These marks turn correct notes into music. Let's see them on the staff and hear what they do.",
      do:async a=>{ const n=set(Gs("C5 D5 E5 G5 E5 D5 C5h"),"dyn",["p",,,"f"]); set(n,"art",[".",".",">",,"-","-","f"]); a.mus(M(n,"How to play it: dynamics and articulation")); } } ]},
  { label:"Tempo", shot:"face", chord:null, steps:[
    { say:"Tempo is written above the first bar, as a word or a metronome mark, like quarter note equals sixty. Here's the same melody at three tempos. Adagio, slow and calm.",
      do:async a=>{ await show(a, M(Gs("E5 D5 C5 D5 E5 E5 E5h"),"Adagio · ♩ = 60"), 60); } },
    { say:"Moderato, a moderate walking pace.",
      do:async a=>{ await show(a, M(Gs("E5 D5 C5 D5 E5 E5 E5h"),"Moderato · ♩ = 100"), 100); } },
    { say:"And allegro, fast and lively. Other words you'll see: andante, a walking pace; presto, very fast; ritardando, gradually slowing; and a tempo, back to the original speed.",
      do:async a=>{ await show(a, M(Gs("E5 D5 C5 D5 E5 E5 E5h"),"Allegro · ♩ = 144"), 144); a.board(tips("Tempo words",["Largo, Adagio · slow","Andante · walking","Moderato · moderate","Allegro · fast","Presto · very fast","rit. · slowing · a tempo · back to speed"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Dynamics", shot:"face", chord:null, steps:[
    { say:"Dynamics are the volume marks, written below the staff in bold italic letters. P means piano, soft. F means forte, loud. M for mezzo means moderately. So from softest to loudest: pianissimo, piano, mezzo piano, mezzo forte, forte, fortissimo.",
      do:async a=>{ const n=set(Gs("G4 G4 G4 G4 G4 G4"),"dyn",["pp","p","mp","mf","f","ff"]); await show(a, M(n,"pp · p · mp · mf · f · ff"), 70); } },
    { say:"Listen to a phrase played softly, then loudly.",
      do:async a=>{ const n=set(Gs(TUNE),"dyn",["p",,,,,,,,,,,,]); await show(a, M(n,"p: piano, soft"), 120); const m=set(Gs(TUNE),"dyn",["f"]); await show(a, M(m,"f: forte, loud"), 120); } } ]},
  { label:"Crescendo and diminuendo", shot:"face", chord:null, steps:[
    { say:"Hairpins show gradual changes. An opening hairpin is a crescendo: get louder. A closing hairpin is a diminuendo: get softer. Sometimes the words cresc. or dim. are written instead. Listen to this phrase grow, then fade.",
      do:async a=>{ const n=Gs("C5 D5 E5 F5 G5 F5 E5 D5 C5w"); n[0].dyn="p"; n[0].hp="<"; n[4].hp="end"; n[4].dyn="f"; n[5].hp=">"; n[7].hp="end"; n[8].dyn="p";
        a.mus(M(n,"< crescendo · > diminuendo")); await a.sleep(1200);
        const ramp=["p","mp","mp","mf","f","mf","mp","p","p"]; await a.playScore(n.map((x,i)=>Object.assign({},x,{dyn:ramp[i]})), 100, {click:true}); } } ]},
  { label:"Articulation", shot:"face", chord:null, steps:[
    { say:"Articulation marks shape each note. A dot above or below the note is staccato: short and detached. On guitar, release the finger, or touch the string, just after you play.",
      do:async a=>{ const n=set(Gs("G4 A4 B4 C5 D5 C5 B4 A4"),"art",[".",".",".",".",".",".",".","."]); await show(a, M(n,"Staccato: short and detached"), 100); } },
    { say:"Compare that with legato, smooth and connected, often shown with a slur over the notes.",
      do:async a=>{ const n=Gs("G4 A4 B4 C5 D5 C5 B4 A4"); n[0].sl="("; n[3].sl=")"; n[4].sl="("; n[7].sl=")"; await show(a, M(n,"Legato: smooth, under a slur"), 100); } },
    { say:"An accent, the sideways V, means play that note stronger. A tenuto line means hold it for its full value, with a slight lean. And the marcato, an upside-down V, is a strong, sharp accent.",
      do:async a=>{ const n=set(Gs("G4 G4 G4 G4 A4 A4 A4 A4 B4 B4 B4 B4"),"art",[">",,">",,"-","-","-","-","^",,"^"]); await show(a, M(n,"> accent · – tenuto · ^ marcato"), 100); } } ]},
  { label:"All together", shot:"face", chord:null, steps:[
    { say:"Real music combines all of these. Read this phrase: it starts softly and smoothly, grows, has two short accented notes, and ends with a held note. Take a moment to read every mark before it plays.",
      do:async a=>{ const n=Gs("E4 G4 C5 B4 A4 G4 F4 E4 D4 G4 C5h"); n[0].dyn="p"; n[0].sl="("; n[3].sl=")"; n[4].hp="<"; n[7].hp="end"; n[8].dyn="f"; n[8].art=">"; n[9].art=">"; n[10].art="f";
        a.mus(M(n,"Read every mark first")); await a.sleep(7000); await a.playScore(n, 92, {click:true}); } } ]},
  { label:"Summary", shot:"face", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("How to play it",["Tempo: Adagio · Andante · Allegro · ♩ = 100","Dynamics: pp p mp mf f ff","< crescendo · > diminuendo","• staccato · – tenuto · > accent · ^ marcato","Slur = legato · 𝄐 = hold"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play with expression", text:"Take a melody you know. Play it once p and legato, once f with staccato, then add a crescendo to the high point. Continue when you're ready." } },
    { say:"The marks are the composer's voice on the page. Follow them, and your playing comes alive." } ]}
 ]};
