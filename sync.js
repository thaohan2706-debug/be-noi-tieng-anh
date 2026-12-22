// Đồng bộ dữ liệu giữa các máy trong gia đình qua máy chủ Cloudflare (miễn phí).
// Mỗi gia đình có một "mã gia đình"; máy nào nhập cùng mã sẽ dùng chung sao, huy hiệu, tiến độ, cài đặt.
{
const URL0=(window.AI_PROXY||'').replace(/\/+$/,'');
const ST=window.localStorage;const raw={get:ST.getItem.bind(ST),set:Storage.prototype.setItem,rm:Storage.prototype.removeItem};
const SKIP=/^kidsEn(Gem|Key|Sync)/;
// Lộ trình và Nông trại lưu ở khoá có "_" và số (kidsEnRoad_o_m_l2, kidsEnFarm_y), mà máy chủ chỉ nhận chữ cái:
// khi gửi đi thì đổi "_" thành Zu, "1" thành Zo, "2" thành Zt, khi nhận về thì đổi lại.
const mine=k=>typeof k=='string'&&/^kidsEn[A-Za-z_12]{1,30}$/.test(k)&&!SKIP.test(k);
const wire=k=>k.replace(/_/g,'Zu').replace(/1/g,'Zo').replace(/2/g,'Zt'),unwire=k=>k.replace(/Zu/g,'_').replace(/Zo/g,'1').replace(/Zt/g,'2');
const ROADK=/^kidsEnRoad_/;
const J=(k,d)=>{try{return JSON.parse(raw.get(k))||d}catch(e){return d}};
let TS=J('kidsEnSyncTs',{});const saveTS=()=>raw.set.call(ST,'kidsEnSyncTs',JSON.stringify(TS));
// Lần đầu đồng bộ các khoá này: chưa có giờ ghi, nên máy nào học được nhiều hơn thì giữ của máy đó.
for(let i=0;i<ST.length;i++){const k=ST.key(i);if(!/_/.test(k)||!mine(k)||TS[k])continue;let n=0;
  if(ROADK.test(k))n=+raw.get(k)||0;else{const f=J(k,{});n=Object.keys(f.b||{}).length*1000+(f.a||[]).length*100+(+f.c||0)}TS[k]=2+n}
saveTS();
const code=()=>raw.get('kidsEnSyncCode')||'';
function newCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='BB';for(let i=0;i<12;i++){if(i%4==0)s+='-';s+=A[crypto.getRandomValues(new Uint32Array(1))[0]%A.length]}return s}
// The Gemini key is shared too, but only encrypted (AES-GCM, key derived from the family code):
// the server never sees it in plain text.
const GEM='kidsEnGem',enc=new TextEncoder(),dec=new TextDecoder();
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let ck=null,ckFor='';
async function cryptoKey(){if(ck&&ckFor==code())return ck;const base=await crypto.subtle.importKey('raw',enc.encode(code()),'PBKDF2',false,['deriveKey']);
  ck=await crypto.subtle.deriveKey({name:'PBKDF2',salt:enc.encode('bap-bo-sync-v1'),iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);ckFor=code();return ck}
async function seal(v){const iv=crypto.getRandomValues(new Uint8Array(12));const c=await crypto.subtle.encrypt({name:'AES-GCM',iv},await cryptoKey(),enc.encode(v));return b64(iv)+'.'+b64(c)}
async function open_(s){const [iv,c]=s.split('.');return dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(iv)},await cryptoKey(),unb64(c)))}
// record when each synced key changes
const track=k=>mine(k)||k===GEM;
Storage.prototype.setItem=function(k,v){const old=raw.get(k);raw.set.call(this,k,v);if(this===ST&&track(k)&&old!==String(v)){TS[k]=Date.now();saveTS();later(k===GEM?2000:0)}};
Storage.prototype.removeItem=function(k){const had=raw.get(k)!==null;raw.rm.call(this,k);if(this===ST&&track(k)&&had){TS[k]=Date.now();saveTS();later(k===GEM?2000:0)}};
async function local(){const d={};if(TS[GEM]){const v=raw.get(GEM);try{d.kidsEnGemEnc=[v?await seal(v):null,TS[GEM]]}catch(e){}}for(let i=0;i<ST.length;i++){const k=ST.key(i);if(mine(k))d[wire(k)]=[raw.get(k),TS[k]||1]}for(const k in TS)if(mine(k)&&!(wire(k) in d))d[wire(k)]=[null,TS[k]];return d}
let state='',lastPush=0,timer=0,busy=false;
const st=(s)=>{state=s;const el=document.getElementById('syncInfo');if(el)el.innerHTML=s};
// apply newer server values; returns true if anything changed
async function apply(remote){let ch=false;const g=(remote||{}).kidsEnGemEnc;
  if(g&&(TS[GEM]||0)<g[1]){try{if(g[0]===null)raw.rm.call(ST,GEM);else raw.set.call(ST,GEM,await open_(g[0]));TS[GEM]=g[1];ch=true}catch(e){}}
  for(const [w,[v,ts]] of Object.entries(remote||{})){const k=unwire(w);if(!mine(k))continue;
  // tiến độ lộ trình không bao giờ lùi: số lớn hơn được giữ
  if(ROADK.test(k)&&(+v||0)<(+raw.get(k)||0)){if((TS[k]||0)<=ts){TS[k]=ts+1;saveTS();later()}continue}
  if((TS[k]||0)<ts){if(v===null)raw.rm.call(ST,k);else raw.set.call(ST,k,v);TS[k]=ts;ch=true}}if(ch)saveTS();return ch}
