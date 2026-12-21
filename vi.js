// Giọng tiếng Việt dùng chung: chờ danh sách giọng, chọn đúng giọng vi-VN,
// nếu máy không có giọng Việt mà đã lưu khoá Gemini thì đọc bằng Gemini TTS.
{
let VO=[];const load=()=>{try{VO=speechSynthesis.getVoices()||[]}catch(e){}};load();
try{speechSynthesis.addEventListener('voiceschanged',load)}catch(e){}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function ready(){for(let i=0;i<12&&!VO.length;i++){await wait(100);load()}}
function voice(){if(!VO.length)load();
  const vi=VO.filter(v=>/^vi([-_]|$)/i.test(v.lang||''));
  return vi.find(v=>/linh/i.test(v.name))||vi.find(v=>v.localService)||vi[0]||null}
const key=()=>{try{return localStorage.getItem('kidsEnGem')||''}catch(e){return''}};
// one shared audio element, unlocked on first touch (iOS needs this)
const au=new Audio();au.playsInline=true;let unlocked=false;
const SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
// only counts as unlocked once play() really succeeded (a touch that was a scroll does not unlock iOS audio)
function unlock(){if(unlocked)return;if(!au.paused){unlocked=true;return}
  try{au.src=SIL;const p=au.play();if(p&&p.then)p.then(()=>{unlocked=true},()=>{});else unlocked=true}catch(e){}}
// shown when iOS blocked the sound: one tap turns it on and replays the line
let again=null;
function blocked(fn){again=fn;let b=document.getElementById('soundOn');
  if(!b){b=document.createElement('button');b.id='soundOn';b.className='verbar soundon';b.textContent='🔊 Bấm vào đây để bật tiếng';
    b.onclick=()=>{b.hidden=true;unlocked=false;try{au.src=SIL;const p=au.play();if(p&&p.then)p.then(()=>{unlocked=true;const f=again;again=null;f&&setTimeout(f,50)},()=>{b.hidden=false})}catch(e){}};document.body.appendChild(b)}
  b.hidden=false}
['touchend','click','pointerup'].forEach(e=>document.addEventListener(e,unlock,{capture:true,passive:true}));
const cache=new Map();
function wavBlob(b64,rate){const pcm=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));const h=new ArrayBuffer(44),d=new DataView(h);
  const s=(o,t)=>{for(let i=0;i<4;i++)d.setUint8(o+i,t.charCodeAt(i))};
  s(0,'RIFF');d.setUint32(4,36+pcm.length,true);s(8,'WAVE');s(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);
  d.setUint32(24,rate,true);d.setUint32(28,rate*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);s(36,'data');d.setUint32(40,pcm.length,true);
  return new Blob([h,pcm],{type:'audio/wav'})}
const CN='vi-tts-v1';
async function fromCache(t){try{const c=await caches.open(CN);const r=await c.match('/tts/'+encodeURIComponent(t));if(r)return URL.createObjectURL(await r.blob())}catch(e){}return null}
async function toCache(t,blob){try{const c=await caches.open(CN);await c.put('/tts/'+encodeURIComponent(t),new Response(blob,{headers:{'content-type':'audio/wav'}}))}catch(e){}}
let gemOff=0;
async function gemUrl(t){if(cache.has(t))return cache.get(t);const k=key();if(!k)return null;
  const hit=await fromCache(t);if(hit){cache.set(t,hit);return hit}
  if(Date.now()<gemOff)return null;
  const style='Giọng cô giáo mầm non người Việt, vui vẻ, rõ ràng, chậm rãi, đọc đúng dấu thanh';
  for(const m of['gemini-3.8-flash-tts','gemini-3.8-flash-lite-tts'])for(const meta of[true,false]){
    try{const part=meta?{text:t,speech_metadata:{style}}:{text:'Đọc chậm rãi, rõ ràng bằng tiếng Việt: '+t};
      const ctl=new AbortController();const tm=setTimeout(()=>ctl.abort(),8000);
      const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+m+':generateContent',{method:'POST',signal:ctl.signal,
      headers:{'content-type':'application/json','x-goog-api-key':k},
      body:JSON.stringify({contents:[{role:'user',parts:[part]}],
        generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{voice:'Kore'}}}})}).finally(()=>clearTimeout(tm));
      if(r.status==429){gemOff=Date.now()+60000;return null}
      if(r.status==400&&meta)continue;if(!r.ok)break;const j=await r.json();
      const p=(j.candidates?.[0]?.content?.parts||[]).find(x=>x.inlineData);if(!p)break;
      const mt=p.inlineData.mimeType||'';let blob;
      if(/wav/i.test(mt))blob=new Blob([Uint8Array.from(atob(p.inlineData.data),c=>c.charCodeAt(0))],{type:'audio/wav'});
      else blob=wavBlob(p.inlineData.data,+(mt.match(/rate=(\d+)/)||[0,24000])[1]);
      toCache(t,blob);const url=URL.createObjectURL(blob);cache.set(t,url);return url}catch(e){break}}
  return null}
function playUrl(u){return new Promise(r=>{let done=false;const f=()=>{if(!done){done=true;r(true)}};
  au.onended=au.onerror=f;au.src=u;au.play().then(()=>{},()=>{done=true;r(false)});setTimeout(f,15000)})}
function synth(t,o){return new Promise(r=>{try{const u=new SpeechSynthesisUtterance(low(t));u.lang='vi-VN';const v=voice();if(v)u.voice=v;
  u.rate=o.rate||.85;u.pitch=o.pitch||1.1;let done=false;const f=()=>{if(!done){done=true;r()}};u.onend=u.onerror=f;
  speechSynthesis.speak(u);setTimeout(f,Math.max(3000,t.length*160))}catch(e){r()}})}
