// Lộ trình học theo chương (kiểu bản đồ bài học), nhiệm vụ hằng ngày có rương quà, và trò chơi nhỏ.
// Nội dung theo lớp của từng bé (GRADE), dùng lại bài của Toán, Tiếng Việt, Tiếng Anh.
{
const A=window.APP,$=i=>document.getElementById(i);
const pick=a=>a[Math.floor(Math.random()*a.length)],rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),mix=a=>[...a].sort(()=>Math.random()-.5);
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
const say=t=>window.VI?VI.say(t,{rate:.9}):Promise.resolve();
const GR=()=>GRADE.cur(),WHO=()=>GRADE.learner(),kid=()=>GRADE.name(WHO());
// node: [kind, mode, label]; kinds: m (Toán), v (Tiếng Việt), e (Tiếng Anh topic), noi (nối cặp), thieu (số còn thiếu), chest
const PZ=(id,l)=>['p',id,l]; // câu đố, truyện, đánh vần (play.js)
const M=(mode,l)=>['m',mode,l],V=(mode,l)=>['v',mode,l],C=['chest'],NOI=['noi','','Nối cặp'],TH=['thieu','','Số còn thiếu'];
// Chương mới chỉ thêm vào cuối: tiến độ lưu theo số thứ tự của bài
const PNAME={mau:'Làm theo mẫu',noi:'Nối số',magic:'Hình vuông kỳ diệu',cross:'Điền ô số',money:'Đi chợ'};
const PUZ=(col,ids)=>['Câu đố tư duy',col,[...ids.map(i=>PZ(i,PNAME[i])),C]];
const U={
 m:{
  choi:[['Đếm đến 5','#58cc02',[M('dem','Đếm số'),M('dem','Đếm số'),C,NOI,M('tinh','Thêm, bớt')]],['Thêm bớt trong 5','#1cb0f6',[M('tinh','Thêm, bớt'),M('do','Toán đố'),C,NOI,M('do','Toán đố')]],['Tập viết số','#ff9600',[M('viet','Tập viết số'),C,M('viet','Tập viết số')]],PUZ('#ce82ff',['mau','noi'])],
  la:[['Đếm đến 10','#58cc02',[M('dem','Đếm số'),NOI,C,M('dem','Đếm số')]],['Cộng trừ trong 10','#1cb0f6',[M('tinh','Cộng trừ'),TH,C,M('tinh','Cộng trừ'),NOI]],['Toán đố vui','#ff9600',[M('do','Toán đố'),TH,C,M('do','Toán đố')]],['Tập viết số','#ce82ff',[M('viet','Tập viết số'),C]],PUZ('#ff86d0',['mau','noi'])],
  l1:[['So sánh số','#58cc02',[M('dem','So sánh'),NOI,C,M('dem','So sánh')]],['Cộng trừ phạm vi 20','#1cb0f6',[M('tinh','Cộng trừ'),TH,C,M('tinh','Cộng trừ'),NOI]],['Hình học','#ff9600',[M('viet','Hình phẳng'),M('viet','Hình phẳng'),C]],['Giải toán có lời văn','#ce82ff',[M('do','Toán đố'),TH,C,M('do','Toán đố')]],PUZ('#ff86d0',['mau','noi','money','cross','magic'])],
  l2:[['Cộng trừ phạm vi 100','#58cc02',[M('tinh','Cộng trừ'),TH,C,M('tinh','Cộng trừ'),NOI]],['Phép nhân, phép chia','#1cb0f6',[M('dem','Nhân chia'),NOI,C,M('dem','Nhân chia'),TH]],['Xem giờ','#ff9600',[M('viet','Xem đồng hồ'),M('viet','Xem đồng hồ'),C]],['Hình học','#ff4b4b',[M('hinh','Hình học'),NOI,C,M('hinh','Hình học')]],['Giải toán có lời văn','#ce82ff',[M('do','Toán đố'),M('do','Toán đố'),C,NOI]],PUZ('#ff86d0',['noi','money','cross','magic'])]
 },
 v:{
  choi:[['Làm quen chữ cái','#58cc02',[V('game','Tìm chữ'),NOI,C,V('game','Tìm chữ')]],['Ghép chữ','#1cb0f6',[V('ghep','Ghép chữ'),V('game','Tìm chữ'),C,NOI]],['Tập tô chữ','#ff9600',[V('write','Tô chữ'),C]]],
  la:[['Chữ cái','#58cc02',[V('game','Tìm chữ'),NOI,C,V('game','Tìm chữ')]],['Ghép chữ có dấu','#1cb0f6',[V('ghep','Ghép chữ'),V('game','Tìm chữ'),C,V('ghep','Ghép chữ'),NOI]],['Tập viết chữ','#ff9600',[V('write','Tập viết'),C,V('write','Tập viết')]]],
  l1:[['Vần','#58cc02',[V('game','Tìm vần'),NOI,C,V('game','Tìm vần')]],['Ghép vần','#1cb0f6',[V('ghep','Ghép vần'),V('game','Tìm vần'),C,NOI]],['Viết đoạn văn','#ff9600',[V('doan','Đoạn văn'),C,V('doan','Đoạn văn')]]],
  l2:[['Chính tả','#58cc02',[V('game','Chính tả'),NOI,C,V('game','Chính tả')]],['Điền từ','#1cb0f6',[V('dien','Điền từ'),V('dien','Điền từ'),C,NOI]],['Vần khó','#ff9600',[V('ghep','Vần khó'),V('game','Chính tả'),C]],['Viết đoạn văn','#ce82ff',[V('doan','Đoạn văn'),C,V('doan','Đoạn văn')]]]
 }
};
const COLS=['#58cc02','#1cb0f6','#ff9600','#ce82ff','#ff4b4b','#2bb673','#ffc800','#ff86d0'];
function units(sub){if(sub!='e')return U[sub][GR()];
 return (window.PATH||[]).map((w,i)=>[w[0],COLS[i%COLS.length],[...w[1].slice(0,2).map(id=>['e',id,(TOPICS.find(t=>t.id==id)||{}).en||id]),C,['noi','e'+i,'Match'],...w[1].slice(2).map(id=>['e',id,(TOPICS.find(t=>t.id==id)||{}).en||id])]]).concat([['Stories and word houses','#2bb673',[PZ('story','Read a story'),PZ('phon','Word house'),C,PZ('story','Read a story'),PZ('phon','Word house'),C]]])}
