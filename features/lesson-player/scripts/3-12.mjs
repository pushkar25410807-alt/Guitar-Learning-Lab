/* Lesson 3-12: tempo, dynamics and articulation terms. */
import { tips } from "../lib.mjs";
export default { title:"Tempo, dynamics and articulation terms", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Music uses a handful of Italian words to describe speed, volume and touch. Learn about twenty of them, and you'll understand almost every score." } ]},
  { label:"Tempo", shot:"face", chord:null, steps:[
    { say:"Tempo words, from slow to fast: largo, very slow and broad. Adagio, slow. Andante, at a walking pace. Moderato, moderate. Allegro, fast and lively. Presto, very fast.", do:async a=>{ a.board(tips("Tempo",["Largo · very slow","Adagio · slow","Andante · walking pace","Moderato · moderate","Allegro · fast, lively","Presto · very fast"])); for(const b of [50,70,90,120,150]){ for(let k=0;k<3;k++){ a.click(0,k===0); await a.sleep(a.beat(b)); } } await a.sleep(1000); } },
    { say:"Changing tempo: ritardando, or rit, means gradually slow down. Accelerando, gradually speed up. And a tempo means return to the original speed.", do:async a=>{ await a.sleep(7000); a.board(""); } } ]},
  { label:"Dynamics", shot:"face", chord:null, steps:[
    { say:"Volume: piano, soft. Forte, loud. Mezzo means medium, so mezzo piano and mezzo forte sit in between. Crescendo, getting louder. Diminuendo, getting softer. And sforzando, a sudden strong accent.", do:async a=>{ await a.shape([-1,0,2,2,1,0],[0,0,2,3,1,0],10); a.board(tips("Dynamics",["pp pianissimo · very soft","p piano · soft","mp · mf · medium","f forte · loud · ff very loud","cresc. ‹ · dim. ›","sfz · sudden accent"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Articulation", shot:"fret", chord:null, steps:[
    { say:"Articulation is the touch. Staccato, a dot over the note: short and detached. Listen.", do:async a=>{ await a.sleep(3500); for(let k=0;k<4;k++){ a.palmNote(3); await a.sleep(a.beat(100)); } } },
    { say:"Legato, a curved slur: smooth and connected.", do:async a=>{ await a.sleep(1500); await a.seq([[3,0],[3,2,2],[2,0],[2,1,1]],100); } },
    { say:"An accent, a wedge shape, means lean on that note. And tenuto, a short line, means hold it for its full value, slightly emphasised. Cantabile means in a singing style, and dolce, sweetly.", do:async a=>{ a.board(tips("Articulation",["Staccato · short","Legato · smooth","Accent > · stronger","Tenuto – · full value","Cantabile · singing · Dolce · sweetly"])); await a.sleep(10000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Learn the words", text:"Take the musical terms quiz in Drills. Then play a scale staccato, then legato. Continue when you're ready." } },
    { say:"These words turn notes into music. Follow them, and your playing comes alive.", do:async a=>{ await a.seq([[3,0],[3,2,2],[2,0],[2,1,1]],130); } } ]}
 ]};
