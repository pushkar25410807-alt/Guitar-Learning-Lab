/* Lesson video scripts. Each scene: a camera shot, an optional chord, an optional board (diagram or notation),
   and steps that speak and act together. Prototype: lesson 1-5, the first two chords. */

/* chord box: frets[] low E → high e (-1 = muted, 0 = open), fingers[] same order */
function chordBox(name, frets, fingers, hl=-1){
  const W=150, H=170, x0=30, y0=40, sw=18, fh=26; let s=`<svg viewBox="0 0 ${W} ${H}" width="150" role="img" aria-label="${name} chord diagram"><text x="${W/2}" y="20" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">${name}</text>`;
  s+=`<rect x="${x0-1}" y="${y0-4}" width="${sw*5+2}" height="5" rx="1.5" fill="currentColor"/>`;
  for(let i=0;i<6;i++) s+=`<line x1="${x0+i*sw}" y1="${y0}" x2="${x0+i*sw}" y2="${y0+fh*4}" stroke="currentColor" stroke-opacity=".55" stroke-width="${1.6-i*0.15}"/>`;
  for(let f=1;f<=4;f++) s+=`<line x1="${x0}" y1="${y0+f*fh}" x2="${x0+sw*5}" y2="${y0+f*fh}" stroke="currentColor" stroke-opacity=".35"/>`;
  frets.forEach((f,i)=>{ const x=x0+i*sw; if(f<0) s+=`<text x="${x}" y="${y0-10}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".6">×</text>`; else if(f===0) s+=`<circle cx="${x}" cy="${y0-12}" r="4.5" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    else { const on=hl===i; s+=`<circle cx="${x}" cy="${y0+(f-0.5)*fh}" r="8.5" fill="${on?"#2f7be5":"currentColor"}"/><text x="${x}" y="${y0+(f-0.5)*fh+4}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--lp-bg,#fff)">${fingers[i]||""}</text>`; } });
  return s+`</svg>`;
}
/* a small treble staff (guitar sounds an octave lower) with note heads at diatonic steps from E4 (bottom line = 0) */
function staff(notes, label){
  const W=220, top=34, gap=9; let s=`<svg viewBox="0 0 ${W} 130" width="220" role="img" aria-label="${label}">`;
  for(let i=0;i<5;i++) s+=`<line x1="10" x2="${W-10}" y1="${top+i*gap}" y2="${top+i*gap}" stroke="currentColor" stroke-opacity=".6"/>`;
  s+=`<text x="12" y="${top+4*gap+6}" font-size="44" font-family="Noto Music, serif" fill="currentColor">𝄞</text><text x="22" y="${top+4*gap+22}" font-size="10" fill="currentColor">8</text>`;
  const yOf=st=>top+4*gap-st*gap/2;
  s+=`<g>`; notes.forEach((n,i)=>{ const y=yOf(n.st), x=78+i*0.01; if(n.st<=-2) for(let l=-2;l>=n.st;l-=2) s+=`<line x1="${x-11}" x2="${x+11}" y1="${yOf(l)}" y2="${yOf(l)}" stroke="currentColor"/>`; s+=`<ellipse cx="${x+ (i%2? 13:0)}" cy="${y}" rx="6.4" ry="4.6" transform="rotate(-20 ${x+(i%2?13:0)} ${y})" fill="currentColor"/>`; });
  s+=`<line x1="${78+6}" x2="${78+6}" y1="${yOf(Math.max(...notes.map(n=>n.st)))}" y2="${yOf(Math.max(...notes.map(n=>n.st)))-32}" stroke="currentColor" stroke-width="1.3"/></g>`;
  return s+`</svg>`;
}
const card=(...parts)=>`<div class="lp-cards">${parts.join("")}</div>`;
const note=t=>`<p class="lp-note">${t}</p>`;

export const SCRIPTS={
 "1-5":{ title:"First chords: E minor and A minor", minutes:3,
  scenes:[
   { label:"Welcome", shot:"wide", chord:null, steps:[
     { say:"Hi! In this lesson you'll learn your first two chords: E minor and A minor. They're the easiest chords on the guitar, and the shape of one moves straight to the other.", do:async a=>{ await a.sleep(900); await a.strum(6,1); await a.sleep(800); await a.strum(6,1); } },
     { say:"Watch my left hand first, then my right hand, and then we'll put them together.", shot:"fret" } ]},
   { label:"E minor", shot:"fret", chord:null, steps:[
     { say:"E minor uses just two fingers. Put your second finger on the fifth string, the A string, at the second fret.", do:async a=>{ await a.sleep(1500); await a.moveFinger(1,5,2,800); await a.pluck(5); } },
     { say:"Now your third finger goes right next to it, on the fourth string, the D string, also at the second fret.", do:async a=>{ await a.sleep(1700); await a.moveFinger(2,4,2,800); await a.pluck(4); } },
     { say:"Press with your fingertips, just behind the metal fret, and keep your thumb behind the neck.", do:async a=>{ await a.sleep(600); for(const s of [6,5,4,3,2,1]){ a.pluck(s); await a.sleep(380); } } },
     { say:"Now strum all six strings. That's E minor.", shot:"both", do:async a=>{ await a.sleep(1300); await a.strum(6,1); await a.sleep(900); await a.strum(6,1); } } ]},
   { label:"Read it", shot:"face", steps:[
     { say:"Here's E minor as a chord box. The strings run up and down, low E on the left. The numbers tell you which finger to use, and the open circles mean play that string open.", do:async a=>{ a.board(card(chordBox("Em",[0,2,2,0,0,0],[0,2,3,0,0,0]), staff([{st:-5,n:"E"},{st:-1,n:"B"},{st:2,n:"E"},{st:4,n:"G"},{st:6,n:"B"},{st:9,n:"E"}],"E minor notes on the staff"))+note("Six notes: E B E G B E. Guitar music is written an octave higher than it sounds, which is the small 8 under the clef.")); } },
     { say:"On the staff the same chord is six notes stacked up: E, B, E, G, B and E. Guitar music is written one octave higher than it sounds, so you'll see a small eight under the treble clef.", do:async a=>{ await a.sleep(300); } },
     { say:"", do:async a=>{ a.board(""); } } ]},
   { label:"A minor", shot:"fret", chord:"Em", steps:[
     { say:"Here's the trick for A minor. Keep the same shape, and move both fingers down one string. Second finger to the D string, third finger to the G string.", do:async a=>{ await a.sleep(2200); await Promise.all([a.moveFinger(1,4,2,900), a.moveFinger(2,3,2,900)]); } },
     { say:"Then add your first finger on the second string, the B string, at the first fret.", do:async a=>{ await a.sleep(1500); await a.moveFinger(0,2,1,800); a.pluck(2); } },
     { say:"A minor starts from the fifth string, so don't strum the low E. Start your strum from the A string.", shot:"both", do:async a=>{ await a.sleep(2200); await a.strum(5,1); await a.sleep(900); await a.strum(5,1); } },
     { say:"", do:async a=>{ a.board(card(chordBox("Am",[-1,0,2,2,1,0],[0,0,2,3,1,0]))+note("× means don't play that string. A minor: A E A C E.")); await a.sleep(3500); a.board(""); } } ]},
   { label:"Strumming", shot:"pick", chord:"Am", steps:[
     { say:"Now the right hand. Hold the pick between your thumb and the side of your first finger, with just the tip showing.", do:async a=>{ await a.sleep(800); } },
     { say:"Strum down with a loose wrist, like shaking water off your hand. Four steady down strums: one, two, three, four.", do:async a=>{ await a.sleep(2600); for(let k=0;k<4;k++){ await a.strum(5,1); await a.sleep(a.beat(66)-160); } } },
     { say:"Keep the arm still. The movement comes from the wrist.", do:async a=>{ for(let k=0;k<4;k++){ await a.strum(5,1); await a.sleep(a.beat(66)-160); } } } ]},
   { label:"The change", shot:"both", chord:"Em", steps:[
     { say:"Now let's switch. Four strums of E minor, then move the shape across and play four strums of A minor. Lift the fingers just a little, and move them together.", do:async a=>{ await a.sleep(500); } },
     { say:"", do:async a=>{ for(let r=0;r<2;r++){ for(let k=0;k<4;k++){ await a.strum(6,1); await a.sleep(a.beat(60)-160); } await a.setChord(a.chord("Am"),420); for(let k=0;k<4;k++){ await a.strum(5,1); await a.sleep(a.beat(60)-160); } await a.setChord(a.chord("Em"),420); } } },
     { say:"Did you see how fingers two and three just slide across one string? That's why these two chords are such good friends.", shot:"fret", do:async a=>{ await a.sleep(1200); await a.setChord(a.chord("Am"),700); await a.sleep(500); await a.setChord(a.chord("Em"),700); } } ]},
   { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
     { say:"Your turn. Practise the change slowly, then try the check, where the app listens for each chord. See you in the next lesson!", do:async a=>{ await a.sleep(1500); await a.strum(6,1); } } ]}
  ]}
};
