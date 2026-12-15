/* Lesson 4-10: pentatonic and blues. */
import { tips, SC, down } from "../lib.mjs";
export default { title:"Pentatonic and blues", minutes:8,
 scenes:[
  { label:"Welcome", shot:"fret", chord:null, steps:[
    { say:"The pentatonic scale has just five notes, and it's almost impossible to play a wrong note with it. It's the sound of blues, rock and folk around the world, and in sargam, it's Sa Re Ga Pa Dha, raag Bhupali.", do:async a=>{ await a.sleep(7500); await a.seq(SC.Apent1,170,4); } } ]},
  { label:"Minor pentatonic", shot:"fret", chord:null, steps:[
    { say:"Here's the A minor pentatonic in its first box, at the fifth fret. Two notes on every string. The first finger plays fret five, and the third or fourth finger plays the other.", do:async a=>{ await a.sleep(7500); await a.seq(SC.Apent1,110,4); } },
    { say:"It's the minor scale with the second and sixth notes removed: one, flat three, four, five, flat seven. Those five notes all sound good together, which is why it's so beloved for soloing.", do:async a=>{ await a.sleep(5000); await a.seq(down(SC.Apent1),110,4); } } ]},
  { label:"Major pentatonic", shot:"fret", chord:null, steps:[
    { say:"The same shape, moved down three frets, becomes the major pentatonic. At the second fret, it's A major pentatonic, bright and country-sounding.", do:async a=>{ await a.sleep(7000); await a.seq(SC.Apent1.map(([s,f,fi])=>[s,f-3,fi]),130,1); } } ]},
  { label:"The blues scale", shot:"fret", chord:null, steps:[
    { say:"Add one note to the minor pentatonic, the flat fifth, and you get the blues scale. That extra note is called the blue note. Use it as a passing tone, sliding through it.", do:async a=>{ await a.sleep(7500); await a.seq(SC.Ablues1,120,4); } },
    { say:"Here's a little blues lick, with a bend on the third string.", do:async a=>{ await a.sleep(2500); await a.seq([[1,8,4],[1,5,1],[2,8,4],[2,5,1]],150,4); await a.bend(3,7,1,3,true); await a.seq([[3,5,1],[4,7,3],[4,5,1]],150,4); } } ]},
  { label:"Tips", shot:"wide", chord:null, steps:[
    { say:"", do:async a=>{ a.board(tips("Pentatonics",["Minor: 1 ♭3 4 5 ♭7 · box 1 at the root","Major: same shape, 3 frets lower","Blues: add ♭5, the blue note","Bhupali = major pentatonic","Start and end phrases on the root"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Play the box", text:"Play the A minor pentatonic box 1 up and down at 70, then improvise a few phrases over the backing track in A minor. Continue when you're ready." } },
    { say:"This one box will give you years of fun. Make it sing.", do:async a=>{ await a.seq([[1,8,4],[1,5,1],[2,8,4],[2,5,1]],170,4); await a.bend(3,7,1,3,false); } } ]}
 ]};