const flat=sub=>units(sub).flatMap((u,ui)=>u[2].map(n=>({n,ui})));
const pkey=sub=>`kidsEnRoad_${WHO()}_${sub}_${sub=='e'?'all':GR()}`;
const prog=sub=>+(ls(pkey(sub))||0);
let sub=ls('kidsEnRoadSub')||'m';if(!['m','v','e'].includes(sub))sub='m';
/* ---------- daily quests ---------- */
const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}; // giờ của máy, không phải giờ UTC
function Q(){let q;try{q=JSON.parse(ls('kidsEnQuest')||'null')}catch(e){}if(!q||q.d!=day())q={d:day(),base:+(ls('kidsEnStars')||0),lessons:0,mins:0,got:[]};return q}
const saveQ=q=>ls('kidsEnQuest',JSON.stringify(q));
const QUESTS=[['lessons',1,'Học xong 1 bài trên lộ trình','🎁'],['stars',10,'Kiếm 10 ngôi sao','💎'],['mins',5,'Học 5 phút','🏆']];
const qval=(q,k)=>k=='stars'?Math.max(0,(+(ls('kidsEnStars')||0))-q.base-q.got.length*3):q[k];
setInterval(()=>{if(document.hidden||$('road').hidden&&$('math').hidden&&$('viet').hidden&&$('talk').hidden&&$('play').hidden)return;const q=Q();q.mins++;saveQ(q);if(!$('road').hidden)paintQ()},60000);
function paintQ(){const q=Q();$('rQuest').innerHTML=`<h3>Nhiệm vụ hôm nay</h3>`+QUESTS.map(([k,n,t,ic])=>{const v=Math.min(n,qval(q,k)),done=v>=n,got=q.got.includes(k);
 return `<div class="rq"><div class="rqt"><b>${t}</b><div class="rbar"><i style="width:${v/n*100}%"></i><span>${v}/${n}</span></div></div><button class="rchest ${got?'open':done?'ready':''}" data-q="${k}" ${done&&!got?'':'disabled'}>${got?'✅':ic}</button></div>`}).join('')+(window.PLAY?PLAY.monthHtml():'')}
