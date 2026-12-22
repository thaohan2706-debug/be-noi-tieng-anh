// Học tiếng Việt theo lớp: Chồi/Lá (chữ cái, ghép chữ), Lớp 1 (vần, viết đoạn văn), Lớp 2 (đọc câu, chính tả, viết đoạn văn)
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
// Lớp 1: vần cơ bản [phụ âm, vần có dấu, chữ ghép, hình, nghĩa]
const VAN1=[
 ['c','am','cam','🍊','quả cam'],['đ','àn','đàn','🎸','cây đàn'],['kh','ăn','khăn','🧣','cái khăn'],['b','óng','bóng','⚽','quả bóng'],
 ['b','ánh','bánh','🍰','cái bánh'],['c','ây','cây','🌳','cái cây'],['r','ùa','rùa','🐢','con rùa'],['d','ưa','dưa','🍉','quả dưa hấu'],
 ['h','oa','hoa','🌸','bông hoa'],['s','ao','sao','⭐','ngôi sao'],['tr','ăng','trăng','🌙','ông trăng'],['n','ồi','nồi','🍲','cái nồi'],
 ['ch','ân','chân','🦶','bàn chân'],['đ','èn','đèn','💡','cái đèn'],['t','ai','tai','👂','cái tai'],['g','ương','gương','🪞','cái gương']
];
// Lớp 2: vần khó hơn
const VAN2=[
 ['th','uyền','thuyền','⛵','con thuyền'],['v','ườn','vườn','🏡','khu vườn'],['ch','uối','chuối','🍌','quả chuối'],['đ','ường','đường','🛣️','con đường'],
 ['ch','uông','chuông','🔔','cái chuông'],['b','ướm','bướm','🦋','con bướm'],['kh','oai','khoai','🥔','củ khoai'],['t','iên','tiên','🧚','cô tiên'],
 ['th','uốc','thuốc','💊','viên thuốc'],['n','ước','nước','💧','giọt nước'],['s','ách','sách','📖','quyển sách'],['l','ịch','lịch','📅','tờ lịch'],
 ['ngh','ỉ','nghỉ','🛌','nghỉ ngơi'],['qu','ạt','quạt','🪭','cái quạt'],['nh','ện','nhện','🕷️','con nhện'],['x','oài','xoài','🥭','quả xoài']
];
// Lớp 2: đọc câu ngắn
const CAU=[
 ['Bé đi học bằng xe đạp.','🚲'],['Mẹ mua cho bé một quả bóng đỏ.','🎈'],['Con mèo nằm ngủ bên cửa sổ.','🐱'],['Ông trăng tròn sáng trên bầu trời.','🌕'],
 ['Bố đưa cả nhà đi biển vào mùa hè.','🏖️'],['Đàn vịt bơi lội tung tăng dưới ao.','🦆'],['Em tưới nước cho cây hoa mỗi sáng.','🌻'],['Chú gà trống gáy ò ó o.','🐓'],
 ['Bà kể chuyện cổ tích cho em nghe.','👵'],['Trời mưa, em mặc áo mưa đi học.','☔'],['Chú chó nhỏ vẫy đuôi chào em.','🐶'],['Cô giáo dạy em đọc và viết.','👩‍🏫']
];
// Lớp 2: chính tả [đúng, sai, sai, hình]
const CT=[
 ['con trâu','con châu','con trau','🐃'],['quả chuối','quả truối','quả chuổi','🍌'],['ngôi sao','ngôi xao','ngôi sau','⭐'],['con rùa','con dùa','con giùa','🐢'],
 ['quyển vở','quyển vỡ','quyển vờ','📒'],['cái mũ','cái mủ','cái mú','🧢'],['con nghé','con ngé','con nghẹ','🐂'],['cái kéo','cái céo','cái kèo','✂️'],
 ['con gà','con ghà','con gá','🐔'],['cái ghế','cái gế','cái ghé','🪑'],['con dê','con giê','con rê','🐐'],['con sóc','con xóc','con sốc','🐿️'],
 ['quả dừa','quả giừa','quả rừa','🥥'],['bông hoa','bông hao','bông khoa','🌸'],['cái giỏ','cái dỏ','cái giõ','🧺'],['xe buýt','se buýt','xe bít','🚌']
];
// Lớp 2: điền từ vào chỗ trống [câu, đúng, sai1, sai2, hình]
const DIEN=[
 ['Con mèo đang ___ chuột.','bắt','bay','hát','🐱'],['Em ___ răng trước khi đi ngủ.','đánh','ăn','đọc','🪥'],['Bầu trời hôm nay rất ___.','xanh','mặn','cay','🌤️'],
 ['Chú chim ___ trên cành cây.','hót','bơi','nấu','🐦'],['Bé ___ sách ở thư viện.','đọc','uống','ngủ','📖'],['Cá ___ dưới nước.','bơi','bay','chạy','🐟'],
 ['Mùa đông trời rất ___.','lạnh','nóng','ngọt','❄️'],['Em ___ mẹ quét nhà.','giúp','ăn','khóc','🧹'],['Quả chanh có vị ___.','chua','ngọt','mặn','🍋'],
 ['Bố lái ___ đưa em đi học.','xe','nhà','cây','🚗'],['Ban đêm, ông ___ chiếu sáng.','trăng','mưa','gió','🌙'],['Em ___ tay trước khi ăn cơm.','rửa','vẽ','hát','🧼']
];
function dien(B){if(!game)game={i:0,ok:0,qs:[...DIEN].sort(()=>Math.random()-.5).slice(0,6)};
 if(game.i>=game.qs.length)return done(B,game.ok,game.qs.length,'câu');
 const q=game.qs[game.i],full=q[0].replace('___',q[1]),opts=[q[1],q[2],q[3]].sort(()=>Math.random()-.5);
 B.innerHTML=`<p class="vhint">Câu ${game.i+1}/${game.qs.length}: chọn từ đúng điền vào chỗ trống nhé!</p><div class="vres"><span class="vpic2">${q[4]}</span></div><p class="vcau" id="dq">${q[0].replace('___','<b class="blank">.....</b>')}</p><div class="vopts txt">${opts.map(o=>`<button data-l="${o}">${o}</button>`).join('')}</div>`;
 say(q[0].replace('___','chấm chấm'));
 B.querySelector('.vopts').onclick=async e=>{const b=e.target.closest('button');if(!b||game.lock)return;game.lock=true;$('dq').textContent=full;
  if(b.dataset.l==q[1]){b.classList.add('ok');game.ok++;A.addStar();A.owlDo('joy');await say(pick(['Đúng rồi! ','Giỏi quá! '])+full)}
  else{b.classList.add('no');B.querySelector(`[data-l="${q[1]}"]`).classList.add('ok');mis(`<div class="vres"><span class="vpic2">${q[4]}</span></div><p class="vcau">${q[0].replace('___','<b class="blank">.....</b>')}</p>`,q[0].replace('___','chấm chấm'),opts,q[1],q[1],full);await say('Chưa đúng rồi. Câu đúng là: '+full)}
  setTimeout(()=>{game.lock=false;game.i++;render()},700)}}
