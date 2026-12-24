// Góc luyện tập: đọc truyện tiếng Anh (chữ sáng theo giọng đọc, bé đọc lại được chấm), đánh vần tiếng Anh theo vần,
// hội thoại hai anh em (talks.js), câu đố toán, ôn lại câu sai theo khoảng cách ngày. Điểm nhiệm vụ tháng và báo cáo cho bố mẹ cũng lưu ở đây.
// Mỗi bé một bản ghi: kidsEnPlayY / kidsEnPlayO (tên khoá chỉ có chữ cái để đồng bộ được giữa các máy).
{
const A=window.APP,$=i=>document.getElementById(i);
const pick=a=>a[Math.floor(Math.random()*a.length)],rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const mix=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=rnd(0,i);[r[i],r[j]]=[r[j],r[i]]}return r};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// 🧒 là King áo xanh, 👦 là Ethan áo đỏ: thay bằng hình vẽ trong style.css (.boy)
const pics=h=>h.replace(/🧒/g,'<i class="boy y"></i>').replace(/👦/g,'<i class="boy o"></i>');
const WHO=()=>GRADE.learner(),GR=()=>GRADE.cur(),kid=()=>GRADE.name(WHO()),little=()=>GR()=='choi'||GR()=='la';
const say=t=>VI.say(t,{rate:.9}),en=(t,r,who)=>VI.en(t,r||(little()?.75:.85),true,who);
/* ---------- lưu trữ ---------- */
const key=w=>'kidsEnPlay'+((w||WHO())=='o'?'O':'Y');
const dstr=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const day=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return dstr(d)};
function load(w){let s=null;try{s=JSON.parse(localStorage.getItem(key(w))||'null')}catch(e){}
 return Object.assign({mis:[],best:{},read:{},ph:{},act:{},mon:{m:'',n:0,got:[]},medal:[],talk:{}},s||{})}
const save=(s,w)=>{try{localStorage.setItem(key(w),JSON.stringify(s))}catch(e){}};
/* ---------- câu sai: ôn lại sau 0, 1 rồi 3 ngày; đúng cả ba lần thì xong ---------- */
const GAP=[0,1,3],MAXMIS=30;
// q: {s:'m'|'v'|'e', html, say?, en?, opts:[[giá trị, chữ hoặc hình]], ans, r: câu đọc khi đúng, l: tên ngắn cho bố mẹ}
function addMis(q){const s=load(),id=q.s+'|'+(q.say||q.en||'')+'|'+q.html;s.mis=s.mis.filter(x=>x.s+'|'+(x.say||x.en||'')+'|'+x.html!=id);
 s.mis.unshift(Object.assign({b:0,d:day()},q));s.mis=s.mis.slice(0,MAXMIS);save(s)}
const due=s=>s.mis.filter(x=>x.d<=day());
/* ---------- nhiệm vụ tháng ---------- */
const MGOAL=30,MCH=[[10,5],[20,5],[30,10]];
function month(s){const m=day().slice(0,7);if(s.mon.m!=m)s.mon={m,n:0,got:[]};return s.mon}
function point(w){const s=load(w),m=month(s);m.n++;s.act[day()]=(s.act[day()]||0)+1;
 for(const k of Object.keys(s.act).sort().slice(0,-40))delete s.act[k];save(s,w)}
function monthHtml(){const s=load(),m=month(s),v=Math.min(MGOAL,m.n);
 return `<div class="mquest"><div class="mqh"><b>🏔️ Nhiệm vụ tháng ${+m.m.slice(5)} của ${esc(kid())}</b><span>${v}/${MGOAL} bài</span></div><div class="rbar"><i style="width:${v/MGOAL*100}%"></i></div>
 <div class="mqc">${MCH.map(([n,st])=>{const got=m.got.includes(n),ok=m.n>=n;return `<button data-mq="${n}" class="${got?'open':ok?'ready':''}" ${ok&&!got?'':'disabled'}>${got?'✅':n==MGOAL?'🎖️':'🎁'}<small>${n} bài</small></button>`}).join('')}</div>${s.medal.length?`<p class="note">Huy hiệu tháng: ${s.medal.map(x=>'🎖️ '+(+x.slice(5))+'/'+x.slice(0,4)).join(' · ')}</p>`:''}</div>`}
function openMonth(n){const s=load(),m=month(s),c=MCH.find(x=>x[0]==n);if(!c||m.n<n||m.got.includes(n))return;m.got.push(n);
 if(n==MGOAL&&!s.medal.includes(m.m))s.medal.push(m.m);save(s);for(let i=0;i<c[1];i++)A.addStar();
 say(n==MGOAL?`Hoan hô! ${kid()} nhận huy hiệu tháng ${+m.m.slice(5)} và ${c[1]} ngôi sao!`:`${kid()} được thêm ${c[1]} ngôi sao!`)}
/* ---------- khung màn hình ---------- */
let CB=null,run=0,back=null,sr=null;
const P=()=>$('pBody');
function stopSr(){if(sr){const r=sr;sr=null;try{r.abort()}catch(e){}}}
function open_(title,onBack){run++;stopSr();for(const v of ['pick','talk','viet','math','farm','road'])$(v).hidden=true;$('play').hidden=false;$('pTitle').innerHTML=pics(esc(title));back=onBack||home;window.scrollTo({top:0});return run}
function home(){CB=null;run++;stopSr();VI.stop();$('play').hidden=true;window.ROAD.show()}
$('pBack').onclick=()=>{VI.stop();if(CB)home();else back()};
// kết thúc một bài: gọi về lộ trình nếu mở từ lộ trình; who: các bé được tính bài (mặc định là bé đang học)
function finish(icon,text,ok,n,again,who){const my=++run;stopSr();const s2=ok>=n?2:1;for(let i=0;i<s2;i++)A.addStar();const cb=CB;CB=null;if(!cb)(who||[WHO()]).forEach(w=>point(w));
 P().innerHTML=`<div class="vdone"><span>${icon}</span><p>${text}</p><div class="vrow">${cb?'':`<button class="btn" id="pAgain">Chơi lại</button>`}<button class="btn blue big" id="pOk">${cb?'Về lộ trình':'Xong'}</button></div></div>`;
 const go=()=>{if(my!==run)return;run++;if(cb){$('play').hidden=true;cb(ok,n)}else back()};
 $('pOk').onclick=go;if(!cb)$('pAgain').onclick=again;return my}
