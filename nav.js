// Bottom tab bar: Tiếng Anh, Tiếng Việt, Toán, Ba Mẹ
{
const A=window.APP,$=i=>document.getElementById(i);
const views=['road','pick','talk','viet','math','farm','play'];
let last='4';try{last=localStorage.getItem('kidsEnLastKid')||'4'}catch(e){}
for(const [id,k] of [['k4','4'],['k7','7'],['kd','d']])$(id).addEventListener('click',()=>{last=k;try{localStorage.setItem('kidsEnLastKid',k)}catch(e){}});
function leave(){try{window.VI&&VI.stop()}catch(e){}$('road').hidden=true;if(!$('talk').hidden)$('back').click();$('viet').hidden=true;$('math').hidden=true;$('farm').hidden=true;window.PLAY&&PLAY.hide();$('pick').hidden=false}
function sync(){const v=views.find(x=>!$(x).hidden)||'pick';document.body.dataset.view=v;
  const tab=v=='road'||v=='play'?'nav_road':v=='viet'?'nav_vi':v=='math'?'nav_math':v=='farm'?'nav_en':A.isAdult()?'kp':'nav_en';
  for(const t of ['nav_road','nav_en','nav_vi','nav_math','kp'])$(t).setAttribute('aria-pressed',t==tab)}
new MutationObserver(sync).observe($('chat')||document.querySelector('.chat'),{attributes:true,subtree:true,attributeFilter:['hidden']});
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
$('nav_road').onclick=()=>{try{window.VI&&VI.stop()}catch(e){}if(!$('talk').hidden)$('back').click();if(A.isAdult())A.setKid(last=='d'?'d':+last);window.ROAD&&ROAD.show();sync()};
$('nav_en').onclick=()=>{leave();if(A.isAdult())A.setKid(last=='d'?'d':+last);A.bubble("Hi! Let's talk!");sync();window.scrollTo({top:0,behavior:'smooth'})};
$('kp').addEventListener('click',()=>{leave();A.bubble("Hello! Let's practice English for life in the U.S.");sync();window.scrollTo({top:0,behavior:'smooth'})});
$('nav_vi').onclick=()=>{leave();if(A.isAdult())A.setKid(last=='d'?'d':+last);$('vietBtn').click();window.scrollTo({top:0,behavior:'smooth'})};
$('nav_math').onclick=()=>{leave();if(A.isAdult())A.setKid(last=='d'?'d':+last);$('mathBtn').click();window.scrollTo({top:0,behavior:'smooth'})};
$('setBtn').onclick=()=>{leave();const p=$('parentBox');p.open=true;setTimeout(()=>p.scrollIntoView({behavior:'smooth',block:'start'}),50)};
$('funBtn').onclick=()=>{const r=$('funRow');r.hidden=!r.hidden;$('funBtn').setAttribute('aria-expanded',!r.hidden)};
sync();
}
