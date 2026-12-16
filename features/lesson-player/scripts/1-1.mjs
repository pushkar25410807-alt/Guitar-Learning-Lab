/* Lesson 1-1: notes on the staff. */import { walk } from "../rd.mjs";
import { tips, score } from "../lib.mjs";
const LINES=[{p:"E4",lab:"E"},{p:"G4",lab:"G"},{p:"B4",lab:"B"},{p:"D5",lab:"D"},{p:"F5",lab:"F"}];
const SPACES=[{p:"F4",lab:"F"},{p:"A4",lab:"A"},{p:"C5",lab:"C"},{p:"E5",lab:"E"}];
const ALL=["E4","F4","G4","A4","B4","C5","D5","E5","F5"].map(p=>({p,lab:p[0]}));
const POS={E4:[4,2,2],F4:[4,3,3],G4:[3,0],A4:[3,2,2],B4:[2,0],C5:[2,1,1],D5:[2,3,3],E5:[1,0],F5:[1,1,1]};
const withPos=ns=>ns.map(n=>Object.assign({},n,POS[n.p]?{s:POS[n.p][0],f:POS[n.p][1],fi:POS[n.p][2]}:{}));
export default { title:"Notes on the staff", minutes:11,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"Welcome to Level one! From here on, we learn to read music, so you can play anything that's written down, not just what someone shows you. It's easier than it looks, and we'll go one small step at a time." },
    { say:"Music is written on a staff: five lines and the four spaces between them. Each line and each space is a different note. The higher a note sits on the staff, the higher it sounds.", do:async a=>{ a.score(score({notes:[{p:"E4"},{p:"G4"},{p:"B4"},{p:"D5"},{p:"F5"}],label:"Notes going up the staff"})); await a.sleep(5000); await a.playScore(withPos([{p:"E4"},{p:"G4"},{p:"B4"},{p:"D5"},{p:"F5"}]),70); } } ]},
  { label:"The treble clef", shot:"face", chord:null, steps:[
    { say:"At the start of the staff is a clef. Guitar music uses the treble clef, also called the G clef. Its curl wraps around the second line from the bottom, and tells you that line is the note G.", do:async a=>{ a.score(score({notes:[{p:"G4",lab:"G"}],label:"G on the second line"})); await a.sleep(7000); await a.playScore(withPos([{p:"G4"}]),60); } },
    { say:"Here's something special about the guitar: it sounds one octave lower than it's written. That's why you sometimes see a little eight under the clef. It doesn't change how you read. It just explains why the guitar sounds deeper than the same notes on a piano." } ]},
  { label:"The lines", shot:"face", chord:null, steps:[
    { say:"The five lines, from the bottom up, are E, G, B, D and F. A famous way to remember them: Every Good Boy Deserves Fruit.", do:async a=>{ a.score(score({notes:LINES,label:"Lines E G B D F"})); await a.sleep(4500); await a.playScore(withPos(LINES),66); } },
    { say:"Let's hear them again, and this time look at where each one is on the guitar.", shot:"both", do:async a=>{ await a.sleep(2500); await a.playScore(withPos(LINES),54); } } ]},
  { label:"The spaces", shot:"face", chord:null, steps:[
    { say:"The four spaces, from the bottom up, spell a word: F, A, C, E. Face. The spaces spell face.", do:async a=>{ a.score(score({notes:SPACES,label:"Spaces F A C E"})); await a.sleep(4500); await a.playScore(withPos(SPACES),66); } },
    { say:"Lines and spaces alternate as you go up: line, space, line, space. Each step up is the next letter of the musical alphabet, which only goes from A to G and then starts again." },
    { say:"So all together, from the bottom line: E, F, G, A, B, C, D, E, F. Listen to the whole staff, and watch the cursor.", do:async a=>{ a.score(score({notes:ALL,label:"Every line and space"})); await a.sleep(4500); await a.playScore(withPos(ALL),76); } } ]},
  { label:"On the guitar", shot:"fret", chord:null, steps:[
    { say:"Now let's find each of these notes on the guitar. Watch where each one sits on the staff, and where the finger goes on the fretboard.", do:async a=>{ await walk(a,{notes:withPos(ALL).map(n=>Object.assign(n,{d:"q",lab:undefined})),label:"Every line and space, on the guitar"},66,{tempo:100}); } } ]},
  { label:"Reading tips", shot:"face", chord:null, steps:[
    { say:"Here are three tips for reading fast. First, learn a few landmark notes really well: the G line, and the middle-line B. Then read other notes as steps from them.", do:async a=>{ a.board(tips("Reading tips",["Learn landmarks: G (2nd line) and B (middle line)","Count steps from the nearest landmark","Line to next line = skip one letter","Name every note out loud as you play"])); await a.sleep(9000); } },
    { say:"Second, a line to the next line is a skip: E to G skips F. A line to the next space is a step." },
    { say:"And third, say the note names out loud. Reading is like learning a new alphabet: the more you say it, the faster it becomes automatic.", do:async a=>{ await a.sleep(5000); a.board(""); } } ]},
  { label:"Quick quiz", shot:"face", chord:null, steps:[
    { say:"Let's try a few. I'll show a note, you name it before I say it.", do:async a=>{ a.score(score({notes:[{p:"B4"}],label:"Which note?"})); await a.sleep(5000); } },
    { say:"Middle line: B.", do:async a=>{ await a.playScore(withPos([{p:"B4"}]),60); a.score(score({notes:[{p:"F4"}],label:"Which note?"})); await a.sleep(3500); } },
    { say:"First space: F. As in face.", do:async a=>{ await a.playScore(withPos([{p:"F4"}]),60); a.score(score({notes:[{p:"D5"}],label:"Which note?"})); await a.sleep(3500); } },
    { say:"Fourth line: D. Every Good Boy Deserves.", do:async a=>{ await a.playScore(withPos([{p:"D5"}]),60); a.score(score({notes:[{p:"E5"}],label:"Which note?"})); await a.sleep(3500); } },
    { say:"Top space: E. Well done!", do:async a=>{ await a.playScore(withPos([{p:"E5"}]),60); await a.sleep(800); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Read the staff", text:"Open the Read-the-staff drill and name ten notes. Say each one out loud. Continue when you're ready." } },
    { say:"Five minutes of the reading drill each day, and in two weeks you'll read these notes without thinking. Next, we'll learn how long each note lasts.", do:async a=>{ await a.sleep(4000); await a.strum(6,1); } } ]}
 ]};
