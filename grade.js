// Cấp độ theo lớp cho từng bé: Lớp Chồi, Lớp Lá, Lớp 1, Lớp 2.
// Mỗi bé (y = em Bơ, o = anh Bắp) có lớp riêng, lưu trong localStorage (đồng bộ giữa các máy).
{
const G={
 choi:{vi:'Lớp Chồi',age:'4-5 tuổi',rate:.8,little:true,
  en:'The child is in pre-school (Lớp Chồi, age 4-5), a total beginner. Use 3 to 6 word sentences, only very common words, one simple question at a time (often yes/no or a choice: "Is it red or blue?"). Accept one-word answers and model the full sentence back ("Yes! I like milk!"). Lots of praise.'},
 la:{vi:'Lớp Lá',age:'5-6 tuổi',rate:.85,little:true,
  en:'The child is in the last kindergarten year (Lớp Lá, age 5-6), a beginner. Use 4 to 8 word sentences with common words. Ask simple what/where/who or yes/no questions. Encourage answers of 2 to 4 words like "I like apples", and model the full sentence back. Lots of praise.'},
 l1:{vi:'Lớp 1',age:'6-7 tuổi',rate:.9,
  en:'The child is in grade 1 (age 6-7), an early learner. Use short sentences up to 10 words, simple present and "can/like/want/have". Ask open questions (what, where, who, how many) and gently encourage full sentences. If the child makes a mistake, recast it correctly once in a kind way, never say "wrong".'},
 l2:{vi:'Lớp 2',age:'7-8 tuổi',rate:.95,
  en:'The child is in grade 2 (age 7-8). Use sentences up to 14 words. Use simple present, present continuous, "there is/are", and simple past when talking about yesterday. Ask why/how questions and encourage answers of one or two full sentences, for example with "because". Now and then teach one useful new word. Recast mistakes kindly once, never say "wrong".'}
};
const ORDER=['choi','la','l1','l2'],DEF={y:'choi',o:'l2'},ALLOW={y:['choi','la','l1'],o:['l2']};
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}};
const key=w=>'kidsEnGrade'+(w=='o'?'O':'Y');
function get(w){const g=ls(key(w));return ALLOW[w].includes(g)?g:DEF[w]}
const subs=[];
function set(w,g){if(!ALLOW[w].includes(g))return;ls(key(w),g);paint();subs.forEach(f=>{try{f(w,g)}catch(e){}})}
let learner=ls('kidsEnLearn')=='o'?'o':'y';
const name=w=>{const el=document.getElementById(w=='o'?'nO':'nY');return ((el&&el.value)||'').trim()||(w=='o'?'Bắp':'Bơ')};
// tên tiếng Anh của hai bé: dùng trong câu tiếng Anh (hội thoại, trò chuyện, truyện); phần tiếng Việt vẫn gọi name()
const enName=w=>w=='o'?'Ethan':'King';
const mounts=[];
// el: container; opt.kid: show a Bơ/Bắp switch (for Tiếng Việt and Toán); opt.rows: function returning learners to show (English view)
function mount(el,opt={}){if(!el)return;mounts.push([el,opt]);paint()}
function row(w,withName){const g=get(w);
 const ks=ALLOW[w];return `<div class="grow${withName?'':' one'} n${ks.length}">${withName?`<span class="gname">${name(w)}:</span>`:''}${ks.map(k=>`<button data-w="${w}" data-g="${k}" aria-pressed="${k==g}"><b>${G[k].vi}</b><small>${G[k].age}</small></button>`).join('')}</div>`}
function paint(){document.body.dataset.kid=learner;for(const [el,opt] of mounts){
 if(opt.kid){el.innerHTML=`<div class="glearn">${['y','o'].map(w=>`<button data-l="${w}" aria-pressed="${learner==w}">${name(w)}</button>`).join('')}</div>`+row(learner,false)}
 else{const ws=opt.rows?opt.rows():['y'];el.innerHTML=`<p class="glabel">Lớp đang học</p>`+ws.map(w=>row(w,ws.length>1)).join('')}}}
document.addEventListener('click',e=>{const b=e.target.closest('.grades button');if(!b)return;
 if(b.dataset.l){learner=b.dataset.l;ls('kidsEnLearn',learner);paint();subs.forEach(f=>{try{f(learner,get(learner))}catch(e){}});return}
 set(b.dataset.w,b.dataset.g)});
window.GRADE={G,ORDER,get,set,mount,paint,on:f=>subs.push(f),name,enName,
 learner:()=>learner,setLearner:w=>{if(w!='o'&&w!='y')return;learner=w;ls('kidsEnLearn',w);paint()},cur:()=>get(learner),info:g=>G[g]};
}