// Viết đoạn văn bằng giọng nói (Lớp 1 và Lớp 2) [đề, hình, gợi ý, đoạn mẫu]
const DOAN={
 l1:[
  ['Kể về con vật em thích','🐶',['Em thích con vật gì?','Nó trông như thế nào?','Vì sao em thích nó?'],'Em thích con mèo. Con mèo có bộ lông màu vàng rất mềm. Em thích nó vì nó hay chơi với em.'],
  ['Kể về gia đình em','👨‍👩‍👧‍👦',['Nhà em có mấy người?','Đó là những ai?','Em yêu ai nhất?'],'Nhà em có bốn người. Đó là bố, mẹ, anh và em. Em yêu cả nhà em.'],
  ['Kể về món ăn em thích','🍜',['Em thích ăn món gì?','Món đó có vị thế nào?','Ai nấu cho em ăn?'],'Em thích ăn phở. Phở có vị thơm và ngọt. Mẹ thường nấu phở cho em ăn.'],
  ['Kể về đồ chơi em thích nhất','🧸',['Đồ chơi của em là gì?','Nó có màu gì?','Em chơi nó thế nào?'],'Em thích nhất con gấu bông. Gấu bông màu nâu. Tối nào em cũng ôm gấu đi ngủ.'],
  ['Kể về một buổi đi chơi','🎡',['Em đi chơi ở đâu?','Em đi với ai?','Em thấy thế nào?'],'Em được đi công viên. Em đi cùng bố mẹ. Em thấy rất vui.']
 ],
 l2:[
  ['Tả đồ chơi em thích nhất','🚗',['Đồ chơi đó là gì, ai tặng em?','Nó trông như thế nào (màu sắc, hình dáng)?','Em chơi với nó ra sao?','Em giữ gìn nó thế nào?'],'Đồ chơi em thích nhất là chiếc ô tô điều khiển. Bố tặng em vào ngày sinh nhật. Chiếc xe màu đỏ, có bốn bánh xe màu đen. Em thường lái xe chạy quanh phòng khách. Chơi xong, em cất xe vào hộp cẩn thận.'],
  ['Kể về một người bạn của em','🧒',['Bạn tên là gì?','Bạn trông như thế nào?','Hai bạn hay làm gì cùng nhau?','Em thấy bạn ấy thế nào?'],'Bạn thân của em tên là Minh. Minh có mái tóc ngắn và nụ cười rất tươi. Giờ ra chơi, chúng em hay chơi đá bóng cùng nhau. Minh rất tốt bụng và hay giúp đỡ các bạn.'],
  ['Tả con vật nuôi trong nhà','🐕',['Đó là con vật gì, tên là gì?','Lông, mắt, tai của nó thế nào?','Nó hay làm gì?','Em chăm sóc nó ra sao?'],'Nhà em nuôi một chú chó tên là Mực. Mực có bộ lông đen bóng và đôi mắt tròn xoe. Mỗi khi em đi học về, Mực chạy ra vẫy đuôi mừng rỡ. Em thường cho Mực ăn và tắm cho nó.'],
  ['Kể về việc em giúp bố mẹ','🧹',['Em đã làm việc gì?','Em làm lúc nào?','Em làm như thế nào?','Bố mẹ nói gì, em thấy sao?'],'Chủ nhật vừa rồi, em giúp mẹ quét nhà. Em quét từ trong phòng ra ngoài cửa. Quét xong, nhà sạch sẽ hẳn lên. Mẹ khen em ngoan, em thấy rất vui.'],
  ['Tả ngôi trường của em','🏫',['Trường em tên là gì?','Trường có những gì?','Em thích nơi nào nhất?','Em cảm thấy thế nào về trường?'],'Trường em là trường Tiểu học Hoa Mai. Trường có sân rộng và nhiều cây xanh. Em thích nhất thư viện vì có nhiều sách hay. Em rất yêu ngôi trường của em.'],
  ['Kể về ngày cuối tuần','🌞',['Cuối tuần em làm gì?','Em đi đâu, với ai?','Có chuyện gì vui?','Em mong điều gì?'],'Cuối tuần, cả nhà em về quê thăm ông bà. Em được cùng ông ra vườn hái ổi. Bà nấu cho cả nhà một bữa cơm thật ngon. Em mong tuần sau lại được về quê.']
 ]
};
const COL=['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#4dabf7','#9775fa','#f783ac','#38d9a9'];
let viVoice=null;
function loadVoice(){const vs=speechSynthesis.getVoices();viVoice=vs.find(v=>/^vi/i.test(v.lang))||null;$('vNote').hidden=!!viVoice||!vs.length}
try{loadVoice();speechSynthesis.onvoiceschanged=()=>{loadVoice();A.voicesChanged&&A.voicesChanged()}}catch(e){}
function say(t){return window.VI?VI.say(t,{rate:.8,pitch:1.15}):Promise.resolve()}
const big=(ch,i)=>`<b class="vl" style="--c:${COL[i%COL.length]}">${ch.toUpperCase()}<i>${ch}</i></b>`;
let mode='abc',gi=0,game=null;let busy=false,VCB=null,gc=0;const fin=(ok,n)=>{if(VCB){const cb=VCB;VCB=null;setTimeout(()=>cb(ok,n),1800)}};
// Đánh vần theo cách dạy lớp 1 hiện nay: cờ - a - ca - sắc - cá
const TONE={'\u0301':'sắc','\u0300':'huyền','\u0309':'hỏi','\u0303':'ngã','\u0323':'nặng'};
const CONS={ngh:'ngờ',ng:'ngờ',nh:'nhờ',ch:'chờ',tr:'trờ',th:'thờ',kh:'khờ',ph:'phờ',gi:'giờ',qu:'quờ',b:'bờ',c:'cờ',k:'cờ',q:'cờ',d:'dờ','đ':'đờ',g:'gờ',h:'hờ',l:'lờ',m:'mờ',n:'nờ',p:'pờ',r:'rờ',s:'sờ',t:'tờ',v:'vờ',x:'xờ'};
function spell(g){const d=g[1].normalize('NFD');const tone=[...d].map(c=>TONE[c]).find(Boolean);
  const base=[...d].filter(c=>!TONE[c]).join('').normalize('NFC');const syl=g[0]+base;
  return [CONS[g[0]]||g[0],base,syl,...(tone?[tone,g[2]]:[])]}
