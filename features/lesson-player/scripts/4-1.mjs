/* Lesson 4-1: mapping the neck. */
import { tips } from "../lib.mjs";
export default { title:"Mapping the neck", minutes:7,
 scenes:[
  { label:"Welcome", shot:"neck", chord:null, steps:[
    { say:"Knowing where every note is on the neck is like knowing the streets of your city. You stop getting lost, and you can go anywhere. The good news: you only need a few simple rules.", do:async a=>{ await a.sleep(6000); await a.seq([[6,0],[6,3],[6,5],[6,7],[6,8],[6,10],[6,12]],140,0); } } ]},
  { label:"The musical alphabet", shot:"neck", chord:null, steps:[
    { say:"There are twelve notes: A, A sharp, B, C, C sharp, D, D sharp, E, F, F sharp, G, G sharp, and back to A. Each fret moves one note up. Remember: no sharp between B and C, or between E and F.", do:async a=>{ a.board(tips("12 notes",["A · A♯ · B · C · C♯ · D","D♯ · E · F · F♯ · G · G♯ · A","B–C and E–F: no note between","12 frets = the same note, an octave up"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"The low E string", shot:"neck", chord:null, steps:[
    { say:"Learn the sixth string first, because so many chords and scales are built from it. Open is E. Fret three is G, five is A, seven is B, eight is C, ten is D, and twelve is E again.", do:async a=>{ a.fretMark([3,5,7,8,10,12]); await a.sleep(2000); for(const f of [0,3,5,7,8,10,12]){ await a.seq([[6,f,1]],60,f? f-1:0); await a.sleep(300); } a.fretMark(null); } },
    { say:"The fifth string works the same way, starting from A: fret two is B, three is C, five is D, seven is E, eight is F, ten is G, twelve is A.", do:async a=>{ await a.sleep(2500); for(const f of [0,2,3,5,7,8,10,12]){ await a.seq([[5,f,1]],70,f? f-1:0); await a.sleep(200); } } } ]},
  { label:"Octave shapes", shot:"neck", chord:null, steps:[
    { say:"Octave shapes let you find any note on the other strings. From a note on the sixth string, go two strings up and two frets higher: same note, one octave up.", do:async a=>{ await a.sleep(6000); await a.seq([[6,5,1],[4,7,3]],60,4); await a.sleep(600); await a.seq([[6,8,1],[4,10,3]],60,7); } },
    { say:"From the fifth string, it's the same: two strings up, two frets higher. From the fourth or third string, because of the B string's tuning, it's two strings up and three frets higher.", do:async a=>{ await a.sleep(9000); await a.seq([[4,5,1],[2,8,4]],60,4); } } ]},
  { label:"Fret 12 and the dots", shot:"neck", chord:null, steps:[
    { say:"At the twelfth fret, everything repeats, an octave higher. The dot markers at frets three, five, seven, nine and twelve are your landmarks. Use them.", do:async a=>{ a.fretMark([12]); await a.sleep(7000); a.pluck(1); await a.sleep(600); await a.seq([[1,12,1]],60,11); a.fretMark(null); } },
    { say:"", do:async a=>{ a.board(tips("Find any note",["Learn strings 6 and 5 by heart","Octave: 2 strings up, 2 frets up","From strings 4 or 3: 2 strings up, 3 frets up","Fret 12 = open, an octave higher","Use the dots as landmarks"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Find the notes", text:"Open the Find-the-note drill. Find every C on the neck, then every G, using strings 6 and 5 and octave shapes. Continue when you're ready." } },
    { say:"Five minutes a day with the note finder, and within a month the neck will feel like home.", do:async a=>{ await a.seq([[5,3,1],[3,5,3],[2,1,1]],100,2); } } ]}
 ]};
