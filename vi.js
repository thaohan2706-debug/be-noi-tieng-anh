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
function wav(b64,rate){const pcm=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));const h=new ArrayBuffer(44),d=new DataView(h);
  const s=(o,t)=>{for(let i=0;i<4;i++)d.setUint8(o+i,t.charCodeAt(i))};
  s(0,'RIFF');d.setUint32(4,36+pcm.length,true);s(8,'WAVE');s(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);
  d.setUint32(24,rate,true);d.setUint32(28,rate*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);s(36,'data');d.setUint32(40,pcm.length,true);
  return URL.createObjectURL(new Blob([h,pcm],{type:'audio/wav'}))}
async function gemUrl(t){if(cache.has(t))return cache.get(t);const k=key();if(!k)return null;
  for(const m of['gemini-3.8-flash-tts','gemini-3.8-flash-lite-tts']){
    try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+m+':generateContent',{method:'POST',
      headers:{'content-type':'application/json','x-goog-api-key':k},
      body:JSON.stringify({contents:[{role:'user',parts:[{text:'Đọc bằng tiếng Việt chuẩn, giọng cô giáo mầm non vui vẻ, chậm rãi: '+t}]}],
        generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{voice:'Kore'}}}})});
      if(!r.ok)continue;const j=await r.json();
      const p=(j.candidates?.[0]?.content?.parts||[]).find(x=>x.inlineData);if(!p)continue;
      const mt=p.inlineData.mimeType||'';let url;
      if(/wav/i.test(mt))url=URL.createObjectURL(new Blob([Uint8Array.from(atob(p.inlineData.data),c=>c.charCodeAt(0))],{type:'audio/wav'}));
      else url=wav(p.inlineData.data,+(mt.match(/rate=(\d+)/)||[0,24000])[1]);
      cache.set(t,url);return url}catch(e){}}
  return null}
function playUrl(u){return new Promise(r=>{let done=false;const f=()=>{if(!done){done=true;r(true)}};
  au.onended=au.onerror=f;au.src=u;au.play().then(()=>{},()=>{done=true;r(false)});setTimeout(f,15000)})}
function synth(t,o){return new Promise(r=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='vi-VN';const v=voice();if(v)u.voice=v;
  u.rate=o.rate||.85;u.pitch=o.pitch||1.1;let done=false;const f=()=>{if(!done){done=true;r()}};u.onend=u.onerror=f;
  speechSynthesis.speak(u);setTimeout(f,Math.max(3000,t.length*160))}catch(e){r()}})}
let mode='';
// recorded clips: names always sound right, whatever voice the phone has
const CLIP={'bơ':'audio/vi/bo.mp3','bắp':'audio/vi/bap.mp3','bé':'audio/vi/be.mp3'};
const NAME=/(^|[^\p{L}])(Bơ|Bắp|bơ|bắp)(?=$|[^\p{L}])/u;
const pre={};for(const k in CLIP){const a=new Audio();a.preload='auto';a.src=CLIP[k];pre[k]=a}
function clipFor(w){return CLIP[w.toLowerCase().replace(/[^\p{L}]/gu,'')]}
async function say(t,o={}){t=String(t||'').trim();if(!t)return;
  const one=clipFor(t);if(one&&t.replace(/[\s!.,?]/g,'').length<=4){stop();if(await playUrl(one))return}
  if(NAME.test(t)){stop();const parts=[];let rest=t,m;
    while((m=NAME.exec(rest))){const i=m.index+m[1].length;if(i)parts.push(rest.slice(0,i));parts.push(m[2]);rest=rest.slice(i+m[2].length)}
    if(rest)parts.push(rest);
    for(const p of parts){if(!/[\p{L}\d]/u.test(p))continue;const c=clipFor(p);
      if(c&&p.trim().length<=4){if(await playUrl(c))continue}
      await say1(p,{...o,cancel:false})}
    return}
  return say1(t,o)}
function stop(){try{if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel()}catch(e){}try{au.pause()}catch(e){}}
async function say1(t,o={}){await ready();
  if(o.cancel!==false){try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();await wait(80)}}catch(e){}
    try{au.pause()}catch(e){}}
  if(!voice()&&key()){const u=await gemUrl(t);if(u&&await playUrl(u)){mode='gemini';return}}
  mode=voice()?'voice':'none';return synth(t,o)}
async function info(){await ready();const v=voice();
  return{voice:v?v.name+' ('+v.lang+')':'',count:VO.length,gem:!!key(),mode}}
window.VI={say,voice,info,ready};
async function showInfo(){const el=document.getElementById('viInfo');if(!el)return;const i=await info();
  el.innerHTML=i.voice?'✅ Máy đang dùng giọng <b>'+i.voice+'</b>.'
   :(i.gem?'⚠️ Máy chưa có giọng tiếng Việt. App sẽ đọc tiếng Việt bằng AI Gemini (cần mạng).'
     :'⚠️ Máy chưa có giọng tiếng Việt nên tên Bơ, Bắp và chữ Việt có thể bị đọc sai. ')+
   (i.voice?'':'<br>iPhone: <b>Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt → tải giọng Linh</b>, rồi tắt hẳn app và mở lại. Hoặc dán khoá Gemini ở trên để AI đọc thay.')}
document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('viTest');
  if(b)b.onclick=async()=>{await say('Xin chào Bơ, xin chào Bắp. Bờ ơ bơ.');showInfo()};showInfo();
  try{speechSynthesis.addEventListener('voiceschanged',showInfo)}catch(e){}});
}