const PRA=['Đúng rồi!','Giỏi quá!','Chính xác!','Hoan hô!'];
function best(id,sec){const s=load(),k=id+'_'+GR(),b=s.best[k];if(!b||sec<b){s.best[k]=sec;save(s);return true}return false}
const mmss=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
/* ---------- thẻ ở trang Lộ trình ---------- */
function hubHtml(){const s=load(),n=due(s).length,R=list().filter(x=>s.read[x.id]).length;
 return `<div class="hub"><button data-h="talk" class="wide"><span>${pics('👦🧒')}</span><b>Hai anh em nói chuyện</b><small>${TALKS.length} đoạn hội thoại ở nhà, từ sáng đến tối</small></button><button data-h="story"><span>📖</span><b>Đọc truyện</b><small>${R}/${list().length} truyện</small></button>
 <button data-h="phon"><span>🔤</span><b>Đánh vần tiếng Anh</b><small>${fams().filter(f=>s.ph[f[0]]).length}/${fams().length} nhà vần</small></button>
 <button data-h="puz"><span>🧠</span><b>Câu đố toán</b><small>${games().length} trò</small></button>
 <button data-h="rev" class="${n?'hot':''}"><span>🔁</span><b>Ôn câu sai</b><small>${n?n+' câu cần ôn':'Chưa có câu nào'}</small></button></div>`}
const HUB={talk:()=>talks(),story:()=>shelf(),phon:()=>houses(),puz:()=>puzzles(),rev:()=>review()};
/* ---------- đọc truyện ---------- */
const LV=()=>little()?1:GR()=='l1'?2:3;
const list=()=>{const l=LV();return [...STORIES.filter(s=>s.lv==l),...(l>1?STORIES.filter(s=>s.lv==l-1):[])]};
function shelf(){open_('📖 Đọc truyện');const s=load();
 P().innerHTML=`<p class="vhint">${esc(kid())} chọn một truyện nhé!</p><div class="shelf">${list().map(x=>`<button data-s="${x.id}" style="background:${x.c}"><span>${pics(x.e)}</span><b>${x.t}</b><small>${x.vi}</small>${s.read[x.id]?'<em>✓ Đã đọc</em>':''}</button>`).join('')}</div>`;
 P().querySelector('.shelf').onclick=e=>{const b=e.target.closest('button');if(b)story(STORIES.find(x=>x.id==b.dataset.s))}}
