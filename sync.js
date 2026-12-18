// Đồng bộ dữ liệu giữa các máy trong gia đình qua máy chủ Cloudflare (miễn phí).
// Mỗi gia đình có một "mã gia đình"; máy nào nhập cùng mã sẽ dùng chung sao, huy hiệu, tiến độ, cài đặt.
{
const URL0=(window.AI_PROXY||'').replace(/\/+$/,'');
const ST=window.localStorage;const raw={get:ST.getItem.bind(ST),set:Storage.prototype.setItem,rm:Storage.prototype.removeItem};
const SKIP=/^kidsEn(Gem|Key|Sync)/;
const mine=k=>typeof k=='string'&&/^kidsEn[A-Za-z]{1,30}$/.test(k)&&!SKIP.test(k);
const J=(k,d)=>{try{return JSON.parse(raw.get(k))||d}catch(e){return d}};
let TS=J('kidsEnSyncTs',{});const saveTS=()=>raw.set.call(ST,'kidsEnSyncTs',JSON.stringify(TS));
const code=()=>raw.get('kidsEnSyncCode')||'';
function newCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='BB';for(let i=0;i<12;i++){if(i%4==0)s+='-';s+=A[crypto.getRandomValues(new Uint32Array(1))[0]%A.length]}return s}
// record when each synced key changes
Storage.prototype.setItem=function(k,v){const old=raw.get(k);raw.set.call(this,k,v);if(this===ST&&mine(k)&&old!==String(v)){TS[k]=Date.now();saveTS();later()}};
Storage.prototype.removeItem=function(k){raw.rm.call(this,k);if(this===ST&&mine(k)){TS[k]=Date.now();saveTS();later()}};
function local(){const d={};for(let i=0;i<ST.length;i++){const k=ST.key(i);if(mine(k))d[k]=[raw.get(k),TS[k]||1]}for(const k in TS)if(mine(k)&&!(k in d))d[k]=[null,TS[k]];return d}
let state='',lastPush=0,timer=0,busy=false;
const st=(s)=>{state=s;const el=document.getElementById('syncInfo');if(el)el.innerHTML=s};
// apply newer server values; returns true if anything changed
function apply(remote){let ch=false;for(const [k,[v,ts]] of Object.entries(remote||{})){if(!mine(k))continue;
  if((TS[k]||0)<ts){if(v===null)raw.rm.call(ST,k);else raw.set.call(ST,k,v);TS[k]=ts;ch=true}}if(ch)saveTS();return ch}
async function call(method,body){const r=await fetch(URL0+'/sync?c='+encodeURIComponent(code()),{method,keepalive:method=='POST',
  headers:body?{'content-type':'application/json'}:{},body:body?JSON.stringify(body):undefined});if(!r.ok)throw new Error(r.status);return r.json()}
const when=()=>new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
async function push(){if(!URL0||!code()||busy)return;busy=true;clearTimeout(timer);timer=0;
  try{const j=await call('POST',{data:local()});lastPush=Date.now();const ch=apply(j.data);raw.set.call(ST,'kidsEnSyncAt',String(Date.now()));
    st('✅ Đã đồng bộ lúc '+when()+'.');if(ch)reloadSoon()}catch(e){st('⚠️ Chưa đồng bộ được (mất mạng?). App sẽ thử lại.');later(60000)}finally{busy=false}}
function later(ms){if(!URL0||!code())return;if(timer)return;const wait=ms||Math.max(15000,60000-(Date.now()-lastPush));timer=setTimeout(push,wait)}
function reloadSoon(){if(sessionStorage.getItem('kidsSyncRl')>Date.now()-30000)return;sessionStorage.setItem('kidsSyncRl',Date.now());
  const busyNow=document.querySelector('#talk:not([hidden])')||document.body.classList.contains('call');if(busyNow){st(state+' Có dữ liệu mới từ máy khác, sẽ cập nhật khi mở lại app.');return}
  location.reload()}
async function pull(){if(!URL0||!code())return;try{const j=await call('GET');if(apply(j.data))reloadSoon();else st('✅ Đã đồng bộ lúc '+when()+'.');push()}catch(e){st('⚠️ Chưa kết nối được máy chủ đồng bộ.')}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden'&&timer)push();if(document.visibilityState=='visible')pull()});
window.SYNC={code,pull,push,setCode(c){c=String(c||'').toUpperCase().replace(/[^A-Z0-9-]/g,'');if(!/^[A-Z0-9-]{10,40}$/.test(c))return false;
  raw.set.call(ST,'kidsEnSyncCode',c);TS={};saveTS();sessionStorage.removeItem('kidsSyncRl');
  call('GET').then(j=>{const had=Object.keys(j.data||{}).length;if(had){for(const k of Object.keys(j.data))TS[k]=0;apply(j.data);location.reload()}else push()}).catch(()=>st('⚠️ Chưa kết nối được máy chủ.'));return true}};
document.addEventListener('DOMContentLoaded',()=>{
  if(!URL0){const b=document.getElementById('syncBox');if(b)b.hidden=true;return}
  if(!code()){raw.set.call(ST,'kidsEnSyncCode',newCode());const now=Date.now();for(let i=0;i<ST.length;i++){const k=ST.key(i);if(mine(k)&&!TS[k])TS[k]=now-1}saveTS()}
  const c=document.getElementById('syncCode');if(c)c.textContent=code();
  const cp=document.getElementById('syncCopy');if(cp)cp.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(code());cp.textContent='Đã chép!';setTimeout(()=>cp.textContent='Chép mã',1500)};
  const go=document.getElementById('syncJoin');if(go)go.onclick=()=>{const v=document.getElementById('syncIn').value;if(!SYNC.setCode(v))st('⚠️ Mã chưa đúng. Mã có dạng BB-XXXX-XXXX-XXXX.');else st('Đang tải dữ liệu của gia đình...')};
  const now=document.getElementById('syncNow');if(now)now.onclick=()=>{st('Đang đồng bộ...');pull()};
  st(state||'Đang đồng bộ...');pull()});
}