// Vần kết thúc bằng c, ch, p, t khi chưa ghi dấu thì đọc như có dấu sắc: "ach" đọc là "ách", "sach" đọc là "sách"
const rd=t=>/[a-zăâđêôơư](c|ch|p|t)$/i.test(t)&&![...t.normalize('NFD')].some(c=>TONE[c])?t.replace(/([aăâeêioôơuưy])(ch|c|p|t)$/i,'$1\u0301$2').normalize('NFC'):t;
const GR=()=>GRADE.cur(),kid=()=>GRADE.name(GRADE.learner());
const TL={choi:['Chữ cái','Ghép chữ','Tìm chữ'],la:['Chữ cái','Ghép chữ','Tìm chữ'],l1:['Vần','Ghép vần','Tìm vần'],l2:['Đọc câu','Vần khó','Chính tả']};
const LIST=()=>({choi:GHEP.slice(0,8),la:GHEP,l1:VAN1,l2:VAN2})[GR()];
const vbase=g=>g[1].normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g,'').normalize('NFC');
function tabs(){const t=TL[GR()];['abc','ghep','game'].forEach((k,i)=>$('vt_'+k).textContent=t[i]);$('vt_doan').hidden=!(GR()=='l1'||GR()=='l2');$('vt_write').hidden=GR()=='l2';$('vt_dien').hidden=GR()!='l2';if((mode=='doan'&&$('vt_doan').hidden)||(mode=='write'&&$('vt_write').hidden)||(mode=='dien'&&$('vt_dien').hidden))mode='abc';
 for(const k of ['abc','ghep','game','write','dien','doan'])$('vt_'+k).setAttribute('aria-pressed',mode==k)}
