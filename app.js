{
const TOPICS=window.TOPICS,OFF=window.OFF,PALS=window.PALS;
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
let S={pal:'owl',kid:4,duo:false,who:'y',topic:null,hist:[],stars:0,last:null,done:{}};
try{S.pal=localStorage.getItem('kidsEnPal')||'owl';if(!PALS[S.pal])S.pal='owl';S.stars=+localStorage.getItem('kidsEnStars')||0;S.done=JSON.parse(localStorage.getItem('kidsEnDone')||'{}')}catch(e){}
let sample=null,tts=null,dict=null,sr=null,busy=false,listening=false,heard='',part='',step=0,stream=null,apiKey='';
try{apiKey=localStorage.getItem('kidsEnKey')||''}catch(e){}
$('apiKey').value=apiKey?'••••••••':'';

/* ---------- pals ---------- */
const P=()=>PALS[S.pal];
function renderPals(){$('pals').innerHTML=Object.entries(PALS).map(([k,p])=>`<button data-k="${k}" aria-pressed="${k==S.pal}"><svg viewBox="-10 -45 320 330">${drawPal(p)}</svg>${p.vi}</button>`).join('')}
function setPal(k){S.pal=k;try{localStorage.setItem('kidsEnPal',k)}catch(e){}$('owl').innerHTML=drawPal(P());$('owl').setAttribute('aria-label',P().vi);renderPals()}
$('pals').onclick=e=>{const b=e.target.closest('button');if(!b)return;setPal(b.dataset.k);owlDo('joy');speak(`${P().snd}! Hi! I am ${P().name}, a little ${P().kind}. Let's talk!`)};
setPal(S.pal);
/* ---------- topics, stars ---------- */
function renderTopics(){$('topics').innerHTML=TOPICS.map(t=>`<button class="topic" data-id="${t.id}" style="background:${t.c}"><b>${esc(t.en)}</b><span>${esc(t.vi)}</span>${S.done[t.id]?'<em>Đã học</em>':''}</button>`).join('')}
renderTopics();
const LEVELS=[[0,'Cú con'],[10,'Cú tập bay'],[30,'Cú thông thái'],[60,'Cú siêu sao'],[100,'Vua cú']];
function renderStars(pop){$('starN').textContent=S.stars;$('level').textContent=LEVELS.filter(l=>S.stars>=l[0]).pop()[1];
  try{localStorage.setItem('kidsEnStars',S.stars)}catch(e){}
  if(pop){$('starN').parentNode.classList.remove('pop');void $('starN').offsetWidth;$('starN').parentNode.classList.add('pop');confetti()}}
renderStars();
function addStar(){S.stars++;renderStars(true);owlDo('joy')}
function dots(){const L=OFF[S.topic]?.length||5;const n=Math.min(L,S.hist.filter(h=>h.r=='me').length);$('dots').innerHTML=Array.from({length:L},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}

/* ---------- kids ---------- */
function setKid(k){S.duo=k=='d';if(!S.duo)S.kid=k;
  $('k4').setAttribute('aria-pressed',k==4);$('k7').setAttribute('aria-pressed',k==7);$('kd').setAttribute('aria-pressed',S.duo);
  $('duoSet').hidden=!S.duo;$('turn').hidden=!S.duo}
$('k4').onclick=()=>setKid(4);$('k7').onclick=()=>setKid(7);$('kd').onclick=()=>setKid('d');
const nm=w=>(($(w=='o'?'nO':'nY').value||'').trim()||(w=='o'?'Anh':'Em'));
function setWho(w){S.who=w;if(S.duo)S.kid=w=='o'?7:4;$('tO').textContent=nm('o');$('tY').textContent=nm('y');
  $('tO').setAttribute('aria-pressed',w=='o');$('tY').setAttribute('aria-pressed',w=='y')}
$('tO').onclick=()=>setWho('o');$('tY').onclick=()=>setWho('y');

/* ---------- chat ui ---------- */
function addMsg(who,text,vi,img){
  const d=document.createElement('div');d.className='msg '+who+(who=='me'&&S.duo&&S.who=='o'?' o':'');
  if(who=='me'&&S.duo){const n=document.createElement('b');n.textContent=nm(S.who);d.append(n)}
  if(img){const i=document.createElement('img');i.src=img;i.alt='Ảnh bé cho bạn học xem';d.append(i)}
  if(text){const p=document.createElement('div');p.textContent=text;d.append(p)}
  if(vi){const s=document.createElement('small');s.textContent=vi;d.append(s)}
  $('log').append(d);$('log').scrollTop=1e6;
}
function showSay(list){$('say').innerHTML=(list&&list.length?'<p>Bé có thể nói (bấm để gửi):</p>':'')+(list||[]).map(s=>`<button data-s="${esc(s)}">${esc(s)}</button>`).join('')}
$('say').onclick=e=>{const b=e.target.closest('button');if(b&&!busy)send(b.dataset.s)};

/* ---------- owl ---------- */
function owlDo(c){const o=$('owl');o.classList.remove(...TRICKS.map(t=>t.c));void o.getBoundingClientRect();o.classList.add(c);setTimeout(()=>o.classList.remove(c),1400)}
async function speak(text,slow){
  bubble(text);const stage=$('stage');stage.classList.add('talking');
  const rate=slow?.7:KID[S.kid].rate;
  try{
    if(tts){await tts.speak(text,{voice:P().voice,rate,language:'en'})}
    else if('speechSynthesis' in window){await new Promise(r=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=rate;u.pitch=P().pitch;
      const v=speechSynthesis.getVoices().find(v=>/en(-|_)(US|GB)/.test(v.lang)&&/female|samantha|zira|aria|jenny|google us/i.test(v.name))||speechSynthesis.getVoices().find(v=>/^en/.test(v.lang));if(v)u.voice=v;
      u.onend=u.onerror=r;speechSynthesis.speak(u);setTimeout(r,15000)})}
  }catch(e){}
  stage.classList.remove('talking');
}
function stopTalk(){try{tts&&tts.stop()}catch(e){};try{speechSynthesis.cancel()}catch(e){}}
$('trick').onclick=()=>{const t=pick(TRICKS);owlDo(t.c);status(t.vi);speak(t.en)};
$('joke').onclick=()=>{const j=pick(JOKES);owlDo('wobble');status(j[1]);speak(j[0]+' Ha ha ha!')};

/* ---------- AI ---------- */
function prompt(extra){
  const t=TOPICS.find(x=>x.id==S.topic);
  const convo=S.hist.map(h=>(h.r=='ai'?P().name+': ':(h.n||'Child')+': ')+h.t).join('\n')||'(start of conversation)';
  const who=S.duo?`You are talking with TWO Vietnamese siblings at the same time: ${nm('o')} (older brother, 7) and ${nm('y')} (younger, 4).
Older one: ${KID[7].rules.replace(/^The child is 7 years old, an early learner\. /,'')}
Younger one: ${KID[4].rules.replace(/^The child is 4 years old, a total beginner\. /,'')}
Address ONE child by name each turn and take turns (usually switch after an answer). Sometimes ask the older one to help or show the younger one, or ask both to say a phrase together. Praise both, never compare them. Set "to" to "o" for ${nm('o')}, "y" for ${nm('y')}, and use that child's level for "say" and "suggest".`:KID[S.kid].rules;
  return `You are ${P().name}, a warm, very funny, slightly clumsy ${P().kind} who teaches spoken English to Vietnamese children through real conversation about daily life.
Be playful: silly sound effects (your own sound "${P().snd}", boing, splash), gentle jokes about yourself (your wobbly hat, your clumsy feet), funny surprises and imagination. Kids should giggle every couple of turns, but keep the English simple.
${who}
Today's topic: ${t.goal}. Keep the talk on this topic and move forward step by step; after about 8 turns, wrap up with a goodbye and a recap of 2 to 3 key phrases.
Speak ONLY English in "say". Never ask for personal details beyond first name and age. Keep content gentle and child safe. Speech recognition may garble the child's words: guess kindly, and if the child spoke Vietnamese, give the English for it and invite them to repeat.
${extra||''}
Conversation so far:
${convo}

Reply with JSON only, no other text: {"say": "what ${P().name} says next, max 2 short sentences", "vi": "Vietnamese meaning of say, for the parent", "suggest": ["2 or 3 very short English answers the child could say next"], "star": true if the child's last answer was a good English try else false, "trick": one of "spin","wobble","flapfly","hatfly","joy" or "" for a funny owl move that fits${S.duo?', "to": "o" or "y"':''}}`;
}
async function callApi(text,images){
  const content=[];
  for(const b of images||[]){const d=await new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});content.push({type:'image',source:{type:'base64',media_type:'image/jpeg',data:d.split(',')[1]}})}
  content.push({type:'text',text});
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':apiKey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
    body:JSON.stringify({model:'claude-opus-5-5',max_tokens:2048,output_config:{effort:'low'},messages:[{role:'user',content}]})});
  if(!r.ok)throw {code:r.status==429?'rate_limited':r.status==401?'bad_key':'http'};
  const j=await r.json();if(j.stop_reason=='refusal')throw {code:'refusal'};
  const txt=(j.content||[]).filter(c=>c.type=='text').map(c=>c.text).join('');
  return JSON.parse(txt.slice(txt.indexOf('{'),txt.lastIndexOf('}')+1));
}
const hasAI=()=>!!sample||!!apiKey;
async function ask(extra,images){
  if(!sample&&!apiKey){busy=true;setBtns();status('Đang gọi '+P().vi+'...');await READY;busy=false}
  if(!hasAI())return offTurn(!!extra&&S.hist.length==0);
  busy=true;setBtns();status(P().vi+' đang nghĩ... hừm hừm');
  try{
    const p=prompt(extra);
    const r=sample?await sample.json(p,{cache:false,modelTier:'quick',...(images?{images}:{})}):await callApi(p,images);
    if(!r||!r.say)throw {message:'no reply'};
    S.hist.push({r:'ai',t:r.say});S.last=r.say;
    if(S.duo)setWho(r.to=='o'?'o':r.to=='y'?'y':(S.who=='o'?'y':'o'));
    if(r.star&&S.hist.length>1)addStar();else if(r.trick&&TRICKS.some(t=>t.c==r.trick))owlDo(r.trick);
    addMsg('ai',r.say,r.vi);showSay(r.suggest);dots();
    busy=false;setBtns();status(r.star&&S.hist.length>2?'Giỏi quá! +1 sao':P().vi+' đang nói...');
    await speak(r.say);
    readyToTalk();
  }catch(e){
    busy=false;setBtns();
    if(e&&e.code=='bad_key'){status('Khoá API không đúng, '+P().vi+' dùng bài có sẵn nhé.');apiKey='';return offTurn(S.hist.length==0)}
    status(e&&e.code=='rate_limited'?P().vi+' hơi mệt, đợi chút rồi thử lại nhé.':e&&e.code=='not_granted'?'Cần cho phép AI để '+P().vi+' trò chuyện.':'Có lỗi nhỏ, bấm gửi lại nhé.');
  }
}
function readyToTalk(){status(S.duo?'Đến lượt '+nm(S.who)+'! Bấm nút hồng rồi nói nhé.':(dict||sr)?'Bấm nút hồng rồi nói nhé!':'Bấm câu gợi ý hoặc gõ câu trả lời.')}