const nextStory=()=>{const s=load(),L=list();return L.find(x=>!s.read[x.id])||pick(L)};
const parts=t=>t.match(/[^.,!?;:]+[.,!?;:]*/g).map(x=>x.trim());
const norm=t=>A.norm(t).replace(/'/g,'');
function story(S){open_('📖 '+S.t,shelf);let i=0,vi=true,starred={};
 // đọc từng cụm và tô sáng từ đang đọc theo thời gian của âm thanh
 async function read(my){const ws=[...P().querySelectorAll('.sw')];let k=0,c=0;const who=S.p[i][3]||'-';
  for(const part of parts(S.p[i][1])){const sp=who[Math.min(c++,who.length-1)];const n=part.split(/\s+/).length,seg=ws.slice(k,k+n);k+=n;const len=seg.map(w=>w.textContent.length+2),tot=len.reduce((a,b)=>a+b,0);
   const tm=setInterval(()=>{const p=VI.prog();let a=0,h=-1;if(p>0&&p<1)for(let j=0;j<n;j++){a+=len[j];if(p*tot<=a){h=j;break}}seg.forEach((w,j)=>w.classList.toggle('hi',j==h))},60);
   const ok=await en(part,0,sp);clearInterval(tm);seg.forEach(w=>w.classList.remove('hi'));if(ok===false||my!==run)return false}
  return true}
 function page(){const my=++run;stopSr();const [pic,t,m,who]=S.p[i];
  // lời của bé nào tô màu bé đó, tên hai bé luôn có màu
  const sp=[];parts(t).forEach((x,j)=>x.split(/\s+/).forEach(()=>sp.push((who||'-')[Math.min(j,(who||'-').length-1)])));
  P().innerHTML=`<div class="sdots">${S.p.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div><div class="spage" style="background:${S.c}"><div class="spic">${pics(pic)}</div><p class="stext">${t.split(/\s+/).map((w,j)=>`<button class="sw${nameC(w)||(sp[j]=='-'?'':' c_'+sp[j])}">${esc(w)}</button>`).join(' ')}</p><p class="svi" ${vi?'':'hidden'}>${esc(m)}</p></div>
  <p class="sres" id="sRes" aria-live="polite"></p>
  <div class="vrow"><button class="btn fun" id="sHear">🔊 Nghe</button>${SR?`<button class="btn dmic" id="sMic">🎤 ${esc(kid())} đọc</button>`:''}<button class="btn" id="sVi">${vi?'Ẩn nghĩa':'Hiện nghĩa'}</button></div>
  <div class="vrow"><button class="btn" id="sPrev" ${i?'':'disabled'}>◀ Trước</button><button class="btn blue big" id="sNext">${i<S.p.length-1?'Tiếp ▶':'Trả lời câu hỏi ▶'}</button></div>`;
  $('sHear').onclick=()=>{stopSr();read(my)};$('sVi').onclick=()=>{vi=!vi;P().querySelector('.svi').hidden=!vi;$('sVi').textContent=vi?'Ẩn nghĩa':'Hiện nghĩa'};
  $('sPrev').onclick=()=>{i--;page()};$('sNext').onclick=()=>{VI.stop();if(i<S.p.length-1){i++;page()}else ask(0,0)};
  P().querySelector('.stext').onclick=e=>{const b=e.target.closest('.sw');if(!b)return;stopSr();b.classList.add('hi');en(b.textContent.replace(/[.,!?;:]/g,''),.7).then(()=>b.classList.remove('hi'))};
  if(SR)$('sMic').onclick=()=>listen(my);read(my)}
 // bé đọc: từ nào nghe đúng thì xanh, từ chưa rõ thì vàng để bấm nghe lại
 function listen(my){hear($('sMic'),'🎤 '+kid()+' đọc',$('sRes'),my,heard=>{
   const W=[...P().querySelectorAll('.sw')];let ok=0;W.forEach(w=>{const t=norm(w.textContent),g=!t||heard.some(h=>h==t||A.near(t,h));w.classList.toggle('good',g);w.classList.toggle('miss',!g);if(g)ok++});
   const pc=Math.round(ok/W.length*100),pass=pc>=(little()?50:70);$('sRes').textContent=pass?`👏 Đọc đúng ${ok}/${W.length} từ!`:`Đọc đúng ${ok}/${W.length} từ. Bấm vào từ màu vàng để nghe lại nhé!`;
   if(pass&&!starred[i]){starred[i]=1;A.addStar()}say(pass?pick(['Đọc hay quá!','Giỏi lắm!']):'Gần đúng rồi, mình đọc lại nhé!')})}
 function ask(k,ok){const my=++run;stopSr();if(k>=S.q.length){const s=load();s.read[S.id]=day();save(s);finish(ok==S.q.length?'🏆':'📖',`${esc(kid())} đọc xong truyện và trả lời đúng ${ok}/${S.q.length} câu!`,ok,S.q.length,()=>story(S));say('Đọc xong một truyện rồi! '+kid()+' giỏi quá!');return}
  const [t,m,o]=S.q[k],ops=mix(o.map((x,j)=>[j,x]));
  P().innerHTML=`<p class="vhint">Câu hỏi ${k+1}/${S.q.length}</p><p class="mstory">${esc(t)}</p><p class="svi">${esc(m)}</p><div class="vrow"><button class="btn fun" id="sHear">🔊 Nghe câu hỏi</button></div><div class="mopts wide">${ops.map(([j,x])=>`<button data-n="${j}"><span class="mbig">${pics(x[0])}</span><small>${esc(x[1])}</small></button>`).join('')}</div>`;
  const q=()=>en(t);$('sHear').onclick=q;q();let lock=false;
  P().querySelector('.mopts').onclick=async e=>{const b=e.target.closest('button');if(!b||lock)return;lock=true;const good=b.dataset.n=='0';b.classList.add(good?'ok':'no');P().querySelector('[data-n="0"]').classList.add('ok');
   if(good){A.addStar();ok++}else addMis({s:'e',html:`<p class="note">${esc(S.t)}</p><p class="mstory">${esc(t)}</p><p class="svi">${esc(m)}</p>`,en:t,opts:o.map((x,j)=>[String(j),`<span class="mbig">${pics(x[0])}</span><small>${esc(x[1])}</small>`]),ans:'0',r:o[0][1],l:t+' → '+o[0][1]});
   await en((good?'Yes! ':'The answer is: ')+o[0][1]+'.');await wait(400);if(my===run)ask(k+1,ok)}}
 page()}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
// nghe bé nói một câu: b là nút mic, out là dòng thông báo, done nhận các từ nghe được. Bấm lần nữa để dừng.
const DIG='zero one two three four five six seven eight nine ten'.split(' ');
function hear(b,label,out,my,done){if(sr){try{sr.stop()}catch(e){}return}VI.stop();const r=new SR();sr=r;let heard=[],err='';r.lang='en-US';r.interimResults=false;r.continuous=false;r.maxAlternatives=5;
 const idle=()=>{b.classList.remove('on');b.textContent=label};b.classList.add('on');b.textContent='🔴 Đang nghe...';out.textContent='';
 r.onresult=e=>{for(const x of e.results)for(let j=0;j<x.length;j++)for(const w of norm(x[j].transcript).split(' ')){heard.push(w);if(/^(\d|10)$/.test(w))heard.push(DIG[w])}};
 r.onerror=e=>{err=e.error};
 r.onend=()=>{if(sr===r)sr=null;if(my!==run)return;idle();
  if(!heard.length){if(err=='aborted')return;out.textContent=err=='not-allowed'?'Cần cho phép dùng micro trong Cài đặt của máy nhé.':'Chưa nghe rõ, mình nói to hơn một chút nhé!';return}
  done(heard)};
 try{r.start()}catch(e){sr=null;idle()}}
/* ---------- hội thoại hai anh em ---------- */
// màu của hai bé: King xanh dương (c_y), Ethan đỏ (c_o)
const nameC=w=>/^King\b/.test(w)?' c_y':/^Ethan\b/.test(w)?' c_o':'';
const FACE={o:pics('👦'),y:pics('🧒')},named=t=>t.replace(/\{([oy])\}/g,(_,w)=>GRADE.enName(w)),role2=w=>GRADE.enName(w)+' ('+GRADE.name(w)+')'; // tên vai: King (Bơ), Ethan (Bắp)
const nowPart=()=>{const h=new Date().getHours();return TALK_PARTS.find(([,,,a,b])=>a<b?h>=a&&h<b:h>=a||h<b)[0]};
let byTopic=false;
// xếp theo buổi (buổi đang diễn ra lên đầu) hoặc theo chủ đề
function talks(){open_('👦🧒 Hai anh em nói chuyện');const s=[load('o'),load('y')],k=TALK_PARTS.findIndex(p=>p[0]==nowPart()),L=byTopic?TALK_TOPICS:[...TALK_PARTS.slice(k),...TALK_PARTS.slice(0,k)],f=byTopic?'s':'g';
 P().innerHTML=`<p class="vhint">${esc(GRADE.name('o'))} và ${esc(GRADE.name('y'))} chọn một đoạn để diễn nhé!</p><div class="vtabs" id="tkBy"><button aria-pressed="${!byTopic}">🕒 Theo buổi</button><button aria-pressed="${byTopic}">🏷️ Theo chủ đề</button></div><div id="tkList">`+L.map(([g,e,n],i)=>`<h3 class="sub">${e} ${n}${i||byTopic?'':' <em class="tnow">Bây giờ</em>'}</h3><div class="shelf">${TALKS.filter(t=>t[f]==g).map(t=>`<button data-t="${t.id}" style="background:${t.c}"><span>${t.e}</span><b>${esc(named(t.t))}</b><small>${esc(t.vi)}</small>${s.some(x=>x.talk[t.id])?'<em>✓ Đã diễn</em>':''}</button>`).join('')}</div>`).join('')+'</div>';
 $('tkBy').onclick=e=>{const b=e.target.closest('button');if(b){byTopic=b==$('tkBy').lastChild;talks()}};
 $('tkList').onclick=e=>{const b=e.target.closest('button');if(b)talk(TALKS.find(t=>t.id==b.dataset.t))}}
// đọc một câu; trả về false nếu bị câu khác cắt ngang
async function line(t,w){const r=GRADE.G[GRADE.get(w)].little?.75:.85;
 return await en(t,r,w)!==false}
// trang mở đầu: cả kịch bản kèm nghĩa, bấm câu nào nghe câu đó
function talk(T){open_(T.e+' '+named(T.t),talks);const no=esc(GRADE.name('o')),ny=esc(GRADE.name('y'));
 P().innerHTML=`<p class="vhint">${esc(T.vi)}. ${esc(T.w)}.</p>
 <div class="tgo"><button class="btn blue big" data-r="oy">${pics('👦🧒')} Hai anh em cùng diễn</button><button class="btn b_y" data-r="y">${FACE.y} ${ny} diễn, app làm ${no}</button><button class="btn b_o" data-r="o">${FACE.o} ${no} diễn, app làm ${ny}</button><button class="btn fun" data-r="">🔊 Nghe cả bài</button></div>
 <div class="tlog">${T.l.map(([w,t,v,a],i)=>`<button class="tl ${w}" data-i="${i}"><i>${FACE[w]}</i><span><small class="c_${w}">${esc(role2(w))}</small><b>${esc(named(t))}</b><small>${esc(named(v))}</small>${a?`<small class="act">🎬 ${esc(a)}</small>`:''}</span></button>`).join('')}</div>
 <div class="tkey"><b>⭐ Câu dùng thật hôm nay</b>${T.k.map(([t,v],i)=>`<button data-k="${i}">🔊 <b>${esc(t)}</b> <small>${esc(v)}</small></button>`).join('')}</div>`;
 P().querySelector('.tgo').onclick=e=>{const b=e.target.closest('button');if(b)act(T,b.dataset.r)};
 P().querySelector('.tlog').onclick=e=>{const b=e.target.closest('button');if(b){const l=T.l[b.dataset.i];line(named(l[1]),l[0])}};
 P().querySelector('.tkey').onclick=e=>{const b=e.target.closest('button');if(b)en(T.k[b.dataset.k][0])}}
let model=true; // đọc mẫu trước mỗi câu của bé
// diễn: role gồm các vai do bé nói ('oy', 'o', 'y'); vai còn lại app nói rồi tự sang câu. Chuỗi rỗng là nghe cả bài.
function act(T,role){open_(T.e+' '+named(T.t),()=>talk(T));let i=0,ok=0;const N=T.l.filter(l=>role.includes(l[0])).length;
 function end(){if(!role){talk(T);return}
  for(const w of role){const s=load(w);s.talk[T.id]=day();save(s,w)}
  const who=[...role].map(w=>GRADE.name(w)).join(' và ');
  finish('🎭',`${esc(who)} diễn xong rồi!<br><small>Hôm nay nhớ dùng thật câu này nhé:<br><b>${esc(T.k[0][0])}</b> (${esc(T.k[0][1])})</small>`,ok,N,()=>act(T,role),[...role]);say(who+' diễn hay quá!')}
 async function step(){if(i>=T.l.length){end();return}const my=++run;stopSr();const [w,t0,v,a]=T.l[i],t=named(t0),mine=role.includes(w),nm=GRADE.name(w),ch=role2(w),pv=T.l[i-1];let passed=false;
  P().innerHTML=`<div class="sdots">${T.l.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div>${pv?`<p class="tprev c_${pv[0]}">${FACE[pv[0]]} ${esc(named(pv[1]))}</p>`:''}
  <div class="spage tcard ${w}"><div class="spic">${FACE[w]}</div><p class="tname c_${w}">${esc(ch)}${mine?' nói nào!':''}</p><p class="stext">${t.split(/\s+/).map(x=>`<span class="sw${nameC(x)}">${esc(x)}</span>`).join(' ')}</p><p class="svi">${esc(named(v))}</p>${a?`<p class="act">🎬 ${esc(a)}</p>`:''}</div>
  <p class="sres" id="sRes" aria-live="polite"></p>
  ${mine?`<div class="vrow"><button class="btn fun" id="sHear">🔊 Nghe mẫu</button>${SR?`<button class="btn dmic" id="sMic">🎤 ${esc(nm)} nói</button>`:''}<button class="btn blue big" id="sNext">Tiếp ▶</button></div><label class="spd tmodel"><input type="checkbox" id="tModel" ${model?'checked':''}> Đọc mẫu trước mỗi câu</label>`:'<div class="vrow"><button class="btn" id="sNext">Tiếp ▶</button></div>'}`;
  const go=()=>{if(my!==run)return;if(mine&&!SR)ok++;VI.stop();i++;step()};$('sNext').onclick=go;
  if(!mine){if(await line(t,w)===false||my!==run)return;await wait(role?250:450);if(my===run){i++;step()}return}
  $('sHear').onclick=()=>{stopSr();line(t,w)};$('tModel').onchange=e=>{model=e.target.checked};
  if(SR)$('sMic').onclick=()=>{if(passed)return;hear($('sMic'),'🎤 '+nm+' nói',$('sRes'),my,async heard=>{let g=0,n=0;
   P().querySelectorAll('.sw').forEach(x=>{const k=norm(x.textContent);if(!k)return;const y=heard.some(h=>h==k||A.near(k,h));n++;if(y)g++;x.classList.toggle('good',y);x.classList.toggle('miss',!y)});
   if(g/n<(GRADE.G[GRADE.get(w)].little?.5:.7)){$('sRes').textContent='Gần đúng rồi! Nói lại, hoặc bấm Tiếp nhé.';return}
   passed=true;ok++;A.addStar();$('sRes').textContent='👏 '+pick(PRA);await wait(900);if(my===run){i++;step()}})};
  if(model)line(t,w)}
 step()}
/* ---------- đánh vần tiếng Anh ---------- */
const fams=()=>PHON.filter(f=>GR()=='l2'||f[1]==1);
function houses(){open_('🔤 Đánh vần tiếng Anh');const s=load();
 P().innerHTML=`<p class="vhint">Mỗi ngôi nhà là một vần. ${esc(kid())} vào nhà nào trước?</p><div class="houses">${fams().map(f=>`<button data-f="${f[0]}"><i>🏠</i><b>-${f[0]}</b><small>${f[2].map(w=>w[1]).join('')}</small>${s.ph[f[0]]?'<em>✓</em>':''}</button>`).join('')}</div>`;
 P().querySelector('.houses').onclick=e=>{const b=e.target.closest('button');if(b)house(PHON.find(f=>f[0]==b.dataset.f))}}
const nextFam=()=>{const s=load(),L=fams().sort((a,b)=>b[1]-a[1]);return L.find(f=>!s.ph[f[0]])||pick(L)};
const word=(on,r)=>`<span class="on1">${on}</span><span class="rm1">${r}</span>`;
function house(F){const my=open_('🔤 Nhà vần -'+F[0],houses),r=F[0];
 P().innerHTML=`<p class="vhint">Bấm từng từ để nghe. Các từ này đều kết thúc bằng <b class="rm1">${r}</b>.</p><div class="pwords">${F[2].map((w,i)=>`<button data-i="${i}"><span>${w[1]}</span><b>${word(w[0],r)}</b><small>${w[2]}</small></button>`).join('')}</div><div class="vrow"><button class="btn blue big" id="phGo">Chơi thôi ▶</button></div>`;
 const bs=[...P().querySelectorAll('.pwords button')];const one=async i=>{bs.forEach((b,j)=>b.classList.toggle('sel',j==i));const k=await en(F[2][i][0]+r,.7);bs[i].classList.remove('sel');return k};
 bs.forEach((b,i)=>b.onclick=()=>one(i));$('phGo').onclick=()=>{VI.stop();quiz()};
 (async()=>{for(let i=0;i<bs.length;i++){if(my!==run||await one(i)===false||my!==run)return;await wait(250)}})();
 function quiz(){const W=[...mix(F[2]),...mix(F[2])].slice(0,little()?4:5);let k=0,ok=0;
  const next=()=>{const me=++run;if(k>=W.length){const s=load();s.ph[r]=day();save(s);finish(ok==W.length?'🏆':'🎉',`${esc(kid())} đánh vần đúng ${ok}/${W.length} từ!`,ok,W.length,()=>house(F));say(`${kid()} đánh vần giỏi quá!`);return}
   const w=W[k],full=w[0]+r;let bad=false,lock=false;
   const done=async()=>{lock=true;if(!bad){ok++;A.addStar()}await en((bad?'':'Yes! ')+full+'!');await wait(400);if(me===run){k++;next()}};
   if(little()){ // nghe từ, chọn hình
    P().innerHTML=`<p class="vhint">Câu ${k+1}/${W.length}: nghe rồi chọn đúng từ nhé!</p><div class="vrow"><button class="btn fun big" id="phHear">🔊 Nghe lại</button></div><div class="mopts wide">${mix(F[2]).slice().map(x=>`<button data-n="${x[0]}"><span class="mbig">${x[1]}</span><b class="pw">${word(x[0],r)}</b></button>`).join('')}</div>`;
    P().querySelector('.mopts').onclick=e=>{const b=e.target.closest('button');if(!b||lock)return;if(b.dataset.n==w[0]){b.classList.add('ok');done()}else{bad=true;b.classList.add('no');b.disabled=true;en(b.dataset.n+r+'? Listen again. '+full+'.')}};
    $('phHear').onclick=()=>en(full,.7);en(full,.7);return}
   // nhìn hình, ghép chữ cái: Lớp 1 ghép âm đầu, Lớp 2 ghép cả từ
   const T=GR()=='l2'?full.split(''):[w[0]],pre=GR()=='l2'?'':r;
   const extra=GR()=='l2'?mix('aeioustrnl'.split('').filter(c=>!T.includes(c))).slice(0,2):mix(['b','c','d','f','h','m','p','s','t'].filter(c=>c!=w[0]&&!F[2].some(x=>x[0]==c))).slice(0,2).concat(mix(F[2].filter(x=>x[0]!=w[0])).slice(0,1).map(x=>x[0]));
   let at=0;P().innerHTML=`<p class="vhint">Câu ${k+1}/${W.length}: ghép chữ thành từ nhé!</p><div class="vres"><span class="vpic2">${w[1]}</span><small>${w[2]}</small></div><div class="pslots">${T.map(()=>'<i></i>').join('')}${pre?`<b class="rm1">${pre}</b>`:''}</div><div class="vrow"><button class="btn fun" id="phHear">🔊 Nghe từ</button></div><div class="ptiles">${mix([...T,...extra]).map(c=>`<button data-c="${c}">${c}</button>`).join('')}</div>`;
   $('phHear').onclick=()=>en(full,.7);en(full,.7);
   P().querySelector('.ptiles').onclick=e=>{const b=e.target.closest('button');if(!b||lock||b.disabled)return;
    if(b.dataset.c==T[at]){b.disabled=true;const sl=P().querySelectorAll('.pslots i')[at];sl.textContent=T[at];sl.className='in';if(++at==T.length)done()}
    else{bad=true;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),400);en(full,.6)}}};
  next()}}
