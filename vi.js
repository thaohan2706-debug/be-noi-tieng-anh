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
function unlock(){if(unlocked)return;unlocked=true;try{au.src=SIL;au.play().catch(()=>{})}catch(e){}}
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
let mode='';const useGem=()=>{try{return localStorage.getItem('kidsEnViGem')!=='0'}catch(e){return true}};
// iOS voices read a capitalised short word (Bé, Bơ) like an abbreviation ("Bớ"),
// so Vietnamese text is spoken in lower case; tones and meaning stay the same.
const low=t=>t.toLocaleLowerCase('vi-VN');
async function say(t,o={}){t=String(t||'').trim();if(!t)return;return say1(t,o)}
function stop(){try{if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel()}catch(e){}try{au.pause()}catch(e){}}
async function say1(t,o={}){await ready();
  if(o.cancel!==false){try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();await wait(80)}}catch(e){}
    try{au.pause()}catch(e){}}
  if(key()&&(useGem()||!voice())){const u=await gemUrl(t);if(u&&await playUrl(u)){mode='gemini';return}}
  mode=voice()?'voice':'none';return synth(t,o)}
async function info(){await ready();const v=voice();
  return{voice:v?v.name+' ('+v.lang+')':'',count:VO.length,gem:!!key(),mode}}
window.VI={say,voice,info,ready,version:'v23'};
async function showInfo(){const el=document.getElementById('viInfo');if(!el)return;const i=await info();
  el.innerHTML=(i.gem&&useGem()?'✅ Đang đọc tiếng Việt bằng <b>giọng AI Gemini</b> (câu đã đọc được lưu lại, lần sau không cần mạng). ':'')+(i.voice?'✅ Máy đang dùng giọng <b>'+i.voice+'</b>.'
   :(i.gem?'⚠️ Máy chưa có giọng tiếng Việt. App sẽ đọc tiếng Việt bằng AI Gemini (cần mạng).'
     :'⚠️ Máy chưa có giọng tiếng Việt nên tên Bơ, Bắp và chữ Việt có thể bị đọc sai. ')+
   (i.voice||(i.gem&&useGem())?'':'<br>iPhone: <b>Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt → tải giọng Linh</b>, rồi tắt hẳn app và mở lại. Hoặc dán khoá Gemini ở trên để AI đọc thay.'))}
document.addEventListener('DOMContentLoaded',()=>{const cb=document.getElementById('viGem');if(cb){cb.checked=useGem();cb.onchange=()=>{try{localStorage.setItem('kidsEnViGem',cb.checked?'1':'0')}catch(e){}showInfo()}}
  const b=document.getElementById('viTest');
  if(b)b.onclick=async()=>{await say('Xin chào Bơ, xin chào Bắp. Bờ ơ bơ.');showInfo()};showInfo();
  try{speechSynthesis.addEventListener('voiceschanged',showInfo)}catch(e){}});
}