function render(){tabs();const B=$('vBody'),g0=GR();
 if(mode=='write'){window.WRITE.mount(B,'letters');return}
 if(mode=='doan')return doan(B);
 if(mode=='dien')return dien(B);
 if(mode=='abc'&&g0=='l1'){B.innerHTML=`<p class="vhint">Bấm vào vần để nghe đọc nhé!</p><div class="vgrid">${VAN1.map((v,i)=>`<button class="vcard van" data-v="${i}" style="--c:${COL[i%COL.length]}"><span class="vbig">${vbase(v)}</span><span class="vpic">${v[3]}</span><span class="vword">${v[2]}</span></button>`).join('')}</div>`;return}
 if(mode=='abc'&&g0=='l2'){if(gi>=CAU.length)gi=0;const c=CAU[gi];B.innerHTML=`<p class="vhint">Đọc câu ${gi+1}/${CAU.length}: bấm từng chữ để nghe, rồi đọc to cả câu nhé!</p>
  <div class="vres"><span class="vpic2">${c[1]}</span></div><p class="vcau">${c[0].split(' ').map(w=>`<button class="vw">${w}</button>`).join(' ')}</p>
  <div class="vrow"><button class="btn" id="vPrev">◀</button><button class="btn blue big" id="vRead">🔊 Đọc mẫu</button><button class="btn" id="vNext">▶</button></div>`;
  B.querySelectorAll('.vw').forEach(b=>b.onclick=()=>say(b.textContent.replace(/[.,!?]/g,'')));
  $('vRead').onclick=async()=>{if(busy)return;busy=true;await say(c[0]);A.addStar();busy=false};
  $('vPrev').onclick=()=>{gi=(gi+CAU.length-1)%CAU.length;render()};$('vNext').onclick=()=>{gi=(gi+1)%CAU.length;render()};return}
 if(mode=='abc'){B.innerHTML=`<p class="vhint">Bấm vào chữ để nghe đọc nhé!</p><div class="vgrid">${LET.map((l,i)=>`<button class="vcard" data-i="${i}" style="--c:${COL[i%COL.length]}"><span class="vbig">${l[0].toUpperCase()} ${l[0]}</span><span class="vpic">${l[3]}</span><span class="vword">${l[2].replace(l[0],`<u>${l[0]}</u>`)}</span></button>`).join('')}</div>`;return}
 if(mode=='ghep'){const L=LIST();if(gi>=L.length)gi=0;const g=L[gi];B.innerHTML=`<p class="vhint">${GRADE.G[g0].vi} · Ghép ${gi+1}/${L.length}: bấm "Ghép lại" nhé!</p>
  <div class="vmerge" id="vm"><span class="vt a">${g[0]}</span><span class="plus">+</span><span class="vt b">${g[1]}</span></div>
  <div class="vsteps" id="vsteps"></div>
  <div class="vres" id="vres" hidden><span class="vbig2">${g[2]}</span><span class="vpic2">${g[3]}</span><small>${g[4]}</small></div>
  <div class="vrow"><button class="btn" id="vPrev">◀</button><button class="btn blue big" id="vGo">Ghép lại</button><button class="btn" id="vNext">▶</button></div>`;
  $('vPrev').onclick=()=>{gi=(gi+L.length-1)%L.length;render()};$('vNext').onclick=()=>{gi=(gi+1)%L.length;render()};
  $('vGo').onclick=async()=>{if(busy)return;busy=true;const st=spell(g);const box=$('vsteps');box.innerHTML='';
   for(let i=0;i<st.length;i++){const c=document.createElement('span');c.className='vstep'+(i==st.length-1?' last':'');c.textContent=st[i];box.append(c);
     if(i==2)$('vm').classList.add('merged');await say(i==1||i==2?rd(st[i]):st[i]);await new Promise(r=>setTimeout(r,250))}
   $('vres').hidden=false;await say(g[4]);A.addStar();A.owlDo('joy');busy=false;if(VCB&&++gc>=4){gc=0;fin(4,4)}else if(VCB)setTimeout(()=>{gi=(gi+1)%L.length;render()},900)};
  return}
 // game
 if(g0=='l1'||g0=='l2')return game2(B,g0);
 if(!game)game={i:0,ok:0,qs:[...LET].sort(()=>Math.random()-.5).slice(0,6)};
 if(game.i>=game.qs.length){fin(game.ok,game.qs.length);B.innerHTML=`<div class="vdone"><span>${game.ok==game.qs.length?'🏆':'🎉'}</span><p>Bé tìm đúng ${game.ok}/${game.qs.length} chữ!</p><button class="btn blue big" id="vAgain">Chơi lại</button></div>`;
  if(game.ok>=game.qs.length-1)A.confetti();say(game.ok==game.qs.length?'Giỏi quá! Bé tìm đúng hết rồi!':'Bé giỏi lắm! Chơi lại nhé!');$('vAgain').onclick=()=>{game=null;render()};return}
 const q=game.qs[game.i];const opts=[q,...LET.filter(l=>l!==q).sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5);
 B.innerHTML=`<p class="vhint">Câu ${game.i+1}/${game.qs.length}: nghe rồi bấm đúng chữ nhé!</p><button class="btn fun big" id="vHear">🔊 Nghe lại</button><div class="vopts">${opts.map((o,i)=>`<button data-l="${o[0]}">${big(o[0],LET.indexOf(o))}</button>`).join('')}</div>`;
 const ask=()=>say('Chữ '+q[1]+' đâu nhỉ? '+q[1]+'!');$('vHear').onclick=ask;ask();
 B.querySelector('.vopts').onclick=async e=>{const b=e.target.closest('button');if(!b||game.lock)return;game.lock=true;
  if(b.dataset.l==q[0]){b.classList.add('ok');game.ok++;A.addStar();A.owlDo('joy');await say(pick(['Đúng rồi!','Giỏi quá!','Hoan hô!'])+' '+q[4])}
  else{b.classList.add('no');B.querySelector(`[data-l="${q[0]}"]`).classList.add('ok');mis('<p class="mstory">Nghe rồi chọn đúng chữ</p>','Chữ '+q[1]+' đâu nhỉ? '+q[1]+'!',opts.map(o=>o[0]),q[0],'chữ '+q[1],'Nhận ra chữ '+q[0]+' ('+q[1]+')');await say('Chưa đúng rồi. Đây mới là chữ '+q[1])}
  setTimeout(()=>{game.lock=false;game.i++;render()},600)};
}
function done(B,ok,n,what){fin(ok,n);B.innerHTML=`<div class="vdone"><span>${ok==n?'🏆':'🎉'}</span><p>${kid()} làm đúng ${ok}/${n} ${what}!</p><button class="btn blue big" id="vAgain">Chơi lại</button></div>`;
 if(ok>=n-1)A.confetti();say(ok==n?`Giỏi quá! ${kid()} làm đúng hết rồi!`:`${kid()} giỏi lắm! Chơi lại nhé!`);$('vAgain').onclick=()=>{game=null;render()}}
