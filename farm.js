// Nông trại từ vựng: mỗi hạt giống là một từ tiếng Anh. Gieo hạt (học từ), tưới cây (đố từ, cách quãng thời gian),
// thu hoạch (bé nói to từ đó), được xu để mua con vật và thêm ô đất. Mỗi bé có nông trại riêng (kidsEnFarm_y / _o).
{
const A=window.APP,$=i=>document.getElementById(i);
const mix=a=>[...a].sort(()=>Math.random()-.5),pick=a=>a[Math.floor(Math.random()*a.length)];
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
const en=(t,r)=>window.VI?VI.en(t,r||.8):Promise.resolve();
const vi=t=>window.VI?VI.say(t,{rate:.95}):Promise.resolve();
const WHO=()=>GRADE.learner(),GR=()=>GRADE.cur(),kid=()=>GRADE.name(WHO()),big=()=>GR()=='l2';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// time to wait before the next step: after planting, after 1st water, after 2nd water (spaced practice)
const WAIT=[20e3,3*60e3,10*60e3],MAXP=12,PLOT_PRICE=15;
const SHOP=[['🐔','chicken','Cluck cluck!',8],['🐰','rabbit','Hop hop!',10],['🦆','duck','Quack quack!',10],['🐶','dog','Woof woof!',12],['🐱','cat','Meow!',12],
 ['🐷','pig','Oink oink!',15],['🐑','sheep','Baa baa!',15],['🐐','goat','Maa maa!',15],['🐄','cow','Moo!',20],['🐴','horse','Neigh!',25],['🌻','sunflower','So pretty!',5],['🌳','tree','So tall!',6]];
/* ---------- words ---------- */
function pool(){const seen={},out=[];const ids=[];(window.PATH||[]).forEach(w=>w[1].forEach(id=>ids.push(id)));
 Object.keys(window.VOCAB||{}).forEach(id=>{if(ids.indexOf(id)<0)ids.push(id)});
 ids.forEach(id=>{const V=VOCAB[id];if(!V)return;V.w.forEach(w=>{const k=w[0].toLowerCase();if(seen[k]||seen[w[1]])return;seen[k]=seen[w[1]]=1;out.push(w)})});
 return big()?out:out.filter(w=>w[0].indexOf(' ')<0&&w[0].length<=9)}
/* ---------- state ---------- */
const key=()=>'kidsEnFarm_'+WHO();
function load(){let s=null;try{s=JSON.parse(ls(key())||'null')}catch(e){}
 if(!s||!s.p)s={c:0,n:6,p:[],b:{},a:[]};while(s.p.length<s.n)s.p.push(null);return s}
let F=load();const save=()=>ls(key(),JSON.stringify(F));
const left=p=>Math.max(0,p.t-Date.now());
const mmss=ms=>{const s=Math.ceil(ms/1000);return s>=60?Math.ceil(s/60)+' phút':s+' giây'};
/* ---------- view ---------- */
function show(){for(const v of ['pick','talk','viet','math','road','play'])$(v).hidden=true;$('farm').hidden=false;F=load();paint();window.scrollTo({top:0});
 A.bubble('Welcome to the farm!');setTimeout(()=>vi(`Chào mừng ${kid()} đến nông trại! Bấm vào ô đất để gieo hạt nhé.`),200)}
function hide(){$('farm').hidden=true;closeM();$('pick').hidden=false}
function plotHtml(p,i){if(!p)return `<button class="fplot empty" data-i="${i}"><span class="fsoil">＋</span><small>Gieo hạt</small></button>`;
 const ms=left(p),ripe=p.s>=3&&!ms,ico=p.s==1?'🌱':p.s==2?'🌿':ripe?p.em:'🪴';
 const tag=ripe?'<i class="ftag gold">✨ Thu hoạch</i>':ms?`<i class="ftag">⏳ ${mmss(ms)}</i>`:'<i class="ftag blue">💧 Tưới cây</i>';
 return `<button class="fplot s${p.s}${ripe?' ripe':''}${ms?' wait':''}" data-i="${i}"><span class="fico">${ico}</span>${p.s==3&&!ripe?`<span class="fpeek">${p.em}</span>`:''}<small>${esc(p.e)}</small>${tag}</button>`}
function paint(){if($('farm').hidden)return;const nb=Object.keys(F.b).length;
 $('fCoins').textContent=F.c;$('fBarnN').textContent=nb;
 $('fPlots').innerHTML=F.p.map(plotHtml).join('')+(F.n<MAXP?`<button class="fplot buy" id="fBuyPlot"><span class="fsoil">🧱</span><small>Thêm ô đất</small><i class="ftag">🪙 ${PLOT_PRICE}</i></button>`:'');
 $('fZoo').innerHTML=F.a.length?F.a.map((e,i)=>`<button class="fani" data-a="${i}" style="animation-delay:${(i%5)*.4}s">${e}</button>`).join(''):'<p class="note">Thu hoạch để có xu 🪙, rồi vào Cửa hàng mua con vật cho nông trại nhé!</p>'}
setInterval(paint,5000);
/* ---------- modal ---------- */
function openM(html){const m=$('fModal');m.innerHTML=`<div class="fcard"><button class="fx" id="fX" aria-label="Đóng">✕</button>${html}</div>`;m.hidden=false;$('fX').onclick=closeM}
function closeM(){const m=$('fModal');if(m){m.hidden=true;m.innerHTML=''}try{if(sr)sr.abort()}catch(e){}}
/* ---------- plant ---------- */
function seeds(){const P=pool(),planted={};F.p.forEach(p=>{if(p)planted[p.e]=1});
 let s=P.filter(w=>!F.b[w[0]]&&!planted[w[0]]).slice(0,big()?6:4);
 if(s.length<3)s=s.concat(mix(P.filter(w=>!planted[w[0]]&&s.indexOf(w)<0)).slice(0,4-s.length));return s}
function plantPick(i){const S=seeds();
 openM(`<h3>🌰 Túi hạt giống</h3><p class="note">Chọn một hạt để gieo. Mỗi hạt là một từ mới!</p><div class="fseeds">${S.map((w,k)=>`<button data-k="${k}"><span>${w[1]}</span><b>${esc(w[0])}</b><small>${esc(w[2])}</small></button>`).join('')}</div>`);
 vi('Bé chọn hạt giống nào?');
 $('fModal').querySelector('.fseeds').onclick=e=>{const b=e.target.closest('button');if(!b)return;learn(i,S[+b.dataset.k])}}
async function learn(i,w){openM(`<h3>Gieo hạt: từ mới</h3><div class="fbig">${w[1]}</div><p class="fword">${esc(w[0])}</p><p class="note">${esc(w[2])}</p>
 <div class="frow"><button class="btn" id="fHear">🔊 Nghe</button><button class="btn" id="fSlow">🐢 Chậm</button></div>
 <div class="frow"><button class="btn green big" id="fPlant">🌱 Gieo hạt</button></div><p class="note" id="fMsg">Bé nghe rồi nói theo nhé!</p>`);
 $('fHear').onclick=()=>en(w[0]);$('fSlow').onclick=()=>en(w[0],.5);
 $('fPlant').onclick=()=>{F.p[i]={e:w[0],em:w[1],v:w[2],s:1,t:Date.now()+WAIT[0]};save();closeM();paint();A.owlDo&&A.owlDo('joy');
  en('Good job!').then(k=>k!==false&&vi('Hạt đã nảy mầm! Lát nữa quay lại tưới cây nhé.'))};
 if(await en(w[0])===false||await vi(w[2])===false)return;await en(w[0])}
/* ---------- water: a quick quiz ---------- */
function water(i){const p=F.p[i],P=pool().filter(w=>w[0]!=p.e&&w[1]!=p.em),me=[p.e,p.em,p.v];
 const n=big()?4:3,opts=mix([me].concat(mix(P).slice(0,n-1)));
 const kinds=GR()=='choi'||GR()=='la'?['pic']:GR()=='l1'?['pic','pic','word']:['pic','word','vi'],kind=pick(kinds);
 const lab=kind=='pic'?'Nghe rồi chọn đúng hình':kind=='word'?'Hình này là từ nào?':'Nghe rồi chọn nghĩa đúng';
 openM(`<h3>💧 Tưới cây</h3><p class="note">${lab}</p>${kind=='word'?`<div class="fbig">${p.em}</div>`:`<button class="btn blue big" id="fHear">🔊 Nghe lại</button>`}
  <div class="fopts ${kind}">${opts.map((o,k)=>`<button data-k="${k}">${kind=='pic'?o[1]:esc(kind=='word'?o[0]:o[2])}</button>`).join('')}</div>`);
 if(kind!='word'){$('fHear').onclick=()=>en(p.e);en(p.e)}else vi('Hình này tiếng Anh là gì?');
 let done=false;
 $('fModal').querySelector('.fopts').onclick=async e=>{const b=e.target.closest('button');if(!b||done)return;const o=opts[+b.dataset.k];
  if(o[0]==p.e){done=true;b.classList.add('ok');p.s++;p.t=Date.now()+WAIT[p.s-1];save();A.addStar();
   await en(p.e+'! Yes!');closeM();paint();vi(p.s>=3?'Cây sắp chín rồi! Chờ một lát rồi thu hoạch nhé.':'Cây lớn thêm rồi!')}
  else{b.classList.add('no');b.disabled=true;await vi('Chưa đúng, nghe lại nhé.');await en(p.e)}}}
/* ---------- harvest: say the word ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let sr=null;
const norm=t=>String(t).toLowerCase().replace(/[^a-z ]/g,' ').replace(/\s+/g,' ').trim();
function dist(a,b){const d=[];for(let i=0;i<=a.length;i++){d[i]=[i];for(let j=1;j<=b.length;j++)d[i][j]=i?Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]==b[j-1]?0:1)):j}return d[a.length][b.length]}
function heardOk(alts,w){const t=norm(w),last=t.split(' ').pop();
 return alts.some(a=>{a=norm(a);if((' '+a+' ').indexOf(' '+t+' ')>=0)return true;return a.split(' ').some(x=>x==last||(last.length>=4&&dist(x,last)<=1))})}
function harvest(i){const p=F.p[i];let tries=0;
 openM(`<h3>✨ Thu hoạch</h3><div class="fbig">${p.em}</div><p class="fword">${esc(p.e)}</p><p class="note">${SR?'Bấm micro rồi nói to từ này để thu hoạch!':'Bé nói to từ này rồi bấm Thu hoạch nhé!'}</p>
  <div class="frow"><button class="btn" id="fHear">🔊 Nghe</button>${SR?'<button class="mic fmic" id="fMic" aria-label="Bấm để nói">🎤</button>':''}</div>
  <p class="note" id="fMsg"></p><div class="frow"><button class="btn green big" id="fGet" ${SR?'hidden':''}>🧺 Thu hoạch</button></div>`);
 $('fHear').onclick=()=>en(p.e);$('fGet').onclick=()=>reap(i);
 if(SR)$('fMic').onclick=()=>{try{window.VI&&VI.stop()}catch(e){}
  sr=new SR();sr.lang='en-US';sr.interimResults=false;sr.continuous=false;sr.maxAlternatives=5;
  const mic=$('fMic');mic.classList.add('on');$('fMsg').textContent='Đang nghe... nói đi con!';let got=false;
  sr.onresult=e=>{got=true;const r=e.results[0],alts=[];for(let k=0;k<r.length;k++)alts.push(r[k].transcript);
   if(heardOk(alts,p.e)){$('fMsg').textContent='Bé nói: '+alts[0];reap(i)}
   else{tries++;$('fMsg').textContent='Bé nói: '+alts[0]+'. Thử lại nhé!';if(tries>=2)$('fGet').hidden=false;en(p.e)}};
  sr.onerror=e=>{$('fMsg').textContent=e.error=='not-allowed'?'Micro chưa được cho phép. Bé nói to rồi bấm Thu hoạch nhé.':'Chưa nghe rõ, bấm micro và nói to hơn nhé!';if(e.error=='not-allowed'||++tries>=2)$('fGet').hidden=false};
  sr.onend=()=>{const m=$('fMic');if(m)m.classList.remove('on')};
  try{sr.start()}catch(e){$('fGet').hidden=false}};
 vi('Cây chín rồi! Bé nói to nhé:').then(k=>k!==false&&en(p.e))}
async function reap(i){const p=F.p[i];if(!p)return;try{if(sr)sr.abort()}catch(e){}
 const b=F.b[p.e]||[p.em,p.v,0];b[2]++;F.b[p.e]=b;F.c+=5;F.p[i]=null;save();A.addStar();A.confetti();closeM();paint();
 if(await en(`Great! You picked ${p.e}!`)!==false)vi(`${kid()} được 5 xu! Từ này đã vào nhà kho.`)}
/* ---------- barn, shop, animals ---------- */
function barn(){const ks=Object.keys(F.b);
 openM(`<h3>🏠 Nhà kho từ vựng</h3><p class="note">${ks.length?`${kid()} đã thu hoạch ${ks.length} từ. Bấm để nghe lại.`:'Chưa có gì trong kho. Gieo hạt và thu hoạch nhé!'}</p>
  <div class="fbarn">${ks.map(k=>`<button data-w="${esc(k)}"><span>${F.b[k][0]}</span><b>${esc(k)}</b><small>${esc(F.b[k][1])}${F.b[k][2]>1?' · ×'+F.b[k][2]:''}</small></button>`).join('')}</div>`);
 $('fModal').querySelector('.fbarn').onclick=e=>{const b=e.target.closest('button');if(b)en(b.dataset.w)}}
function shop(){openM(`<h3>🛒 Cửa hàng</h3><p class="note">Bé có <b>🪙 ${F.c}</b> xu. Bấm vào hình để nghe tên, bấm Mua để đưa về nông trại.</p>
  <div class="fshop">${SHOP.map((s,k)=>`<div><button class="fsi" data-h="${k}">${s[0]}</button><b>${s[1]}</b><button class="mini" data-k="${k}" ${F.c<s[3]?'disabled':''}>🪙 ${s[3]}</button></div>`).join('')}</div>`);
 $('fModal').querySelector('.fshop').onclick=async e=>{const h=e.target.closest('[data-h]');if(h){en(SHOP[+h.dataset.h][1]);return}
  const b=e.target.closest('[data-k]');if(!b)return;const s=SHOP[+b.dataset.k];if(F.c<s[3])return;F.c-=s[3];F.a.push(s[0]);save();paint();A.confetti();closeM();
  await en(`A ${s[1]}! ${s[2]}`)}}
$('farm').addEventListener('click',e=>{const t=e.target;
 if(t.closest('#fBack'))return hide();
 if(t.closest('#fBuyPlot')){if(F.c<PLOT_PRICE){vi(`Cần ${PLOT_PRICE} xu để thêm ô đất. Thu hoạch thêm nhé!`);return}F.c-=PLOT_PRICE;F.n++;F.p.push(null);save();paint();en('New field!');return}
 if(t.closest('#fShop'))return shop();if(t.closest('#fBarn'))return barn();
 if(t.closest('#fHelp'))return vi('Bấm ô đất để gieo hạt từ mới. Khi cây có giọt nước, bấm để tưới bằng cách trả lời câu đố. Tưới hai lần, chờ cây chín rồi nói to từ đó để thu hoạch, được xu mua con vật.');
 const a=t.closest('.fani');if(a){const s=SHOP.find(x=>x[0]==a.textContent);if(s){a.classList.remove('hop');void a.offsetWidth;a.classList.add('hop');en(`${s[1]}. ${s[2]}`)}return}
 const b=t.closest('.fplot[data-i]');if(!b)return;const i=+b.dataset.i,p=F.p[i];
 if(!p)return plantPick(i);const ms=left(p);
 if(ms){en(p.e).then(k=>k!==false&&vi(`Cây đang lớn, chờ ${mmss(ms)} nữa nhé.`));return}
 if(p.s>=3)harvest(i);else water(i)});
$('farmBtn').onclick=show;
new MutationObserver(()=>{if($('farm').hidden)closeM()}).observe($('farm'),{attributes:true,attributeFilter:['hidden']});
GRADE.mount($('gradeF'),{kid:true});GRADE.on(()=>{F=load();paint()});
window.FARM={show,hide};
}
