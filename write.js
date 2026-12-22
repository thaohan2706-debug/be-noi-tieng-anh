// Tập viết: chữ mẫu bằng chấm, mũi tên chỉ chiều viết, bé tô bằng ngón tay
{
const A=window.APP;
const AC='M76 80 C 70 68 40 66 30 78 C 18 92 24 120 48 120 C 66 120 76 104 76 90';
const OC='M50 68 C 30 68 22 82 22 95 C 22 110 32 121 50 121 C 68 121 78 110 78 95 C 78 82 70 68 50 68';
const EC='M24 94 L76 94 C 76 72 58 68 50 68 C 32 68 24 84 24 95 C 24 116 40 121 52 121 C 64 121 72 116 76 110';
const UC=['M26 70 L26 100 C 26 126 72 126 74 98','M74 70 L74 120'];
const BREVE='M36 50 C 42 62 58 62 64 50',CIRC='M34 60 L50 44 L66 60',HORN='M78 72 C 90 68 92 58 84 52';
const LETTERS=[
 ['a','a',[AC,'M76 70 L76 120']],['ă','á',[AC,'M76 70 L76 120',BREVE]],['â','ớ',[AC,'M76 70 L76 120',CIRC]],
 ['b','bờ',['M28 20 L28 120','M28 92 C 34 72 76 66 78 94 C 80 120 40 126 28 112']],
 ['c','cờ',['M74 80 C 62 66 26 66 24 95 C 22 122 60 126 76 110']],
 ['d','dờ',['M74 80 C 68 68 40 66 30 78 C 18 92 24 120 48 120 C 66 120 74 104 74 90','M74 20 L74 120']],
 ['đ','đờ',['M74 80 C 68 68 40 66 30 78 C 18 92 24 120 48 120 C 66 120 74 104 74 90','M74 20 L74 120','M58 40 L90 40']],
 ['e','e',[EC]],['ê','ê',[EC,CIRC]],
 ['g','gờ',[AC,'M76 70 L76 130 C 76 152 40 154 28 142']],
 ['h','hờ',['M28 20 L28 120','M28 92 C 34 70 74 64 74 92 L74 120']],
 ['i','i',['M50 70 L50 120','M50 48 L50 50']],
 ['k','ca',['M28 20 L28 120','M72 70 L30 98 L74 120']],
 ['l','lờ',['M50 20 L50 120']],
 ['m','mờ',['M16 70 L16 120','M16 92 C 20 66 50 66 50 92 L50 120','M50 92 C 54 66 84 66 84 92 L84 120']],
 ['n','nờ',['M26 70 L26 120','M26 92 C 32 68 74 64 74 92 L74 120']],
 ['o','o',[OC]],['ô','ô',[OC,CIRC]],['ơ','ơ',[OC,HORN]],
 ['p','pờ',['M28 70 L28 156','M28 92 C 34 72 76 66 78 94 C 80 120 40 126 28 112']],
 ['q','quờ',[AC,'M76 70 L76 156']],
 ['r','rờ',['M30 70 L30 120','M30 94 C 36 72 56 66 72 72']],
 ['s','sờ',['M72 76 C 62 64 28 66 30 82 C 32 96 72 92 72 108 C 72 124 34 126 26 112']],
 ['t','tờ',['M44 34 L44 110 C 44 122 60 124 70 114','M28 70 L66 70']],
 ['u','u',UC],['ư','ư',[...UC,'M74 72 C 86 68 90 58 82 52']],
 ['v','vờ',['M24 70 L50 120 L76 70']],
 ['x','xờ',['M26 70 L74 120','M74 70 L26 120']],
 ['y','i dài',['M26 70 L50 116','M76 70 L42 142 C 38 152 30 154 24 150']]
];
const DIGITS=[
 ['0','không',['M50 22 C 22 22 18 56 18 71 C 18 100 30 120 50 120 C 70 120 82 100 82 71 C 82 42 74 22 50 22']],
 ['1','một',['M30 44 L56 22 L56 120']],
 ['2','hai',['M22 46 C 24 20 76 16 78 44 C 80 66 42 94 22 120 L82 120']],
 ['3','ba',['M24 34 C 44 12 80 22 76 48 C 73 64 56 70 44 70 C 60 70 82 76 80 98 C 78 124 38 126 22 108']],
 ['4','bốn',['M62 22 L16 92 L84 92','M62 52 L62 120']],
 ['5','năm',['M34 22 L30 66 C 46 54 80 58 80 88 C 80 120 40 126 22 108','M34 22 L78 22']],
 ['6','sáu',['M72 28 C 52 12 20 28 20 78 C 20 110 34 120 50 120 C 70 120 80 106 80 90 C 80 72 66 62 50 62 C 34 62 22 74 21 88']],
 ['7','bảy',['M20 22 L80 22 L40 120']],
 ['8','tám',['M50 70 C 24 62 26 22 50 22 C 74 22 76 62 50 70 C 20 78 20 120 50 120 C 80 120 80 78 50 70']],
 ['9','chín',['M78 48 C 78 30 64 22 50 22 C 30 22 22 36 22 48 C 22 66 36 74 50 74 C 66 74 78 64 78 48 L74 120']]
];
const NS='http://www.w3.org/2000/svg';
const el=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
let viVoice=null;const lv=()=>{try{viVoice=speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang))||null}catch(e){}};lv();try{speechSynthesis.addEventListener('voiceschanged',lv)}catch(e){}
function say(t){return window.VI?VI.say(t,{rate:.85,pitch:1.15}):Promise.resolve()}
// Chấm nét viết: mẫu phải được tô gần hết, và nét của bé phải đi dọc theo mẫu.
// Chỉ xét "mẫu có được chạm tới không" thì vẽ kín cả ô cũng thành đúng.
const TOL=10,STEP=3;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
// Mỗi nét mẫu thành các điểm cách nhau ~2 đơn vị, kèm hướng đi (tx,ty)
function samplePath(p){const L=p.getTotalLength(),n=Math.max(2,Math.round(L/2)),pts=[];
  for(let k=0;k<=n;k++){const c=p.getPointAtLength(L*k/n),a=p.getPointAtLength(Math.max(0,L*k/n-1)),b=p.getPointAtLength(Math.min(L,L*k/n+1)),d=dist(a,b)||1;
    pts.push({x:c.x,y:c.y,tx:(b.x-a.x)/d,ty:(b.y-a.y)/d})}
  return {L,pts}}
