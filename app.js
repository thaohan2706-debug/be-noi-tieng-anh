{
const TOPICS=window.TOPICS,ATOP=window.ADULT_TOPICS||[],ALLT=[...TOPICS,...ATOP],OFF=Object.assign(window.OFF,window.ADULT_OFF||{}),PALS=window.PALS,VOCAB=Object.assign(window.VOCAB||{},window.ADULT_VOCAB||{}),KPATH=window.PATH||[],APATH=window.ADULT_PATH||[],HUNTS=window.HUNTS||[],AI_PROXY=(window.AI_PROXY||'').replace(/\/$/,'');
const KID={
 4:{rate:.8,rules:'The child is 4 years old, a total beginner. Use 3 to 6 word sentences, only very common words, one simple question at a time (often yes/no or a choice: "Is it red or blue?"). Accept one-word answers and model the full sentence back ("Yes! I like milk!"). Lots of praise.'},
 7:{rate:.9,rules:'The child is 7 years old, an early learner. Use short sentences up to 10 words, simple present and "can/like/want". Ask open questions (what, where, who, why) and gently encourage full sentences. If the child makes a mistake, recast it correctly once in a kind way, never say "wrong".'}
};
const PRAISE=[["{snd}! Super!","{snd}! Siêu quá!"],["Wow! My toes are dancing!","Ồ! Ngón chân của tớ đang nhảy múa kìa!"],["Yay! High five! Oops, I missed!","Đập tay nào! Ối, trượt mất rồi!"],["Amazing! You are smarter than my hat!","Tuyệt vời! Con còn thông minh hơn cái mũ của tớ!"],["Ha ha! Great job!","Ha ha! Giỏi lắm!"],["Woo-hoo! That was perfect!","Hu hu hu! Hoàn hảo!"],["Yummy English! I want more!","Tiếng Anh ngon quá! Tớ muốn nữa!"]];
const TRICKS=[
 {c:'spin',en:'Look! I can spin! Wheee!',vi:'Nhìn này! Tớ xoay vòng được nè!'},
 {c:'wobble',en:'I stand on one leg. Wobble, wobble... oops!',vi:'Tớ đứng một chân. Lắc lư... ối!'},
 {c:'flapfly',en:'Boing! Look how high I can jump!',vi:'Tưng! Xem tớ nhảy cao chưa!'},
 {c:'hatfly',en:'Oh no! My hat is flying away! Come back, hat!',vi:'Ôi không! Mũ của cô bay mất rồi! Quay lại đây mũ ơi!'},
 {c:'joy',en:'I am so happy, I can jump! Boing boing!',vi:'Tớ vui quá nên nhảy tưng tưng!'}
];
const JOKES=[
 ['What do you call a sleeping dinosaur? A dino-snore! Zzz!','Con khủng long đang ngủ gọi là gì? Khủng long ngáy (snore)! Khò khò!'],
 ['Why are fish so smart? Because they live in schools!','Tại sao cá thông minh? Vì cá sống thành "đàn" (school, cũng là trường học)!'],
 ['What do bees chew? Bumble gum!','Ong nhai gì? Kẹo cao su "bumble" (bumble bee là ong nghệ)!'],
 ['What fruit do twins love? Pears!','Anh em sinh đôi thích quả gì? Quả lê (pear nghe giống pair: một cặp)!'],
 ['What is an owl\'s favorite game? Hoot and seek!','Cú thích trò gì nhất? Trốn tìm kiểu cú: "hoot and seek"!'],
 ['Why did the cookie go to the doctor? It felt crummy!','Sao bánh quy đi khám bác sĩ? Vì nó thấy "vụn vỡ" (crummy: mệt mỏi, cũng là vụn bánh)!'],
 ['What do you call a cow that jumps? A milkshake!','Con bò nhảy tưng tưng gọi là gì? Sữa lắc (milkshake)!'],
 ['Knock knock! Who is there? Owl. Owl who? Owl always love you!','Cốc cốc! Ai đó? Cú đây. Cú nào? Cú sẽ luôn thương con (Owl nghe như I\'ll)!']
];
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const status=t=>$('status').textContent=t;
const bubble=t=>$('bubble').textContent=t;
let S={pal:'owl',kid:4,duo:false,adult:false,who:'y',topic:null,hist:[],stars:0,last:null,done:{}};
try{S.pal=localStorage.getItem('kidsEnPal')||'owl';if(!PALS[S.pal])S.pal='owl';S.stars=+localStorage.getItem('kidsEnStars')||0;S.done=JSON.parse(localStorage.getItem('kidsEnDone')||'{}')}catch(e){}
const TL=()=>S.adult?ATOP:TOPICS,PL=()=>S.adult?APATH:KPATH,isA=id=>/^a_/.test(id);
const APRAISE=[['Great job!','Giỏi lắm!'],['Very natural!','Rất tự nhiên!'],['Perfect English!','Tiếng Anh chuẩn quá!'],['Nice! You sound like a local!','Hay quá! Nghe như người bản xứ!'],['Excellent!','Xuất sắc!'],['Well said!','Nói hay lắm!']];
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let ST={days:{},said:0,hard:{},limit:15,unlockDay:''};
try{Object.assign(ST,JSON.parse(localStorage.getItem('kidsEnStats')||'{}'))}catch(e){}
const saveST=()=>{try{localStorage.setItem('kidsEnStats',JSON.stringify(ST))}catch(e){}};
const dayST=()=>ST.days[today()]||(ST.days[today()]={sec:0,said:0});
let retry=0,review=[],hunt=null,lastMe=null,drill=null,LS={stars:0,said:0,fixes:[]};
let sample=null,tts=null,dict=null,sr=null,busy=false,listening=false,heard='',part='',step=0,stream=null,apiKey='';
let gemKey='';try{apiKey=localStorage.getItem('kidsEnKey')||'';gemKey=localStorage.getItem('kidsEnGem')||''}catch(e){}
$('apiKey').value=apiKey?'••••••••':'';$('gemKey').value=gemKey?'••••••••':'';

/* ---------- speaking check ---------- */
// close enough for a child's accent / speech recognizer slip: one letter off (words of 4+ letters), or same start for long words
function lev(a,b){if(Math.abs(a.length-b.length)>1)return 9;const m=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let pr=m[0];m[0]=i;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=Math.min(m[j]+1,m[j-1]+1,pr+(a[i-1]==b[j-1]?0:1));pr=t}}return m[b.length]}
function near(x,y){if(!x||!y)return false;const a=x.replace(/s$/,''),b=y.replace(/s$/,'');if(a==b)return true;if(a.length>=4&&b.length>=3&&lev(a,b)<=1)return true;return a.length>=5&&b.length>=5&&a.slice(0,4)==b.slice(0,4)}
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
const SKIP=new Set(['a','an','the','is','am','are','i','it','my','to','and','of','you','yes','no']);
function check(said,targets){
  const w=new Set(norm(said).split(' '));let best={s:0,t:'',miss:[]};
  for(const t of targets||[]){const tw=norm(t).split(' ').filter(Boolean);if(!tw.length)continue;
    const key=tw.filter(x=>!SKIP.has(x));const use=key.length?key:tw;
    const miss=use.filter(x=>!w.has(x)&&!w.has(x.replace(/s$/,''))&&!w.has(x+'s')&&![...w].some(y=>near(x,y)));
    const s=1-miss.length/use.length;if(s>best.s||!best.t)best={s,t,miss}}
  return best;
}
function noteHard(miss){for(const m of miss){ST.hard[m]=(ST.hard[m]||0)+1}saveST()}
/* ---------- pals ---------- */
const P=()=>PALS[S.pal],PV=()=>S.adult?'Trợ lý '+P().name:P().name,U=(k,a)=>S.adult?a:k;
function renderPals(){$('pals').innerHTML=Object.entries(PALS).map(([k,p])=>`<button data-k="${k}" aria-pressed="${k==S.pal}"><svg viewBox="-10 -45 320 330">${drawPal(p)}</svg>${p.name}</button>`).join('')}
function setPal(k){S.pal=k;try{if(document.body.classList.contains('call'))$('callWho').textContent=U('On a call with ','Đang gọi với ')+PV()}catch(e){}try{localStorage.setItem('kidsEnPal',k)}catch(e){}$('owl').innerHTML=drawPal(P());$('owl').setAttribute('aria-label',PV());renderPals()}
$('pals').onclick=e=>{const b=e.target.closest('button');if(!b)return;setPal(b.dataset.k);owlDo('joy');speak(S.adult?`Hi! I am ${P().name}, your English coach. Let's practice!`:`${P().snd}! Hi! I am ${P().name}, a little ${P().kind}. Let's talk!`)};
setPal(S.pal);
/* ---------- topics, stars ---------- */
function renderTopics(){$('topics').innerHTML=TL().map(t=>`<button class="topic" data-id="${t.id}" style="background:${t.c}"><b>${esc(t.en)}</b><span>${esc(t.vi)}</span>${S.done[t.id]?`<em>${U('Done','Đã học')}</em>`:''}</button>`).join('')}
renderTopics();
const LEVELS=[[0,'Cú con'],[10,'Cú tập bay'],[30,'Cú thông thái'],[60,'Cú siêu sao'],[100,'Vua cú']],ALEVELS=[[0,'Mới bắt đầu'],[10,'Đang tiến bộ'],[30,'Tự tin giao tiếp'],[60,'Nói lưu loát'],[100,'Như người bản xứ']];
function renderStars(pop){$('starN').textContent=S.stars;$('level').textContent=(S.adult?ALEVELS:LEVELS).filter(l=>S.stars>=l[0]).pop()[1];
  try{localStorage.setItem('kidsEnStars',S.stars)}catch(e){}
  if(pop){$('starN').parentNode.classList.remove('pop');void $('starN').offsetWidth;$('starN').parentNode.classList.add('pop');confetti()}}