/* ---------- offline scripted mode ---------- */
async function offTurn(first){
  const L=OFF[S.topic];let pre='',preVi='';
  if(!first){addStar();const p=pick(PRAISE);pre=p[0].replace('{snd}',P().snd)+' ';preVi=p[1].replace('{snd}',P().snd)+' '}
  if(step>=L.length){const p='Yay! We did it! You are an English superstar! Bye bye!';S.last=p;addMsg('ai',p,'Xong rồi! Con là ngôi sao tiếng Anh! Chọn chủ đề khác nhé.');showSay([]);owlDo('flapfly');finishTopic();await speak(p);status('Xong chủ đề rồi! Chọn chủ đề khác nhé.');return}
  let [say,vi,sug]=L[step++];const R=s=>s.replace(/Ollie/g,P().name);say=R(say);vi=R(vi);sug=sug.map(R);
  if(S.duo){if(!first)setWho(S.who=='o'?'y':'o');say=nm(S.who)+', '+(/^I\b/.test(say)?say:say[0].toLowerCase()+say.slice(1));vi=nm(S.who)+' ơi, '+vi[0].toLowerCase()+vi.slice(1)}
  const full=pre+say;
  S.hist.push({r:'ai',t:full});S.last=full;addMsg('ai',full,preVi+vi);showSay(sug);dots();setBtns();
  if(first)status(P().vi+' đang nói theo bài có sẵn.');
  await speak(full);readyToTalk();
}
function finishTopic(){S.done[S.topic]=1;try{localStorage.setItem('kidsEnDone',JSON.stringify(S.done))}catch(e){};renderTopics()}

