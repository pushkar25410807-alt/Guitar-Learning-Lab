/* Lesson 0-2: tuning by ear and with the tuner. */
import { tips } from "../lib.mjs";
export default { title:"Tuning by ear and with the tuner", minutes:8,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"In this lesson you'll learn the names of the six strings, how the tuning pegs work, and two ways to tune: with the tuner, and by ear. Tune every time you pick up the guitar. It takes a minute, and everything you play will sound better.", do:async a=>{ await a.sleep(9000); for(const s of [6,5,4,3,2,1]){ a.pluck(s); await a.sleep(450); } } } ]},
  { label:"The six strings", shot:"neck", chord:null, steps:[
    { say:"The strings are numbered from the thinnest. String one is the thin high E, nearest the floor. String six is the thick low E, nearest your face.", do:async a=>{ await a.sleep(2500); a.hl([1]); a.pluck(1); await a.sleep(2600); a.hl([6]); a.pluck(6); await a.sleep(1500); a.hl(null); } },
    { say:"From thick to thin, the notes are E, A, D, G, B and E. Listen to each one.", do:async a=>{ await a.sleep(3000); for(const s of [6,5,4,3,2,1]){ a.hl([s]); a.pluck(s); await a.sleep(900); } a.hl(null); } },
    { say:"A handy way to remember them: Eddie Ate Dynamite, Good Bye Eddie. E, A, D, G, B, E.", do:async a=>{ a.board(tips("Strings 6 to 1",["6 · E (thick, low)","5 · A","4 · D","3 · G","2 · B","1 · E (thin, high)","<i>Eddie Ate Dynamite, Good Bye Eddie</i>"])); await a.sleep(6500); a.board(""); } },
    { say:"The two E strings are the same note, two octaves apart. The low one is big and deep, the high one is bright.", do:async a=>{ await a.sleep(3500); a.pluck(6); await a.sleep(900); a.pluck(1); } } ]},
  { label:"The pegs", shot:"head", chord:null, steps:[
    { say:"Each string winds around a tuning peg on the headstock. Turning the peg tightens or loosens the string. Tighter makes the note higher. Looser makes it lower.", do:async a=>{ await a.sleep(4500); await a.peg(5,0.5,1200); } },
    { say:"Turn slowly, a little at a time, and keep the string ringing while you turn, so you can hear the pitch slide.", do:async a=>{ await a.sleep(1500); a.pluckAt(5,-30); await a.peg(5,0.3,900); a.pluckAt(5,-12); await a.peg(5,0.2,700); a.pluckAt(5,0); } },
    { say:"If you're not sure which way a peg goes, pluck the string and turn just a tiny bit. Listen: did the note go up or down? Now you know." } ]},
  { label:"With the tuner", shot:"head", chord:null, steps:[
    { say:"The easiest way to tune is with the app's tuner, under Tools. Play one string and let it ring. The tuner shows the note, and a needle shows whether you're flat, which means too low, or sharp, which means too high." },
    { say:"Here's the low E string, a little flat. I tighten the peg, bit by bit, until the needle sits in the middle and turns green.", do:async a=>{ await a.sleep(5000); await a.tune(6); await a.sleep(1500); a.board(""); } },
    { say:"An important trick: always tune up to the note. If you go too high, go back below the note and come up again. The string settles better, and stays in tune longer.", do:async a=>{ await a.sleep(5500); await a.tune(5,[22,8,-14,-4,0],"A"); await a.sleep(1200); a.board(""); } },
    { say:"The app's tuner can also go through all six strings for you, one by one, and turn each one green as you get it right." } ]},
  { label:"By ear", shot:"fret", chord:null, steps:[
    { say:"Now, tuning by ear, also called relative tuning. It's useful when you have no tuner, and it trains your ear. Assume the low E string is in tune." },
    { say:"Press the low E string at the fifth fret. That note is A, the same note as the open fifth string. Play them one after the other, and turn the A string's peg until they match.", do:async a=>{ await a.sleep(5500); await a.moveFinger(0,6,5,900); a.pluck(6); await a.sleep(1100); a.pluckAt(5,-25); await a.sleep(1200); a.pluck(6); await a.sleep(1100); a.pluckAt(5,0); } },
    { say:"When two notes are slightly different, you hear a wobble, a slow beating. As they get closer, the wobble slows down, and when they match, it disappears." },
    { say:"Do the same up the strings: fifth fret on the A string matches the open D. Fifth fret on D matches open G.", do:async a=>{ await a.sleep(2500); await a.moveFinger(0,5,5,800); a.pluck(5); await a.sleep(1000); a.pluck(4); await a.sleep(1400); await a.moveFinger(0,4,5,800); a.pluck(4); await a.sleep(1000); a.pluck(3); } },
    { say:"Here's the one exception: from G to B, use the fourth fret, not the fifth. Fourth fret on the G string matches open B.", do:async a=>{ await a.sleep(3500); await a.moveFinger(0,3,4,800); a.pluck(3); await a.sleep(1000); a.pluck(2); } },
    { say:"And then fifth fret on the B string matches the open high E. That's all six.", do:async a=>{ await a.sleep(1500); await a.moveFinger(0,2,5,800); a.pluck(2); await a.sleep(1000); a.pluck(1); await a.sleep(800); await a.moveFinger(0,null,null,600); } },
    { say:"", do:async a=>{ a.board(tips("Fifth-fret tuning",["Fret 5 on string 6 = open 5 (A)","Fret 5 on string 5 = open 4 (D)","Fret 5 on string 4 = open 3 (G)","<b>Fret 4</b> on string 3 = open 2 (B)","Fret 5 on string 2 = open 1 (E)"])); await a.sleep(6500); a.board(""); } } ]},
  { label:"Check it", shot:"both", chord:null, steps:[
    { say:"When all six are tuned, play a chord to check. E minor is perfect for this: second and third fingers on the second fret of strings five and four. In tune, it sounds full and calm. Out of tune, it sounds sour.", do:async a=>{ await a.sleep(6000); await a.setChord(a.chord("Em"),700); await a.strum(6,1); await a.sleep(1300); await a.strum(6,1); } },
    { say:"One more thing: the standard reference pitch is A equals four hundred and forty hertz. If you play along with a recording that sounds a little off, tune to the recording instead." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Tune your guitar", text:"Open the tuner and tune all six strings, low to high. Then try the fifth-fret method to check them by ear. Continue when you're done." } },
    { say:"Well done. Tune every time you play, and within a few weeks your ear will start to notice when a string drifts. Next, we'll look at how to sit and how to hold the guitar.", do:async a=>{ await a.sleep(4000); await a.setChord(a.chord("Em"),500); await a.strum(6,1); } } ]}
 ]};