renderStars();
function addStar(){S.stars++;LS.stars++;setTimeout(checkBadges,900);renderStars(true);owlDo('joy')}
function dots(){const L=OFF[S.topic]?.length||5;const n=Math.min(L,S.hist.filter(h=>h.r=='me').length);$('dots').innerHTML=Array.from({length:L},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}

/* ---------- kids ---------- */
// chữ trên nút ở phần tiếng Anh: [cho bé (tiếng Anh), cho Ba Mẹ (tiếng Việt)]
const UI={again:['Listen again','Nghe lại'],slow:['Slowly','Nói chậm'],callBtn:['📞 Video call','📞 Gọi video'],camOn:['Camera on','Bật camera'],snap:['Show me something','Cho bạn học xem đồ vật'],
 drillBtn:['Say it','Luyện nói'],quizBtn:['Quiz','Đố vui'],back:['Back','Đổi chủ đề'],found:['I found it!','Tìm thấy rồi!'],sendBtn:['Send','Gửi'],palH:['Choose your friend','Chọn bạn học']};
const PICKT=['Pick a topic to start!','Chọn một chủ đề để bắt đầu nhé!'];
function setKid(k){const was=S.adult;S.adult=k=='p';S.duo=k=='d';if(S.adult)S.kid=7;else if(!S.duo)S.kid=k;if(k==4||k==7)GRADE.setLearner(k==7?'o':'y');
  $('k4').setAttribute('aria-pressed',k==4);$('k7').setAttribute('aria-pressed',k==7);$('kd').setAttribute('aria-pressed',S.duo);$('kp').setAttribute('aria-pressed',S.adult);document.body.classList.toggle('adult',S.adult);$('chant').textContent=U('Rhyme','Đọc câu mẫu');$('appTitle').textContent=U('Bé nói tiếng Anh','Tiếng Anh cho Ba Mẹ');$('seeYou').textContent=U('I can see you!','Đã thấy bạn rồi!');$('foot').textContent=U('Bạn học là bạn vui vẻ, bố mẹ nên ngồi cạnh bé khi học nhé.','Mỗi ngày luyện 15 phút, sang Mỹ tự tin giao tiếp nhé!');$('owl').setAttribute('aria-label',PV());renderStars();renderPals();$('typeI').placeholder=U('Or type your answer','Hoặc gõ câu trả lời của bạn');
  for(const id in UI)$(id).textContent=UI[id][S.adult?1:0];if(!S.topic)status(U(...PICKT));
  $('duoSet').hidden=!S.duo;$('turn').hidden=!S.duo;gradeUI();try{localStorage.setItem('kidsEnKid',String(k))}catch(e){}
  if(was!=S.adult){renderTopics();renderPath();renderDash()}}
$('k4').onclick=()=>setKid(4);$('k7').onclick=()=>setKid(7);$('kd').onclick=()=>setKid('d');$('kp').onclick=()=>setKid('p');
try{const k=localStorage.getItem('kidsEnKid');if(k)setTimeout(()=>setKid(k=='d'||k=='p'?k:+k),0);else gradeUI()}catch(e){}
function curW(){return S.duo?S.who:(S.kid==7?'o':'y')}
function gradeUI(){try{$('k4g').textContent=GRADE.G[GRADE.get('y')].vi;$('k7g').textContent=GRADE.G[GRADE.get('o')].vi;
  document.body.classList.toggle('little',!S.duo&&!S.adult&&!!GRADE.G[GRADE.get(curW())].little);GRADE.paint();who4()}catch(e){}}
// màu theo bé đang nói: King (y) xanh dương, Ethan (o) đỏ
function who4(){document.body.dataset.who=S.adult?'':curW()}
GRADE.mount(document.getElementById('gradeEn'),{rows:()=>S.duo?['o','y']:[curW()]});GRADE.on(()=>gradeUI());setTimeout(gradeUI,0);
const nm=w=>(($(w=='o'?'nO':'nY').value||'').trim()||(w=='o'?'Bắp':'Bơ'));
function setWho(w){S.who=w;if(S.duo)S.kid=w=='o'?7:4;$('tO').textContent=GRADE.enName('o');$('tY').textContent=GRADE.enName('y');
  $('tO').setAttribute('aria-pressed',w=='o');$('tY').setAttribute('aria-pressed',w=='y');who4()}
$('tO').onclick=()=>setWho('o');$('tY').onclick=()=>setWho('y');

/* ---------- chat ui ---------- */
function addMsg(who,text,vi,img){
  const d=document.createElement('div');d.className='msg '+who+(who=='me'&&!S.adult?' '+curW():'');
  if(who=='me'&&S.duo){const n=document.createElement('b');n.textContent=GRADE.enName(S.who);d.append(n)}
  if(img){const i=document.createElement('img');i.src=img;i.alt=U('Ảnh bé cho bạn học xem','Ảnh bạn chụp');d.append(i)}
  if(text){const p=document.createElement('div');p.textContent=text;d.append(p)}
  if(vi){const s=document.createElement('small');s.textContent=vi;d.append(s)}
  if(who=='ai'&&text&&S.topic&&VOCAB[S.topic]){const n=norm(text);const pics=VOCAB[S.topic].w.filter(w=>new RegExp('\\b'+w[0]+'s?\\b').test(n));
    if(pics.length){const s=document.createElement('span');s.className='pics';s.textContent=pics.map(w=>w[1]).join(' ');d.append(s)}}
  $('log').append(d);$('log').scrollTop=1e6;return d;
}
function feedback(d,c,ok){const f=document.createElement('span');f.className='fb '+(ok?'ok':'try');
  if(ok)f.textContent=U('Well said!','Nói rõ lắm!');else{f.append(U('Practice: ','Luyện thêm: '));for(const w of norm(c.t).split(' ')){const m=document.createElement(c.miss.includes(w)?'mark':'span');m.textContent=w+' ';f.append(m)}}
  d.append(f)}
function showSay(list){S.sug=list||[];$('say').innerHTML=(list&&list.length?'<p>'+U('You can say:','Bạn có thể nói (bấm để gửi):')+'</p>':'')+(list||[]).map(s=>`<button data-s="${esc(s)}">${esc(s)}</button>`).join('')}
$('say').onclick=e=>{const b=e.target.closest('button');if(b&&!busy)send(b.dataset.s)};

/* ---------- owl ---------- */
function owlDo(c){const o=$('owl');o.classList.remove(...TRICKS.map(t=>t.c));void o.getBoundingClientRect();o.classList.add(c);setTimeout(()=>o.classList.remove(c),1400)}
/* Vietnamese names (Bắp, Bơ...) are always read in their own Vietnamese utterance, the rest in English */
let VOICES=[];const loadV=()=>{try{VOICES=speechSynthesis.getVoices()}catch(e){}};loadV();try{speechSynthesis.addEventListener('voiceschanged',loadV)}catch(e){}
const viV=()=>{if(!VOICES.length)loadV();return VOICES.find(v=>/^vi/i.test(v.lang))||VOICES.find(v=>/linh|an\b|vietnam/i.test(v.name))||null};
const plain=n=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D');
function sayVi(t){return window.VI?VI.say(t,{cancel:false}):Promise.resolve()}
function nameParts(text){
  const real=[nm('o'),nm('y')].filter(n=>/[^\x00-\x7f]/.test(n));if(!real.length)return null;
  const alts=[];for(const n of real){alts.push([n,n]);const p=plain(n);if(p!=n)alts.push([p,n])}
  const esc2=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  // no lookbehind: older iPad Safari can't parse it
  const re=new RegExp('(^|[^\\p{L}])('+alts.map(a=>esc2(a[0])).join('|')+')(?![\\p{L}])','gu');
  if(!re.test(text))return null;re.lastIndex=0;
  const out=[];let last=0,m;while((m=re.exec(text))){const st=m.index+m[1].length;if(st>last)out.push({t:text.slice(last,st)});out.push({t:alts.find(a=>a[0]==m[2])[1],vi:true});last=st+m[2].length;re.lastIndex=last}
  if(last<text.length)out.push({t:text.slice(last)});return out;
}
async function speak(text,slow){
  const parts=window.VI&&!tts?nameParts(text):null;
  if(!parts)return speak1(text,slow,text);
  const shown=text.replace(new RegExp('\\b('+[nm('o'),nm('y')].map(plain).join('|')+')\\b','g'),m=>[nm('o'),nm('y')].find(n=>plain(n)==m)||m);
  bubble(shown);try{window.VI&&VI.stop()}catch(e){}
  for(const p of parts){if(!/[\p{L}\d]/u.test(p.t))continue;if((p.vi?await sayVi(p.t):await speak1(p.t,slow,shown,true))===false)return}
}
async function speak1(text,slow,show,noCancel){
  bubble(show||text);const stage=$('stage');stage.classList.add('talking');
  const rate=slow?.7:GRADE.G[GRADE.get(curW())].rate;let r;
  try{
    if(tts){await tts.speak(text,{voice:P().voice,rate,language:'en'})}
    else if(window.VI){r=await VI.en(text,rate,!noCancel)}
  }catch(e){}
  stage.classList.remove('talking');return r;
}
function stopTalk(){try{tts&&tts.stop()}catch(e){};try{window.VI&&VI.stop()}catch(e){}}
$('trick').onclick=()=>{const t=pick(TRICKS);owlDo(t.c);status(t.vi);speak(t.en)};
$('joke').onclick=()=>{const j=pick(JOKES);owlDo('wobble');status(j[1]);speak(j[0]+' Ha ha ha!')};

/* ---------- AI ---------- */
const FIXSPEC='null if the last answer is already correct English, even if it is short or different from what you expected (ignore capital letters and punctuation). Only fix real grammar or word mistakes, keep the learner\'s exact meaning and as many of their words as possible, never change what they said into a different sentence. If the learner spoke Vietnamese, put the natural English translation of exactly what they said. Otherwise an object {"en": "the corrected sentence, keeping the learner\'s meaning", "vi": "a very short, simple and kind Vietnamese explanation of what to change, e.g. Sau he/she thì like thêm s"}';
/* ---------- local grammar helper: common mistakes of Vietnamese learners ---------- */
const BEADJ='happy|sad|hungry|thirsty|tired|sleepy|fine|ok|okay|good|hot|cold|sick|ready|busy|late|full|bored|scared|excited|sorry|here|home|new|five|six|seven|four|three|two';
const FIXES=[
 [/\b(he|she|it|my (?:mom|dad|mother|father|brother|sister|friend|teacher|son|daughter))\s+(don't|do not)\b/gi,(m,a)=>a+' doesn\'t','Với he, she, it (hoặc 1 người), dùng doesn\'t thay cho don\'t.'],
 [/\b(he|she|it)\s+(like|want|have|go|eat|play|need|work|live|love|drink|watch|come|get|make|speak)\b(?!s)/gi,(m,a,v)=>a+' '+(v.toLowerCase()=='have'?'has':/(o|ch|sh|s|x)$/i.test(v)?v+'es':v+'s'),'Sau he, she, it, động từ thêm s (like → likes, have → has).'],
 [/\bi\s+(is|are)\b/gi,()=>'I am','Với I, dùng am: I am.'],
 [/\bi\s+has\b/gi,()=>'I have','Với I, dùng have chứ không phải has.'],
 [/\b(you|we|they)\s+is\b/gi,(m,a)=>a+' are','Với you, we, they, dùng are.'],
 [/\b(he|she|it)\s+are\b/gi,(m,a)=>a+' is','Với he, she, it, dùng is.'],
 [/\b([a-z]+)\s+(?:no|not)\s+(like|likes|want|wants|have|has|know|knows|go|goes|eat|eats|need|needs|understand|understands|speak|speaks|work|works)\b/gi,(m,a,v)=>{const pl=/^(i|you|we|they)$/i.test(a)||/s$/i.test(a)&&!/^(this|his|its)$/i.test(a);const base=v.toLowerCase()=='has'?'have':v.replace(/([^s])es$|s$/i,(m,c)=>c||'').replace(/^goe$/i,'go');return a+(pl?" don't ":" doesn't ")+base},"Câu phủ định dùng don't (hoặc doesn't với he, she, 1 người) + động từ, không dùng no: I don't like, my wife doesn't like."],
 [new RegExp('\\b(i|you|we|they|he|she)\\s+('+BEADJ+')\\b','gi'),(m,a,b)=>a+' '+({i:'am',you:'are',we:'are',they:'are',he:'is',she:'is'}[a.toLowerCase()])+' '+b,'Tiếng Anh cần am/is/are trước tính từ: I am happy (không nói I happy).'],
 [/\b(i|you|we|they)\s+very\s+(like|love|want)\b/gi,(m,a,v)=>a+' really '+v,'Không nói I very like, hãy nói I really like (hoặc I like it very much).'],
 [/\ba\s+(?=[aeio]|u(?!ni|s[eu]|ro))/gi,()=>'an ','Trước từ bắt đầu bằng nguyên âm a, e, i, o, u dùng an: an apple.'],
 [/\b(two|three|four|five|six|seven|eight|nine|ten|many|\d+)\s+(cat|dog|apple|banana|book|car|ball|bird|egg|toy|friend|year|day|dollar|hour|minute|brother|sister|child)\b(?!s)/gi,(m,n,w)=>n+' '+(w.toLowerCase()=='child'?'children':w+'s'),'Nhiều hơn một thì danh từ thêm s: two cats.']
];
function localFix(text){
  let out=String(text),why=[];
  for(const [re,f,vi] of FIXES){const nx=out.replace(re,f);if(nx!=out){out=nx;if(!why.includes(vi))why.push(vi)}}
  out=out.replace(/(^|[.!?]\s+)i\b/g,(m,p)=>p+'I').replace(/\bi\b(?=['\s])/g,'I');
  return why.length?{en:out[0].toUpperCase()+out.slice(1),vi:why.join(' ')}:null;
}
const isVi=t=>/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(t);
function goodFix(said,fx){if(isVi(said)){fx.vi=fx.vi||'Câu tiếng Anh tương ứng';fx.tr=true;return true}
  const a=norm(said).split(' ').filter(Boolean),b=norm(fx.en).split(' ').filter(Boolean);if(!a.length||!b.length)return false;
  const keep=a.filter(w=>b.includes(w)||b.includes(w+'s')||b.includes(w.replace(/s$/,''))).length/a.length;
  return keep>=.6&&b.length<=a.length*1.8+2}
try{ST.fixes=(ST.fixes||[]).filter(f=>goodFix(f.said||'',{...f}));saveST()}catch(e){}
function showFix(d,fx){
  if(!fx||!fx.en||norm(fx.en)==norm(d.dataset.t||''))return false;
  const f=document.createElement('div');f.className='fix';
  f.innerHTML=`<b>${fx.tr?U('🇬🇧 In English','🇬🇧 Tiếng Anh nói là'):'✏️ '+U('Say it like this','Nói đúng hơn')}:</b> <button class="say1">🔊 ${esc(fx.en)}</button>${fx.vi?`<small>${esc(fx.vi)}</small>`:''}`;
  f.querySelector('button').onclick=()=>speak(fx.en);d.append(f);LS.fixes.push(fx);ST.fixes=[{en:fx.en,vi:fx.vi||'',said:d.dataset.t||''},...(ST.fixes||[]).filter(x=>x.en!=fx.en)].slice(0,30);saveST();return true;
}
function prompt(extra){
  const t=ALLT.find(x=>x.id==S.topic);
  const convo=S.hist.slice(-6).map(h=>(h.r=='ai'?P().name+': ':(h.n||GRADE.enName(curW()))+': ')+h.t+(h.alts&&h.alts.length>1?`   [speech recognizer also heard: ${h.alts.slice(0,4).map(a=>'"'+a+'"').join(', ')}]`:'')).join('\n')||'(start of conversation)';
  const gr=w=>GRADE.G[GRADE.get(w)];
  const who=S.duo?`You are talking with TWO Vietnamese siblings at the same time: ${GRADE.enName('o')} (older brother, a boy, ${gr('o').vi}) and ${GRADE.enName('y')} (younger brother, a boy, ${gr('y').vi}).
Older one: ${gr('o').en}
Younger one: ${gr('y').en}
Always call them by these English names. Address ONE child by name each turn and take turns (usually switch after an answer). Sometimes ask the older one to help or show the younger one, or ask both to say a phrase together. Praise both, never compare them. Set "to" to "o" for ${GRADE.enName('o')}, "y" for ${GRADE.enName('y')}, and use that child's level for "say" and "suggest".`:`The child is a boy. His English name is ${GRADE.enName(curW())}; call him by this name now and then.
`+gr(curW()).en;
  if(S.adult)return `You are ${P().name}, a friendly, patient and lightly humorous English coach for Vietnamese adults.
${window.ADULT_RULES}
In this lesson you role-play: ${t.role}. Situation: ${t.goal}. Move the scene forward step by step; after about 8 turns, end the scene politely and recap 3 key phrases.
Speak ONLY English in "say". This is practice: never ask for real personal numbers (SSN, card, account); use made-up examples.
${extra||''}
Conversation so far:
${convo}

Reply with JSON only, no other text: {"say": "your next line in the role-play, max 2 short sentences", "vi": "Vietnamese meaning of say", "suggest": ["2 or 3 natural replies the learner could say next"], "star": true if the learner's last answer was clear and correct else false, "fix": FIX, "trick": ""}`.replace('FIX',FIXSPEC);
  return `You are ${P().name}, a warm, very funny, slightly clumsy ${P().kind} who teaches spoken English to Vietnamese children through real conversation about daily life.
Be playful: silly sound effects (your own sound "${P().snd}", boing, splash), gentle jokes about yourself (your wobbly hat, your clumsy feet), funny surprises and imagination. Kids should giggle every couple of turns, but keep the English simple.
${who}
Today's topic: ${t.goal}. Keep the talk on this topic and move forward step by step; after about 8 turns, wrap up with a goodbye and a recap of 2 to 3 key phrases.
Speak ONLY English in "say". Never ask for personal details beyond first name and age. Keep content gentle and child safe. The child's words come from speech recognition of a young Vietnamese child speaking English, so words are often misheard ("I like track" may be "I like trucks", "bus" may come out as "boss"). Use the other things the recognizer heard, your last question, the topic and the answers you suggested to work out what the child most likely meant, and treat that as what they said. ALWAYS answer what the child actually said first, even when it does not answer your question (asked about buses, the child says "I like trucks": talk about trucks, then come back to the topic). Never ignore the child's words or repeat your question as if they said nothing. If you truly cannot tell, ask a simple choice question ("Do you like cars or trucks?"). If the child spoke Vietnamese, give the English for it and invite them to repeat.
${extra||''}
Conversation so far:
${convo}

Reply with JSON only, no other text: {"say": "what ${P().name} says next, max 2 short sentences", "vi": "Vietnamese meaning of say, for the parent", "suggest": ["2 or 3 very short English answers the child could say next"], "star": true if the child's last answer was a good English try else false, "fix": ${FIXSPEC}, "trick": one of "spin","wobble","flapfly","hatfly","joy" or "" for a funny owl move that fits${S.duo?', "to": "o" or "y"':''}}`;
}
const GEM_MODELS=['gemini-3.8-flash-lite','gemini-3.8-flash','gemini-flash-latest'];let gemThink=true;
async function callGemini(text,images){
  const parts=[{text}];for(const b of images||[]){const d=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});parts.push({inline_data:{mime_type:'image/jpeg',data:d.split(',')[1]}})}
  let last;for(const m of GEM_MODELS){
    const gc={responseMimeType:'application/json',maxOutputTokens:400,temperature:.7};if(gemThink)gc.thinkingConfig={thinkingLevel:'minimal'};
    const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:'POST',signal:AIS(),headers:{'content-type':'application/json','x-goog-api-key':gemKey},
      body:JSON.stringify({contents:[{role:'user',parts}],generationConfig:gc})});
    if(r.status==400||r.status==403){const j=await r.json().catch(()=>({}));const msg=JSON.stringify(j);if(/API_KEY|PERMISSION|api key/i.test(msg))throw {code:'bad_gem'};
      if(gemThink&&/thinking/i.test(msg)){gemThink=false;return callGemini(text,images)}last={code:'http'};continue}
    if(r.status==404){last={code:'http'};continue}
    if(r.status==429)throw {code:'rate_limited'};if(!r.ok){last={code:'http'};continue}
    const j=await r.json();const txt=((j.candidates||[])[0]?.content?.parts||[]).map(p=>p.text||'').join('');
    if(!txt){last={code:'empty'};continue}
    return JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1))}
  throw last||{code:'http'};
}
async function callApi(text,images){
  if(gemKey){try{return await callGemini(text,images)}catch(e){if(e&&e.code=='bad_gem'){status('Khoá Gemini không đúng, dùng AI dự phòng.');}if(!apiKey&&!AI_PROXY)throw e}}
  if(AI_PROXY){const imgs=[];for(const b of images||[]){const d=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});imgs.push(d.split(',')[1])}
    const r=await fetch(AI_PROXY,{method:'POST',signal:AIS(),headers:{'content-type':'application/json'},body:JSON.stringify({text,images:imgs})});
    if(!r.ok)throw {code:r.status==429?'rate_limited':'http'};const j=await r.json();if(j.error)throw {code:j.error};
    const txt=j.text||'';return JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1))}
  const content=[];
  for(const b of images||[]){const d=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});content.push({type:'image',source:{type:'base64',media_type:'image/jpeg',data:d.split(',')[1]}})}
  content.push({type:'text',text});
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal:AIS(),headers:{'content-type':'application/json','x-api-key':apiKey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
    body:JSON.stringify({model:'claude-opus-5-5',max_tokens:600,output_config:{effort:'low'},messages:[{role:'user',content}]})});
  if(!r.ok)throw {code:r.status==429?'rate_limited':r.status==401?'bad_key':'http'};
  const j=await r.json();if(j.stop_reason=='refusal')throw {code:'refusal'};
  const txt=(j.content||[]).filter(c=>c.type=='text').map(c=>c.text).join('');
  return JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1));
}
let aiOff=false,slowN=0;let aiCtl=null;const AIS=()=>aiCtl&&aiCtl.signal;
const FILL=['Hmm...','Ooh, let me think!','Good one!','Hmm, wait wait...'];
const hasAI=()=>!aiOff&&(!!sample||!!gemKey||!!apiKey||!!AI_PROXY);
async function ask(extra,images){
  if(!hasAI()){busy=true;setBtns();status(U('Calling ','Đang gọi ')+PV()+'...');await READY;busy=false}
  if(!hasAI())return offTurn(!!extra&&S.hist.length==0);
  busy=true;setBtns();$('owl').classList.add('think');status(PV()+U(' is thinking... hmm',' đang nghĩ... hừm hừm'));
  try{
    const p=prompt(extra);aiCtl=new AbortController();const ctl=aiCtl;let got=false;
    const fill=setTimeout(()=>{if(!got&&!S.adult)bubble(FILL[Math.floor(Math.random()*FILL.length)])},1200);
    const lim=images?15000:6000;const to=setTimeout(()=>ctl.abort(),lim);
    let r;try{r=await Promise.race([sample?sample.json(p,{cache:false,modelTier:'quick',...(images?{images}:{})}):callApi(p,images),
      new Promise((_,j)=>setTimeout(()=>j({code:'slow'}),lim+300))])}
    catch(e){if(e&&(e.code=='slow'||e.name=='AbortError'))throw {code:'slow'};throw e}
    finally{got=true;clearTimeout(fill);clearTimeout(to)}
    $('owl').classList.remove('think');
    if(!r||!r.say)throw {message:'no reply'};
    if(hunt&&r.star){hunt=null;$('found').hidden=true}
    S.hist.push({r:'ai',t:r.say});S.last=r.say;
    if(S.duo)setWho(r.to=='o'?'o':r.to=='y'?'y':(S.who=='o'?'y':'o'));
    if(r.star&&S.hist.length>1)addStar();else if(r.trick&&TRICKS.some(t=>t.c==r.trick))owlDo(r.trick);
    let fixed=false;if(r.fix&&r.fix.en&&lastMe&&!lastMe.querySelector('.fix')&&goodFix(lastMe.dataset.t||'',r.fix))fixed=showFix(lastMe,r.fix);
    addMsg('ai',r.say,r.vi);showSay(r.suggest);dots();
    busy=false;setBtns();status(r.star&&S.hist.length>2?U('Great job! +1 star','Giỏi quá! +1 sao'):PV()+U(' is talking...',' đang nói...'));
    if(fixed){await speak(r.fix.en);await new Promise(z=>setTimeout(z,300))}await speak(r.say);
    readyToTalk();
  }catch(e){
    busy=false;setBtns();$('owl').classList.remove('think');
    if(e&&e.code=='bad_key'){status('Khoá API không đúng, '+PV()+' dùng bài có sẵn nhé.');apiKey='';return offTurn(S.hist.length==0)}
    if(e&&e.code=='slow'&&!images){slowN=(slowN||0)+1;if(slowN>=3)aiOff=true;status(PV()+U(' is talking...',' trả lời nhanh bằng bài soạn sẵn nhé.'));if(!S.hist.length||S.hist[S.hist.length-1].r=='me')return offTurn(S.hist.filter(h=>h.r=='ai').length==0);return}
    if(!sample&&!images){aiOff=true;status(U('Let\'s keep talking!','AI đang nghỉ, '+PV()+' dùng bài soạn sẵn nhé.'));if(!S.hist.length||S.hist[S.hist.length-1].r=='me')return offTurn(S.hist.filter(h=>h.r=='ai').length==0);return}
    status(e&&e.code=='rate_limited'?PV()+U(' is a little tired. Try again soon!',' hơi mệt, đợi chút rồi thử lại nhé.'):e&&e.code=='not_granted'?'Cần cho phép AI để '+PV()+' trò chuyện.':U('Oops! Please try again.','Có lỗi nhỏ, bấm gửi lại nhé.'));
  }
}
function readyToTalk(){status(S.duo?GRADE.enName(S.who)+', it is your turn! Tap the mic and talk.':(dict||sr)?U('Tap the mic and talk!','Bấm nút micro rồi nói nhé!'):U('Tap an answer or type one.','Bấm câu gợi ý hoặc gõ câu trả lời.'))}