function send(text){
  text=(text||'').trim();if(!text||busy)return;
  S.hist.push({r:'me',t:text,n:S.duo?nm(S.who):''});addMsg('me',text);showSay([]);
  if(hasAI()&&S.hist.filter(h=>h.r=='me').length>=8)finishTopic();
  ask();
}
function setBtns(){
  const on=!!S.topic&&!busy;
  $('mic').disabled=!on||!(dict||sr);$('again').disabled=!S.last;$('slow').disabled=!S.last;$('snap').disabled=!on||!hasAI();
  $('typeI').disabled=!on;
}
$('topics').onclick=e=>{
  const b=e.target.closest('.topic');if(!b)return;
  S.topic=b.dataset.id;S.hist=[];step=0;S.last=null;$('log').innerHTML='';showSay([]);if(S.duo)setWho('y');
  const t=TOPICS.find(x=>x.id==S.topic);$('tTitle').textContent=t.en;dots();
  $('pick').hidden=true;$('talk').hidden=false;owlDo('joy');
  ask(S.duo?'Start the conversation: greet both children by name in a funny way, then ask the younger one the first easy question about the topic.':'Start the conversation: greet the child in a funny way and ask the first easy question about the topic.');
};
$('back').onclick=()=>{S.topic=null;stopTalk();$('pick').hidden=false;$('talk').hidden=true;setBtns();status('Chọn một chủ đề để bắt đầu nhé!')};
$('again').onclick=()=>S.last&&speak(S.last);
$('slow').onclick=()=>S.last&&speak(S.last,true);
$('typeF').onsubmit=e=>{e.preventDefault();const v=$('typeI').value;$('typeI').value='';send(v)};
$('saveKey').onclick=()=>{const v=$('apiKey').value.trim();if(v&&!v.startsWith('•')){apiKey=v;try{localStorage.setItem('kidsEnKey',v)}catch(e){}$('apiKey').value='••••••••';$('keyNote').textContent='Đã lưu. '+P().vi+' sẽ trò chuyện bằng AI.'}
  else if(!v){apiKey='';try{localStorage.removeItem('kidsEnKey')}catch(e){}$('keyNote').textContent='Đã xoá khoá. '+P().vi+' dùng bài có sẵn.'}setBtns()};