// Rải lại điểm cách đều để tay nhanh hay chậm đều chấm như nhau
function resample(pts){const out=[pts[0]];
  for(const p of pts){let q=out[out.length-1],d=dist(p,q);
    while(d>=STEP){q={x:q.x+(p.x-q.x)*STEP/d,y:q.y+(p.y-q.y)*STEP/d};out.push(q);d=dist(p,q)}}
  return out}
// Điểm "đúng" là điểm nằm gần mẫu và đi dọc theo mẫu (xuôi hay ngược đều được)
function gradeLine(ref,pts){const s=resample(pts),dot=s.length<4;
  const good=s.filter((u,k)=>{const a=s[Math.max(0,k-2)],b=s[Math.min(s.length-1,k+2)],d=dist(a,b)||1,vx=(b.x-a.x)/d,vy=(b.y-a.y)/d;
    return ref.some(g=>g.pts.some(q=>dist(u,q)<=TOL&&(dot||g.L<6||Math.abs(vx*q.tx+vy*q.ty)>=.6)))});
  return {n:s.length,len:(s.length-1)*STEP,good,ok:good.length/s.length}}
function grade(ref,lines){const g=lines.map(l=>gradeLine(ref,l)),good=[].concat(...g.map(x=>x.good));
  const n=g.reduce((a,x)=>a+x.n,0),len=g.reduce((a,x)=>a+x.len,0),L=ref.reduce((a,x)=>a+x.L,0);
  let tot=0,hit=0,min=1;
  for(const r of ref){const h=r.pts.filter(q=>good.some(u=>dist(u,q)<=TOL)).length;tot+=r.pts.length;hit+=h;min=Math.min(min,h/r.pts.length)}
  const cover=hit/tot,ok=n?good.length/n:0,messy=len>L*1.7+20;
  return {cover,ok,messy,pass:cover>=.88&&min>=.75&&ok>=.88&&!messy}}
