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
// 0.1s of real silence: Safari rejects a sound file with no samples in it, so an empty one never unlocks anything
const SIL=(()=>{const n=800,b=new Uint8Array(44+n).fill(128),d=new DataView(b.buffer);const w=(o,t)=>{for(let i=0;i<4;i++)b[o+i]=t.charCodeAt(i)};
  w(0,'RIFF');d.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);
  d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,'data');d.setUint32(40,n,true);
  return 'data:audio/wav;base64,'+btoa(String.fromCharCode(...b))})();
// iOS also keeps the device's own voice silent until it has been used once inside a tap
let primed=false;
function prime(){if(primed)return;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);primed=true}catch(e){}}
// only counts as unlocked once play() really succeeded (a touch that was a scroll does not unlock iOS audio);
// a play() still waiting for its answer proves nothing yet
function unlock(e){if(e&&e.type=='click')prime();if(unlocked||!au.paused)return;
  try{au.src=SIL;const p=au.play();if(p&&p.then)p.then(()=>{unlocked=true},()=>{});else unlocked=true}catch(e){}}
// shown when no sound came out: the tap itself replays the line, which is what iOS asks for
let again=null;
function blocked(fn){again=fn;let b=document.getElementById('soundOn');
  if(!b){b=document.createElement('button');b.id='soundOn';b.className='verbar soundon';b.textContent='🔊 Bấm vào đây để bật tiếng';
    b.onclick=()=>{b.hidden=true;const f=again;again=null;f&&f()};document.body.appendChild(b)}
  b.hidden=false}
function heard(){unlocked=true;const b=document.getElementById('soundOn');if(b)b.hidden=true}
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
// (a mark inside a number or a short form is not a break: 1,500 · 2:45 · 3 p.m. · U.S.)
function pieces(t){const out=[];let a=0;for(let i=0;i<t.length;i++){if(!/[.!?:,;]/.test(t[i]))continue;
  if(i+1<t.length&&!/\s/.test(t[i+1]))continue;
  if(t[i]=='.'&&i+1<t.length&&/\.[A-Za-z]$/.test(t.slice(Math.max(0,i-2),i)))continue;
  out.push(t.slice(a,i+1));a=i+1}
  if(a<t.length)out.push(t.slice(a));return out}
// what the voice should not read as written: pictures, markdown signs, 911 as a number, "vợ/chồng"
function clean(t,lang){t=t.replace(/[\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u200D\uFE0F\u20E3]|\p{Extended_Pictographic}/gu,' ').replace(/[*_#~`]+/g,' ');
  if(lang=='en')t=t.replace(/(^|[^\d.,$])911(?![\d]|[.,]\d)/g,'$1nine one one');
  else t=t.replace(/([\p{L}])\/(?=[\p{L}])/gu,'$1 hoặc ');
  return t.replace(/\s+/g,' ').replace(/ ([.,!?:;])/g,'$1').trim()}
function chunks(t){const out=[];for(const s of pieces(t).map(x=>x.trim()).filter(x=>/[\p{L}\p{N}]/u.test(x))){let x=s;while(x.length>180){const k=x.lastIndexOf(' ',180)||180;out.push(x.slice(0,k));x=x.slice(k).trim()}if(x)out.push(x)}return out}
// Best: Google Cloud voice (vi-VN Neural2), the same as the family's "Đường đua sao nhí" app.
// If it can't be reached, the Google Translate voice is used.
const CLOUD='https://bap-bo-star-race.vercel.app/api/tts';let cloudOff=0;
function cUrl(t,lang,rate){return CLOUD+'?'+new URLSearchParams({lang:lang=='en'?'en':'vi',rate:(rate||speed()).toFixed(2),text:t})}
function gUrl(t,lang){return 'https://translate.google.com/translate_tts?ie=UTF-8&tl='+(lang||'vi')+'&client=tw-ob&ttsspeed=1&q='+encodeURIComponent(t)}
let gen=0;
// giọng của hai bé: cùng giọng Google nhưng cao hơn (em King cao nhất). Phát nhanh hơn để tiếng cao lên,
// và xin máy chủ đọc chậm lại đúng bấy nhiêu để tốc độ nghe vẫn như cũ.
const TONE={y:1.28,o:1.14};
const keepPitch=v=>{try{au.preservesPitch=v;au.webkitPreservesPitch=v}catch(e){}};
// diagnostics shown in ⚙ (Kiểm tra âm thanh)
const DIAG=[];function note(src,res,why){if(res=='cut')return;DIAG.unshift(new Date().toTimeString().slice(0,8)+' '+src+': '+(res=='ok'?'OK':res+(why?' ('+why+')':'')));DIAG.length=Math.min(DIAG.length,8)}
// last resort when both Google voices fail: the device's own voice, so the app is never silent
// resolves true if it really started speaking
async function devSay(t,lang,my,tone){try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();await wait(80);if(my!==gen)return true}}catch(e){}
  return new Promise(r=>{try{const u=new SpeechSynthesisUtterance(lang=='en'?t:low(t));u.lang=lang=='en'?'en-US':'vi-VN';
  const vs=speechSynthesis.getVoices()||[];const v=lang=='en'?(vs.find(x=>/^en[-_]US/i.test(x.lang))||vs.find(x=>/^en/i.test(x.lang))):voice();if(v)u.voice=v;
  let started=false,done=false;const f=()=>{if(!done){done=true;clearTimeout(t1);clearTimeout(t2);if(my===gen)note('Máy',started?'ok':'fail',v?'':'không có giọng '+lang);r(started)}};
  u.rate=.9;u.pitch=tone||1;u.onstart=()=>{started=true};u.onend=u.onerror=f;const t1=setTimeout(()=>{if(!started)f()},3000),t2=setTimeout(f,Math.max(4000,t.length*160));
  speechSynthesis.speak(u);speechSynthesis.resume()}catch(e){note('Máy','fail',e&&e.name);r(false)}})}
