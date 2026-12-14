/* The course: 9 levels, every lesson open. Each lesson's Explain step comes from Guide chapters (g),
   Watch from a technique demo (demo) or a playable example, Try opens a practice screen with a preset (go),
   Check is optional (chk). */
window.COURSE = [
 {lv:0, t:"Start here", d:"Set up, tune and hold the guitar well.", L:[
  {id:"0-1", t:"How this app teaches", g:["g-howto"], go:["today",null,"Open today's plan"], chk:{type:"self", items:["I know where Today, Learn, Play, Songs and Tools are","I tried the tuner and the tanpura"]}},
  {id:"0-2", t:"Tuning by ear and with the tuner", g:["g-instrument"], go:["tuner",null,"Open the tuner"], chk:{type:"tune"}},
  {id:"0-3", t:"Posture and both hands", g:["g-instrument","g-tech"], demo:"posture", go:["technique","posture","Watch the posture demo"], chk:{type:"self", items:["Guitar body rests on my leg, neck tilted up a little","Thumb behind the neck, wrist relaxed","Fingertips press just behind the fret"]}},
  {id:"0-5", t:"Your guitar: acoustic, classical or electric", g:["g-guitartype"], go:["settings",null,"Choose your guitar"], chk:{type:"self", items:["I chose my guitar type in Settings","I know which strings my guitar uses"]}},
  {id:"0-4", t:"Strings, setup, tone and care", g:["g-gear"], chk:{type:"self", items:["I know when to change strings","I wipe the strings after playing"]}}
 ]},
 {lv:1, t:"Foundations", d:"Notes on the staff, counting, first notes and chords.", L:[
  {id:"1-1", t:"Notes on the staff", g:["g-staff"], go:["drills","read","Read-the-staff drill"], chk:{type:"quiz", gen:"staffnames", n:8}},
  {id:"1-2", t:"Note values and counting", g:["g-rhythm","g-rhythmvis"], go:["metronome",null,"Count with the metronome"], chk:{type:"clap", pattern:"q q h | q q q q", tempo:72}},
  {id:"1-3", t:"First notes on strings 1–3", g:["g-neck"], go:["drills","find","Find-the-note drill"], chk:{type:"micnotes", pool:[64,65,67,59,60,62,55,57], n:6}},
  {id:"1-4", t:"Low notes and ledger lines", g:["g-staff"], chk:{type:"micnotes", pool:[40,41,43,45,47,48,50,52,53], n:6}},
  {id:"1-5", t:"First chords: E minor, A minor, D, E, A", g:["g-shapes"], demo:"chordchange", go:["chords","explore:4:min","Open the chords"], chk:{type:"micchord", chords:[[4,"min"],[9,"min"],[2,"maj"]]}},
  {id:"1-6", t:"Sharps, flats and naturals", g:["g-accidentals"], chk:{type:"quiz", gen:"accidentals", n:6}},
  {id:"1-7", t:"Your first melody from sheet music", g:["g-rhythmvis"], go:["songs",null,"Open Twinkle, Twinkle"], chk:{type:"self", items:["I played Twinkle, Twinkle through at 60 %","I counted out loud while playing"]}}
 ]},
 {lv:2, t:"Right hand", d:"Picking, strumming and fingerstyle routines.", L:[
  {id:"2-1", t:"Holding the pick and anchoring", g:["g-tech","g-rhroutine"], demo:"pick", go:["technique","pick","Watch the demo"], chk:{type:"self", items:["Pick held between thumb and the side of my index finger","Only 2–3 mm of the tip shows"]}},
  {id:"2-2", t:"Alternate picking", g:["g-rhroutine"], demo:"altpick", go:["routine","rh-alt","Start the routine"], chk:{type:"timing", tempo:70, notes:16, sub:2}},
  {id:"2-3", t:"Crossing strings", g:["g-rhroutine"], demo:"altpick", go:["routine","rh-cross","Start the routine"], chk:{type:"timing", tempo:66, notes:16, sub:2}},
  {id:"2-4", t:"The strumming pendulum", g:["g-rhythmgtr","g-rhythm2"], demo:"strum", go:["routine","rh-strum","Strum along"], chk:{type:"timing", tempo:76, notes:8, sub:1}},
  {id:"2-5", t:"Accents, palm muting and the chuck", g:["g-rhythmgtr","g-rhroutine"], demo:"palm", go:["routine","rh-accent","Start the routine"], chk:{type:"self", items:["Palm mute sounds short but still has pitch","Accents are clearly louder"]}},
  {id:"2-6", t:"Keherwa and Dadra strums", g:["g-rhythmgtr","g-indnot"], demo:"strum", go:["strum","keh","Keherwa strum with tabla"], chk:{type:"timing", tempo:80, notes:8, sub:1}},
  {id:"2-7", t:"Fingerstyle: p-i-m-a", g:["g-arrange","g-twovoice"], demo:"pima", go:["routine","rh-pima","Start the routine"], chk:{type:"timing", tempo:60, notes:8, sub:1}},
  {id:"2-8", t:"Travis picking", g:["g-arrange"], demo:"travis", go:["routine","rh-travis","Start the routine"], chk:{type:"self", items:["Thumb keeps a steady bass on every beat","Melody notes fall between the bass notes"]}},
  {id:"2-9", t:"Tone and dynamics", g:["g-tech","g-gear"], go:["routine","rh-dyn","Soft to loud"], chk:{type:"self", items:["I can play the same phrase softly and loudly","Tone stays clean when loud"]}}
,
  {id:"2-ac", gt:["acoustic"], t:"Acoustic: strumming dynamics and the capo", g:["g-guitartype","g-rhroutine"], sec:"g-gt-acoustic", go:["routine","rh-dyn","Soft-to-loud routine"], chk:{type:"self", items:["I can strum a verse softly and a chorus loudly","I can put on a capo straight, just behind the fret"]}},
  {id:"2-cl", gt:["classical"], t:"Classical: rest stroke, free stroke and posture", g:["g-guitartype","g-rhroutine"], sec:"g-gt-classical", demo:"pima", go:["routine","rh-pima","p-i-m-a routine"], chk:{type:"self", items:["I sit with the guitar raised on the left leg","I can play a rest stroke and a free stroke with i and m","My right-hand nails are smooth"]}},
  {id:"2-el", gt:["electric"], t:"Electric: amp, gain, muting and power chords", g:["g-guitartype","g-rhroutine"], sec:"g-gt-electric", demo:"palm", go:["routine","rh-accent","Palm-muting routine"], chk:{type:"self", items:["I keep gain low enough to hear every note clearly","Unplayed strings stay silent with palm and finger muting","I can play E5, A5 and D5 power chords"]}} ]},
 {lv:3, t:"Reading sheet music", d:"Key signatures, rhythm, road maps and sight-reading.", L:[
  {id:"3-1", t:"Key signatures", g:["g-keysig"], go:["circle",null,"Open the circle of fifths"], chk:{type:"quiz", gen:"keysig", n:6}},
  {id:"3-2", t:"Dots, ties and holds", g:["g-durations"], chk:{type:"clap", pattern:"q. e q q | h. q", tempo:66}},
  {id:"3-3", t:"Subdivisions and syncopation", g:["g-rhythm2"], chk:{type:"clap", pattern:"e e q e q e | q q h", tempo:66}},
  {id:"3-4", t:"The road map: repeats, endings, dynamics", g:["g-roadmap"], go:["songs",null,"Find a song with repeats"], chk:{type:"self", items:["I can follow 1st and 2nd endings","I know what D.S. al Coda means"]}},
  {id:"3-5", t:"Ornaments and octave signs", g:["g-ornaments"], chk:{type:"self", items:["I recognise grace notes, trills and 8va"]}},
  {id:"3-6", t:"TAB, chord charts and guitar marks", g:["g-guitarnot"], chk:{type:"self", items:["I can read TAB numbers and chord boxes","I know h, p, / and b in TAB"]}},
  {id:"3-7", t:"Lead sheets, number charts and sargam to staff", g:["g-leadsheet"], go:["notation",null,"Type sargam in the builder"], chk:{type:"quiz", gen:"sargam", n:6}},
  {id:"3-8", t:"Two voices on one staff", g:["g-twovoice"], chk:{type:"self", items:["I can tell the bass voice (stems down) from the melody (stems up)"]}},
  {id:"3-9", t:"How to sight-read", g:["g-sight"], go:["sight",null,"Daily sight-reading"], chk:{type:"micnotes", pool:[57,59,60,62,64,65,67,69,71,72], n:8}},
  {id:"3-10", t:"Reading in every position", g:["g-positions-read"], chk:{type:"micnotes", pool:[67,69,71,72,74,76,77,79], n:6}}
 ]},
 {lv:4, t:"Scales and the neck", d:"Map the neck, positions, sequences, modes and ragas.", L:[
  {id:"4-1", t:"Mapping the neck", g:["g-neck"], go:["drills","find","Find-the-note drill"], chk:{type:"quiz", gen:"fretnotes", n:8}},
  {id:"4-2", t:"Intervals", g:["g-intervals"], go:["ear","intervals","Hear intervals"], chk:{type:"quiz", gen:"intervals", n:6}},
  {id:"4-3", t:"The major scale", g:["g-scales"], go:["scales","explore:0:major:all","Explore C major"], chk:{type:"micscale"}},
  {id:"4-4", t:"Five positions (CAGED)", g:["g-positions"], go:["scales","practise:7:major:1","Practice G major, shape 2"], chk:{type:"micscale"}},
  {id:"4-5", t:"Connecting positions, 3 notes per string", g:["g-positions","g-routines"], go:["scales","practise:7:major:2","Practice shape 3"], chk:{type:"micscale"}},
  {id:"4-6", t:"Sequences, alankars and paltas", g:["g-routines","g-indian"], go:["scales","practise:7:major:1:alankar","Play alankars"], chk:{type:"micscale"}},
  {id:"4-7", t:"Minor scales and the modes", g:["g-scales"], go:["scales","explore:9:minor:all","Explore A minor"], chk:{type:"quiz", gen:"modes", n:5}},
  {id:"4-8", t:"Hearing modes over a drone", g:["g-modes2"], go:["drone",null,"Open the tanpura"], chk:{type:"self", items:["I played Dorian and Mixolydian over the drone and heard the difference"]}},
  {id:"4-9", t:"Modes of harmonic and melodic minor", g:["g-minormodes"], chk:{type:"self", items:["I can play harmonic minor in one position"]}},
  {id:"4-10", t:"Pentatonic and blues", g:["g-scales","g-improv"], go:["scales","practise:9:minpent:0","Practice A minor pentatonic"], chk:{type:"micscale"}},
  {id:"4-11", t:"Raga scales for film music", g:["g-ragas"], go:["raga",null,"Open the raga studio"], chk:{type:"self", items:["I played Bhupali and Malkauns aaroh and avroh over the tanpura"]}}
 ]},
 {lv:5, t:"Keys and chords", d:"Circle of fifths, chord building, changes, barres and progressions.", L:[
  {id:"5-1", t:"Keys and the circle of fifths", g:["g-keys"], go:["circle",null,"Open the circle"], chk:{type:"quiz", gen:"circle", n:6}},
  {id:"5-2", t:"The circle in depth: chords of a key", g:["g-circle"], go:["chords","explore:7:maj","Chords in G major"], chk:{type:"quiz", gen:"chordsInKey", n:6}},
  {id:"5-3", t:"How chords are built", g:["g-harmony"], go:["chords","explore:0:maj","Explore C major"], chk:{type:"quiz", gen:"chordTones", n:6}},
  {id:"5-4", t:"Open chords and one-minute changes", g:["g-shapes"], demo:"chordchange", go:["chords","practise","One-minute changes"], chk:{type:"micchord", chords:[[7,"maj"],[0,"maj"],[2,"maj"]]}},
  {id:"5-5", t:"Barre chords", g:["g-shapes"], demo:"barre", go:["chords","explore:5:maj","F major shapes"], chk:{type:"micchord", chords:[[5,"maj"],[10,"maj"]]}},
  {id:"5-6", t:"Triads and inversions", g:["g-chordbuild"], go:["chords","explore:0:maj","Explore triads"], chk:{type:"self", items:["I can play C major in 3 inversions on strings 1–3"]}},
  {id:"5-7", t:"Arpeggios", g:["g-arps"], go:["scales","explore:0:major:all:arp","Arpeggios panel"], chk:{type:"micscale", arp:true}},
  {id:"5-8", t:"Sevenths, sus and added chords", g:["g-harmony"], go:["chords","explore:7:7","G7 and friends"], chk:{type:"quiz", gen:"chordTones7", n:5}},
  {id:"5-9", t:"Minor-key harmony", g:["g-minor"], chk:{type:"quiz", gen:"chordsInMinor", n:5}},
  {id:"5-10", t:"Voice leading and substitutions", g:["g-nct"], chk:{type:"self", items:["I moved between two chords with the smallest finger movement"]}},
  {id:"5-11", t:"Progressions with a backing track", g:["g-rhythmgtr"], go:["backing",null,"Progression builder"], chk:{type:"self", items:["I strummed I–V–vi–IV in two keys with the backing"]}},
  {id:"5-12", t:"Bollywood progressions", g:["g-indian"], go:["strum",null,"Strumming library with progressions"], chk:{type:"self", items:["I played two film progressions with a Keherwa strum"]}},
  {id:"5-13", t:"Transposing for a singer", g:["g-keys"], go:["transpose",null,"Transpose for a singer"], chk:{type:"quiz", gen:"transpose", n:5}}
 ]},
 {lv:6, t:"Songs from sheet music", d:"Learn real songs by reading, with play-along scoring.", L:[
  {id:"6-1", t:"Melody and phrasing", g:["g-melody"], go:["songs",null,"Open a song"], chk:{type:"self", items:["I shaped a phrase: softer start, stronger peak"]}},
  {id:"6-2", t:"Song form and arrangement", g:["g-form"], chk:{type:"self", items:["I can name verse, chorus, bridge, mukhda and antara"]}},
  {id:"6-3", t:"Harmonic analysis of a song", g:["g-analysis"], chk:{type:"self", items:["I wrote Roman numerals under a song's chords"]}},
  {id:"6-4", t:"The five learning stages", g:["g-sight"], go:["songs",null,"Start play-along"], chk:{type:"self", items:["I finished Listen, Clap and Wait for one song"]}},
  {id:"6-5", t:"Fading support: reading without names", g:["g-sight"], go:["songs",null,"Play with staff only"], chk:{type:"self", items:["I played a song at the 'staff only' level"]}},
  {id:"6-6", t:"Smart loops and chaining", g:["g-practice"], go:["songs",null,"Practice weakest bars"], chk:{type:"self", items:["I looped my two weakest bars until clean three times"]}},
  {id:"6-7", t:"Import your own sheet music", g:["g-reading"], go:["songs","import","Import a photo or PDF"], chk:{type:"self", items:["I imported a page and checked it against the original"]}},
  {id:"6-8", t:"Write it yourself: the notation builder", g:["g-leadsheet"], go:["notation",null,"Open the builder"], chk:{type:"self", items:["I wrote 8 bars, including a sargam-typed line"]}},
  {id:"6-9", t:"Accompanying a singer in their scale", g:["g-keys","g-indian"], go:["transpose",null,"Transpose for a singer"], chk:{type:"self", items:["I re-spelled a song's chords for a singer's Safed/Kali scale"]}}
 ]},
 {lv:7, t:"The complete score", d:"How a whole band reads one song: guitar, voice, keys, bass, drums, tabla.", L:[
  {id:"7-1", t:"Score types and layout", g:["g-score"], sec:"g-score-types", go:["band",null,"Open the band score"], chk:{type:"quiz", gen:"scoreTypes", n:4}},
  {id:"7-2", t:"Clefs and transposing instruments", g:["g-score"], sec:"g-score-clefs", chk:{type:"quiz", gen:"transposing", n:5}},
  {id:"7-3", t:"Drum and tabla notation", g:["g-score","g-indnot"], sec:"g-score-drums", go:["band",null,"See the drum and tabla lines"], chk:{type:"self", items:["I can read a drum line (kick, snare, hi-hat)","I can count a Keherwa theka"]}},
  {id:"7-4", t:"How a band stays together", g:["g-score"], sec:"g-score-sync", chk:{type:"self", items:["I know what rehearsal letters, cues and hits are"]}},
  {id:"7-5", t:"Roles in a Bollywood ensemble", g:["g-score"], sec:"g-score-bolly", chk:{type:"self", items:["I can describe what tabla, bass, keys and strings do in an interlude"]}},
  {id:"7-6", t:"Rehearse from letter B", g:["g-score"], sec:"g-score-rehearse", go:["band","rehearse","Rehearse with the band"], chk:{type:"self", items:["I played my part from letter B with the band"]}}
 ]},
 {lv:8, t:"Musicianship and Indian music", d:"Advanced technique, improvisation, ear training, ragas and taals.", L:[
  {id:"8-1", t:"Advanced techniques", g:["g-tech2"], demo:"bend", go:["technique","bend","Technique studio"], chk:{type:"self", items:["My bends reach pitch (check the bend meter)","Vibrato is even"]}},
  {id:"8-2", t:"Meend, gamak, kan and murki", g:["g-indnot","g-tech2"], demo:"meend", go:["technique","meend","Watch meend"], chk:{type:"self", items:["I slid Ga to Ma smoothly (meend)","I played a kan grace note before Re"]}},
  {id:"8-3", t:"Improvisation", g:["g-improv"], go:["backing",null,"Improvise over backing"], chk:{type:"self", items:["I improvised 2 minutes using call and answer phrases"]}},
  {id:"8-4", t:"Ear training and transcription", g:["g-ear"], go:["ear",null,"Call and response"], chk:{type:"callresp", rounds:5}},
  {id:"8-5", t:"A 12-week ear plan", g:["g-earplan"], go:["ear",null,"Ear training"], chk:{type:"self", items:["I scheduled ear training 4 days a week"]}},
  {id:"8-6", t:"Sargam, thaats and ragas", g:["g-indian"], go:["raga","yaman","Raga Yaman in the studio"], chk:{type:"quiz", gen:"thaats", n:5}},
  {id:"8-7", t:"Indian ornaments and taals in notation", g:["g-indnot"], go:["drone","taal","Taal player"], chk:{type:"self", items:["I clapped Teentaal with tali and khali"]}},
  {id:"8-8", t:"Sound, harmonics and tuning systems", g:["g-sound"], chk:{type:"self", items:["I played natural harmonics at frets 12, 7 and 5"]}},
  {id:"8-9", t:"Practice and progress", g:["g-practice","g-planner"], go:["progress",null,"See your progress"], chk:{type:"self", items:["I set a weekly practice goal"]}}
 ]}
];