/* ---------- offline scripted mode ---------- */
async function offTurn(first){
  const L=OFF[S.topic];let pre='',preVi='';
  const lfx=!first&&lastMe&&lastMe.querySelector('.fix button');
  if(!first){addStar();const p=pick(S.adult?APRAISE:PRAISE);pre=(lfx?(S.adult?'Good try! ':'Good try! '):p[0].replace('{snd}',P().snd)+' ');preVi=lfx?'Cố gắng tốt! ':p[1].replace('{snd}',P().snd)+' ';if(lfx){await speak(lfx.textContent.replace('🔊','').trim());await new Promise(z=>setTimeout(z,300))}}
  if(step>=L.length){const p=S.adult?'Great job! You finished this situation. See you next time!':'Yay! We did it! You are an English superstar! Bye bye!';S.last=p;addMsg('ai',p,S.adult?'Tuyệt! Bạn đã hoàn thành tình huống này. Chọn tình huống khác nhé.':'Xong rồi! Con là ngôi sao tiếng Anh! Chọn chủ đề khác nhé.');showSay([]);owlDo('flapfly');finishTopic();await speak(p);status(U('All done! Pick another topic.','Xong chủ đề rồi! Chọn chủ đề khác nhé.'));return}
  let [say,vi,sug]=L[step++];const R=s=>s.replace(/Ollie/g,P().name);say=R(say);vi=R(vi);
  if(S.duo){if(!first)setWho(S.who=='o'?'y':'o');say=GRADE.enName(S.who)+', '+(/^I\b/.test(say)?say:say[0].toLowerCase()+say.slice(1));vi=nm(S.who)+' ơi, '+vi[0].toLowerCase()+vi.slice(1)}
  sug=sug.map(x=>me(R(x)));
  const full=pre+say;
  S.hist.push({r:'ai',t:full});S.last=full;addMsg('ai',full,preVi+vi);showSay(sug);dots();setBtns();
  if(first)status(PV()+U(' is talking...',' đang nói theo bài có sẵn.'));
  await speak(full);readyToTalk();
}
function finishTopic(){if(window.ROAD_EN_CB){const cb=window.ROAD_EN_CB;window.ROAD_EN_CB=null;setTimeout(()=>cb(1,1),300)}if(!LS.sum){LS.sum=1;setTimeout(summary,400)}S.done[S.topic]=1;try{localStorage.setItem('kidsEnDone',JSON.stringify(S.done))}catch(e){};renderTopics();renderPath();renderDash()}

