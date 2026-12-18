// Học chữ tiếng Việt cho bé 4 tuổi: bảng chữ cái, ghép chữ, trò tìm chữ
{
const A=window.APP,$=i=>document.getElementById(i);
const pick=a=>a[Math.floor(Math.random()*a.length)];
// [chữ, tên đọc, từ ví dụ, hình, đọc cả câu]
const LET=[
 ['a','a','áo','👕','a, cái áo'],['ă','á','ăn','🍚','á, ăn cơm'],['â','ớ','ấm','🫖','ớ, cái ấm'],
 ['b','bờ','bò','🐄','bờ, con bò'],['c','cờ','cá','🐟','cờ, con cá'],['d','dờ','dê','🐐','dờ, con dê'],
 ['đ','đờ','đèn','💡','đờ, cái đèn'],['e','e','xe','🚗','e, xe ô tô'],['ê','ê','ếch','🐸','ê, con ếch'],
 ['g','gờ','gà','🐔','gờ, con gà'],['h','hờ','hoa','🌸','hờ, bông hoa'],['i','i','bi','🔮','i, hòn bi'],
 ['k','ca','kéo','✂️','ca, cái kéo'],['l','lờ','lá','🍃','lờ, chiếc lá'],['m','mờ','mèo','🐱','mờ, con mèo'],
 ['n','nờ','nơ','🎀','nờ, cái nơ'],['o','o','ong','🐝','o, con ong'],['ô','ô','ô','☂️','ô, cái ô'],
 ['ơ','ơ','cờ','🚩','ơ, lá cờ'],['p','pờ','pin','🔋','pờ, cục pin'],['q','quờ','quả','🍎','quờ, quả táo'],
 ['r','rờ','rùa','🐢','rờ, con rùa'],['s','sờ','sao','⭐','sờ, ngôi sao'],['t','tờ','tôm','🦐','tờ, con tôm'],
 ['u','u','cú','🦉','u, con cú'],['ư','ư','sư tử','🦁','ư, con sư tử'],['v','vờ','voi','🐘','vờ, con voi'],
 ['x','xờ','xe','🚗','xờ, xe ô tô'],['y','i dài','y tá','👩‍⚕️','i dài, cô y tá']
];
// [phụ âm, vần có dấu, chữ ghép, hình, nghĩa]
const GHEP=[
 ['b','a','ba','👨','ba'],['b','à','bà','👵','bà'],['b','ò','bò','🐄','con bò'],['b','é','bé','👶','em bé'],
 ['c','á','cá','🐟','con cá'],['c','ờ','cờ','🚩','lá cờ'],['g','à','gà','🐔','con gà'],['d','ê','dê','🐐','con dê'],
 ['l','á','lá','🍃','chiếc lá'],['m','ẹ','mẹ','👩','mẹ'],['n','ơ','nơ','🎀','cái nơ'],['h','ổ','hổ','🐯','con hổ'],
 ['x','e','xe','🚗','xe ô tô'],['c','ú','cú','🦉','con cú'],['v','ó','vó','🐴','vó ngựa'],['t','ô','tô','🥣','cái tô']
];
const COL=['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#4dabf7','#9775fa','#f783ac','#38d9a9'];
let viVoice=null;
function loadVoice(){const vs=speechSynthesis.getVoices();viVoice=vs.find(v=>/^vi/i.test(v.lang))||null;$('vNote').hidden=!!viVoice||!vs.length}
try{loadVoice();speechSynthesis.onvoiceschanged=()=>{loadVoice();A.voicesChanged&&A.voicesChanged()}}catch(e){}
function say(t){return new Promise(r=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='vi-VN';if(viVoice)u.voice=viVoice;u.rate=.8;u.pitch=1.15;u.onend=r;u.onerror=r;speechSynthesis.speak(u);setTimeout(r,6000)}catch(e){r()}})}
const big=(ch,i)=>`<b class="vl" style="--c:${COL[i%COL.length]}">${ch.toUpperCase()}<i>${ch}</i></b>`;
let mode='abc',gi=0,game=null;let busy=false;
// Đánh vần theo cách dạy lớp 1 hiện nay: cờ - a - ca - sắc - cá
const TONE={'\u0301':'sắc','\u0300':'huyền','\u0309':'hỏi','\u0303':'ngã','\u0323':'nặng'};
const CONS={b:'bờ',c:'cờ',k:'cờ',q:'cờ',d:'dờ','đ':'đờ',g:'gờ',h:'hờ',l:'lờ',m:'mờ',n:'nờ',p:'pờ',r:'rờ',s:'sờ',t:'tờ',v:'vờ',x:'xờ'};
function spell(g){const d=g[1].normalize('NFD');const tone=[...d].map(c=>TONE[c]).find(Boolean);
  const base=[...d].filter(c=>!TONE[c]).join('').normalize('NFC');const syl=g[0]+base;
  return [CONS[g[0]]||g[0],base,syl,...(tone?[tone,g[2]]:[])]}