/* ---------- câu đố toán ---------- */
const GAMES={mau:['🔮','Làm theo mẫu','Tìm quy luật rồi chọn hình tiếp theo'],noi:['🔗','Nối số','Nối các số cạnh nhau để được tổng cho trước'],magic:['✨','Hình vuông kỳ diệu','Hàng ngang, cột dọc, đường chéo có tổng bằng nhau'],cross:['➕','Điền ô số','Điền số để phép tính ngang và dọc đều đúng'],money:['💰','Đi chợ','Chọn tiền để trả vừa đủ']};
const games=()=>little()?['mau','noi']:GR()=='l1'?['mau','noi','magic','cross','money']:['noi','magic','cross','money'];
function puzzles(){open_('🧠 Câu đố toán');const s=load();
 P().innerHTML=`<div class="puz">${games().map(g=>`<button data-g="${g}"><span>${GAMES[g][0]}</span><b>${GAMES[g][1]}</b><small>${GAMES[g][2]}</small><em>${s.best[g+'_'+GR()]?'🏅 Nhanh nhất '+mmss(s.best[g+'_'+GR()]):'Chưa chơi'}</em></button>`).join('')}</div>`;
 P().querySelector('.puz').onclick=e=>{const b=e.target.closest('button');if(b)puzzle(b.dataset.g)}}
