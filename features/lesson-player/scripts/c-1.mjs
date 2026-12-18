/* Lesson c-1: classical posture. */
import { tips } from "../lib.mjs";
export default { title:"Classical posture: support, footstool and hands", minutes:7, inst:"classical", avatar:"off",   // posture lesson: the simple teacher shows the classical position and footstool
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Classical guitarists sit in a special way that has been refined over centuries. It looks formal, but it's designed for one thing: to free both hands. Let's set it up step by step.", do:async a=>{ await a.sleep(6500); await a.strum(6,1); } } ]},
  { label:"The position", shot:"wide", chord:null, steps:[
    { say:"Sit near the front of the chair. Put your left foot on a footstool, about fifteen centimetres high, so your left knee rises.", do:async a=>{ await a.sleep(4500); await a.posture("classical",1800); } },
    { say:"Now rest the waist of the guitar on your left leg. The guitar leans back slightly against your chest, and the headstock comes up to about the height of your eyes." },
    { say:"The guitar touches you at four points: the left leg, the inside of the right leg, the chest, and the right forearm on the top edge. With these four points, it stays steady without any hand holding it." },
    { say:"Instead of a footstool, many players use a support that sits on the left leg and lifts the guitar. It's kinder to your back, and the result is the same.", do:async a=>{ a.board(tips("Four contact points",["Left leg (raised by a footstool or support)","Inside of the right leg","Chest","Right forearm on the edge of the body"])); await a.sleep(8000); a.board(""); } } ]},
  { label:"Left hand", shot:"fret", chord:null, steps:[
    { say:"With the neck raised, your left wrist can stay straight and your fingers can reach wide stretches easily. That matters, because the classical neck is wider and flatter." },
    { say:"Place the thumb behind the neck, roughly behind your second finger, and let the fingers come down on their tips, square to the strings.", do:async a=>{ await a.sleep(5000); for(let i=0;i<4;i++){ await a.moveFinger(i,2,i+1,650); a.pluck(2); await a.sleep(400); } await a.sleep(800); for(let i=3;i>=0;i--) await a.moveFinger(i,null,null,450); } },
    { say:"Keep the left-hand nails short. Long nails push the fingertips away from the fretboard." } ]},
  { label:"Right hand", shot:"pick", chord:null, steps:[
    { say:"The right forearm rests on the edge of the guitar, and the hand hangs over the sound hole, with the wrist slightly arched." },
    { say:"Classical players use the fingertips and a little nail. The fingers are p for the thumb, i, m and a for index, middle and ring. Let's hear them in a simple pattern: thumb on the bass, then i, m, a on the top three strings.", do:async a=>{ await a.sleep(9000); for(let r=0;r<2;r++) for(const s of [5,3,2,1,2,3]){ a.pluck(s,0.5); await a.sleep(330); } } },
    { say:"Right-hand nails are kept smooth and just a little beyond the fingertip, filed in a gentle curve. Smooth nails give a clear, warm tone." } ]},
  { label:"Strokes", shot:"pick", chord:null, steps:[
    { say:"There are two basic strokes. The free stroke, tirando: the finger plucks and passes over the next string, without touching it. It's used for arpeggios and chords.", do:async a=>{ await a.sleep(6000); for(const s of [3,2,1]){ a.pluck(s,0.45); await a.sleep(500); } } },
    { say:"The rest stroke, apoyando: the finger plucks and comes to rest on the next string. It's fuller and louder, perfect for bringing out a melody.", do:async a=>{ await a.sleep(5000); for(const s of [1,1,2]){ a.pluck(s,0.75); await a.sleep(650); } } },
    { say:"You'll practise both in their own lesson. For now, just notice the difference in sound." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Set up your position", text:"Raise your left leg with a footstool or support, rest the guitar on it, and check the four contact points. Continue when you're settled." } },
    { say:"Take a moment each time you sit down to check the four points. After a week or two, it will feel completely natural. See you in the next lesson.", do:async a=>{ await a.sleep(4500); await a.strum(6,1); await a.posture("normal",1200); } } ]}
 ]};