function tabs(){for(const k of ['abc','ghep','game','write'])$('vt_'+k).setAttribute('aria-pressed',mode==k)}
function render(){tabs();const B=$('vBody');
 if(mode=='write'){window.WRITE.mount(B,'letters');return}
 if(mode=='abc'){B.innerHTML=`<p class="vhint">Bấm vào chữ để nghe đọc nhé!</p><div class="vgrid">${LET.map((l,i)=>`<button class="vcard" data-i="${i}" style="--c:${COL[i%COL.length]}"><span class="vbig">${l[0].toUpperCase()} ${l[0]}</span><span class="vpic">${l[3]}</span><span class="vword">${l[2].replace(l[0],`<u>${l[0]}</u>`)}</span></button>`).join('')}</div>`;return}
 if(mode=='ghep'){const g=GHEP[gi];B.innerHTML=`<p class="vhint">Ghép chữ ${gi+1}/${GHEP.length}: bấm "Ghép lại" nhé!</p>
  <div class="vmerge" id="vm"><span class="vt a">${g[0]}</span><span class="plus">+</span><span class="vt b">${g[1]}</span></div>
  <div class="vsteps" id="vsteps"></div>
  <div class="vres" id="vres" hidden><span class="vbig2">${g[2]}</span><span class="vpic2">${g[3]}</span><small>${g[4]}</small></div>
  <div class="vrow"><button class="btn" id="vPrev">◀</button><button class="btn blue big" id="vGo">Ghép lại</button><button class="btn" id="vNext">▶</button></div>`;
  $('vPrev').onclick=()=>{gi=(gi+GHEP.length-1)%GHEP.length;render()};$('vNext').onclick=()=>{gi=(gi+1)%GHEP.length;render()};
  $('vGo').onclick=async()=>{if(busy)return;busy=true;const st=spell(g);const box=$('vsteps');box.innerHTML='';
   for(let i=0;i<st.length;i++){const c=document.createElement('span');c.className='vstep'+(i==st.length-1?' last':'');c.textContent=st[i];box.append(c);
     if(i==2)$('vm').classList.add('merged');await say(st[i]);await new Promise(r=>setTimeout(r,250))}
   $('vres').hidden=false;await say(g[4]);A.addStar();A.owlDo('joy');busy=false};
  return}
 // game
 if(!game)game={i:0,ok:0,qs:[...LET].sort(()=>Math.random()-.5).slice(0,6)};
 if(game.i>=game.qs.length){B.innerHTML=`<div class="vdone"><span>${game.ok==game.qs.length?'🏆':'🎉'}</span><p>Bé tìm đúng ${game.ok}/${game.qs.length} chữ!</p><button class="btn blue big" id="vAgain">Chơi lại</button></div>`;
  if(game.ok>=game.qs.length-1)A.confetti();say(game.ok==game.qs.length?'Giỏi quá! Bé tìm đúng hết rồi!':'Bé giỏi lắm! Chơi lại nhé!');$('vAgain').onclick=()=>{game=null;render()};return}
 const q=game.qs[game.i];const opts=[q,...LET.filter(l=>l!==q).sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5);
 B.innerHTML=`<p class="vhint">Câu ${game.i+1}/${game.qs.length}: nghe rồi bấm đúng chữ nhé!</p><button class="btn fun big" id="vHear">🔊 Nghe lại</button><div class="vopts">${opts.map((o,i)=>`<button data-l="${o[0]}">${big(o[0],LET.indexOf(o))}</button>`).join('')}</div>`;
 const ask=()=>say('Chữ '+q[1]+' đâu nhỉ? '+q[1]+'!');$('vHear').onclick=ask;ask();
 B.querySelector('.vopts').onclick=async e=>{const b=e.target.closest('button');if(!b||game.lock)return;game.lock=true;
  if(b.dataset.l==q[0]){b.classList.add('ok');game.ok++;A.addStar();A.owlDo('joy');await say(pick(['Đúng rồi!','Giỏi quá!','Hoan hô!'])+' '+q[4])}
  else{b.classList.add('no');B.querySelector(`[data-l="${q[0]}"]`).classList.add('ok');await say('Chưa đúng rồi. Đây mới là chữ '+q[1])}
  setTimeout(()=>{game.lock=false;game.i++;render()},600)};
}
$('vBody').addEventListener('click',async e=>{const c=e.target.closest('.vcard');if(!c)return;const l=LET[+c.dataset.i];
 c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');A.bubble(l[0].toUpperCase()+' '+l[0]+'  '+l[3]);await say(l[4])});
for(const k of ['abc','ghep','game','write'])$('vt_'+k).onclick=()=>{mode=k;if(k=='game')game=null;render()};
$('vietBtn').onclick=()=>{$('pick').hidden=true;$('viet').hidden=false;mode='abc';render();$('viet').scrollIntoView({behavior:'smooth',block:'start'});A.bubble('Xin chào! Mình cùng học chữ nhé!');say('Xin chào bé! Mình cùng học chữ cái tiếng Việt nhé!')};
$('vBack').onclick=()=>{try{speechSynthesis.cancel()}catch(e){}$('viet').hidden=true;$('pick').hidden=false};
}