function puzzle(g){open_(GAMES[g][0]+' '+GAMES[g][1],puzzles);const N={mau:5,noi:5,magic:2,cross:2,money:4}[g];let k=0,ok=0;const t0=Date.now();
 say(GAMES[g][2]+' nhé!');
 const next=()=>{const my=++run;if(k>=N){const sec=Math.round((Date.now()-t0)/1000),rec=ok==N&&best(g,sec);finish(ok==N?'🏆':'🎉',`${esc(kid())} giải xong ${N} câu đố!<br>⏱️ ${mmss(sec)}${rec?' · Kỷ lục mới!':''}`,ok,N,()=>puzzle(g));say(`${kid()} giải đố giỏi quá!`);return}
  const head=`<p class="vhint">Câu đố ${k+1}/${N}</p>`;
  MAKE[g](head,async clean=>{if(clean)ok++;A.addStar();await say(pick(PRA));await wait(300);if(my===run){k++;next()}})};
 next()}
const adj=(a,b,n)=>a!=b&&Math.abs(a%n-b%n)<=1&&Math.abs(Math.floor(a/n)-Math.floor(b/n))<=1;
const LO=[2,7,6,9,5,1,4,3,8];
const LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const NOTE={1:'#cfe8d5',2:'#e6d5bd',5:'#bcd7f0',10:'#f0e0a0',20:'#a9cdea',50:'#f3b9c3'};
const MAKE={
 mau(head,done){let seq,opts,ans;
  if(GR()=='choi'||GR()=='la'&&Math.random()<.6){const S=mix(['🍎','🍌','⭐','🐸','🚗','🎈','🐱','🌸']),T=pick(GR()=='choi'?[[0,1],[0,1,1]]:[[0,1,1],[0,0,1],[0,1,2]]),L=T.length==2?5:T.length*2+rnd(0,1);
   const f=i=>S[T[i%T.length]];seq=Array.from({length:L},(_,i)=>f(i));ans=f(L);opts=mix([S[0],S[1],S[2]])}
  else{const st=GR()=='la'?1:pick([1,2,5,10]),dn=GR()!='la'&&st<5&&Math.random()<.4,a=dn?rnd(5*st,20):st>=5?st*rnd(0,2):rnd(1,GR()=='la'?5:8);seq=[0,1,2,3].map(i=>a+(dn?-1:1)*st*i);ans=seq[3]+(dn?-st:st);opts=[ans,ans+(st>1?1:2),ans-1<0?ans+3:ans-1];opts=mix([...new Set(opts)])}
  P().innerHTML=head+`<div class="pseq">${seq.map(x=>`<i>${x}</i>`).join('')}<i class="q">?</i></div><div class="mopts">${opts.map(x=>`<button data-n="${x}">${x}</button>`).join('')}</div>`;let bad=false,lock=false;
  P().querySelector('.mopts').onclick=e=>{const b=e.target.closest('button');if(!b||lock||b.disabled)return;if(b.dataset.n==String(ans)){lock=true;b.classList.add('ok');P().querySelector('.pseq .q').textContent=ans;done(!bad)}else{bad=true;b.classList.add('no');b.disabled=true;say('Chưa đúng, mình nhìn lại từ đầu nhé!')}}},
 noi(head,done){const g=GR(),n=g=='l2'?4:3,len=little()?2:g=='l1'?3:rnd(3,4),[lo,hi,max]=g=='choi'?[1,3,5]:g=='la'?[1,7,10]:g=='l1'?[1,9,20]:[5,30,100];let v,T;
  for(;;){v=Array.from({length:n*n},()=>rnd(lo,hi));const p=[rnd(0,n*n-1)];while(p.length<len){const o=v.map((_,i)=>i).filter(i=>!p.includes(i)&&adj(p[p.length-1],i,n));if(!o.length)break;p.push(pick(o))}T=p.reduce((a,i)=>a+v[i],0);if(p.length==len&&T<=max&&!v.includes(T))break}
  P().innerHTML=head+`<div class="ptarget">Tổng cần tìm: <b>${T}</b></div><p class="pnow" id="pNow">Bấm các số nằm cạnh nhau</p><div class="pgrid" style="grid-template-columns:repeat(${n},1fr)">${v.map((x,i)=>`<button data-i="${i}">${x}</button>`).join('')}</div>`;
  let p=[],bad=false,lock=false;const B=[...P().querySelectorAll('.pgrid button')];
  const paint=()=>{B.forEach((b,i)=>b.classList.toggle('sel',p.includes(i)));$('pNow').textContent=p.length?p.map(i=>v[i]).join(' + ')+' = '+p.reduce((a,i)=>a+v[i],0):'Bấm các số nằm cạnh nhau'};
  P().querySelector('.pgrid').onclick=e=>{const b=e.target.closest('button');if(!b||lock)return;const i=+b.dataset.i;
   if(p.includes(i))p=p.slice(0,p.indexOf(i));else if(!p.length||adj(p[p.length-1],i,n))p.push(i);else p=[i];paint();const s=p.reduce((a,j)=>a+v[j],0);
   if(s==T&&p.length>1){lock=true;p.forEach(j=>B[j].classList.add('ok'));done(!bad)}else if(s>T){bad=true;lock=true;p.forEach(j=>B[j].classList.add('no'));say('Lớn hơn '+T+' rồi, thử lại nhé!');setTimeout(()=>{B.forEach(x=>x.classList.remove('no'));p=[];lock=false;if(document.body.contains(B[0]))paint()},700)}}},
 magic(head,done){let m=[...LO];for(let r=rnd(0,3);r--;)m=[6,3,0,7,4,1,8,5,2].map(i=>m[i]);if(Math.random()<.5)m=[2,1,0,5,4,3,8,7,6].map(i=>m[i]);
  const add=GR()=='l2'?rnd(0,8):0;m=m.map(x=>x+add);const T=15+3*add;
  fill(head+`<div class="ptarget">Mỗi hàng, cột, đường chéo có tổng: <b>${T}</b></div>`,m.map(x=>({v:x})),3,mix([0,1,2,3,4,5,6,7,8]).slice(0,GR()=='l2'?5:3),V=>LINES.filter(l=>l.reduce((a,i)=>a+V[i],0)!=T),done)},
 cross(head,done){const r=()=>GR()=='l2'?rnd(6,24):rnd(1,5),a=r(),b=r(),c=r(),d=r(),V=[a,b,a+b,c,d,c+d,a+c,b+d,a+b+c+d],cells=[];
  for(let y=0;y<5;y++)for(let x=0;x<5;x++)cells.push(y%2==0&&x%2==0?{v:V[y/2*3+x/2]}:y%2==0?{t:x==1?'+':'='}:x%2==0?{t:y==1?'+':'='}:{t:''});
  const pos=[0,2,4,10,12,14,20,22,24];
  fill(head+'<p class="pnow">Tính theo hàng ngang và cột dọc</p>',cells,5,mix(pos).slice(0,GR()=='l2'?5:4),W=>[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8]].map(l=>l.map(i=>pos[i])).filter(l=>W[l[0]]+W[l[1]]!=W[l[2]]),done)},
 money(head,done){const us=GR()=='l2'&&Math.random()<.5,big=GR()=='l2',max=big?95:20;
  const [e,vi_,en_]=pick([['🧸','Gấu bông','teddy bear'],['⚽','Quả bóng','ball'],['📚','Quyển sách','book'],['🧢','Cái mũ','cap'],['🍉','Quả dưa hấu','watermelon'],['🎁','Hộp quà','gift box']]);
  const price=rnd(big?11:3,max),N=us?[1,5,10,20]:big?[1,2,5,10,20,50]:[1,2,5,10],lab=x=>us?'$'+x:x+'.000đ';let tray=[],bad=false,lock=false;
  P().innerHTML=head+`<div class="pshop"><span>${e}</span><div><b>${us?'A '+en_:vi_}</b><em>${lab(price)}</em></div></div><div class="ptray" id="pTray"></div><p class="pnow" id="pNow"></p><div class="pnotes">${N.map(x=>`<button data-n="${x}" style="background:${us?'#cfe3c8':NOTE[x]}">${lab(x)}</button>`).join('')}</div><div class="vrow"><button class="btn green big" id="pPay" style="width:auto">Trả tiền</button></div>`;
  const sum=()=>tray.reduce((a,b)=>a+b,0),paint=()=>{$('pTray').innerHTML=tray.map((x,i)=>`<button data-i="${i}" style="background:${us?'#cfe3c8':NOTE[x]}">${lab(x)}</button>`).join('')||'<i>Bấm tờ tiền ở dưới để bỏ vào đây. Bấm lại để lấy ra.</i>';$('pNow').textContent='Đang có: '+(sum()?lab(sum()):'0')};paint();
  if(k1())us?en(`The ${en_} is ${price} dollars.`):say(`${vi_} giá ${price} nghìn đồng. Con trả vừa đủ nhé!`);
  P().querySelector('.pnotes').onclick=x=>{const b=x.target.closest('button');if(!b||lock||tray.length>=12)return;tray.push(+b.dataset.n);tray.sort((a,b)=>b-a);paint()};
  $('pTray').onclick=x=>{const b=x.target.closest('button');if(!b||lock)return;tray.splice(+b.dataset.i,1);paint()};
  $('pPay').onclick=()=>{if(lock||!tray.length)return;const s=sum();if(s==price){lock=true;$('pTray').classList.add('ok');done(!bad)}else{bad=true;say(s<price?'Còn thiếu tiền, thêm một chút nữa nhé!':'Nhiều tiền quá rồi, bớt lại một chút nhé!')}}}
};
const k1=()=>!$('play').hidden;
// bảng có ô trống và khay số: bấm số để điền vào ô đang chọn, bấm ô đã điền để lấy số ra
function fill(top,cells,n,blank,wrong,done){const val={},src={};blank.sort((a,b)=>a-b);const tiles=mix(blank.map(i=>cells[i].v));let cur=blank[0],bad=false,lock=false,err=[];
 P().innerHTML=top+`<div class="pgrid ${n==5?'cross':''}" id="fG" style="grid-template-columns:repeat(${n},1fr)"></div><div class="ptiles" id="fT"></div><div class="vrow"><button class="btn" id="fHint">💡 Gợi ý</button></div>`;
 const paint=()=>{$('fG').innerHTML=cells.map((c,i)=>c.t!==undefined?`<i>${c.t}</i>`:blank.includes(i)?`<button data-i="${i}" class="bl${i==cur&&!lock?' sel':''}${err.includes(i)?' no':''}${lock?' ok':''}">${val[i]===undefined?'':val[i]}</button>`:`<b class="${err.includes(i)?'no':''}${lock?' ok':''}">${c.v}</b>`).join('');
  $('fT').innerHTML=tiles.map((t,j)=>`<button data-j="${j}" ${Object.values(src).includes(j)?'disabled':''}>${t}</button>`).join('')};
 const take=i=>{delete val[i];delete src[i]},put=(i,j)=>{val[i]=tiles[j];src[i]=j;err=[];cur=blank.find(x=>val[x]===undefined);if(cur===undefined)check()};
 const check=()=>{const W=cells.map((c,i)=>val[i]!==undefined?val[i]:c.v),L=wrong(W);if(!L.length){lock=true;paint();done(!bad);return}bad=true;err=[...new Set([].concat(...L))];say('Chưa đúng rồi. Bấm vào ô để lấy số ra và thử lại nhé!')};
 $('fG').onclick=e=>{const b=e.target.closest('button');if(!b||lock)return;const i=+b.dataset.i;if(val[i]!==undefined){take(i);err=[]}cur=i;paint()};
 $('fT').onclick=e=>{const b=e.target.closest('button');if(!b||lock||b.disabled||cur===undefined)return;put(cur,+b.dataset.j);paint()};
 $('fHint').onclick=()=>{if(lock)return;bad=true;const i=blank.find(x=>val[x]!==cells[x].v);if(i===undefined)return;if(val[i]!==undefined)take(i);
  let j=tiles.findIndex((t,q)=>t==cells[i].v&&!Object.values(src).includes(q));if(j<0){const o=blank.find(x=>x!=i&&val[x]===cells[i].v&&val[x]!==cells[x].v);if(o===undefined)return;j=src[o];take(o)}put(i,j);paint()};
 paint()}