function send(text,voice){
  text=(text||'').trim();if(!text||busy)return;
  const dd=dayST();dd.said++;ST.said++;LS.said++;saveST();goalTick();
  if(drill)return drillAnswer(text,voice);
  if(review.length)return reviewAnswer(text,voice);
  const d=addMsg('me',text);d.dataset.t=text;lastMe=d;const c=check(text,S.sug);const lf=localFix(text);if(lf)showFix(d,lf);
  if(voice&&S.sug&&S.sug.length){const ok=c.s>=.6;feedback(d,c,ok);if(!ok){noteHard(c.miss);
    if(!hasAI()&&retry<1){retry++;return tryAgain(c)}}}
  retry=0;S.hist.push({r:'me',t:text,n:S.duo?GRADE.enName(S.who):'',alts:voice&&lastAlts.length>1?lastAlts.filter(a=>norm(a)!=norm(text)):null});lastAlts=[];showSay([]);
  if(hasAI()&&S.hist.filter(h=>h.r=='me').length>=8)finishTopic();
  ask();
}
async function tryAgain(c){
  const line=pick(S.adult?['Almost! Try again: ','Close! Say it like this: ']:['Almost! Say it with me: ','So close! Try again: ','Oops, my ears are sleepy! One more time: '])+c.t;
  S.last=line;addMsg('ai',line,S.adult?'Gần đúng rồi! Bạn nói lại theo mẫu nhé.':'Gần đúng rồi! Con nói lại theo tớ nhé.');owlDo('wobble');await speak(line);readyToTalk();
}
/* ---------- review old words ---------- */
function makeReview(){
  const old=Object.keys(S.done).filter(k=>k!=S.topic&&VOCAB[k]&&isA(k)==S.adult).flatMap(k=>VOCAB[k].w);
  const hard=old.filter(w=>ST.hard[norm(w[0])]);
  const pool=[...hard,...old.sort(()=>Math.random()-.5)];const out=[];
  for(const w of pool){if(out.length>=1)break;if(!out.includes(w))out.push(w)}
  return out;
}
async function reviewAsk(){
  const w=review[0],t=ALLT.find(x=>x.id==S.topic);const line=pick(['One quick old word, then '+t.en+'! What is this?','Warm up first! What is this? Then we talk about '+t.en+'.']);
  S.last=line;const d=addMsg('ai',line,'Ôn 1 từ của bài cũ ('+w[2]+'), rồi mình học bài '+t.en+' nhé!');const s=document.createElement('span');s.className='pics big';s.textContent=w[1];d.append(s);
  bubble(w[1]+' ?');showSay([w[0]]);await speak(line);bubble(w[1]+' ?');readyToTalk();
}
async function reviewAnswer(text,voice){
  const w=review.shift();const d=addMsg('me',text);const c=check(text,[w[0]]);const ok=!voice||c.s>=.6;
  if(!ok&&c.s<.3){review=[];showSay([]);const t=ALLT.find(x=>x.id==S.topic);
    // the child talked about something else (often the new topic): don't drill the old word, answer them
    await speak('That one was '+w[0]+'! Now, '+t.en+'!');
    if(hasAI()){S.hist.push({r:'me',t:text,n:S.duo?GRADE.enName(S.who):''});return ask('The child just said "'+text.replace(/"/g,"'")+'". Reply warmly to exactly what they said, linking it to the topic, then ask one easy question about the topic.')}
    return startTalk()}
  feedback(d,c,ok);if(ok){addStar();await speak(pick(['Yes! ','Right! ','You remember! '])+w[0]+'!')}else{noteHard(c.miss);await speak('The word is '+w[0]+'. Say: '+w[0]+'!')}
  if(review.length)return reviewAsk();
  showSay([]);startTalk();
}
function startTalk(){ask(S.duo?'Start the conversation: greet both children by name in a funny way, then ask the younger one the first easy question about the topic.':'Start the conversation: greet the child in a funny way and ask the first easy question about the topic.')}
function setBtns(){
  const on=!!S.topic&&!busy;
  $('mic').disabled=!on||!(dict||sr);$('again').disabled=!S.last;$('slow').disabled=!S.last;$('snap').disabled=!on||!hasAI();
  $('typeI').disabled=!on;
}
function startTopic(id){
  if(locked())return;setTimeout(()=>{if(document.body.classList.contains('call'))sceneFor()},0);
  S.topic=id;S.hist=[];step=0;retry=0;S.last=null;drill=null;LS={stars:0,said:0,fixes:[]};$('log').innerHTML='';showSay([]);if(S.duo)setWho('y');
  const t=ALLT.find(x=>x.id==S.topic);$('tTitle').textContent=t.en;dots();
  const V=VOCAB[id];$('words').innerHTML=V?V.w.map((w,i)=>`<button data-i="${i}"><span>${w[1]}</span>${esc(w[0])}<small>${esc(w[2])}</small></button>`).join(''):'';
  $('chant').hidden=!V;
  $('pick').hidden=true;$('talk').hidden=false;owlDo('joy');
  setBtns();review=makeReview();if(review.length)reviewAsk();else startTalk();
}
$('topics').onclick=e=>{const b=e.target.closest('.topic');if(b)startTopic(b.dataset.id)};
$('words').onclick=e=>{const b=e.target.closest('button');if(!b)return;const w=VOCAB[S.topic].w[+b.dataset.i];owlDo('joy');status(w[0]+' = '+w[2]);speak(w[0])};
$('chant').onclick=async()=>{const V=VOCAB[S.topic];if(!V||busy)return;busy=true;setBtns();status(U('Let\'s say the rhyme! Clap your hands!','Cùng đọc to các câu mẫu nhé!'));
  for(const l of V.chant){owlDo(pick(['wobble','joy']));await speak(l)}busy=false;setBtns();bubble('Yay! Clap clap clap!');readyToTalk()};
/* ---------- daily goal and streak ---------- */
const dkey=t=>t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');
function streak(){let n=0;const t=new Date();if(!((ST.days[dkey(t)]||{}).said>0))t.setDate(t.getDate()-1);
  while((ST.days[dkey(t)]||{}).said>0){n++;t.setDate(t.getDate()-1)}return n}
function renderGoal(){const g=ST.goal||10,d=dayST().said,p=Math.min(1,d/g),st=streak();
  $('goal').innerHTML=`<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="5"/><circle cx="18" cy="18" r="15" fill="none" stroke="#2bb673" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(p*94.2).toFixed(1)} 94.2" transform="rotate(-90 18 18)"/></svg><span><b>${Math.min(d,g)}/${g}</b> câu hôm nay</span><span class="fire" title="Chuỗi ngày học">🔥 ${st} ngày</span>`;
  $('goal').classList.toggle('done',d>=g)}
function goalTick(){const g=ST.goal||10,d=dayST().said;renderGoal();
  if(d==g){confetti();bubble(S.adult?'Daily goal done! Great work!':'Wow! Daily goal done! You are a star!');status(U('Daily goal done! '+streak()+' day streak 🔥','Bạn đã xong mục tiêu hôm nay! Chuỗi '+streak()+' ngày liên tiếp 🔥'))}}
renderGoal();
/* ---------- speak-after-me practice ---------- */
const me=t=>t.replace(/\{me\}/g,GRADE.enName(curW()));
function drillList(){const L=OFF[S.topic]||[];const out=[];for(const t of L){const x=me((t[2]||[])[0]||'');if(x&&!out.includes(x))out.push(x)}
  const V=VOCAB[S.topic];if(out.length<5&&V)for(const c of V.chant){if(out.length>=6)break;out.push(c)}return out.slice(0,6)}
async function drillShow(){
  if(drill.i>=drill.list.length){const n=drill.ok,prev=drill.prev,pl=drill.last;drill=null;$('drillBox').hidden=true;showSay(prev);S.last=pl;
    const p=`Practice done! ${n} great sentences!`;addMsg('ai',p,'Xong phần luyện nói! '+n+' câu nói tốt.');confetti();await speak(p);
    if(S.hist.length)readyToTalk();else startTalk();return}
  drill.tries=0;const ph=drill.list[drill.i];
  $('drillBox').hidden=false;$('drillBox').innerHTML=`<div class="dhead">${U('Say it','Luyện nói')} ${drill.i+1}/${drill.list.length}</div><button class="dphrase">🔊 ${esc(ph)}</button><p class="note">${U('Listen, then tap the mic and say it out loud.','Nghe rồi bấm nút micro và nói lại thật to nhé.')}</p><div class="dres" id="dres"></div><div class="drow"><button class="btn" id="dSlow">${U('Slowly','Nói chậm')}</button><button class="btn" id="dSkip">${U('Next one','Câu khác')}</button><button class="btn" id="dStop">${U('Stop','Dừng luyện')}</button></div>`;
  $('drillBox').querySelector('.dphrase').onclick=()=>speak(ph);$('dSlow').onclick=()=>speak(ph,true);
  $('dSkip').onclick=()=>{drill.i++;drillShow()};$('dStop').onclick=()=>{drill.i=drill.list.length;drillShow()};
  S.sug=[ph];S.last=ph;showSay([]);await speak(ph);status((dict||sr)?U('Your turn! Tap the mic and say it.','Đến lượt bạn! Bấm nút micro rồi nói theo.'):U('Type it and tap Send.','Gõ lại câu này rồi bấm Gửi nhé.'));
}
async function drillAnswer(text,voice){
  const ph=drill.list[drill.i];const c=check(text,[ph]);const sc=Math.round(c.s*100);const r=$('dres');
  const good=c.s>=.8;r.innerHTML=`<div class="score ${good?'ok':'try'}">${sc}%</div><div>${norm(ph).split(' ').map(w=>c.miss.includes(w)?`<mark>${esc(w)}</mark>`:esc(w)).join(' ')}</div><small>${U('You said','Bạn nói')}: ${esc(text)}</small>`;
  if(good){drill.ok++;addStar();await speak(pick(S.adult?APRAISE:PRAISE)[0].replace('{snd}',P().snd));drill.i++;setTimeout(drillShow,500);return}
  noteHard(c.miss);drill.tries++;
  if(drill.tries>=2){await speak('Good try! Next one.');drill.i++;setTimeout(drillShow,400);return}
  await speak('Almost! Listen again. '+ph);status(U('Try again! Look at the yellow words.','Thử lại nhé! Chú ý các từ tô vàng.'));
}
$('drillBtn').onclick=()=>{if(busy||!S.topic)return;stopTalk();$('quizBox').hidden=true;drill={list:drillList(),i:0,ok:0,tries:0,prev:S.sug||[],last:S.last};if(!drill.list.length){drill=null;return}drillShow()};
/* ---------- quick quiz ---------- */
function quizPool(){return Object.keys(VOCAB).filter(k=>isA(k)==S.adult&&k!=S.topic).flatMap(k=>VOCAB[k].w)}
let quiz=null;
async function quizShow(){
  const box=$('quizBox');
  if(quiz.i>=quiz.qs.length){box.innerHTML=`<div class="dhead">${U('Quiz done!','Đố vui xong!')}</div><p class="qend">${U('Score:','Đúng')} ${quiz.ok}/${quiz.qs.length} ${quiz.ok==quiz.qs.length?'🏆':'👍'}</p><button class="btn blue" id="qClose">${U('Keep talking','Tiếp tục nói chuyện')}</button>`;
    if(quiz.ok==quiz.qs.length)confetti();$('qClose').onclick=()=>{box.hidden=true;quiz=null;if(!S.hist.length)startTalk();else readyToTalk()};await speak(quiz.ok==quiz.qs.length?'Perfect score!':'Well done!');return}
  const [w,opts]=quiz.qs[quiz.i];const kid=!S.adult&&!!GRADE.G[GRADE.get(curW())].little;
  box.innerHTML=`<div class="dhead">${U('Quiz','Đố vui')} ${quiz.i+1}/${quiz.qs.length}</div>`+(S.adult?`<button class="dphrase">🔊 ${esc(w[0])} ${w[1]}</button><p class="note">Nghĩa tiếng Việt là gì?</p>`:kid?`<button class="dphrase">🔊 Listen</button><p class="note">Tap the right picture!</p>`:`<button class="dphrase">🔊 ${esc(w[0])}</button><p class="note">Which picture is it?</p>`)+
    `<div class="qopts ${S.adult?'txt':''}">${opts.map((o,i)=>`<button data-i="${i}">${S.adult?esc(o[2]):`<span>${o[1]}</span>`}</button>`).join('')}</div>`;
  const say=()=>speak(S.adult?w[0]:'Listen! Which picture is '+w[0]+'?');box.querySelector('.dphrase').onclick=say;
  box.querySelector('.qopts').onclick=async e=>{const b=e.target.closest('button');if(!b||quiz.lock)return;quiz.lock=true;const o=opts[+b.dataset.i];
    if(o===w){b.classList.add('ok');quiz.ok++;addStar();await speak(pick(['Yes!','Correct!','You got it!'])+' '+w[0]+'!')}
    else{b.classList.add('no');box.querySelectorAll('.qopts button')[opts.indexOf(w)].classList.add('ok');noteHard([norm(w[0])]);await speak('Oops! The answer is '+w[0]+'.')}
    setTimeout(()=>{quiz.lock=false;quiz.i++;quizShow()},700)};
  await say();
}
$('quizBtn').onclick=()=>{if(busy||!S.topic)return;const V=VOCAB[S.topic];if(!V)return;stopTalk();drill=null;$('drillBox').hidden=true;
  const pool=quizPool();const qs=[...V.w].sort(()=>Math.random()-.5).slice(0,5).map(w=>{const ds=[...V.w.filter(x=>x!==w),...pool].sort(()=>Math.random()-.5).filter((x,i,a)=>x[1]!=w[1]&&x[2]!=w[2]&&a.findIndex(y=>y[1]==x[1])==i).slice(0,S.adult?3:2);return [w,[w,...ds].sort(()=>Math.random()-.5)]});
  quiz={qs,i:0,ok:0};$('quizBox').hidden=false;quizShow()};
/* ---------- lesson summary ---------- */
function summary(){if(!S.topic)return;const t=ALLT.find(x=>x.id==S.topic),V=VOCAB[S.topic];
  const d=document.createElement('div');d.className='summary';
  d.innerHTML=`<h3>🎉 ${U('All done','Hoàn thành tình huống')}: ${esc(t.en)}</h3><div class="sumk"><div><b>${LS.stars}</b>⭐ ${U('stars','sao')}</div><div><b>${LS.said}</b>${U('sentences','câu đã nói')}</div><div><b>${streak()}</b>🔥 ${U('day streak','ngày liên tiếp')}</div></div>`+
   (V?`<p class="note">${U('New words','Từ đã học')}</p><div class="sumw">${V.w.map(w=>`<button data-w="${esc(w[0])}">${w[1]} ${esc(w[0])}</button>`).join('')}</div>`:'')+
   (LS.fixes.length?`<p class="note">${U('Remember','Câu cần nhớ')}</p><div class="sumw">${LS.fixes.map(f=>`<button data-w="${esc(f.en)}">🔊 ${esc(f.en)}</button>`).join('')}</div>`:'')+
   `<div class="drow"><button class="btn fun" data-act="drill">${U('Say it again','Luyện nói lại')}</button>${V?`<button class="btn fun" data-act="quiz">${U('Quiz','Đố vui')}</button>`:''}<button class="btn blue" data-act="next">${U('Next lesson','Bài tiếp theo')}</button></div>`;
  d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.w)return speak(b.dataset.w);
    if(b.dataset.act=='drill')$('drillBtn').click();else if(b.dataset.act=='quiz')$('quizBtn').click();
    else{const P2=PL().flatMap(w=>w[1]);const nx=P2.find(id=>!S.done[id])||TL()[0].id;startTopic(nx)}};
  $('log').append(d);d.scrollIntoView({behavior:'smooth',block:'nearest'})}
/* ---------- weekly path ---------- */
function renderPath(){
  const PATH=PL();if(!PATH.length){$('path').hidden=true;return}$('path').hidden=false;
  let wi=PATH.findIndex(w=>w[1].some(id=>!S.done[id]));if(wi<0)wi=PATH.length-1;
  const [title,ids]=PATH[wi];const next=ids.find(id=>!S.done[id])||ids[0];const nt=ALLT.find(t=>t.id==next);
  $('path').innerHTML=`<div class="pathhead"><b>${esc(title)}</b><span>${ids.filter(i=>S.done[i]).length}/${ids.length} ${U('topics','chủ đề')}</span></div>
   <div class="pathrow">${ids.map(id=>{const t=ALLT.find(x=>x.id==id);return `<button class="chip ${S.done[id]?'done':''}" data-id="${id}">${S.done[id]?'✓ ':''}${esc(t.en)}</button>`}).join('')}</div>
   <button class="btn blue go" data-id="${next}">${U('Next','Học tiếp')}: ${esc(nt.en)}</button>`;
}
$('path').onclick=e=>{const b=e.target.closest('[data-id]');if(b)startTopic(b.dataset.id)};
$('back').onclick=()=>{S.topic=null;review=[];drill=null;stopTalk();$('pick').hidden=false;$('talk').hidden=true;setBtns();status(U(...PICKT))};
$('again').onclick=()=>S.last&&speak(S.last);
$('slow').onclick=()=>S.last&&speak(S.last,true);
$('typeF').onsubmit=e=>{e.preventDefault();const v=$('typeI').value;$('typeI').value='';send(v)};
$('saveGem').onclick=()=>{const v=$('gemKey').value.trim();aiOff=false;if(v&&!v.startsWith('•')){gemKey=v;try{localStorage.setItem('kidsEnGem',v)}catch(e){}$('gemKey').value='••••••••';$('gemNote').textContent='Đã lưu khoá Gemini. '+PV()+' sẽ trò chuyện bằng Gemini.'}
  else if(!v){gemKey='';try{localStorage.removeItem('kidsEnGem')}catch(e){}$('gemNote').textContent='Đã xoá khoá Gemini.'}setBtns()};
$('saveKey').onclick=()=>{const v=$('apiKey').value.trim();if(v&&!v.startsWith('•')){apiKey=v;try{localStorage.setItem('kidsEnKey',v)}catch(e){}$('apiKey').value='••••••••';$('keyNote').textContent='Đã lưu. '+PV()+' sẽ trò chuyện bằng AI.'}
  else if(!v){apiKey='';try{localStorage.removeItem('kidsEnKey')}catch(e){}$('keyNote').textContent='Đã xoá khoá. '+PV()+' dùng bài có sẵn.'}setBtns()};

/* ---------- listening ---------- */
let lastAlts=[];
// pick the recognizer guess that best fits what we expect: suggested answers, topic words, names
function bestAlt(a){if(!a||a.length<2)return (a&&a[0])||'';const V=(VOCAB[S.topic]||{w:[]}).w.map(w=>w[0]);
  const sc=t=>{let s=check(t,S.sug||[]).s*2;const ws=norm(t).split(' ');for(const v of V)if(ws.some(x=>near(norm(v).split(' ').pop(),x)))s+=.6;return s};
  let best=a[0],bs=sc(a[0])+.3;for(const t of a.slice(1)){const x=sc(t);if(x>bs){bs=x;best=t}}return best}
function flush(){const t=(heard+' '+part).trim();heard='';part='';if(t)send(t,true)}
function setListen(on){listening=on;$('mic').classList.toggle('on',on);$('stage').classList.toggle('listening',on);if(on)status(PV()+U(' is listening... talk now!',' đang nghe... mời bạn nói!'))}
$('mic').onclick=()=>{
  if(dict){
    if(listening){dict.stop().catch(()=>{}).then(()=>setTimeout(flush,150));return}
    stopTalk();heard='';part='';
    dict.start().catch(e=>status(e&&e.code=='not_granted'?U('The mic is off. Tap an answer or type.','Micro chưa được cho phép. Bạn gõ hoặc bấm câu gợi ý nhé.'):U('The mic did not start. Try again!','Chưa bật được micro, thử lại nhé.')));return;
  }
  if(sr){
    if(listening){try{sr.stop()}catch(e){}return}
    stopTalk();heard='';part='';try{sr.start()}catch(e){status(U('The mic did not start. Try again!','Chưa bật được micro, thử lại nhé.'))}
  }
};
const SR=window.MIC.SR;
function setupSR(){
  if(!SR)return;
  sr=new SR();sr.lang='en-US';sr.interimResults=true;sr.continuous=false;sr.maxAlternatives=5;
  sr.onstart=()=>setListen(true);
  sr.onresult=e=>{let f='',p='',alts=[];for(const r of e.results){if(r.isFinal){const a=[...Array(r.length).keys()].map(i=>r[i].transcript.trim()).filter(Boolean);alts=a;f+=bestAlt(a)+' '}else p+=r[0].transcript}heard=f.trim();part=p;if(alts.length)lastAlts=alts;status(U('You said: ','Bạn nói: ')+(heard+' '+part).trim())};
  sr.onerror=e=>{if(e.error=='not-allowed')status('Micro chưa được cho phép. Bấm biểu tượng ổ khoá trên thanh địa chỉ để cho phép nhé.');else if(e.error=='service-not-allowed')status('Máy chưa bật nhận giọng nói. Mở Cài đặt > Cài đặt chung > Bàn phím, bật Đọc chính tả nhé.');else if(e.error!='aborted')status(U('I can\'t hear you. Tap the mic and talk louder!',PV()+' chưa nghe thấy gì, bấm lại và nói to hơn nhé!'))};
  sr.onend=()=>{setListen(false);setTimeout(flush,100)};
}

/* ---------- camera ---------- */
$('camOn').onclick=async()=>{
  if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;$('camBox').hidden=true;$('camOn').textContent=U('Camera on','Bật camera');$('snap').hidden=!hasAI();return}
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:640,height:480},audio:false});
    $('seeYou').textContent=U('I can see you!','Đã thấy bạn rồi!');
    $('video').srcObject=stream;$('camBox').hidden=false;$('camOn').textContent=U('Camera off','Tắt camera');$('snap').hidden=!hasAI();
    owlDo('joy');speak(pick(['Peekaboo! I see you!','Hello there! I can see you! Wave to me!','Wow! Nice smile!']));
  }catch(e){$('camOn').hidden=true;$('snap').hidden=!hasAI();$('capNote').textContent='Không mở được webcam ở đây. '+U('Bé','Bạn')+' vẫn có thể chụp ảnh đồ vật cho '+PV()+' xem.'}
};
$('snap').onclick=async()=>{
  if(stream){const v=$('video'),c=document.createElement('canvas');const k=Math.min(1,900/Math.max(v.videoWidth,v.videoHeight));c.width=v.videoWidth*k;c.height=v.videoHeight*k;c.getContext('2d').drawImage(v,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));if(blob)showThing(blob);return}
  $('cam').click();
};
$('cam').onchange=async()=>{const f=$('cam').files[0];$('cam').value='';if(f)showThing(await shrink(f))};
function showThing(blob){
  if(!S.topic&&!hunt){status(U('Pick a topic first!','Chọn một chủ đề trước nhé!'));return}
  if(hunt){S.hist.push({r:'me',t:'(shows you something on camera)',n:S.duo?GRADE.enName(S.who):''});addMsg('me','','',URL.createObjectURL(blob));
    return ask(`Treasure hunt game: you asked the child to find ${hunt[0]}. Look at the photo. If they found it, celebrate wildly with a funny sound and set star true. If not, giggle kindly, say what you see, and encourage them to keep looking (star false).`,[blob])}
  S.hist.push({r:'me',t:'(shows you something on camera)',n:S.duo?GRADE.enName(S.who):''});addMsg('me','','',URL.createObjectURL(blob));
  ask('The child just showed you something on camera. Name the main thing in English simply, say something funny about it, and ask the child one easy question about it. If it is just a face, compliment their smile and ask how they feel.',[blob]);
}
async function shrink(f){
  try{const bm=await createImageBitmap(f);const k=Math.min(1,900/Math.max(bm.width,bm.height));
  const c=document.createElement('canvas');c.width=bm.width*k;c.height=bm.height*k;c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
  return await new Promise(r=>c.toBlob(b=>r(b||f),'image/jpeg',.85))}catch(e){return f}
}