window.GEAR_LEVEL = {lv:9, t:"Tone and gear", d:"Pickups, amps, pedals, the signal chain and your own rig.", L:[
  {id:"t-1", t:"The signal chain", g:["g-tonegear"], sec:"g-tg-signal", go:["rig",null,"Open My rig"], chk:{type:"self", items:["I can name the links from instrument to speaker","I built a small rig in My rig"]}},
  {id:"t-2", t:"Pickups and guitar types", g:["g-tonegear"], sec:"g-tg-pickups", go:["rig",null,"Try neck and bridge pickups"], chk:{type:"self", items:["I heard neck vs bridge pickup","I can say when single-coils or humbuckers suit a song"]}},
  {id:"t-3", t:"Amplifiers: clean, crunch, high-gain", g:["g-tonegear"], sec:"g-tg-amps", go:["rig","preset:crunch","Hear a crunch amp"], chk:{type:"tonequiz", pool:["amp-clean","amp-crunch","amp-high"], n:5}},
  {id:"t-4", t:"Speakers, cabinets and microphones", g:["g-tonegear"], sec:"g-tg-cabs", go:["rig","preset:rock","Try the cabinet models"], chk:{type:"self", items:["I heard a 1×12 vs a 4×12","I tried the three microphone types"]}},
  {id:"t-5", t:"Drive pedals: overdrive, distortion, fuzz", g:["g-tonegear"], sec:"g-tg-drive", go:["rig","preset:crunch","Hear the overdrive"], chk:{type:"tonequiz", pool:["overdrive","distortion","fuzz"], n:6}},
  {id:"t-6", t:"Compressor, EQ, wah and volume", g:["g-tonegear"], sec:"g-tg-dyn", go:["rig","preset:funk","Hear wah and compressor"], chk:{type:"tonequiz", pool:["comp","wah","eq"], n:5}},
  {id:"t-7", t:"Modulation: chorus, phaser, flanger, tremolo", g:["g-tonegear"], sec:"g-tg-mod", go:["rig","preset:ballad","Hear the chorus"], chk:{type:"tonequiz", pool:["chorus","phaser","flanger","tremolo"], n:6}},
  {id:"t-8", t:"Delay and reverb", g:["g-tonegear"], sec:"g-tg-time", go:["rig","preset:ambient","Hear delay and reverb"], chk:{type:"tonequiz", pool:["delay","reverb"], n:4}},
  {id:"t-9", t:"Why the order matters", g:["g-tonegear"], sec:"g-tg-order", go:["rig",null,"Try free order"], chk:{type:"self", items:["I heard a delay before and after a distortion","I can list the usual pedal order"]}},
  {id:"t-10", t:"Acoustic on stage: pickups, DI and PA", g:["g-tonegear"], sec:"g-tg-acoustic", go:["rig","preset:acoustic","Acoustic stage rig"], chk:{type:"self", items:["I know what a DI box does","I know how to stop feedback"]}},
  {id:"t-11", t:"Recording and quiet practice", g:["g-tonegear"], sec:"g-tg-record", chk:{type:"self", items:["I know what an audio interface does","I set headphone volume before playing"]}},
  {id:"t-12", t:"Bass rigs", g:["g-tonegear"], sec:"g-tg-bass", go:["rig","preset:bassrock","Hear a bass rig"]},
  {id:"t-13", t:"Build your own sound", g:["g-tonegear"], go:["rig",null,"Open My rig"], chk:{type:"self", items:["I saved my own preset","I made a clean sound and a driven sound for the same song"]}}
]};
window.COURSE.push(window.GEAR_LEVEL);