$('road').addEventListener('click',e=>{const b=e.target.closest('.rchest[data-q]');if(!b)return;const q=Q();if(q.got.includes(b.dataset.q))return;q.got.push(b.dataset.q);saveQ(q);
 for(let i=0;i<3;i++)A.addStar();A.confetti();say('Mở rương! '+kid()+' được thêm ba ngôi sao!');paintQ()});
/* ---------- path ---------- */
function paint(){for(const k of ['m','v','e'])$('rs_'+k).setAttribute('aria-pressed',sub==k);paintQ();if(window.PLAY)$('rHub').innerHTML=PLAY.hubHtml();
 const us=units(sub),p=prog(sub);let i=0,html='';
 us.forEach((u,ui)=>{html+=`<div class="runit" style="--c:${u[1]}"><small>${sub=='e'?'ENGLISH · CHAPTER':GRADE.G[GR()].vi.toUpperCase()+' · CHƯƠNG'} ${ui+1}</small><b>${u[0]}</b></div><div class="rnodes">`;
  u[2].forEach(n=>{const st=i<p?'done':i==p?'cur':'rlock',x=Math.round(Math.sin(i*1.1)*70);
   const ic=n[0]=='chest'?(st=='done'?'📭':'🎁'):n[0]=='noi'?'🧩':n[0]=='thieu'?'❓':n[0]=='p'?{story:'📖',phon:'🔤',money:'💰'}[n[1]]||'🧠':n[1]=='doan'?'✍️':n[1]=='write'||(n[0]=='m'&&n[1]=='viet'&&(GR()=='choi'||GR()=='la'))?'✏️':n[0]=='e'?'💬':'⭐';
   html+=`<div class="rn" style="transform:translateX(${x}px)"><button class="rnode ${st} ${n[0]=='chest'?'chest':''}" data-i="${i}" ${st=='rlock'?'aria-disabled="true"':''}>${st=='done'&&n[0]!='chest'?'✔':ic}</button>${st=='cur'?`<span class="rstart">${sub=='e'?'START':'BẮT ĐẦU'}</span>`:''}<small>${n[0]=='chest'?(sub=='e'?'Gift':'Rương quà'):n[2]}</small></div>`;i++});
  html+='</div>'});
 $('rPath').innerHTML=html;const cur=$('rPath').querySelector('.rnode.cur');if(cur&&!$('road').hidden)setTimeout(()=>cur.scrollIntoView({block:'center',behavior:'smooth'}),200)}
function complete(i,ok,n){window.PLAY&&PLAY.point();const q=Q();q.lessons++;saveQ(q);const p=prog(sub);if(i>=p)ls(pkey(sub),String(i+1));show();
 const pct=n?ok/n:1;if(pct>=.6)A.confetti();setTimeout(()=>sub=='e'?VI.en(`Great job, ${GRADE.enName(WHO())}! You finished this one!`):say(pct>=.8?`Tuyệt vời! ${kid()} đã qua bài này!`:`${kid()} đã làm xong bài này rồi!`),400)}
