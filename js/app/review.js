/* Weekly review (Claude reads your week and plans the next one; a built-in summary works without Claude)
   and a daily practice reminder added to the iPhone Calendar. */
(function(){
"use strict";
const {h, icon, escH, S, toast, go, card, h2row, btn, chips, Log} = App;
const dayKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
function lastDays(n){ const out=[]; for(let i=n-1;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i); out.push(dayKey(d)); } return out; }

function collect(){
  const days=lastDays(7), mins=Log.minutes(); const since=Date.now()-7*864e5; const ev=S.get("events",[]).filter(e=>e.t>=since);
  const avg=a=>a.length? Math.round(a.reduce((x,y)=>x+y,0)/a.length) : null;
  const checks=ev.filter(e=>e.type==="check"); const runs=ev.filter(e=>e.type==="songrun");
  const songs={}; runs.forEach(r=>{ const t=(SongMastery.get(r.id)||{}).title||r.id; songs[t]=Math.max(songs[t]||0, r.overall); });
  const routines={}; ev.filter(e=>e.type==="routine"||e.type==="strum").forEach(e=>{ routines[e.id]=Math.max(routines[e.id]||0, e.pct||0); });
  const sight=S.get("sightLog",[]).filter(x=>days.includes(x.day)&&x.first).map(x=>x.score), rhythm=S.get("rhythmLog",[]).filter(x=>days.includes(x.day)&&x.first).map(x=>x.score);
  const ls=Lessons.LS.all(); const touched=Object.keys(ls).filter(k=>(ls[k].t||0)>=since || (ls[k].at||0)>=since);
  return { guitar:Guitar.type, dailyGoal:S.get("dailyGoal",20), minutesByDay:days.map(d=>[d.slice(5), Math.round(mins[d]||0)]), totalMinutes:days.reduce((a,d)=>a+(mins[d]||0),0)|0,
    daysPracticed:days.filter(d=>(mins[d]||0)>0).length, streak:Log.streak(), lessonChecksAvg: avg(checks.map(c=>Math.round(c.score*100))), lessonsTouched:touched.slice(0,20),
    mastered:Object.values(ls).filter(x=>x.status==="mastered").length, songsBest:songs, routinesBest:routines, sightReading:sight, rhythmReading:rhythm,
    ragaSessions:ev.filter(e=>e.type==="raga").map(e=>`${e.id} ${e.pct}%`), recitals:S.get("recitals",{}), weakSpots:Drills.weak().slice(0,5).map(x=>`${x.t} ${x.pct}%`),
    reflections:S.get("reflections",[]).filter(r=>days.includes(r.day)).map(r=>`${r.day}: felt ${r.feel}; improved: ${r.well||"-"}; next: ${r.next||"-"}`) };
}
function localReview(d){
  const goal=d.dailyGoal*7; const wins=[], focus=[]; const plan=[];
  if(d.totalMinutes>=goal) wins.push(`You practiced ${d.totalMinutes} minutes, meeting your weekly goal of ${goal}.`); else focus.push(`You practiced ${d.totalMinutes} of ${goal} minutes. Aim for ${d.dailyGoal} minutes on 5 days: short and daily works best.`);
  if(d.daysPracticed>=5) wins.push(`${d.daysPracticed} practice days this week.`);
  Object.entries(d.songsBest).forEach(([t,v])=>{ if(v>=85) wins.push(`${t}: ${v} % best run.`); else focus.push(`${t}: best ${v} %. Loop the weakest bars at 70 % tempo.`); });
  if(d.sightReading.length) (avg=>{ (avg>=80? wins:focus).push(`Sight-reading average ${avg} % over ${d.sightReading.length} days.`); })(Math.round(d.sightReading.reduce((a,b)=>a+b,0)/d.sightReading.length)); else focus.push("Start the daily sight-reading: 2 minutes, one take.");
  d.weakSpots.slice(0,2).forEach(w=>focus.push("Weak spot: "+w));
  const rot=[["routine","rh-alt","Alternate picking ladder"],["scales","practise:7:major:1:in3","Scale in 3s, position 2"],["sight",null,"Daily sight-reading"],["strum","keh","Keherwa strum with tabla"],["chords","practise","One-minute chord changes"],["raga","yaman","Improvise in Yaman"],["ear","cr","Call and response"]];
  rot.forEach((r,i)=>plan.push({day:i+1, t:r[2], why:"weekly rotation", min:Math.max(5,Math.round(d.dailyGoal/3)), route:r[0], param:r[1]}));
  return {summary:`This week: ${d.totalMinutes} minutes over ${d.daysPracticed} days. ${d.mastered} lessons mastered so far.`, wins, focus, plan, offline:true};
}
const SYS=`You are the guitar teacher inside "Guitar Learning Lab", writing a weekly review for your student Pushkar. Be warm, specific and brief. Base every statement on the data. Never write out copyrighted melodies.
Reply with JSON only: {"summary":"2-3 sentences","wins":["..."],"focus":["..."],"plan":[{"day":1,"t":"short exercise title","why":"one line","min":10,"route":"...","param":"..."}]}
"plan" has one item per day for the next 7 days (day 1 = tomorrow), sized to the daily goal, mixing technique, reading, songs and ear. Allowed routes and params: scales "practise:<root 0-11>:major:<pos 0-4>:<straight|in3|in4|thirds|alankar>", chords "practise", routine "rh-alt|rh-cross|rh-strum|rh-accent|rh-keherwa|rh-pima|rh-travis|rh-dyn", strum "keh|kehx|dad|dad2|ghz|slow|qaw|bhg|rup|off", raga "yaman|bhupali|kafi|bhairav|desh|malkauns|bhairavi", technique "<demo id>", ear "cr|intervals|chords|sing", sight, drills, learn, playalong "<song id>", band "rehearse".`;
const Review = {
  latest(){ return (S.get("reviews",[])||[]).slice(-1)[0]||null; },
  due(){ const l=this.latest(); return !l || Date.now()-l.at>6.5*864e5; },
  async make(){ const d=collect(); let r;
    if(Claude.ready()){ try{ const t=await Claude.call({system:SYS, messages:[{role:"user", content:"My week's data:\n"+JSON.stringify(d)}], max_tokens:2000}); r=Claude.parseJSON(t); }catch(e){ toast((e&&e.message)||"Claude didn't answer; here's the built-in summary."); r=localReview(d); } }
    else r=localReview(d);
    const all=S.get("reviews",[]); all.push({at:Date.now(), r}); S.set("reviews", all.slice(-26)); Log.event("review",{}); return r; },
  apply(r){ const adds=S.get("planAdds",[]).filter(a=>!a.week); (r.plan||[]).slice(0,7).forEach(p=>{ const dt=new Date(); dt.setDate(dt.getDate()+(+p.day||1)); adds.push({day:dayKey(dt), kind:"exercise", week:true, t:String(p.t||"Exercise"), why:p.why||"from your weekly review", min:+p.min||10, route:p.route, param:p.param}); }); S.set("planAdds",adds); toast("Next week's plan added: one focus item each day"); },
  card(r, at){ const c=card(h2row("Weekly review", new Date(at).toLocaleDateString(undefined,{day:"numeric", month:"short"})+(r.offline?" · built-in":" · by Claude")));
    c.appendChild(h("p",{class:"p", style:"color:var(--ink)", text:r.summary||""}));
    if((r.wins||[]).length) c.appendChild(h("div",{class:"stack", style:"gap:4px"}, h("span",{class:"lbl2", text:"Wins"}), ...r.wins.slice(0,5).map(w=>h("div",{class:"small", text:"✓ "+w}))));
    if((r.focus||[]).length) c.appendChild(h("div",{class:"stack", style:"gap:4px"}, h("span",{class:"lbl2", text:"Focus next"}), ...r.focus.slice(0,5).map(w=>h("div",{class:"small", text:"→ "+w}))));
    if((r.plan||[]).length){ const pl=h("div",{class:"stack", style:"gap:2px"}, h("span",{class:"lbl2", text:"Next 7 days"})); r.plan.slice(0,7).forEach(p=>{ const dt=new Date(); dt.setDate(dt.getDate()+(+p.day||1)); pl.appendChild(h("div",{class:"h2row", style:"padding:3px 0"}, h("span",{class:"small", html:`<b>${dt.toLocaleDateString(undefined,{weekday:"short"})}</b> · ${escH(p.t||"")}`}), h("span",{class:"aside", text:(p.min||10)+" min"}))); }); c.appendChild(pl);
      c.appendChild(btn("Add this plan to my days",{pri:true, icon:"check", on:()=>Review.apply(r)})); }
    return c; }
};
window.Review=Review;

/* Progress: weekly review card at the top */
const pr=App.screens.progress; const pb=pr.build;
pr.build=function(b,p,el){ pb.call(this,b,p,el); const top=b.firstChild; const l=Review.latest(); const box=h("div",{class:"stack", style:"gap:14px"});
  const get=btn(Claude.ready()? "Get my weekly review from the teacher" : "Get my weekly review",{pri:!l||Review.due(), icon:"spark", on:async()=>{ get.disabled=true; get.textContent="Reviewing your week…"; const r=await Review.make(); go("progress",null,{replace:true}); }});
  if(l) box.appendChild(Review.card(l.r, l.at)); box.appendChild(get);
  if(!Claude.ready()) box.appendChild(h("p",{class:"tiny muted", text:"Without Claude you get a built-in summary. Connect Claude in Settings for a personal review that reads your reflections."}));
  b.insertBefore(box, top);
};
/* Today: nudge when a review is due (once a week) */
const td=App.screens.today; const tb=td.build;
td.build=function(b,p,el){ tb.call(this,b,p,el); if(Review.due() && Object.keys(Log.minutes()).length>=3){ const c=card(h2row("Your weekly review is ready to make"), h("p",{class:"p", text:"Two taps: see what improved, what to focus on, and get a day-by-day plan for next week."}), btn("Open the review",{icon:"spark", on:()=>go("progress")})); b.appendChild(c); } };

/* daily reminder via Calendar */
function ics(time){ const [hh,mm]=time.split(":").map(Number); const d=new Date(); d.setHours(hh,mm,0,0); if(d<new Date()) d.setDate(d.getDate()+1);
  const f=x=>String(x).padStart(2,"0"); const dt=`${d.getFullYear()}${f(d.getMonth()+1)}${f(d.getDate())}T${f(hh)}${f(mm)}00`; const url=location.origin+location.pathname+"#today";
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Guitar Learning Lab//EN","BEGIN:VEVENT",`UID:gll-practice-${Date.now()}@guitar-lab`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,"").slice(0,15)}Z`,`DTSTART:${dt}`,`DURATION:PT${S.get("dailyGoal",20)}M`,"RRULE:FREQ=DAILY","SUMMARY:🎸 Guitar practice",`DESCRIPTION:Open Guitar Lab and tap Start today's session.\\n${url}`,`URL:${url}`,"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:Guitar practice","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n"); }
const st=App.screens.settings; const sb=st.build;
st.build=function(b,p,el){ sb.call(this,b,p,el);
  const t=h("input",{type:"time", class:"inp", value:S.get("remindAt","19:00"), "aria-label":"Reminder time", style:"max-width:140px"});
  const add=btn("Add to Calendar",{pri:true, icon:"bell", on:async()=>{ S.set("remindAt",t.value); const txt=ics(t.value); const file=new File([txt],"guitar-practice.ics",{type:"text/calendar"});
    try{ if(navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file], title:"Guitar practice reminder"}); return; } }catch(e){ if(e && e.name==="AbortError") return; }
    const a=document.createElement("a"); a.href=URL.createObjectURL(file); a.download="guitar-practice.ics"; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 4000); }});
  const c=card(h2row("Daily practice reminder"), h("p",{class:"p", text:"Adds a repeating event with an alert to your iPhone Calendar. In the share sheet choose Calendar (or open the file and tap Add)."}), h("div",{class:"row2", style:"flex-wrap:nowrap"}, t, add),
    h("p",{class:"tiny muted", text:"To stop it later, delete the 'Guitar practice' event in Calendar (choose 'Delete all future events')."}));
  const first=b.children[1]||null; b.insertBefore(c, first);
};
})();