/* ---------- ôn câu sai ---------- */
function review(){open_('🔁 Ôn câu sai');const L=mix(due(load())).slice(0,8);let k=0,ok=0;
 if(!L.length){const n=load().mis.length;P().innerHTML=`<div class="vdone"><span>🌟</span><p>${n?'Hôm nay ôn xong rồi! Mai mình ôn tiếp nhé.':'Chưa có câu nào cần ôn.'}</p><p class="note">Câu nào ${esc(kid())} làm sai trong Toán, Tiếng Việt, truyện sẽ tự vào đây. App hỏi lại sau 1 ngày và 3 ngày cho nhớ lâu.</p></div>`;say(n?'Hôm nay ôn xong rồi!':'Chưa có câu nào cần ôn cả!');return}
 const next=()=>{const my=++run;if(k>=L.length){finish(ok==L.length?'🏆':'💪',`${esc(kid())} nhớ đúng ${ok}/${L.length} câu!`,ok,L.length,review);say(`${kid()} ôn bài chăm quá!`);return}
  const q=L[k],lang=q.s=='m'?window.MATH.lang():q.s=='e'?'en':'vi';
  P().innerHTML=`<p class="vhint">Câu ${k+1}/${L.length} · ${{m:'Toán',v:'Tiếng Việt',e:'Tiếng Anh'}[q.s]}</p>${q.html}<div class="vrow"><button class="btn fun" id="rvH">🔊 Nghe lại</button></div><div class="mopts wide">${mix(q.opts).map(o=>`<button data-n="${esc(o[0])}">${o[1]}</button>`).join('')}</div>`;
  const read=()=>q.s=='m'?window.MATH.both(q.say,q.en):lang=='en'?en(q.en):say(q.say);$('rvH').onclick=read;read();let lock=false;
  P().querySelector('.mopts').onclick=async e=>{const b=e.target.closest('button');if(!b||lock)return;lock=true;const good=b.dataset.n===String(q.ans);b.classList.add(good?'ok':'no');P().querySelectorAll('.mopts button').forEach(x=>{if(x.dataset.n===String(q.ans))x.classList.add('ok')});
   const s=load(),x=s.mis.find(m=>m.s==q.s&&m.html==q.html&&m.say==q.say&&m.en==q.en);if(x){if(good){x.b++;if(x.b>=GAP.length)s.mis.splice(s.mis.indexOf(x),1);else x.d=day(GAP[x.b])}else{x.b=0;x.d=day()}save(s)}
   if(good){ok++;A.addStar()}
   if(lang=='en')await en((good?'Yes! ':'The answer is ')+(q.re||q.r)+'.');else await say((good?pick(PRA):'Chưa đúng rồi. Đáp án là')+' '+q.r+'.');await wait(400);if(my===run){k++;next()}}};
 next()}
