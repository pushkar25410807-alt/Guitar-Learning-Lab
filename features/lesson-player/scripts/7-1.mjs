/* Lesson 7-1: score types and layout. */
import { tips, score, ODE1, CHD } from "../lib.mjs";
export default { title:"Score types and layout", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Music comes written in many forms: a full score for an orchestra, a lead sheet for a band, a chord chart for a guitarist, and tab. Knowing what each one looks like, and how to find your way around it, makes you ready for any rehearsal." } ]},
  { label:"The kinds", shot:"face", chord:null, steps:[
    { say:"A full score shows every instrument, stacked in systems, one above the other. A part shows only your instrument. A lead sheet has just the melody, chord symbols and lyrics. A chord chart has only chords and bar lines, and tab shows strings and frets.", do:async a=>{ a.board(tips("Score types",["Full score · every instrument","Part · just yours","Lead sheet · melody + chords + lyrics","Chord chart · chords and bars","Tab · strings and frets"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"Lead sheet", shot:"face", chord:null, steps:[
    { say:"For guitarists, the lead sheet is the most useful. Read the chord symbols above the staff, and strum them in the rhythm of the song, while the singer follows the melody.", do:async a=>{ a.score(score({notes:ODE1.map((n,i)=>Object.assign({},n,{lab:[0,4,8,12].includes(i)?["C","G","C","G"][[0,4,8,12].indexOf(i)]:undefined})),label:"Lead sheet: melody with chord symbols"})); await a.sleep(9000); await a.playScore(ODE1,100); } } ]},
  { label:"Road map", shot:"face", chord:null, steps:[
    { say:"Scores also have a road map: repeat signs, first and second endings, D.S. and D.C., which send you back, and Coda, which jumps to the ending. Rehearsal letters, A, B, C, mark sections so the band can start anywhere.", do:async a=>{ a.board(tips("Road map",["‖: :‖ repeat","1. / 2. endings","D.C. · from the start","D.S. · from the sign 𝄋","To Coda 𝄌 · jump to the end","Rehearsal letters A B C"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Find your way", text:"Open the band score. Find its rehearsal letters, repeat signs and endings, and trace the road map with your finger. Then try the score types quiz. Continue when you're ready." } },
    { say:"Once you know the map, no score will get you lost." } ]}
 ]};