/* ---------- treasure hunt ---------- */
$('huntBtn').onclick=async()=>{
  if(locked())return;hunt=pick(HUNTS);
  if(!S.topic){S.topic='play';$('tTitle').textContent='Treasure hunt';$('log').innerHTML='';$('words').innerHTML='';$('chant').hidden=true;$('pick').hidden=true;$('talk').hidden=false;S.hist=[]}
  const line=`Treasure hunt! Can you find ${hunt[0]}? Go, go, go!`;S.last=line;addMsg('ai',line,'Trò chơi tìm kho báu! Con tìm '+hunt[1]+' nhé!');showSay([]);
  $('found').hidden=false;$('found').textContent=stream&&hasAI()?'Show '+PV()+' on camera':'I found it!';owlDo('flapfly');setBtns();await speak(line);
  status(stream&&hasAI()?'Find it, show it to the camera, and tap the blue button!':'Find it, then tap "I found it!"');
};
$('found').onclick=async()=>{if(!hunt)return;
  if(stream&&hasAI())return $('snap').click();
  const h=hunt;hunt=null;$('found').hidden=true;addStar();const l=`${P().snd}! You found ${h[0]}! You are a super explorer!`;S.last=l;addMsg('ai',l,'Con tìm được rồi! Nhà thám hiểm siêu đẳng!');await speak(l);readyToTalk()};