let mode='';
const LS=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},SS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
// voice choice: 'google' (Google voice, no key), 'gemini' (needs key), 'device'
const vmode=()=>'google';
const speed=()=>Math.min(1.3,Math.max(.6,+LS('kidsEnViSpeed','0.95')||.95));
// iOS voices read a capitalised short word (Bé, Bơ) like an abbreviation ("Bớ"),
// so Vietnamese text is spoken in lower case; tones and meaning stay the same.
const low=t=>t.toLocaleLowerCase('vi-VN');
async function say(t,o={}){t=String(t||'').trim();if(!t)return;return say1(t,o)}
function stop(){try{if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel()}catch(e){}try{au.pause()}catch(e){}}
// Google voice: same voice as Google Translate; long text is sent in short pieces
let gOff=0;
function chunks(t){const out=[];for(const s of (t.match(/[^.!?:,;]+[.!?:,;]*|[.!?:,;]+/g)||[t]).map(x=>x.trim()).filter(Boolean)){let x=s;while(x.length>180){const k=x.lastIndexOf(' ',180)||180;out.push(x.slice(0,k));x=x.slice(k).trim()}if(x)out.push(x)}return out}
// Best: Google Cloud voice (vi-VN Neural2), the same as the family's "Đường đua sao nhí" app.
// If it can't be reached, the Google Translate voice is used.
const CLOUD='https://bap-bo-star-race.vercel.app/api/tts';let cloudOff=0;
function cUrl(t,lang,rate){return CLOUD+'?'+new URLSearchParams({lang:lang=='en'?'en':'vi',rate:(rate||speed()).toFixed(2),text:t})}
function gUrl(t,lang){return 'https://translate.google.com/translate_tts?ie=UTF-8&tl='+(lang||'vi')+'&client=tw-ob&ttsspeed=1&q='+encodeURIComponent(t)}
let gen=0;
// resolves 'ok', 'fail' (real error) or 'cut' (a newer line interrupted it)
function playG(t,my,lang,rate,cloud){return new Promise(r=>{let started=false,done=false;const end=v=>{if(!done){done=true;clearTimeout(t1);clearTimeout(t2);r(my!==gen?'cut':v)}};
  au.onplaying=()=>{started=true};au.onended=()=>end('ok');au.onerror=()=>end(started?'ok':'fail');au.onpause=()=>{if(my!==gen)end('cut')};
  try{au.preservesPitch=true;au.webkitPreservesPitch=true}catch(e){}
  const pr=cloud?1:(rate||speed());au.src=cloud?cUrl(t,lang,rate):gUrl(t,lang);au.playbackRate=pr;au.play().then(()=>{try{au.playbackRate=pr}catch(e){}},e=>{if(e&&e.name=='NotAllowedError'){unlocked=false;end('blocked')}else end(e&&e.name=='AbortError'?'cut':'fail')});
  const t1=setTimeout(()=>{if(!started)end('fail')},6000),t2=setTimeout(()=>end(started?'ok':'fail'),20000)})}
async function google(t,my,lang,rate){
  for(const c of chunks(t)){let v='fail';if(Date.now()>cloudOff){v=await playG(c,my,lang,rate,true);if(v=='fail')cloudOff=Date.now()+600000}
    if(v=='blocked'){if(my===gen)blocked(()=>google(t,++gen,lang,rate));return false}
    if(v=='fail')v=await playG(c,my,lang,rate);if(v=='blocked'){if(my===gen)blocked(()=>google(t,++gen,lang,rate));return false}if(v=='cut')return true;if(v=='fail'){if(my===gen){mode='fail';showInfo()}return false}}if(my===gen)mode='google';return true}
async function say1(t,o={}){await ready();const my=++gen;
  if(o.cancel!==false){try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();await wait(80)}}catch(e){}
    try{au.pause()}catch(e){}}
  await google(t,my,'vi')}
// English lines, also with the Google voice (app.js)
async function en(t,rate,cut){t=String(t||'').trim();if(!t)return;const my=++gen;if(cut!==false){stop()}
  return google(t,my,'en',Math.min(1.4,Math.max(.5,(rate||.9)*speed()/.9)))}
async function info(){await ready();const v=voice();
  return{voice:v?v.name+' ('+v.lang+')':'',count:VO.length,gem:!!key(),mode,vmode:vmode()}}
window.VI={say,en,stop:()=>{gen++;stop()},voice,info,ready,version:'v42'};
async function showInfo(){const el=document.getElementById('viInfo');if(!el)return;const i=await info();
  const h=i.mode=='fail'?'⚠️ Chưa phát được giọng Google. Bạn kiểm tra mạng rồi bấm Nghe thử lại nhé.':'✅ Đang dùng giọng Google cho mọi câu (cần mạng).';
  el.innerHTML=h;const sp=document.getElementById('viSpeedV');if(sp)sp.textContent=speed().toFixed(2)+'×'}
document.addEventListener('DOMContentLoaded',()=>{
  const r=document.getElementById('viSpeed');if(r){r.value=speed();r.oninput=()=>{SS('kidsEnViSpeed',r.value);showInfo()}}
  const b=document.getElementById('viTest');
  if(b)b.onclick=async()=>{await say('Xin chào Bơ, xin chào Bắp. Bé bấm vào từng con để đếm nhé!');showInfo()};showInfo();
  try{speechSynthesis.addEventListener('voiceschanged',showInfo)}catch(e){}});
}
