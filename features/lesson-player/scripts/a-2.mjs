/* Lesson a-2: percussive strumming: chucks and boom-chicka. */
import { tips } from "../lib.mjs";
const G=[[3,2,0,0,0,3],[2,1,0,0,0,3]], C=[[-1,3,2,0,1,0],[0,3,2,0,1,0]], D=[[-1,-1,0,2,3,2],[0,0,0,1,3,2]];
const boom=async(a,bass,alt,bpm=90)=>{ for(let k=0;k<4;k++){ a.click(0,k===0); a.pluck(k%2? alt : bass,0.62); await a.sleep(a.beat(bpm*2)); await a.strum(3,1,true); await a.sleep(a.beat(bpm*2)-160); } };
export default { title:"Percussive strumming: chucks and boom-chicka", minutes:7, inst:"acoustic",
 scenes:[
  { label:"Welcome", shot:"pick", chord:null, steps:[
    { say:"An acoustic guitar can be a drum kit too. In this lesson: the boom-chicka, where the bass note is the kick drum and the strum is the snare, and the chuck, a crisp percussive click.", do:async a=>{ await a.shape(...G,10); await a.sleep(6500); await boom(a,6,4,96); } } ]},
  { label:"Boom-chicka", shot:"pick", chord:"G", steps:[
    { say:"Boom: pick the bass note of the chord. Chicka: brush the top strings. Boom, chicka, boom, chicka. On G, the boom is the sixth string.", do:async a=>{ await a.shape(...G,10); await a.sleep(5500); await boom(a,6,6,80); } },
    { say:"Now alternate the bass: sixth string, then fourth string. Boom chicka, boom chicka. It suddenly sounds like a country or folk band.", do:async a=>{ await a.sleep(5000); await boom(a,6,4,84); await boom(a,6,4,84); } } ]},
  { label:"Changing chords", shot:"both", chord:null, steps:[
    { say:"On C, the bass alternates between the fifth and fourth strings. On D, the fourth and third. Here's G, C and D.", do:async a=>{ await a.sleep(5000); for(const [sh,b,c] of [[G,6,4],[C,5,4],[D,4,3],[G,6,4]]){ await a.shape(...sh,360); await boom(a,b,c,90); } } } ]},
  { label:"The chuck", shot:"pick", chord:"G", steps:[
    { say:"For the chuck, let the side of your palm slap onto the strings as you strum down, stopping them instantly. It's a snare drum on beats two and four.", do:async a=>{ await a.shape(...G,10); await a.sleep(5500); await a.pattern("DUxUDUxU",88,2); } },
    { say:"Some players also tap the body with the fingers for a kick-drum thump. Keep it light, so you don't damage the guitar's top." } ]},
  { label:"Together", shot:"both", chord:null, steps:[
    { say:"A full percussive groove: bass, chuck, up, bass, chuck, up. Listen.", do:async a=>{ await a.sleep(3500); for(const sh of [G,C,D,G]){ await a.shape(...sh,320); await a.pattern("DUxUDUxU",92,1); } } },
    { say:"", do:async a=>{ a.board(tips("Percussive acoustic",["Boom: the chord's bass note","Chicka: brush the top strings","Alternate the bass for movement","Chuck: palm lands on 2 and 4"])); await a.sleep(7000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Be the drummer", text:"Play boom-chicka on G with an alternating bass, then add chucks on 2 and 4. Change between G, C and D. Continue when you're ready." } },
    { say:"Now your guitar has a rhythm section built in. Great work.", do:async a=>{ await a.shape(...G,400); await boom(a,6,4,100); } } ]}
 ]};