/* ---------- time limit and parent dashboard ---------- */
function sess(){const now=Date.now();if(!ST.sess||now-ST.sess.last>3600e3)ST.sess={sec:0,last:now};return ST.sess}
const locked=()=>!$('lock').hidden;
let lockQ=0;
async function timeUp(){
  if(locked())return;stopTalk();try{sr&&sr.abort()}catch(e){}try{dict&&dict.stop()}catch(e){}
  const a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8);lockQ=a+b;$('lockQ').textContent=`Bố mẹ: ${a} + ${b} = ?`;$('lockA').value='';
  $('lockPal').innerHTML=drawPal(P());$('lock').hidden=false;
  const h=new Date().getHours();await speak(h>=19?`${P().snd}! Great job today! Now it is time to rest. Good night, sweet dreams!`:`${P().snd}! Great job today! Now let's take a break. Go play and drink some water! See you later!`);
}
$('lockGo').onclick=()=>{if(+$('lockA').value===lockQ){sess().sec=Math.max(0,(ST.limit-10)*60);saveST();$('lock').hidden=true}else $('lockA').value=''};
setInterval(()=>{if(!S.topic||S.adult||document.hidden||locked())return;const s=sess();s.sec++;s.last=Date.now();dayST().sec++;if(s.sec%10==0)saveST();
  if(ST.limit&&s.sec>=ST.limit*60)timeUp()},1000);