async function call(method,body){const r=await fetch(URL0+'/sync?c='+encodeURIComponent(code()),{method,keepalive:method=='POST',
  headers:body?{'content-type':'application/json'}:{},body:body?JSON.stringify(body):undefined});if(!r.ok)throw new Error(r.status);return r.json()}
const when=()=>new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
async function push(){if(!URL0||!code()||busy)return;busy=true;clearTimeout(timer);timer=0;
  try{const j=await call('POST',{data:await local()});lastPush=Date.now();const ch=await apply(j.data);raw.set.call(ST,'kidsEnSyncAt',String(Date.now()));
    st('✅ Đã đồng bộ lúc '+when()+'.');if(ch)reloadSoon()}catch(e){st('⚠️ Chưa đồng bộ được (mất mạng?). App sẽ thử lại.');later(60000)}finally{busy=false}}
function later(ms){if(!URL0||!code())return;if(timer){if(!ms||ms>5000)return;clearTimeout(timer);timer=0}const wait=ms||Math.max(15000,60000-(Date.now()-lastPush));timer=setTimeout(push,wait)}
function reloadSoon(){if(sessionStorage.getItem('kidsSyncRl')>Date.now()-30000)return;sessionStorage.setItem('kidsSyncRl',Date.now());
  const busyNow=document.querySelector('#talk:not([hidden]),#play:not([hidden]),#math:not([hidden]),#viet:not([hidden]),#rGame:not([hidden]),#farm:not([hidden])')||document.body.classList.contains('call');if(busyNow){st(state+' Có dữ liệu mới từ máy khác, sẽ cập nhật khi mở lại app.');return}
  location.reload()}
async function pull(){if(!URL0||!code())return;try{const j=await call('GET');if(await apply(j.data))reloadSoon();else st('✅ Đã đồng bộ lúc '+when()+'.');push()}catch(e){st('⚠️ Chưa kết nối được máy chủ đồng bộ.')}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden'&&timer)push();if(document.visibilityState=='visible')pull()});
window.SYNC={code,pull,push,setCode(c){c=String(c||'').toUpperCase().replace(/[^A-Z0-9-]/g,'');if(!/^[A-Z0-9-]{10,40}$/.test(c))return false;
  raw.set.call(ST,'kidsEnSyncCode',c);TS={};saveTS();sessionStorage.removeItem('kidsSyncRl');
  call('GET').then(async j=>{const had=Object.keys(j.data||{}).length;if(had){await apply(j.data);location.reload()}else{const now=Date.now();for(let i=0;i<ST.length;i++){const k=ST.key(i);if(track(k))TS[k]=now}saveTS();push()}}).catch(()=>st('⚠️ Chưa kết nối được máy chủ.'));return true}};
document.addEventListener('DOMContentLoaded',()=>{
  if(!URL0){const b=document.getElementById('syncBox');if(b)b.hidden=true;return}
  if(!code()){raw.set.call(ST,'kidsEnSyncCode',newCode());const now=Date.now();for(let i=0;i<ST.length;i++){const k=ST.key(i);if(track(k)&&!TS[k])TS[k]=now-1}saveTS()}
  const c=document.getElementById('syncCode');if(c)c.textContent=code();
  const cp=document.getElementById('syncCopy');if(cp)cp.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(code());cp.textContent='Đã chép!';setTimeout(()=>cp.textContent='Chép mã',1500)};
  const go=document.getElementById('syncJoin');if(go)go.onclick=()=>{const v=document.getElementById('syncIn').value;if(!SYNC.setCode(v))st('⚠️ Mã chưa đúng. Mã có dạng BB-XXXX-XXXX-XXXX.');else st('Đang tải dữ liệu của gia đình...')};
  const now=document.getElementById('syncNow');if(now)now.onclick=()=>{st('Đang đồng bộ...');pull()};
  st(state||'Đang đồng bộ...');pull()});
}