$('rPath').addEventListener('click',e=>{const b=e.target.closest('.rnode');if(!b)return;const i=+b.dataset.i,f=flat(sub),p=prog(sub);
 if(i>p){A.bubble('🔒');sub=='e'?VI.en('Finish the one before first!'):say('Bé học bài trước đã nhé!');return}const n=f[i].n;
 if(n[0]=='chest'){if(i<p)return;for(let k=0;k<3;k++)A.addStar();A.confetti();sub=='e'?VI.en('A gift! You get three stars!'):say('Mở rương quà! Được thêm ba ngôi sao!');ls(pkey(sub),String(i+1));paint();return}
 if(n[0]=='m')return window.MATH.start(n[1],(ok,t)=>complete(i,ok,t));
 if(n[0]=='p')return window.PLAY.start(n[1],(ok,t)=>complete(i,ok,t));
 if(n[0]=='v')return window.VIET.start(n[1],(ok,t)=>complete(i,ok,t));
 if(n[0]=='e'){$('road').hidden=true;$('pick').hidden=false;window.ROAD_EN_CB=(ok,t)=>{window.PLAY&&PLAY.point();const p=prog('e');if(i>=p)ls(pkey('e'),String(i+1));const q=Q();q.lessons++;saveQ(q)};A.startTopic(n[1]);return}
 game(n[0],i)});
/* ---------- mini games ---------- */
function pairs(){const g=GR();
 if(sub=='m'){const r=[];while(r.length<4){let a,b;
   if(g=='choi'){const n=rnd(1,5);a='🍎'.repeat(n);b=n}else if(g=='la'){const x=rnd(1,6),y=rnd(1,10-x);a=x+' + '+y;b=x+y}
   else if(g=='l1'){const x=rnd(5,12),y=rnd(1,20-x);a=Math.random()<.5?x+' + '+y:(x+y)+' − '+y;b=a.includes('+')?x+y:x}else{const k=pick([2,5]),n=rnd(2,10);a=k+' × '+n;b=k*n}
   if(!r.some(p=>p[1]==b))r.push([a,b])}return r}
 if(sub=='v'){const D=window.VIET.data;const src=g=='choi'||g=='la'?D.LET.map(l=>[l[0].toUpperCase()+' '+l[0],l[3]]):g=='l1'?D.VAN1.map(v=>[v[2],v[3]]):D.CT.map(c=>[c[0],c[3]]);return mix(src).slice(0,4)}
 const V=window.VOCAB||{};const ids=Object.keys(V);const w=mix(ids.flatMap(id=>V[id].w)).filter((x,i,a)=>a.findIndex(y=>y[1]==x[1])==i);return w.slice(0,4).map(x=>[x[0],x[1]])}
function thieu(){const g=GR();let a,b,c,op;
 if(g=='la'||g=='choi'){a=rnd(1,5);b=rnd(1,10-a);c=a+b;op='+'}else if(g=='l1'){op=pick(['+','−']);if(op=='+'){a=rnd(2,12);b=rnd(1,8);c=a+b}else{a=rnd(8,20);b=rnd(1,a-2);c=a-b}}
 else{op=pick(['+','−','×']);if(op=='×'){a=rnd(2,10);b=pick([2,5]);c=a*b}else{a=rnd(15,60);b=rnd(8,35);c=op=='+'?a+b:a-b;if(c<0){[a,b]=[b,a];c=a-b}}}
 const s=new Set([a]);while(s.size<3){const x=a+pick(a>20?[-10,-1,1,10,2]:[-2,-1,1,2]);if(x>0)s.add(x)}
 return {q:`<span class="mq">?</span> ${op} ${b} = ${c}`,say:`Số nào cộng, trừ hoặc nhân với ${b} thì được ${c}?`,ans:a,opts:mix([...s])}}