$('limitSel').value=String(ST.limit||0);
$('limitSel').onchange=()=>{ST.limit=+$('limitSel').value;saveST()};
function renderDash(){
  const d=dayST();const days=[...Array(7)].map((_,i)=>{const t=new Date();t.setDate(t.getDate()-6+i);const k=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');return [['CN','T2','T3','T4','T5','T6','T7'][t.getDay()],Math.round(((ST.days[k]||{}).sec||0)/60)]});
  const mx=Math.max(5,...days.map(x=>x[1]));const hard=Object.entries(ST.hard).sort((a,b)=>b[1]-a[1]).slice(0,10);
  $('dash').innerHTML=`<div class="kpis"><div><b>${Math.round(d.sec/60)}</b>phút hôm nay</div><div><b>${d.said}</b>câu hôm nay</div><div><b>${ST.said}</b>câu tất cả</div><div><b>${TL().filter(t=>S.done[t.id]).length}/${TL().length}</b>${S.adult?'tình huống (Ba Mẹ)':'chủ đề đã học'}</div></div>
  <p class="note">Phút học 7 ngày qua</p><div class="bars">${days.map(x=>`<div><i style="height:${Math.round(x[1]/mx*100)}%"></i><span>${x[1]}</span><small>${x[0]}</small></div>`).join('')}</div>
  <p class="note">Từ ${U('bé','bạn')} còn khó (bấm để nghe)</p><div class="hard">${hard.length?hard.map(h=>`<button data-w="${esc(h[0])}">${esc(h[0])} <small>${h[1]}</small></button>`).join(''):`<span class="note">Chưa có, ${U('bé','bạn')} nói tốt lắm!</span>`}</div>
  <p class="note">Sổ câu đã sửa (bấm để nghe câu đúng)</p><div class="fixbook">${(ST.fixes||[]).length?ST.fixes.slice(0,12).map(f=>`<button data-w="${esc(f.en)}"><s>${esc(f.said)}</s> → <b>${esc(f.en)}</b>${f.vi?`<small>${esc(f.vi)}</small>`:''}</button>`).join(''):'<span class="note">Chưa có câu nào cần sửa.</span>'}</div>`;
}
$('dash').onclick=e=>{const b=e.target.closest('[data-w]');if(b)speak(b.dataset.w)};
$('parentBox').addEventListener('toggle',renderDash);
$('resetStats').onclick=()=>{if($('resetStats').dataset.sure){ST={days:{},said:0,hard:{},limit:ST.limit};S.done={};S.stars=0;saveST();try{localStorage.setItem('kidsEnDone','{}')}catch(e){}renderStars();renderTopics();renderPath();renderDash();$('resetStats').textContent='Đã xoá';delete $('resetStats').dataset.sure}
  else{$('resetStats').dataset.sure=1;$('resetStats').textContent='Bấm lần nữa để xoá hết'}};
renderPath();
/* ---------- confetti ---------- */
function confetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cv=$('confetti'),x=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;
  const cols=['#ff5d8f','#2f6fec','#1fae6b','#ff9f1c','#ffd23f','#9b5de5'];
  const P=Array.from({length:90},()=>({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*14,vy:-Math.random()*12-4,s:Math.random()*8+5,c:pick(cols),r:Math.random()*6}));
  let n=0;(function f(){x.clearRect(0,0,cv.width,cv.height);for(const p of P){p.vy+=.4;p.x+=p.vx;p.y+=p.vy;p.r+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()}
    if(++n<90)requestAnimationFrame(f);else x.clearRect(0,0,cv.width,cv.height)})();
}

/* ---------- start ---------- */
const READY=(async()=>{
  const inClaude=/claudeusercontent|claude\.ai/.test(location.hostname);
  if(inClaude)for(let i=0;i<50&&!(window.claude&&window.claude.use);i++)await new Promise(r=>setTimeout(r,100));
  const u=window.claude&&window.claude.use?(n=>window.claude.use(n)):null;
  if(u)[sample,tts,dict]=await Promise.all(['sample','tts','dictation'].map(n=>Promise.race([u(n).catch(()=>null),new Promise(r=>setTimeout(()=>r(null),20000))])));
  if(sample){try{const l=await sample.limits();if(!l.images)sample.noImg=1}catch(e){}}
  if(!dict)setupSR();
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||inClaude){$('camOn').hidden=true}
  $('snap').hidden=!hasAI()||(!$('camOn').hidden&&!stream);
  $('aiNote').textContent=sample?'Đang dùng AI của claude.ai.':gemKey?'Đang dùng AI Gemini bằng khoá đã lưu trên máy này.':AI_PROXY?'Đang dùng AI qua máy chủ riêng của gia đình.':apiKey?'Đang dùng AI bằng khoá đã lưu trên máy này.':'Chưa có AI: bạn học nói theo bài soạn sẵn.';
  if(!dict&&!sr)$('capNote').textContent='Trình duyệt này chưa nghe được giọng nói. Dùng Chrome hoặc Edge để nói nhé, ở đây hãy bấm câu gợi ý.';
  setBtns();
})();
setBtns();
/* ---------- badges ---------- */
const BADGES=[['s5','⭐',5,'Ngôi sao nhỏ','Đạt 5 sao đầu tiên'],['s20','🌟',20,'Siêu sao','Đạt 20 sao'],['s50','🏅',50,'Nhà vô địch','Đạt 50 sao'],['s100','🏆',100,'Huyền thoại','Đạt 100 sao'],
 ['d3','🔥',-3,'Chăm chỉ','Học 3 ngày liên tiếp'],['d7','💎',-7,'Kiên trì','Học 7 ngày liên tiếp'],['t5','📚',-105,'Nhà thám hiểm','Học xong 5 chủ đề']];
