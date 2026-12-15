/* Lesson 0-5: your guitar: acoustic, classical or electric. */
import { tips } from "../lib.mjs";
const fig=(a,id,label)=>`<figure>${a.art(id,{w:62,h:170})}<span>${label}</span></figure>`;
export default { title:"Your guitar: acoustic, classical or electric", minutes:7,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"There are three main kinds of guitar: acoustic, classical and electric. They're all tuned and played the same way, so everything in this course works on each one. What changes is the feel under your fingers, the sound, and a few techniques that suit each guitar best.", do:async a=>{ a.board(`<div class="lp-art">${fig(a,"acoustic","Acoustic")}${fig(a,"classical","Classical")}${fig(a,"electric_sc","Electric")}</div>`); await a.sleep(13000); a.board(""); } } ]},
  { label:"Acoustic", shot:"body", chord:null, steps:[
    { say:"The acoustic guitar has steel strings. It's bright and loud, made for strumming and for accompanying a singer. Most unplugged Bollywood playing is on this guitar.", do:async a=>{ await a.sleep(5000); await a.setChord(a.chord("Em"),500); await a.strum(6,1); await a.sleep(900); await a.strum(6,1); } },
    { say:"Steel strings need more pressure. Sore fingertips in the first two or three weeks are completely normal. Play ten or fifteen minutes a few times a day, rather than one long session, until little calluses form." },
    { say:"Special skills for the acoustic: strumming with dynamics, soft in a verse and strong in a chorus, the capo to match a singer's key, and percussive chucks and palm muting." } ]},
  { label:"Classical", shot:"body", chord:null, steps:[
    { say:"The classical guitar has nylon strings. It's warm and soft, ideal for fingerstyle melodies, ghazals and classical pieces." },
    { say:"Nylon is gentle on your fingertips, but the neck is wider and flatter, so stretches are a little bigger and barre chords take more strength." },
    { say:"Classical players usually rest the guitar on the left leg with a footstool, and pluck with the fingertips and a little nail: free strokes, where the finger passes over the next string, and rest strokes, where it comes to rest on the next string for a fuller melody note." } ]},
  { label:"Electric", shot:"wide", chord:null, steps:[
    { say:"The electric guitar makes its sound through pickups and an amplifier. The same notes can sound clean and glassy, or thick and distorted, depending on the amp and the effects." },
    { say:"The strings are thinner and lower, so they're easy to press and to bend. But an electric also shows every unwanted noise, so muting is half the technique: the picking-hand palm rests lightly on strings you aren't playing." },
    { say:"Electric players love power chords: just two or three notes, the root and the fifth. They sound strong with distortion, where full chords can get muddy.", do:async a=>{ a.board(tips("At a glance",["<b>Acoustic</b>: steel, bright, strumming, capo","<b>Classical</b>: nylon, warm, fingerstyle, wider neck","<b>Electric</b>: pickups and amp, light strings, muting, power chords","<b>12-string</b>: doubled strings, shimmering strums","<b>Bass</b>: four or five strings, the groove under the band"])); await a.sleep(9000); a.board(""); } } ]},
  { label:"In the app", shot:"face", chord:null, steps:[
    { say:"Tell the app which guitar you play, in Tools, then Settings, then My guitar. It plays recorded samples of that guitar, so every example sounds like your instrument." },
    { say:"The app also gives you a track of extra lessons for your guitar: rest strokes and tremolo for classical, capo tricks and percussive strumming for acoustic, and muting, bends and tone for electric. And these videos show your kind of guitar too." } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Choose your guitar", text:"Tap the guitar picture at the top right of Today, or go to Settings, and pick the guitar you play. Continue when you're ready." } },
    { say:"Whichever guitar you have, it's the right one to start on. Next, we'll look at strings, setup and how to look after your instrument.", do:async a=>{ await a.sleep(4000); await a.strum(6,1); } } ]}
 ]};