// ghi câu sai để ôn lại (play.js)
function mis(html,sayT,opts,ans,r,l){window.PLAY&&PLAY.addMis({s:'v',html,say:sayT,opts:opts.map(o=>[o,`<b class="pw">${o}</b>`]),ans,r,l})}
// Lớp 1: nghe chữ, chọn vần. Lớp 2: nghe từ, chọn cách viết đúng chính tả.
function game2(B,g0){const l2=g0=='l2';
 if(!game)game={i:0,ok:0,qs:[...(l2?CT:VAN1)].sort(()=>Math.random()-.5).slice(0,6)};
 if(game.i>=game.qs.length)return done(B,game.ok,game.qs.length,l2?'từ':'vần');
 const q=game.qs[game.i];let right,opts,ask;
 if(l2){right=q[0];opts=[q[0],q[1],q[2]].sort(()=>Math.random()-.5);ask=()=>say('Từ '+q[0]+' viết thế nào? '+q[0]+'.')}
 else{right=vbase(q);const others=[...new Set(VAN1.map(vbase))].filter(v=>v!=right).sort(()=>Math.random()-.5).slice(0,2);opts=[right,...others].sort(()=>Math.random()-.5);ask=()=>say('Chữ '+q[2]+' có vần gì? '+q[2]+'.')}
 B.innerHTML=`<p class="vhint">Câu ${game.i+1}/${game.qs.length}: ${l2?'nghe rồi chọn từ viết đúng chính tả':'nghe rồi chọn đúng vần'} nhé!</p><div class="vres"><span class="vpic2">${q[3]}</span></div><button class="btn fun big" id="vHear">🔊 Nghe lại</button><div class="vopts txt">${opts.map(o=>`<button data-l="${o}">${o}</button>`).join('')}</div>`;
 $('vHear').onclick=ask;ask();
 B.querySelector('.vopts').onclick=async e=>{const b=e.target.closest('button');if(!b||game.lock)return;game.lock=true;
  if(b.dataset.l==right){b.classList.add('ok');game.ok++;A.addStar();A.owlDo('joy');await say(pick(['Đúng rồi!','Giỏi quá!','Hoan hô!'])+' '+(l2?q[0]:q[2]+' có vần '+right))}
  else{b.classList.add('no');B.querySelector(`[data-l="${right}"]`).classList.add('ok');mis(`<p class="mstory">${l2?'Từ nào viết đúng chính tả?':'Nghe rồi chọn đúng vần'}</p><div class="vres"><span class="vpic2">${q[3]}</span></div>`,l2?'Từ '+q[0]+' viết thế nào? '+q[0]+'.':'Chữ '+q[2]+' có vần gì? '+q[2]+'.',opts,right,l2?right:'vần '+rd(right),l2?'Chính tả: '+right:'Chữ '+q[2]+' có vần '+right);await say('Chưa đúng rồi. '+(l2?'Viết đúng là '+q[0]:q[2]+' có vần '+right))}
  setTimeout(()=>{game.lock=false;game.i++;render()},700)}}
