// Toán vui cho bé 4 tuổi: đếm số, cộng trừ có hình, toán đố
{
const A=window.APP,$=i=>document.getElementById(i);
const pick=a=>a[Math.floor(Math.random()*a.length)],rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const NUM=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
const ITEMS=[['🍎','quả táo'],['🐟','con cá'],['🍬','cái kẹo'],['🎈','quả bóng bay'],['🐥','con gà con'],['⭐','ngôi sao'],['🍌','quả chuối'],['🚗','chiếc xe'],['🐸','con ếch'],['🌸','bông hoa']];
let viVoice=null;const lv=()=>{try{viVoice=speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang))||null}catch(e){}};lv();
try{speechSynthesis.addEventListener('voiceschanged',lv)}catch(e){}
function say(t){return new Promise(r=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='vi-VN';if(viVoice)u.voice=viVoice;u.rate=.85;u.pitch=1.15;u.onend=u.onerror=r;speechSynthesis.speak(u);setTimeout(r,9000)}catch(e){r()}})}
const kid=()=>{const v=($('nY')||{}).value;return (v||'').trim()||'Bơ'},big=()=>{const v=($('nO')||{}).value;return (v||'').trim()||'Bắp'};
const row=(e,n,cls='')=>`<div class="mrow">${Array.from({length:n},()=>`<span class="mi ${cls}">${e}</span>`).join('')}</div>`;
// word problems: return {text, pics html, ans}
const STORIES=[
 ()=>{const a=rnd(1,4),b=rnd(1,5-a),[e,w]=pick(ITEMS.slice(0,4));return {t:`${kid()} có ${NUM[a]} ${w}. Mẹ cho ${kid()} thêm ${NUM[b]} ${w.split(' ')[0]} nữa. ${kid()} có tất cả mấy ${w}?`,p:row(e,a)+'<b class="mop">+</b>'+row(e,b,'new'),a:a+b}},
 ()=>{const a=rnd(2,5),b=rnd(1,a-1);return {t:`Có ${NUM[a]} con cá đang bơi. Ối! Chú mèo tham ăn ăn mất ${NUM[b]} con. Còn lại mấy con cá?`,p:row('🐟',a-b)+row('🐟',b,'gone')+'<span class="mcat">🐱</span>',a:a-b}},
 ()=>{const a=rnd(1,3),b=rnd(1,5-a);return {t:`Trên cành cây có ${NUM[a]} con chim. Bay tới thêm ${NUM[b]} con chim nữa, líu lo líu lo. Trên cây có tất cả mấy con chim?`,p:'<div class="mtree">🌳</div>'+row('🐦',a)+'<b class="mop">+</b>'+row('🐦',b,'new'),a:a+b}},
 ()=>{const a=rnd(3,5),b=rnd(1,2);return {t:`${big()} có ${NUM[a]} cái kẹo. ${big()} cho em ${kid()} ${NUM[b]} cái. ${big()} còn lại mấy cái kẹo?`,p:row('🍬',a-b)+row('🍬',b,'gone')+'<span class="mcat">🎁</span>',a:a-b}},
 ()=>{const a=rnd(2,5),b=rnd(1,a-1);return {t:`${kid()} cầm ${NUM[a]} quả bóng bay. Gió thổi vù vù, ${NUM[b]} quả bay mất lên trời! ${kid()} còn mấy quả bóng bay?`,p:row('🎈',a-b)+row('🎈',b,'fly'),a:a-b}},
 ()=>{const a=rnd(1,3),b=rnd(1,2);return {t:`Có ${NUM[a]} chú vịt đang bơi. Thêm ${NUM[b]} chú vịt nhảy xuống ao, tõm tõm! Có tất cả mấy chú vịt?`,p:row('🦆',a)+'<b class="mop">+</b>'+row('🦆',b,'new'),a:a+b}},
 ()=>{const a=rnd(1,4);return {t:`Mỗi bạn ếch có một cái lá sen. Có ${NUM[a]} bạn ếch. Vậy cần mấy cái lá sen?`,p:row('🐸',a)+row('🍃',a,'q'),a}},
 ()=>{const a=rnd(2,4),b=rnd(1,a-1);return {t:`Ba nướng ${NUM[a]} cái bánh. Chú cún nhanh chân ăn vụng ${NUM[b]} cái, gâu gâu! Còn lại mấy cái bánh?`,p:row('🍪',a-b)+row('🍪',b,'gone')+'<span class="mcat">🐶</span>',a:a-b}}
];
let mode='dem',lim=5,R=null,busy=false;
function opts(ans,max){const s=new Set([ans]);while(s.size<3){const x=ans+pick([-2,-1,1,2]);if(x>=0&&x<=max)s.add(x)}return [...s].sort(()=>Math.random()-.5)}
function newQ(){
 if(mode=='dem'){const n=rnd(1,lim==5?5:10),[e,w]=pick(ITEMS);return {html:`<div class="mcount">${Array.from({length:n},()=>`<button class="mi tap">${e}</button>`).join('')}</div>`,say:`Có bao nhiêu ${w}? Bé bấm vào từng ${w.split(' ')[0]} để đếm nhé!`,ans:n,max:10}}
 if(mode=='tinh'){const plus=Math.random()<.55;let a,b;if(plus){a=rnd(1,lim-1);b=rnd(1,lim-a)}else{a=rnd(2,lim);b=rnd(1,a-1)}const [e]=pick(ITEMS);
  const ans=plus?a+b:a-b;return {html:`<div class="meq">${a} ${plus?'+':'−'} ${b} = <span class="mq">?</span></div>`+(plus?row(e,a)+'<b class="mop">+</b>'+row(e,b,'new'):row(e,a-b)+row(e,b,'gone')),say:`${NUM[a]} ${plus?'cộng':'trừ'} ${NUM[b]} bằng mấy?`,ans,max:10}}
 const st=pick(STORIES)();return {html:`<p class="mstory">${st.t}</p><div class="mpics">${st.p}</div>`,say:st.t,ans:st.a,max:10};
}
function render(){for(const k of ['dem','tinh','do','viet'])$('mt_'+k).setAttribute('aria-pressed',mode==k);
 $('mLim').hidden=mode=='do'||mode=='viet';if(mode=='viet'){window.WRITE.mount($('mBody'),'digits');return}for(const n of [5,10])$('ml_'+n).setAttribute('aria-pressed',lim==n);
 if(!R)R={i:0,ok:0,n:5};const B=$('mBody');
 if(R.i>=R.n){B.innerHTML=`<div class="vdone"><span>${R.ok==R.n?'🏆':'🎉'}</span><p>${kid()} làm đúng ${R.ok}/${R.n} câu!</p><button class="btn blue big" id="mAgain">Chơi tiếp</button></div>`;
  if(R.ok>=R.n-1)A.confetti();say(R.ok==R.n?`Hoan hô! ${kid()} giỏi toán quá!`:`${kid()} giỏi lắm! Mình chơi tiếp nhé!`);$('mAgain').onclick=()=>{R=null;render()};return}
 const q=newQ();R.q=q;let cnt=0;
 B.innerHTML=`<p class="vhint">Câu ${R.i+1}/${R.n}</p>${q.html}<button class="btn fun" id="mHear">🔊 Nghe lại</button><div class="mopts">${opts(q.ans,q.max).map(n=>`<button data-n="${n}">${n}</button>`).join('')}</div>`;
 $('mHear').onclick=()=>say(q.say);
 B.querySelectorAll('.tap').forEach(b=>b.onclick=()=>{if(b.classList.contains('on'))return;b.classList.add('on');cnt++;b.dataset.k=cnt;say(NUM[cnt]||String(cnt))});
 B.querySelector('.mopts').onclick=async e=>{const b=e.target.closest('button');if(!b||busy)return;busy=true;const n=+b.dataset.n;
  const qm=B.querySelector('.mq');
  if(n==q.ans){b.classList.add('ok');if(qm)qm.textContent=n;R.ok++;A.addStar();A.owlDo&&A.owlDo('joy');await say(pick(['Đúng rồi!','Giỏi quá!','Hoan hô!','Chính xác!'])+' Là '+NUM[n]+'.')}
  else{b.classList.add('no');B.querySelector(`.mopts [data-n="${q.ans}"]`).classList.add('ok');if(qm)qm.textContent=q.ans;await say('Chưa đúng rồi. Mình cùng đếm lại nhé: đáp án là '+NUM[q.ans]+'.')}
  setTimeout(()=>{busy=false;R.i++;render()},700)};
 say(q.say);
}
for(const k of ['dem','tinh','do','viet'])$('mt_'+k).onclick=()=>{mode=k;R=null;render()};
for(const n of [5,10])$('ml_'+n).onclick=()=>{lim=n;R=null;render()};
$('mathBtn').onclick=()=>{$('pick').hidden=true;$('math').hidden=false;mode='dem';R=null;render();$('math').scrollIntoView({behavior:'smooth',block:'start'});A.bubble('Mình cùng chơi toán nhé!')};
$('mBack').onclick=()=>{try{speechSynthesis.cancel()}catch(e){}$('math').hidden=true;$('pick').hidden=false};
}