// A source that stays quiet is skipped for a while. A child taps again before the time limit, so a line
// cut off after a long silent wait counts too; otherwise a dead source would keep the app mute for good.
const slow={cloud:0,google:0};
function off(cloud){if(cloud)cloudOff=Date.now()+600000;else gOff=Date.now()+300000}
// resolves 'ok', 'fail' (real error), 'abort' (the device stopped it), 'blocked' or 'cut' (a newer line interrupted it)
function playG(t,my,lang,rate,cloud,tone){return new Promise(r=>{const src=cloud?'cloud':'google',t0=Date.now();let started=false,done=false,why='';const end=v=>{if(!done){done=true;clearTimeout(t1);clearTimeout(t2);const res=my!==gen?'cut':v;
  if(res=='cut'&&!started&&Date.now()-t0>1800&&++slow[src]>1){slow[src]=0;off(cloud)}note(cloud?'Cloud':'Google',res,why);r(res)}};
  au.onplaying=()=>{started=true;slow[src]=0;heard()};au.onended=()=>end('ok');au.onerror=()=>{why='media error '+(au.error?au.error.code:'?');end(started?'ok':'fail')};au.onpause=()=>{if(my!==gen)end('cut')};
  // giọng Google Dịch không đọc chậm theo yêu cầu được, nên giữ giọng thường
  const k=cloud&&tone||1;keepPitch(k==1);
  const pr=cloud?k:(rate||speed());au.src=cloud?cUrl(t,lang,(rate||speed())/k):gUrl(t,lang);au.playbackRate=pr;au.play().then(()=>{try{au.playbackRate=pr}catch(e){}},e=>{why=(e&&e.name)||'play error';if(e&&e.name=='NotAllowedError'){unlocked=false;end('blocked')}else end(e&&e.name=='AbortError'?'abort':'fail')});
  const t1=setTimeout(()=>{if(!started){why=why||'quá lâu';end('fail')}},4500),t2=setTimeout(()=>end(started?'ok':'fail'),20000)})}
async function google(t,my,lang,rate,tone){t=clean(t,lang);
  const redo=()=>google(t,++gen,lang,rate,tone);
  for(const c of chunks(t)){let v='fail';
    for(const cloud of [true,false]){if(Date.now()<(cloud?cloudOff:gOff))continue;
      v=await playG(c,my,lang,rate,cloud,tone);if(v=='fail')off(cloud);if(v!='fail'&&v!='abort')break}
    if(v=='cut'||my!==gen)return true;
    if(v=='blocked'){blocked(redo);return false}
    if(v!='ok'){mode='fail';showInfo();if(await devSay(c,lang,my,tone))continue;if(my===gen)blocked(redo);return false}
    mode='google'}
  return true}
// takes its turn at once: waiting for the device's voice list here let an old line cut in on a newer one
async function say1(t,o={}){const my=++gen;
  if(o.cancel!==false){try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel()}}catch(e){}
    try{au.pause()}catch(e){}}
  await google(t,my,'vi');return my===gen}
// say() and en() give false when a newer line interrupted them, so the caller does not go on with the old one
// English lines, also with the Google voice (app.js)
// who: 'y' (King) hoặc 'o' (Ethan) để đọc bằng giọng của bé đó
async function en(t,rate,cut,who){t=String(t||'').trim();if(!t)return;const my=++gen;if(cut!==false){stop()}
  await google(t,my,'en',Math.min(1.4,Math.max(.5,(rate||.9)*speed()/.9)),TONE[who]);return my===gen}
async function info(){await ready();const v=voice();
  return{voice:v?v.name+' ('+v.lang+')':'',count:VO.length,gem:!!key(),mode,vmode:vmode()}}