function mount(box,kind){
  // Chữ số thì gọi là "số bốn", chữ cái mới gọi là "chữ bờ"
  const unit=kind=='digits'?'số':'chữ',title=()=>(kind=='digits'?'Số ':'Chữ ')+list[i][1];
  const list=kind=='digits'?DIGITS:LETTERS,H=kind=='digits'?135:160;let i=0;
  box.innerHTML=`<p class="vhint">Tô theo các chấm, đi theo mũi tên nhé! Bắt đầu ở chấm xanh số 1.</p>
   <div class="wpick">${list.map((x,k)=>`<button data-k="${k}">${x[0]}</button>`).join('')}</div>
   <div class="wpad"><svg class="wsvg" viewBox="0 0 100 ${kind=='digits'?135:160}" style="aspect-ratio:100/${kind=='digits'?135:160}"></svg></div>
   <div class="wmsg" aria-live="polite"></div>
   <div class="vrow"><button class="btn" data-a="prev">◀</button><button class="btn fun" data-a="demo">▶ Xem mẫu</button><button class="btn" data-a="clear">Xoá</button><button class="btn" data-a="next">▶</button></div>`;
  const svg=box.querySelector('.wsvg'),msg=box.querySelector('.wmsg');
  let user=[],cur=null,guides=[],ref=[],done=false,anim=false;
  function draw(){
    const [ch,name,strokes]=list[i];svg.innerHTML='';user=[];done=false;msg.textContent='';
    box.querySelectorAll('.wpick button').forEach((b,k)=>b.setAttribute('aria-pressed',k==i));
    for(const y of (kind=='digits'?[20,70,120]:[20,70,120,155]))svg.append(el('line',{x1:2,x2:98,y1:y,y2:y,class:y==70||y==120?'wl main':'wl'}));
    const big=kind=='digits';
    guides=strokes.map((d,k)=>{const p=el('path',{d,class:'wg',transform:big?'':''});svg.append(p);return p});ref=guides.map(samplePath);
    // arrows and start dots
    guides.forEach((p,k)=>{const L=p.getTotalLength();
      if(L>12)for(const f of L>90?[.3,.65]:[.5]){const a=p.getPointAtLength(L*f),b=p.getPointAtLength(Math.min(L,L*f+2));const ang=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
        svg.append(el('path',{d:'M-4 -4 L3 0 L-4 4',class:'warr',transform:`translate(${a.x} ${a.y}) rotate(${ang})`}))}
      const s=p.getPointAtLength(0);svg.append(el('circle',{cx:s.x,cy:s.y,r:5.5,class:'wstart'}));
      const t=el('text',{x:s.x,y:s.y+2.6,class:'wnum'});t.textContent=k+1;svg.append(t)});
    cur=el('g',{class:'wuser'});svg.append(cur);
  }
  const pt=e=>{const m=svg.getScreenCTM();if(m)return {x:(e.clientX-m.e)/m.a,y:(e.clientY-m.f)/m.d};const r=svg.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*H}};
  let line=null,pts=[];
  svg.addEventListener('pointerdown',e=>{if(anim)return;e.preventDefault();svg.setPointerCapture(e.pointerId);pts=[pt(e)];line=el('polyline',{points:'',class:'wline'});cur.append(line);user.push(pts);upd()});
  svg.addEventListener('pointermove',e=>{if(!line)return;e.preventDefault();pts.push(pt(e));upd()});
  const end=()=>{if(!line)return;line=null;check()};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
  function upd(){line.setAttribute('points',pts.map(p=>p.x.toFixed(1)+','+p.y.toFixed(1)).join(' '))}
  function wipe(t){cur.innerHTML='';user=[];msg.textContent=t}
  function check(){if(done||!user.length)return;
    const last=gradeLine(ref,user[user.length-1]);
    // Nét lệch thì xoá riêng nét đó, giữ lại các nét đã tô đúng
    if(last.ok<.6){user.pop();cur.lastChild&&cur.lastChild.remove();
      if(last.n>3){msg.textContent='Nét này lệch rồi. Bé tô lại theo các chấm nhé!';say('Nét này lệch rồi. Bé tô lại nhé!')}return}
    const g=grade(ref,user);
    if(g.pass){done=true;msg.textContent='🎉 Đẹp quá! Bé viết đúng rồi!';svg.classList.add('ok');A.addStar();A.confetti&&A.confetti();say(pick(['Giỏi quá!','Đẹp quá!','Hoan hô!'])+' Bé viết đúng '+unit+' '+list[i][1]+' rồi!');setTimeout(()=>svg.classList.remove('ok'),1200)}
    else if(g.messy||(g.cover>=.88&&g.ok<.88)){wipe('Nét vẽ còn rối. Bé viết lại, đi theo mũi tên nhé!');say('Bé viết lại, đi theo mũi tên nhé!')}
    else if(g.cover>.4)msg.textContent=g.cover>=.88?'Còn thiếu một nét nhỏ, tô nốt nhé!':'Còn '+Math.round((1-g.cover)*100)+'% nữa, tô tiếp các chấm nhé!'}
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  async function demo(){if(anim)return;anim=true;cur.innerHTML='';user=[];done=false;msg.textContent='Xem cách viết nhé!';
    say(title());
    for(const p of guides){const L=p.getTotalLength();const d=el('path',{d:p.getAttribute('d'),class:'wdemo'});d.style.strokeDasharray=L;d.style.strokeDashoffset=L;cur.append(d);
      const dot=el('circle',{r:4,class:'wpen'});cur.append(dot);const t0=performance.now(),dur=Math.max(700,L*14);
      await new Promise(res=>{const f=now=>{const k=Math.min(1,(now-t0)/dur);d.style.strokeDashoffset=L*(1-k);const q=p.getPointAtLength(L*k);dot.setAttribute('cx',q.x);dot.setAttribute('cy',q.y);k<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
      dot.remove();await new Promise(r=>setTimeout(r,250))}
    await new Promise(r=>setTimeout(r,700));cur.innerHTML='';anim=false;msg.textContent='Đến lượt bé! Bắt đầu ở chấm số 1.'}
  box.querySelector('.wpick').onclick=e=>{const b=e.target.closest('button');if(!b)return;i=+b.dataset.k;draw();say(title())};
  box.querySelector('.vrow').onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;
    if(a=='prev'){i=(i+list.length-1)%list.length;draw()}else if(a=='next'){i=(i+1)%list.length;draw()}else if(a=='clear'){cur.innerHTML='';user=[];done=false;msg.textContent=''}else demo()};
  draw();
}
window.WRITE={mount,grade,gradeLine,samplePath,LETTERS,DIGITS};
}