let bq=[];
function checkBadges(){ST.badges=ST.badges||{};const st=streak(),tn=Object.keys(S.done).length;
  for(const [id,ic,n,name,desc] of BADGES){if(ST.badges[id])continue;const ok=n>0?S.stars>=n:n>-100?st>=-n:tn>=-n-100;if(ok){ST.badges[id]=today();bq.push([ic,name,desc])}}
  saveST();if(bq.length&&$('badgePop').hidden)showBadge()}
function showBadge(){const b=bq.shift();if(!b)return;$('bIcon').textContent=b[0];$('bName').textContent=b[1];$('bDesc').textContent=b[2];$('badgePop').hidden=false;confetti();speak(S.adult?'New badge! Well done!':'Yay! A new badge for you!')}
$('bOk').onclick=()=>{$('badgePop').hidden=true;setTimeout(showBadge,300)};
/* ---------- video call mode ---------- */
let callT=null,callS=0;
function sceneFor(){const V=VOCAB[S.topic];$('scene').textContent=V?V.w.map(w=>w[1]).join(' '):'☁️ ⭐ ☁️'}
$('callBtn').onclick=()=>{const on=!document.body.classList.contains('call');document.body.classList.toggle('call',on);$('callBar').hidden=!on;
  $('callBtn').textContent=on?U('📴 End call','📴 Kết thúc gọi'):UI.callBtn[S.adult?1:0];$('callBtn').classList.toggle('end',on);
  if(on){$('callWho').textContent=U('On a call with ','Đang gọi với ')+PV();sceneFor();callS=0;$('callTime').textContent='00:00';
    callT=setInterval(()=>{callS++;$('callTime').textContent=String(Math.floor(callS/60)).padStart(2,'0')+':'+String(callS%60).padStart(2,'0')},1000);
    if($('camBox').hidden&&!$('camOn').hidden)$('camOn').click();if(!S.last)speak(S.adult?`Hi! This is ${P().name}. Can you see me?`:`${P().snd}! Hi! It's ${P().name}! I can see you! Let's talk!`)}
  else{clearInterval(callT);if(!$('camBox').hidden)$('camOn').click()}};
async function aiJSON(text){if(!gemKey&&!apiKey&&!AI_PROXY)return null;aiCtl=new AbortController();const c=aiCtl;const t=setTimeout(()=>c.abort(),20000);try{return await callApi(text)}finally{clearTimeout(t)}}
window.APP={norm,near,nameParts,confetti,addStar,owlDo,bubble,status,setKid,aiJSON,startTopic:id=>startTopic(id),isAdult:()=>S.adult};
}
/* v31: block pinch zoom on iOS Safari (it ignores user-scalable=no) */
['gesturestart','gesturechange','gestureend'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
