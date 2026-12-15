/* Lesson 0-4: strings, setup, tone and care. */
import { tips } from "../lib.mjs";
export default { title:"Strings, setup, tone and care", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Most of your tone comes from your hands. But a guitar with old strings, or strings set too high, makes everything harder. In this lesson: strings, setup, the capo, and caring for your guitar.", do:async a=>{ await a.sleep(6000); await a.strum(6,1); } } ]},
  { label:"Strings", shot:"body", chord:null, steps:[
    { say:"Strings come in different thicknesses, called gauges. Lighter strings are easier to press and to bend. Heavier strings are louder and fuller. On a steel-string acoustic, most beginners start with light or extra light." },
    { say:"Strings wear out. When they sound dull, feel rough, or won't stay in tune, it's time to change them. With regular playing, that's every one to three months.", do:async a=>{ await a.sleep(2500); a.board(tips("Change strings when they",["sound dull instead of bright","feel rough or look dark","won't stay in tune","every 1–3 months with regular playing"])); await a.sleep(6000); a.board(""); } } ]},
  { label:"Changing strings", shot:"head", chord:null, steps:[
    { say:"Change strings one at a time, so the neck keeps an even tension. Loosen the old string, remove it, and thread the new one through the bridge and up to its peg." },
    { say:"Wind it on so the string comes off the inside of the post, toward the centre of the headstock. Two or three neat wraps are enough. Then tune it up to pitch.", do:async a=>{ await a.sleep(4500); await a.peg(4,1.5,2200); a.pluckAt(4,-60); await a.peg(4,0.6,1200); a.pluckAt(4,0); } },
    { say:"New strings stretch. Pull each one gently away from the fretboard a few times, and retune. Repeat until they stay in tune." } ]},
  { label:"Setup", shot:"neck", chord:null, steps:[
    { say:"The action is the height of the strings above the frets. If it's too high, every chord is hard work and barre chords hurt. A guitar technician can lower it in a few minutes. It's one of the best investments you can make." },
    { say:"Intonation is whether the guitar stays in tune higher up the neck. Here's a quick test: play the harmonic at the twelfth fret by touching the string lightly right above the fret wire, then press the same fret normally. They should be the same note.", do:async a=>{ a.fretMark([12]); await a.sleep(9000); a.harmonic(1,12); await a.sleep(1300); a.pluckAt(1,1200); await a.sleep(1500); a.fretMark(null); } },
    { say:"If the fretted note is sharp or flat compared with the harmonic, the saddle needs adjusting. That's another job for a technician." } ]},
  { label:"The capo", shot:"neck", chord:null, steps:[
    { say:"A capo clamps across all the strings, like a movable nut. It lets you play the same chord shapes in a higher key, to match a singer." },
    { say:"Place it just behind the fret, straight, with only enough pressure to stop the buzzing. Too tight pulls the strings sharp. Retune slightly after putting it on.", do:async a=>{ a.fretMark([2]); await a.sleep(6000); a.fretMark(null); } },
    { say:"A capo also changes the tone. Higher up the neck it sounds brighter, almost like a mandolin, which is lovely for a second guitar part." } ]},
  { label:"Care", shot:"wide", chord:null, steps:[
    { say:"Look after your guitar and it will last a lifetime. Wipe the strings after playing, so sweat doesn't corrode them. Keep the guitar away from direct sun, heaters and damp places." },
    { say:"Wooden guitars react to the air. In very dry weather, a humidifier in the case prevents cracks. In very humid weather, keep the guitar in its case with a dehumidifier pack.", do:async a=>{ a.board(tips("Care checklist",["Wipe strings and neck after playing","No direct sun, heaters or damp","Keep it in its case when not playing","Dry season: a case humidifier","Loosen strings slightly if stored for weeks"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Check your guitar", text:"Look at your strings: are they bright or dull? Play the 12th-fret harmonic and the fretted note on the high E. Continue when you're ready." } },
    { say:"A well-set-up guitar with fresh strings feels like a different instrument. Next up: the glossary and cheat sheets, your quick reference for everything in this course.", do:async a=>{ await a.sleep(4000); await a.strum(6,1); } } ]}
 ]};