// button labels (label.js): takes its turn right away, so a button that speaks for itself still cuts it
async function label(segs){const my=++gen;stop();for(const [t,lang] of segs){if(my!==gen)return;await google(lang=='vi'?low(t):t,my,lang,lang=='vi'?undefined:.9*speed()/.9)}}
// phát lại giọng bé vừa thu
async function clip(blob){gen++;stop();keepPitch(true);au.onplaying=au.onpause=null;const u=URL.createObjectURL(blob);au.playbackRate=1;const ok=await playUrl(u);URL.revokeObjectURL(u);return ok}
// how far the current line has been played, 0 to 1 (stories light up the word being read)
const prog=()=>!au.paused&&au.duration>.2&&isFinite(au.duration)?au.currentTime/au.duration:0;
window.VI={say,en,label,prog,clip,stop:()=>{gen++;stop()},voice,info,ready,version:'v56'};
function beepUrl(){const n=8000,h=new ArrayBuffer(44+n),d=new DataView(h);const w=(o,t)=>{for(let i=0;i<4;i++)d.setUint8(o+i,t.charCodeAt(i))};
  w(0,'RIFF');d.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,'data');d.setUint32(40,n,true);
  for(let i=0;i<n;i++)d.setUint8(44+i,128+Math.round(60*Math.sin(i*2*Math.PI*660/8000)));return URL.createObjectURL(new Blob([h],{type:'audio/wav'}))}
async function diag(){const out=document.getElementById('viDiagOut');if(!out)return;const L=[];const show=()=>{out.innerHTML=L.map(x=>'<div>'+x.replace(/[<>&]/g,'')+'</div>').join('')};
  const ua=navigator.userAgent,ios=(ua.match(/OS (\d+)_(\d+)/)||[]).slice(1).join('.');
  L.push('Phiên bản app: v'+(window.APP_VER||'?')+' · '+(ios?'iOS/iPadOS '+ios:ua.slice(0,60)));L.push('Đã mở khoá âm thanh: '+(unlocked?'có':'chưa'));L.push('1) Tiếng bíp (không cần mạng): đang thử...');show();
  gen++;stop();const ok=await new Promise(r=>{let d=false;const f=v=>{if(!d){d=true;r(v)}};au.onended=()=>f('OK');au.onerror=()=>f('lỗi '+(au.error?au.error.code:''));au.onplaying=au.onpause=null;au.src=beepUrl();au.playbackRate=1;
    au.play().then(()=>{unlocked=true},e=>f('bị chặn ('+(e&&e.name)+')'));setTimeout(()=>f('không xong sau 3s'),3000)});
  L[2]='1) Tiếng bíp (không cần mạng): '+ok;L.push('2) Giọng Google Cloud: đang thử...');show();
  let my=++gen;const c=await playG('Hello, this is a sound check.',my,'en',1,true);L[3]='2) Giọng Google Cloud: '+c;L.push('3) Giọng Google Dịch: đang thử...');show();
  my=++gen;const g=await playG('Xin chào',my,'vi',1,false);L[4]='3) Giọng Google Dịch: '+g;
  let dv=0;try{dv=(speechSynthesis.getVoices()||[]).length}catch(e){}L.push('Giọng có sẵn trong máy: '+dv);
  L.push(ok!='OK'?'👉 Máy không phát được cả tiếng bíp có sẵn trong app. Bạn đóng hẳn app rồi mở lại và thử lần nữa.'
    :'👉 App đã phát tiếng bíp. Nếu bạn không nghe thấy gì: tăng âm lượng khi đang ở trong app, tắt chế độ im lặng (hình cái chuông), và tắt Bluetooth để tiếng không ra tai nghe hay loa khác.');
  if(ok=='OK'&&c!='ok'&&g!='ok')L.push('👉 Cả hai giọng Google đều không phát được trên máy này, app sẽ dùng giọng có sẵn trong máy.');
  L.push('Lần phát gần đây:');DIAG.slice(0,6).forEach(x=>L.push('· '+x));show()}
async function showInfo(){const el=document.getElementById('viInfo');if(!el)return;const i=await info();
  const h=i.mode=='fail'?'⚠️ Chưa phát được giọng Google. Bạn kiểm tra mạng rồi bấm Nghe thử lại nhé.':'✅ Đang dùng giọng Google cho mọi câu (cần mạng).';
  el.innerHTML=h;const sp=document.getElementById('viSpeedV');if(sp)sp.textContent=speed().toFixed(2)+'×'}
document.addEventListener('DOMContentLoaded',()=>{
  const r=document.getElementById('viSpeed');if(r){r.value=speed();r.oninput=()=>{SS('kidsEnViSpeed',r.value);showInfo()}}
  const b=document.getElementById('viTest');
  const db=document.getElementById('viDiag');if(db)db.onclick=diag;
  if(b)b.onclick=async()=>{await say('Xin chào Bơ, xin chào Bắp. Bé bấm vào từng con để đếm nhé!');showInfo()};showInfo();
  try{speechSynthesis.addEventListener('voiceschanged',showInfo)}catch(e){}});
}