function game(kind,i){$('rGame').hidden=false;$('rMain').hidden=true;const G=$('rGame');const t0=Date.now();const end=(ok,n)=>{const sec=Math.round((Date.now()-t0)/1000);
  G.innerHTML=`<div class="vdone"><span>${ok==n?'🏆':'🎉'}</span><p>${sub=='e'?`${GRADE.enName(WHO())} got ${ok}/${n} right! ⏱️ ${sec} sec`:`${kid()} làm đúng ${ok}/${n}! ⏱️ ${sec} giây`}</p><button class="btn blue big" id="rBackPath">${sub=='e'?'Back to the map':'Về lộ trình'}</button></div>`;
  for(let k=0;k<2;k++)A.addStar();$('rBackPath').onclick=()=>{G.hidden=true;$('rMain').hidden=false;complete(i,ok,n)}};
 if(kind=='thieu'){let k=0,ok=0;const next=()=>{if(k>=5)return end(ok,5);const q=thieu();
   G.innerHTML=`<div class="top"><h2>❓ Số còn thiếu</h2><button class="btn" id="rQuit">✕</button></div><p class="vhint">Câu ${k+1}/5: tìm số còn thiếu nhé!</p><div class="meq">${q.q}</div><div class="mopts">${q.opts.map(n=>`<button data-n="${n}">${n}</button>`).join('')}</div>`;
   $('rQuit').onclick=quit;say('Tìm số còn thiếu nhé!');
   G.querySelector('.mopts').onclick=async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;G.querySelectorAll('.mopts button').forEach(x=>x.disabled=true);
    const good=+b.dataset.n==q.ans;b.classList.add(good?'ok':'no');G.querySelector(`.mopts [data-n="${q.ans}"]`).classList.add('ok');G.querySelector('.mq').textContent=q.ans;
    if(good){ok++;A.owlDo('joy');await say(pick(['Đúng rồi!','Giỏi quá!']))}else await say('Số đúng là '+q.ans);k++;setTimeout(next,500)}};next();return}
 // nối cặp
 const P=pairs(),L=mix(P.map((p,j)=>[p[0],j])),R=mix(P.map((p,j)=>[p[1],j]));let sel=null,left=P.length,miss=0;
 G.innerHTML=`<div class="top"><h2>🧩 ${sub=='e'?'Match':'Nối cặp'}</h2><button class="btn" id="rQuit">✕</button></div><p class="vhint">${sub=='e'?'Tap a word, then tap its picture!':'Bấm một ô bên trái, rồi bấm ô hợp với nó bên phải nhé!'}</p>
  <div class="rmatch"><div>${L.map(([t,j])=>`<button data-s="l" data-j="${j}">${t}</button>`).join('')}</div><div>${R.map(([t,j])=>`<button data-s="r" data-j="${j}">${t}</button>`).join('')}</div></div>`;
 $('rQuit').onclick=quit;sub=='e'?VI.en('Match the words and the pictures!'):say('Nối các cặp hợp nhau nhé!');
 G.querySelector('.rmatch').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('ok'))return;
  if(!sel||sel.dataset.s==b.dataset.s){if(sel)sel.classList.remove('sel');sel=b;b.classList.add('sel');if(sub=='e'&&b.dataset.s=='l'&&window.VI)VI.en(b.textContent,.85,true);return}
  if(sel.dataset.j==b.dataset.j){sel.classList.remove('sel');sel.classList.add('ok');b.classList.add('ok');sel=null;A.owlDo('joy');if(--left==0)setTimeout(()=>end(P.length-Math.min(miss,P.length-1),P.length),400)}
  else{const s=sel;s.classList.remove('sel');b.classList.add('no');s.classList.add('no');miss++;setTimeout(()=>{b.classList.remove('no');s.classList.remove('no')},450);sel=null}}}
function quit(){$('rGame').hidden=true;$('rMain').hidden=false;paint()}
/* ---------- show ---------- */
function show(){window.PLAY&&PLAY.hide();for(const v of ['pick','talk','viet','math','farm'])$(v).hidden=true;$('road').hidden=false;$('rGame').hidden=true;$('rMain').hidden=false;try{window.MATH.cancel();window.VIET.cancel()}catch(e){}paint();window.scrollTo({top:0})}
for(const k of ['m','v','e'])$('rs_'+k).onclick=()=>{sub=k;ls('kidsEnRoadSub',k);paint()};
GRADE.mount($('gradeR'),{kid:true});GRADE.on(()=>{if(!$('road').hidden)paint()});
window.ROAD={show,paint};setTimeout(()=>{try{if(!window.APP.isAdult())show()}catch(e){}},50);
}
