/* Lesson 1-5: first chords, E minor and A minor. */
import { chordBox, staff, four, countIn, EM_BOX, AM_BOX, EM_STAFF } from "../lib.mjs";


export default { title:"First chords: E minor and A minor", minutes:8,
  scenes:[
   { label:"Welcome", shot:"wide", chord:null, steps:[
     { say:"Hi, and welcome! By the end of this lesson you'll play two real chords, E minor and A minor, and switch between them in time. Here's what that sounds like.", do:async a=>{ await a.sleep(5200); await a.setChord(a.chord("Em"),500); for(let r=0;r<2;r++){ await four(a,84,6); await a.setChord(a.chord("Am"),350); await four(a,84,5); await a.setChord(a.chord("Em"),350); } await a.setChord([],500); } },
     { say:"These two chords are the easiest on the guitar, and they're best friends: one shape slides straight into the other. Hundreds of songs use just these two, often with a couple more chords you'll meet soon." },
     { say:"We'll take it step by step: how to sit, each chord finger by finger, how to fix the two most common problems, how to read the chords on paper, then strumming, the change, and finally playing along with me." } ]},
   { label:"Get set", shot:"both", chord:null, steps:[
     { say:"First, sit comfortably near the front of a chair, with the waist of the guitar resting on your right leg. Keep the neck slightly raised, so your left hand can reach it without bending your wrist too much." },
     { say:"Your left thumb goes behind the neck, roughly opposite your middle finger. Don't grip the neck like a tennis racket: the thumb only gives your fingers something to squeeze against.", shot:"fret" },
     { say:"Now the most important habit: arch your fingers. Press with the very tip of each finger, so the joints bend like a little bridge. That way each finger touches only its own string and leaves the others free to ring.", do:async a=>{ await a.sleep(3500); await a.moveFinger(1,5,2,900); await a.sleep(400); await a.moveFinger(1,null,null,700); } },
     { say:"Keep your nails short on this hand. Long nails stop the fingertips from pressing straight down." } ]},
   { label:"E minor", shot:"fret", chord:null, steps:[
     { say:"Let's build E minor. Count the strings from the thinnest: string one is the thin high E, string six is the thick low E. E minor uses strings five and four." },
     { say:"Put your second finger, your middle finger, on the fifth string, the A string, in the second fret. That's the space between the first and second metal frets.", do:async a=>{ await a.sleep(3600); await a.moveFinger(1,5,2,900); a.pluck(5); } },
     { say:"Place it just behind the second fret wire, not in the middle of the space. Close to the fret, you need much less pressure to get a clean note." },
     { say:"Now your third finger, your ring finger, goes right next to it on the fourth string, the D string, also in the second fret.", do:async a=>{ await a.sleep(3200); await a.moveFinger(2,4,2,900); a.pluck(4); } },
     { say:"Both fingers sit side by side, like two people standing in a queue. Strum all six strings, and that's E minor.", shot:"both", do:async a=>{ await a.sleep(3000); await a.strum(6,1); await a.sleep(1300); await a.strum(6,1); } } ]},
   { label:"Check each string", shot:"fret", chord:"Em", steps:[
     { say:"Here's a habit that will make you sound good fast. Before you strum, check the chord one string at a time, from the thick string to the thin one. Every string should ring clearly.", do:async a=>{ await a.sleep(5200); for(const s of [6,5,4,3,2,1]){ a.pluck(s); await a.sleep(620); } } },
     { say:"If a string sounds dull or buzzes, don't worry. Just find the finger that's causing it, adjust, and try again. Let's look at the two usual suspects." },
     { turn:{ chord:"Em", title:"Play E minor", text:"Make the shape, check each string, then strum all six. Turn on the mic if you'd like the app to listen, or just continue when you're ready." } } ]},
   { label:"Fix it", shot:"fret", chord:"Em", steps:[
     { say:"Problem one: a buzz. That happens when the finger is too far from the fret, or not pressing quite enough. Listen.", do:async a=>{ await a.sleep(3200); await a.moveFinger(1,5,2,600,0.88); await a.sleep(200); a.buzz(5); await a.sleep(1000); a.buzz(5); } },
     { say:"Slide the finger up, right behind the fret, and press a little harder. Clean.", do:async a=>{ await a.sleep(1500); await a.moveFinger(1,5,2,600); a.pluck(5); await a.sleep(900); a.pluck(5); } },
     { say:"Problem two: a muted string. Here my third finger is leaning over and touching the third string, so the G can't ring. It just goes thunk.", do:async a=>{ await a.sleep(2600); a.mark(3,2); await a.sleep(1800); a.deadNote(3); await a.sleep(800); a.deadNote(3); } },
     { say:"The fix is to arch that finger more, so it comes down on its tip. Now the third string rings again.", do:async a=>{ await a.sleep(2400); a.mark(null); a.pluck(3); await a.sleep(900); a.pluck(3); } },
     { say:"Whenever a chord doesn't sound right, play it string by string, find the culprit, and fix just that finger." } ]},
   { label:"Read it", shot:"face", chord:null, steps:[
     { say:"Here's E minor as a chord box. Think of it as looking straight at the neck: the six lines are the strings, thick low E on the left, and the horizontal lines are the frets.", do:async a=>{ a.board(`<div class="lp-cards">${EM_BOX()}${EM_STAFF()}</div><p class="lp-note">○ = play the string open · numbers = which finger · × = don't play</p>`); } },
     { say:"The dots show where to press, and the numbers inside tell you which finger: two and three. The open circles above the strings mean play that string open, without pressing anything." },
     { say:"On the staff, the same chord is six notes stacked up: E, B, E, G, B and E. The small eight under the treble clef reminds you that guitar sounds one octave lower than it's written." },
     { say:"You don't need to read every note yet. Just notice that a chord is several notes played together, and that the chord symbol, E m, is the short way of writing all of them." },
     { say:"", do:async a=>{ a.board(""); } } ]},
   { label:"A minor", shot:"fret", chord:"Em", steps:[
     { say:"Now for the best trick in this lesson. Keep the E minor shape, and move both fingers across by one string, toward the floor.", do:async a=>{ await a.sleep(3600); await Promise.all([a.moveFinger(1,4,2,1000), a.moveFinger(2,3,2,1000)]); } },
     { say:"Your second finger is now on the D string and your third finger on the G string, both still in the second fret. Same shape, just one string lower." },
     { say:"Then add your first finger on the second string, the B string, in the first fret. Curl it so it doesn't touch the open first string below it.", do:async a=>{ await a.sleep(3000); await a.moveFinger(0,2,1,900); a.pluck(2); } },
     { say:"One important difference: A minor starts from the fifth string. Don't strum the thick low E. Aim your strum at the A string instead.", shot:"both", do:async a=>{ await a.sleep(3600); await a.strum(5,1); await a.sleep(1300); await a.strum(5,1); } },
     { say:"", do:async a=>{ a.board(`<div class="lp-cards">${AM_BOX()}</div><p class="lp-note">× on the low E: start your strum from the A string. A minor = A C E.</p>`); await a.sleep(4200); a.board(""); } },
     { say:"Check it string by string, from the fifth string up.", shot:"fret", do:async a=>{ await a.sleep(1500); for(const s of [5,4,3,2,1]){ a.pluck(s); await a.sleep(620); } } },
     { turn:{ chord:"Am", title:"Play A minor", text:"Slide the E minor shape across one string, add your first finger, and strum from the A string. Turn on the mic for a check, or continue when you're ready." } } ]},
   { label:"Strumming", shot:"pick", chord:"Am", steps:[
     { say:"Now your right hand. Hold the pick between the pad of your thumb and the side of your first finger, with just a little tip showing. Hold it firmly enough not to drop it, but not tightly." },
     { say:"The strum comes from the wrist, not the whole arm. Imagine shaking water off your hand: a loose, relaxed flick downward through the strings.", do:async a=>{ await a.sleep(3600); await a.strum(5,1); await a.sleep(800); await a.strum(5,1); } },
     { say:"We'll strum four steady down strums in each bar, one on every beat. Count out loud with me: one, two, three, four.", do:async a=>{ await a.sleep(3800); await four(a,66,5); } },
     { say:"Keep the strums even in volume and evenly spaced, like a clock. The click helps you. If you're rushing, slow down: steady is better than fast.", do:async a=>{ await four(a,66,5); await four(a,66,5); } } ]},
   { label:"The change", shot:"fret", pip:true, chord:"Em", steps:[
     { say:"Here's the change, close up. Watch how fingers two and three lift just a little, move across together, and land as a pair, while the first finger drops into place.", do:async a=>{ await a.sleep(5200); await a.setChord(a.chord("Am"),900); await a.sleep(700); await a.setChord(a.chord("Em"),900); } },
     { say:"Let's see that in slow motion. Lift, hover just above the strings, then land.", do:async a=>{ a.slow(true); await a.sleep(800); await a.setChord(a.chord("Am"),900); await a.sleep(600); await a.setChord(a.chord("Em"),900); await a.sleep(300); a.slow(false); } },
     { say:"Don't lift your fingers high off the strings. The shorter the trip, the faster and cleaner the change." },
     { say:"Now in rhythm: four strums of E minor, change, four strums of A minor. Make the change during the last beat, so the new chord is ready on beat one.", do:async a=>{ await a.sleep(5600); await countIn(a,60); for(let r=0;r<2;r++){ await four(a,60,6); await a.setChord(a.chord("Am"),380); await four(a,60,5); await a.setChord(a.chord("Em"),380); } } },
     { say:"A great daily exercise is one-minute changes. Set a timer for one minute, and count how many clean changes you can make between E minor and A minor. Write the number down, and try to beat it tomorrow." },
     { turn:{ title:"Try the change", text:"Play four strums of E minor and four of A minor, slowly, a few times. Continue when you're ready." } } ]},
   { label:"Play along", shot:"fret", pip:true, chord:"Em", steps:[
     { say:"Let's play together. I'll count you in at a slow tempo. Two bars of E minor and A minor, round and round. Ready? Here we go.", do:async a=>{ await a.sleep(6000); } },
     { say:"", do:async a=>{ await countIn(a,60); for(let r=0;r<3;r++){ await four(a,60,6); await a.setChord(a.chord("Am"),380); await four(a,60,5); await a.setChord(a.chord("Em"),380); } } },
     { say:"Lovely. Now a little faster. Same pattern, keep it relaxed.", do:async a=>{ await a.sleep(3200); await countIn(a,76); for(let r=0;r<2;r++){ await four(a,76,6); await a.setChord(a.chord("Am"),320); await four(a,76,5); await a.setChord(a.chord("Em"),320); } } } ]},
   { label:"Recap", shot:"wide", chord:null, end:true, steps:[
     { say:"Let's recap. E minor: fingers two and three on the A and D strings, second fret, strum all six. A minor: the same shape one string lower, add finger one on the B string, first fret, and strum from the A string." },
     { say:"Remember: arched fingers, press just behind the fret, and check chords string by string. Practise the change slowly every day, and it will become automatic sooner than you think." },
     { say:"When you're ready, try the lesson check: the app listens as you play each chord. Great work today. See you in the next lesson!", do:async a=>{ await a.sleep(5000); await a.setChord(a.chord("Em"),500); await a.strum(6,1); } } ]}
  ]};