// Viết đoạn văn bằng giọng nói: mỗi lần bấm mic là một câu
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;let di=0,sent=[],rec=null;
function cap(t){t=t.trim().replace(/\s+/g,' ');if(!t)return '';t=t[0].toUpperCase()+t.slice(1);return /[.!?]$/.test(t)?t:t+'.'}
function doan(B){const g0=GR(),L=DOAN[g0];if(di>=L.length)di=0;const d=L[di],need=g0=='l1'?3:4;
 B.innerHTML=`<p class="vhint">${GRADE.G[g0].vi} · Viết đoạn văn ${need}-${need+1} câu bằng giọng nói</p>
 <div class="dtop"><span class="dpic">${d[1]}</span><div><b class="dtitle">${d[0]}</b><ol class="dgy">${d[2].map(x=>`<li>${x}</li>`).join('')}</ol></div></div>
 <div class="vrow"><button class="btn" id="dPrev">◀</button><button class="btn fun" id="dHear">🔊 Nghe đề</button><button class="btn" id="dNext">▶</button></div>
 <div class="dpaper" id="dPaper"></div><p class="dcount" id="dCount"></p>
 <div class="vrow"><button class="btn dmic big" id="dMic">🎤 Bấm để nói 1 câu</button></div>
 <textarea id="dText" class="dtext" rows="3" placeholder="Hoặc gõ câu vào đây rồi bấm Thêm câu"></textarea>
 <div class="vrow"><button class="btn" id="dAdd">➕ Thêm</button><button class="btn" id="dUndo">↩️ Xoá</button><button class="btn green big" id="dDone">✅ Nộp bài</button></div>
 <div id="dFb"></div>`;
 const paint=()=>{$('dPaper').innerHTML=sent.length?sent.map((x,i)=>`<span class="ds">${x}</span>`).join(' '):'<i>Đoạn văn của '+kid()+' sẽ hiện ở đây.</i>';$('dCount').textContent=`Đã có ${sent.length}/${need} câu`+(sent.length>=need?' 👍':'')};paint();
 const hint=()=>d[2][Math.min(sent.length,d[2].length-1)];
 $('dHear').onclick=()=>say(d[0]+'. Gợi ý: '+d[2].join(' '));
 $('dPrev').onclick=()=>{di=(di+L.length-1)%L.length;sent=[];render()};$('dNext').onclick=()=>{di=(di+1)%L.length;sent=[];render()};
 $('dAdd').onclick=()=>{const t=cap($('dText').value);if(t){sent.push(t);$('dText').value='';paint()}};
 $('dUndo').onclick=()=>{sent.pop();paint()};
 if(!SRC){$('dMic').disabled=true;$('dMic').textContent='🎤 Máy này chưa nhận giọng nói, gõ chữ nhé'}
 $('dMic').onclick=()=>{if(!SRC)return;if(rec){try{rec.stop()}catch(e){}return}try{window.VI&&VI.stop()}catch(e){}
  rec=new SRC();rec.lang='vi-VN';rec.interimResults=true;rec.continuous=false;let fin='';
  $('dMic').classList.add('on');$('dMic').textContent='🔴 Đang nghe... (bấm để dừng)';$('dText').value='';
  rec.onresult=e=>{let t='';for(const r of e.results)t+=r[0].transcript;fin=t;$('dText').value=t};
  rec.onerror=e=>{if(e.error=='not-allowed')A.status('Cần cho phép dùng micro trong Cài đặt của máy nhé.')};
  rec.onend=()=>{rec=null;$('dMic').classList.remove('on');$('dMic').textContent='🎤 Bấm để nói 1 câu';const t=cap(fin);if(t){sent.push(t);$('dText').value='';paint();
    if(sent.length<need)say(pick(['Hay lắm! ','Tốt lắm! ',''])+'Câu tiếp theo: '+hint())}};
  try{rec.start()}catch(e){rec=null}};
 $('dDone').onclick=async()=>{const fb=$('dFb');const text=sent.join(' ');
  if(sent.length<2){say('Mình nói thêm vài câu nữa nhé. '+hint());return}
  fb.innerHTML='<p class="vhint">Cô đang đọc bài của '+kid()+'... ✍️</p>';let r=null;
  if(A.aiJSON){try{r=await A.aiJSON(`Bạn là cô giáo tiểu học Việt Nam hiền dịu, chấm bài "viết đoạn văn" ${GRADE.G[g0].vi} theo chương trình mới. Đề: "${d[0]}". Bài của học sinh ${kid()} (nói bằng giọng nói nên có thể sai vài chữ do máy nghe nhầm, đừng bắt lỗi chuyện đó):
"${text}"
Trả lời CHỈ bằng JSON: {"stars":1-3,"praise":"1-2 câu khen cụ thể, gọi tên bé","fixes":[{"sai":"cụm từ chưa hay","dung":"cách viết tốt hơn","vi_sao":"giải thích ngắn cho trẻ"}] (tối đa 3, có thể rỗng),"tip":"1 gợi ý để đoạn văn hay hơn (thêm ý gì)","better":"đoạn văn của bé sau khi sửa nhẹ, giữ ý của bé, ${need}-${need+2} câu"}. Văn phong đơn giản, ấm áp, phù hợp trẻ ${GRADE.G[g0].age}.`)}catch(e){r=null}}
  const ok=sent.length>=need;if(sent.length>=need)fin(1,1);
  if(r&&r.praise){const st=Math.max(1,Math.min(3,+r.stars||2));for(let i=0;i<st;i++)A.addStar();if(st==3)A.confetti();
   fb.innerHTML=`<div class="dfb"><p class="dstars">${'⭐'.repeat(st)}</p><p><b>${esc(r.praise)}</b></p>${(r.fixes||[]).length?`<p>✏️ <b>Sửa cho hay hơn:</b></p><ul>${r.fixes.map(f=>`<li><s>${esc(f.sai)}</s> → <b>${esc(f.dung)}</b><small> ${esc(f.vi_sao||'')}</small></li>`).join('')}</ul>`:''}${r.tip?`<p>💡 ${esc(r.tip)}</p>`:''}${r.better?`<p>📄 <b>Đoạn văn sau khi sửa:</b></p><p class="dpaper">${esc(r.better)}</p><button class="btn fun" id="dBetter">🔊 Nghe đoạn văn</button>`:''}</div>`;
   await say(r.praise);const bb=$('dBetter');if(bb)bb.onclick=()=>say(r.better);return}
  if(ok){A.addStar();A.addStar();A.confetti()}else A.addStar();
  fb.innerHTML=`<div class="dfb"><p class="dstars">${ok?'⭐⭐':'⭐'}</p><p><b>${ok?`${kid()} viết được ${sent.length} câu, giỏi quá!`:`${kid()} viết được ${sent.length} câu rồi. Thêm ${need-sent.length} câu nữa là đủ nhé!`}</b></p>${ok?'':`<p>💡 Gợi ý: ${esc(hint())}</p>`}<p>📄 <b>Đoạn văn mẫu để tham khảo:</b></p><p class="dpaper">${esc(d[3])}</p><button class="btn fun" id="dBetter">🔊 Nghe đoạn mẫu</button></div>`;
  await say(ok?`${kid()} viết được ${sent.length} câu, giỏi quá! Cô đọc lại bài của con nhé. ${text}`:`Mình thêm ${need-sent.length} câu nữa nhé. ${hint()}`);$('dBetter').onclick=()=>say(d[3])};
}
const esc=t=>String(t||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
window.VIET={start(m,cb){$('pick').hidden=true;$('road').hidden=true;$('viet').hidden=false;mode=m;game=null;gc=0;sent=[];VCB=cb||null;render();window.scrollTo({top:0})},cancel(){VCB=null},data:{LET,VAN1,VAN2,CT}};
GRADE.mount($('gradeV'),{kid:true});GRADE.on(()=>{if(!$('viet').hidden){game=null;gi=0;sent=[];render()}});
$('vBody').addEventListener('click',async e=>{const v=e.target.closest('.van');if(v){const q=VAN1[+v.dataset.v];v.classList.remove('pop');void v.offsetWidth;v.classList.add('pop');A.bubble(vbase(q)+'  '+q[3]);await say(vbase(q)+'. '+q[4]);return}
 const c=e.target.closest('.vcard');if(!c)return;const l=LET[+c.dataset.i];
 c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');A.bubble(l[0].toUpperCase()+' '+l[0]+'  '+l[3]);await say(l[4])});
for(const k of ['abc','ghep','game','write','dien','doan'])$('vt_'+k).onclick=()=>{mode=k;if(k=='game'||k=='dien')game=null;render()};
$('vietBtn').onclick=()=>{$('pick').hidden=true;$('viet').hidden=false;mode='abc';render();$('viet').scrollIntoView({behavior:'smooth',block:'start'});A.bubble('Xin chào! Mình cùng học chữ nhé!');say('Xin chào '+kid()+'! Mình cùng học tiếng Việt nhé!')};
$('vBack').onclick=()=>{try{window.VI&&VI.stop()}catch(e){}$('viet').hidden=true;$('pick').hidden=false};
}