/* ---------- listening ---------- */
function flush(){const t=(heard+' '+part).trim();heard='';part='';if(t)send(t)}
function setListen(on){listening=on;$('mic').classList.toggle('on',on);$('stage').classList.toggle('listening',on);if(on)status(P().vi+' đang nghe... nói đi con!')}
$('mic').onclick=()=>{
  if(dict){
    if(listening){dict.stop().catch(()=>{}).then(()=>setTimeout(flush,150));return}
    stopTalk();heard='';part='';
    dict.start().catch(e=>status(e&&e.code=='not_granted'?'Micro chưa được cho phép. Bé gõ hoặc bấm câu gợi ý nhé.':'Chưa bật được micro, thử lại nhé.'));return;
  }
  if(sr){
    if(listening){try{sr.stop()}catch(e){}return}
    stopTalk();heard='';part='';try{sr.start()}catch(e){status('Chưa bật được micro, thử lại nhé.')}
  }
};
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function setupSR(){
  if(!SR)return;
  sr=new SR();sr.lang='en-US';sr.interimResults=true;sr.continuous=false;sr.maxAlternatives=1;
  sr.onstart=()=>setListen(true);
  sr.onresult=e=>{let f='',p='';for(const r of e.results)(r.isFinal?(f+=r[0].transcript+' '):(p+=r[0].transcript));heard=f.trim();part=p;status('Bé nói: '+(heard+' '+part).trim())};
  sr.onerror=e=>{if(e.error=='not-allowed')status('Micro chưa được cho phép. Bấm biểu tượng ổ khoá trên thanh địa chỉ để cho phép nhé.');else if(e.error=='no-speech')status(P().vi+' chưa nghe thấy gì, bấm lại và nói to hơn nhé!')};
  sr.onend=()=>{setListen(false);setTimeout(flush,100)};
}