/* ---------- báo cáo cho bố mẹ ---------- */
function report(){const el=$('playRep');if(!el)return;const NM={m:'Toán',v:'Tiếng Việt',e:'Tiếng Anh'};
 el.innerHTML='<h4>📊 Tuần này của các bé</h4>'+['y','o'].map(w=>{const s=load(w);let n=0;for(let i=0;i<7;i++)n+=s.act[day(-i)]||0;const c={};s.mis.forEach(m=>c[m.s]=(c[m.s]||0)+1);
  return `<p><b class="c_${w}">${esc(GRADE.name(w))}</b>: ${n} bài trong 7 ngày · ${Object.keys(s.read).length} truyện đã đọc · ${Object.keys(s.talk).length} hội thoại · ${Object.keys(s.ph).length} nhà vần</p>`+(s.mis.length?`<details><summary>Cần giúp thêm: ${Object.keys(c).map(k=>NM[k]+' '+c[k]+' câu').join(', ')}</summary><ul>${s.mis.slice(0,10).map(m=>`<li>${esc(m.l||m.r)}</li>`).join('')}</ul></details>`:'<p class="note">Chưa có câu nào cần ôn.</p>')}).join('')}
$('parentBox').addEventListener('toggle',e=>{if(e.target===$('parentBox'))report()});
document.addEventListener('click',e=>{const h=e.target.closest('.hub button');if(h)HUB[h.dataset.h]();const m=e.target.closest('[data-mq]');if(m&&!m.disabled){openMonth(+m.dataset.mq);window.ROAD.paint()}});
$('storyBtn').onclick=()=>shelf();$('talkBtn').onclick=()=>talks();
// mở một bài từ lộ trình; cb(số đúng, tổng) khi xong
const START={story:()=>story(nextStory()),phon:()=>house(nextFam())};
window.PLAY={start(id,cb){CB=null;(START[id]||(()=>puzzle(id)))();CB=cb},hide(){if($('play').hidden)return;CB=null;run++;stopSr();$('play').hidden=true},addMis,point,hubHtml,monthHtml};
}
