/* Lesson w-1: how the 12-string is strung and tuned. */
import { tips } from "../lib.mjs";
export default { title:"How the 12-string is strung and tuned", minutes:7, inst:"twelve",
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"The twelve-string guitar doubles every string, which gives it that shimmering, chorus-like sound you hear in folk-rock and many classic film songs. Listen.", do:async a=>{ await a.sleep(5500); await a.setChord(a.chord("Em"),500); for(let k=0;k<4;k++){ await a.strum(6,1); await a.sleep(a.beat(84)-160); } await a.setChord([],400); } },
    { say:"It's tuned and played just like a six-string. In this lesson we'll see how the pairs are arranged, and how to tune them." } ]},
  { label:"The pairs", shot:"neck", chord:null, steps:[
    { say:"The twelve strings sit in six pairs, called courses. Each pair is played together, as if it were one string." },
    { say:"The four lower pairs, E, A, D and G, have a thick string and a thin string tuned one octave higher. Listen to the low E pair: the deep note, and the bright octave above it.", do:async a=>{ a.hl([6]); await a.sleep(6500); a.pluck(6); await a.sleep(1600); a.pluck(6); await a.sleep(800); a.hl(null); } },
    { say:"The top two pairs, B and high E, are unison pairs: both strings are tuned to exactly the same note. That doubling makes the sound rich and wide.", do:async a=>{ a.hl([2,1]); await a.sleep(5500); a.pluck(2); await a.sleep(1000); a.pluck(1); await a.sleep(800); a.hl(null); } },
    { say:"", do:async a=>{ a.board(tips("The six courses",["6 · E + high E (octave)","5 · A + high A (octave)","4 · D + high D (octave)","3 · G + high G (octave)","2 · B + B (unison)","1 · E + E (unison)"])); await a.sleep(6000); a.board(""); } } ]},
  { label:"Which comes first", shot:"pick", chord:null, steps:[
    { say:"On most twelve-strings, the thin octave string sits above the thick string in each pair. So on a down stroke, your pick hits the high octave first, and that's why the sparkle is so clear.", do:async a=>{ await a.sleep(7500); for(let k=0;k<3;k++){ await a.strum(6,1); await a.sleep(700); } } } ]},
  { label:"Tuning the pairs", shot:"head", chord:null, steps:[
    { say:"Twelve strings means twelve pegs, six on each side. Tune the main string of each pair first, with the tuner, exactly as you would on a six-string." },
    { say:"Then tune its partner. For the lower four pairs, tune the thin string to the same note, one octave higher. For B and E, tune it to exactly the same note.", do:async a=>{ await a.sleep(6000); await a.peg("6o",0.3,800); await a.peg("5o",0.3,800); } },
    { say:"Then play the pair together and listen. A well-tuned pair sounds like a single shimmer. If you hear a wobble, a slow wah-wah-wah, the partner is slightly off. Turn it gently until the wobble stops.", do:async a=>{ await a.sleep(7000); a.pluckAt(2,0); a.pluckAt(2,8); await a.sleep(1600); a.pluck(2); } },
    { say:"The tuner in this app knows about the twelve-string. It goes through each main string and then its partner, one after the other." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Tune your 12-string", text:"Tune each main string, then its partner, and check each pair for wobble. Continue when you're ready." } },
    { say:"Tuning a twelve-string takes a little longer, but that shimmer is worth it. Next, we'll talk about caring for the neck, because twelve strings pull hard.", do:async a=>{ await a.sleep(4500); await a.strum(6,1); } } ]}
 ]};
