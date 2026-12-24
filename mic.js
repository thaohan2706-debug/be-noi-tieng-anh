// Micro dùng chung: thay cho SpeechRecognition của trình duyệt, cùng cách dùng (onstart, onresult, onerror, onend).
// iPhone/iPad hay gặp: không bao giờ gửi kết quả cuối, không báo kết thúc, hoặc micro bật mà không nhận gì
// (https://bugs.webkit.org/show_bug.cgi?id=321436). Lớp này luôn kết thúc và luôn trả lại những gì đã nghe được.
{
const N=window.SpeechRecognition||window.webkitSpeechRecognition;
const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1);
const QUIET=2000,DEAD=ios?9000:12000;
const LOG=[];let onLog=null;
const log=t=>{LOG.push(new Date().toTimeString().slice(0,8)+' '+t);if(LOG.length>30)LOG.shift();onLog&&onLog()};
let fails=0;
// iOS 27: đọc một tiếng ngắn bằng giọng của máy rồi mới bật micro thì micro nghe lại được; chỉ làm khi lần trước không nghe thấy gì
function cue(go){let done=false;const f=()=>{if(!done){done=true;clearTimeout(t);go()}},t=setTimeout(f,1800);
 try{const u=new SpeechSynthesisUtterance('Go!');u.lang='en-US';u.onend=u.onerror=f;speechSynthesis.speak(u)}catch(e){f()}}
class Mic{
 constructor(){this.lang='en-US';this.interimResults=false;this.continuous=false;this.maxAlternatives=1;this.run=null}
 start(){if(this.run)throw new Error('InvalidStateError');
  const s=this,me=this.run={};let r=null,last=null,isFinal=false,over=false,err='',quiet=0,dead=0,force=0;
  const fire=(k,e)=>{try{s[k]&&s[k](e)}catch(x){setTimeout(()=>{throw x})}};
  const end=why=>{if(over)return;over=true;[quiet,dead,force].forEach(clearTimeout);s.run=null;
   if(r){r.onstart=r.onresult=r.onerror=r.onend=null;if(why!='end')try{r.abort()}catch(e){}}
   log('kết thúc ('+why+')'+(last?'':', không nghe được chữ nào'));
   if(me.cut){fire('onerror',{error:'aborted'});fire('onend',{});return}
   if(last){fails=0;if(!isFinal)fire('onresult',{results:[Object.assign([...last],{isFinal:true})]})}
   else{if(err!='not-allowed')fails++;fire('onerror',{error:err||'no-speech'})}
   fire('onend',{})};
  const stop=ms=>{try{r&&r.stop()}catch(e){}clearTimeout(force);force=setTimeout(()=>end('dừng'),ms)};
  me.stop=()=>r?stop(last?700:1200):end('dừng');
  me.abort=()=>{me.cut=true;setTimeout(()=>end('huỷ'),0)};
  const go=()=>{if(over||me.cut)return;
   try{r=new N();r.lang=s.lang;r.continuous=false;r.interimResults=true;r.maxAlternatives=s.maxAlternatives;
    r.onstart=()=>{log('micro đã bật');clearTimeout(dead);dead=setTimeout(()=>end('chờ quá lâu'),DEAD)};
    r.onresult=e=>{const L=[...e.results].map(x=>Object.assign([...x],{isFinal:x.isFinal}));
     // iOS có lúc gửi thêm một kết quả rỗng ở cuối: giữ câu đã nghe được
     const txt=L.map(x=>x[0]?x[0].transcript.trim():'').filter(Boolean).join(' ');if(!txt)return;
     isFinal=L.every(x=>x.isFinal);last=L.length==1?L[0]:[{transcript:txt}];log('nghe: '+txt+(isFinal?' ✓':''));
     clearTimeout(dead);clearTimeout(quiet);quiet=setTimeout(()=>stop(700),isFinal?600:QUIET);
     if(s.interimResults||isFinal)fire('onresult',{results:L})};
    r.onerror=e=>{err=e.error||'lỗi';log('lỗi: '+err+(e.message?' ('+e.message+')':''));clearTimeout(force);force=setTimeout(()=>end('lỗi'),400)};
    r.onend=()=>end('end');
    // hộp hỏi cho phép micro có thể đang mở, nên lần đầu chờ lâu hơn
    dead=setTimeout(()=>end('micro không bật'),20000);r.start()}
   catch(e){err='start';log('không bật được: '+(e&&e.name));setTimeout(()=>end('lỗi'),0)}};
  log('bấm micro');setTimeout(()=>{if(!over)fire('onstart',{})},0);
  if(ios&&fails&&window.speechSynthesis)cue(go);else go()}
 stop(){if(this.run)this.run.stop()}
 abort(){if(this.run)this.run.abort()}
}
// thu âm rồi nghe lại, dùng khi máy không nhận được giọng nói
const canRec=()=>!!(window.MediaRecorder&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);
async function record(max){const st=await navigator.mediaDevices.getUserMedia({audio:true});
 const free=()=>st.getTracks().forEach(t=>t.stop());let m;
 try{m=new MediaRecorder(st)}catch(e){free();throw e}
 const parts=[];m.ondataavailable=e=>{if(e.data&&e.data.size)parts.push(e.data)};
 const done=new Promise(r=>{m.onstop=m.onerror=()=>{free();r(parts.length?new Blob(parts,{type:m.mimeType||'audio/mp4'}):null)}});
 const stop=()=>{if(m.state!='inactive')m.stop()};m.start();setTimeout(stop,max||8000);log('thu âm');return{stop,done}}
window.MIC={SR:N?Mic:undefined,record,canRec,weak:()=>fails>=2};
/* ⚙️ Kiểm tra micro */
document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('micDiag'),out=document.getElementById('micDiagOut');if(!b)return;
 b.onclick=()=>{const v=(navigator.userAgent.match(/OS (\d+)_(\d+)/)||[]).slice(1).join('.');
  const alone=navigator.standalone||matchMedia('(display-mode: standalone)').matches;LOG.length=0;let res='đang nghe, bạn nói "Hello" nhé...';
  const show=()=>{out.innerHTML=['App v'+(window.APP_VER||'?')+(v?' · iOS '+v:'')+' · mở từ '+(alone?'Màn hình chính':'trình duyệt'),
   'Nhận giọng nói: '+(N?'có':'không có')+' · Thu âm: '+(canRec()?'có':'không có'),'Kết quả: '+res,...LOG].map(x=>'<div>'+x.replace(/[<>&]/g,'')+'</div>').join('')};
  if(!N){res='máy này không nhận giọng nói';show();return}
  onLog=show;window.VI&&VI.stop();const r=new Mic();let ok='';
  r.onresult=e=>{ok=e.results[0][0].transcript};r.onerror=e=>{res='chưa được ('+e.error+')'};
  r.onend=()=>{if(ok)res='✅ nghe được "'+ok+'"';show();onLog=null};r.start();show()}});
}