/* ---------- camera ---------- */
$('camOn').onclick=async()=>{
  if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;$('camBox').hidden=true;$('camOn').textContent='Bật camera';$('snap').hidden=!hasAI();return}
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:640,height:480},audio:false});
    $('video').srcObject=stream;$('camBox').hidden=false;$('camOn').textContent='Tắt camera';$('snap').hidden=!hasAI();
    owlDo('joy');speak(pick(['Peekaboo! I see you!','Hello there! I can see you! Wave to me!','Wow! Nice smile!']));
  }catch(e){$('camOn').hidden=true;$('snap').hidden=!hasAI();$('capNote').textContent='Không mở được webcam ở đây. Bé vẫn có thể chụp ảnh đồ vật cho '+P().vi+' xem.'}
};
$('snap').onclick=async()=>{
  if(stream){const v=$('video'),c=document.createElement('canvas');const k=Math.min(1,900/Math.max(v.videoWidth,v.videoHeight));c.width=v.videoWidth*k;c.height=v.videoHeight*k;c.getContext('2d').drawImage(v,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));if(blob)showThing(blob);return}
  $('cam').click();
};
$('cam').onchange=async()=>{const f=$('cam').files[0];$('cam').value='';if(f)showThing(await shrink(f))};
function showThing(blob){
  if(!S.topic){status('Chọn một chủ đề trước nhé!');return}
  S.hist.push({r:'me',t:'(shows you something on camera)',n:S.duo?nm(S.who):''});addMsg('me','','',URL.createObjectURL(blob));
  ask('The child just showed you something on camera. Name the main thing in English simply, say something funny about it, and ask the child one easy question about it. If it is just a face, compliment their smile and ask how they feel.',[blob]);
}
async function shrink(f){
  try{const bm=await createImageBitmap(f);const k=Math.min(1,900/Math.max(bm.width,bm.height));
  const c=document.createElement('canvas');c.width=bm.width*k;c.height=bm.height*k;c.getContext('2d').drawImage(bm,0,0,c.width,c.height);
  return await new Promise(r=>c.toBlob(b=>r(b||f),'image/jpeg',.85))}catch(e){return f}
}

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
  if(!dict&&!sr)$('capNote').textContent='Trình duyệt này chưa nghe được giọng bé. Dùng Chrome hoặc Edge để bé nói nhé, ở đây bé bấm câu gợi ý.';
  setBtns();
})();
setBtns();
}
