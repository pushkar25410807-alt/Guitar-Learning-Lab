/* Lesson 8-6: sargam, thaats and ragas. */
import { tips } from "../lib.mjs";
const T={Bilawal:[0,2,4,5,7,9,11,12],Kalyan:[0,2,4,6,7,9,11,12],Khamaj:[0,2,4,5,7,9,10,12],Kafi:[0,2,3,5,7,9,10,12],Asavari:[0,2,3,5,7,8,10,12],Bhairavi:[0,1,3,5,7,8,10,12],Bhairav:[0,1,4,5,7,8,11,12],Marwa:[0,1,4,6,7,9,11,12],Purvi:[0,1,4,6,7,8,11,12],Todi:[0,1,3,6,7,8,11,12]};
const play=async(a,ints,bpm=150)=>{ a.pluck(5,0.35); for(const i of ints){ a.pluckAt(3,i*100+200,0.5); await a.sleep(a.beat(bpm)); } };
export default { title:"Sargam, thaats and ragas", minutes:8,
 scenes:[
  { label:"Welcome", shot:"wide", chord:null, steps:[
    { say:"Indian classical music organises scales into ten thaats, parent scales from which ragas are born. Knowing them helps you understand the moods of film songs and improvise in their spirit.", do:async a=>{ await a.sleep(7000); await play(a,T.Bilawal); } } ]},
  { label:"Sargam", shot:"face", chord:null, steps:[
    { say:"Sargam names the notes relative to Sa: Sa, Re, Ga, Ma, Pa, Dha, Ni. Re, Ga, Dha and Ni can be komal, flat. Ma can be tivra, sharp. Sa and Pa never change.", do:async a=>{ a.board(tips("Sargam",["Sa Re Ga Ma Pa Dha Ni Sa","Komal (flat): Re Ga Dha Ni","Tivra (sharp): Ma","Sa and Pa are fixed"])); await a.sleep(11000); a.board(""); } } ]},
  { label:"The ten thaats", shot:"both", chord:null, steps:[
    { say:"Bilawal: all shuddh notes, like the major scale. Kalyan: tivra Ma. Khamaj: komal Ni. Kafi: komal Ga and Ni.", do:async a=>{ for(const k of ["Bilawal","Kalyan","Khamaj","Kafi"]){ await play(a,T[k],220); await a.sleep(300); } } },
    { say:"Asavari: komal Ga, Dha and Ni. Bhairavi: all komal. Bhairav: komal Re and Dha.", do:async a=>{ for(const k of ["Asavari","Bhairavi","Bhairav"]){ await play(a,T[k],220); await a.sleep(300); } } },
    { say:"And three with tivra Ma and komal Re: Marwa, Purvi with komal Dha too, and Todi, which also has komal Ga.", do:async a=>{ for(const k of ["Marwa","Purvi","Todi"]){ await play(a,T[k],220); await a.sleep(300); } } } ]},
  { label:"From thaat to raga", shot:"face", chord:null, steps:[
    { say:"A raga uses notes from a thaat, but adds rules: which notes to use going up and down, called aroha and avaroha, which notes are important, the vadi and samvadi, and characteristic phrases, the pakad. Yaman, from Kalyan thaat, is the classic first raga.", do:async a=>{ a.board(tips("Raga essentials",["Aroha · ascent","Avaroha · descent","Vadi, samvadi · key notes","Pakad · signature phrase","Time and mood"])); await a.sleep(14000); a.board(""); } } ]},
  { label:"Your turn", shot:"wide", chord:null, end:true, steps:[
    { turn:{ title:"Raga Yaman", text:"Open Raga Yaman in the studio. Play its aroha and avaroha with the tanpura, and its pakad. Then try the thaats quiz. Continue when you're ready." } },
    { say:"Each thaat is a world of moods. Explore them slowly.", do:async a=>{ await play(a,T.Kalyan,160); } } ]}
 ]};
