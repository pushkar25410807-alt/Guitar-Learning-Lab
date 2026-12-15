/* Lesson t-11: recording and quiet practice. */
import { tips } from "../lib.mjs";
export default { title:"Recording and quiet practice", minutes:6,
 scenes:[
  { label:"Welcome", shot:"face", chord:null, steps:[
    { say:"You don't need a studio to record, or a loud amp to practise. A small audio interface, headphones and a computer or phone are enough to sound great and stay quiet." } ]},
  { label:"Audio interface", shot:"face", chord:null, steps:[
    { say:"An audio interface converts your guitar's signal into digital audio. Plug the guitar into its instrument input, set the gain so the loudest notes don't clip into the red, and use amp-simulation software or this app's rig for the tone.", do:async a=>{ a.board(tips("Recording",["Guitar → interface (Hi-Z input)","Set gain: no red on loud notes","Amp sim or the app's rig","Headphones or monitors","Record a few takes, pick the best"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"Quiet practice", shot:"face", chord:null, steps:[
    { say:"For quiet practice, use headphones with the interface or a headphone amp. Keep the volume moderate to protect your hearing: if you can't hear someone speaking next to you, it's too loud. Take breaks every hour.", do:async a=>{ a.board(tips("Protect your ears",["Moderate headphone volume","Can't hear speech? Too loud","Breaks every hour","Earplugs at loud gigs"])); await a.sleep(12000); a.board(""); } } ]},
  { label:"Recording a phone take", shot:"face", chord:null, steps:[
    { say:"For an acoustic, a phone placed about thirty centimetres away, pointed where the neck meets the body, records surprisingly well. Use a quiet room, and record regularly to hear your progress." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Set up quietly", text:"Set your headphone volume to a safe level and record one short take with the app's recorder. Listen back. Continue when you're ready." } },
    { say:"Recording yourself is the best teacher you'll ever have." } ]}
 ]};
