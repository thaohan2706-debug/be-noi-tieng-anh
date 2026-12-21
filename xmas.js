// Christmas theme, on until the end of Sunday 27/12/2026 (Vietnam time), then switches itself off.
// Test: ?xmas=1 forces it on, ?xmas=0 forces it off.
{
const END=Date.UTC(2026,11,27,17,0,0); // 28/12/2026 00:00 at UTC+7
const q=(location.search.match(/[?&]xmas=([01])/)||[])[1];
const ON=q?q=='1':Date.now()<END;
window.XMAS_ON=ON;
if(ON){
  // a Christmas topic for the kids, first in the list
  (window.TOPICS||[]).unshift({id:'xmas',en:'Merry Christmas',vi:'Giáng sinh, ông già Noel, quà',c:'#ffb4b4',goal:'Christmas: Merry Christmas, Santa, Christmas tree, star, present, snow, reindeer, what do you want for Christmas'});
  if(window.OFF)window.OFF.xmas=[
   ["Merry Christmas! Can you say Merry Christmas?","Giáng sinh vui vẻ! Con nói Merry Christmas nhé!",["Merry Christmas!","Merry Christmas, Ollie!"]],
   ["Look at the Christmas tree! What is on top?","Nhìn cây thông Noel kìa! Trên đỉnh có gì?",["A star!","A big star."]],
   ["Who brings presents at Christmas?","Ai mang quà đến vào Giáng sinh?",["Santa!","Santa Claus."]],
   ["What do you want for Christmas?","Con muốn quà gì vào Giáng sinh?",["I want a toy car.","I want a teddy bear."]],
   ["Ho ho ho! Merry Christmas! Bye bye!","Hô hô hô! Giáng sinh vui vẻ! Tạm biệt con!",["Merry Christmas!","Bye bye!"]]
  ];
  if(window.VOCAB)window.VOCAB.xmas={w:[['Santa','🎅','ông già Noel'],['tree','🎄','cây thông'],['star','⭐','ngôi sao'],['present','🎁','quà'],['snow','❄️','tuyết'],['reindeer','🦌','tuần lộc']],
   chant:['Jingle, jingle, ring the bell,','Santa is coming, all is well!','A star on the tree, a present for me,','Merry Christmas, one, two, three!']};
  // Santa hat on every pal
  const draw=window.drawPal;
  if(draw)window.drawPal=p=>draw(p).replace(/<\/g>$/,
   '<g class="xhat"><path d="M84 66 Q112 4 176 6 Q222 10 244 50 L214 66Z" fill="#e63946"/><path d="M176 6 Q222 10 244 50" stroke="#b5172a" stroke-width="5" fill="none" opacity=".5"/>'+
   '<rect x="76" y="52" width="148" height="24" rx="12" fill="#fff"/><circle cx="244" cy="52" r="15" fill="#fff"/></g></g>');
  document.addEventListener('DOMContentLoaded',()=>{
    const b=document.body;b.classList.add('xmas');
    const m=document.querySelector('meta[name=theme-color]');if(m)m.content='#1f7a45';
    // falling snow: few flakes, CSS transform only (light on old iPads)
    const s=document.createElement('div');s.className='snow';s.setAttribute('aria-hidden','true');
    s.innerHTML=Array.from({length:14},()=>'<i>❄</i>').join('');b.insertBefore(s,b.firstChild);
    // string of lights above the header
    const w=document.querySelector('.wrap'),h=document.querySelector('header');
    if(w&&h){const l=document.createElement('div');l.className='xlights';l.setAttribute('aria-hidden','true');l.innerHTML=Array.from({length:16},()=>'<i></i>').join('');w.insertBefore(l,h)}
    // greeting card on the kids' pick screen
    const card=()=>{const c=document.createElement('button');c.className='xcard kidonly';c.type='button';
      c.innerHTML='<span class="xtree">🎄</span><span><b>Merry Christmas!</b><small>Học chủ đề Giáng sinh với ông già Noel 🎅</small></span><span class="xgift">🎁</span>';
      c.onclick=go;return c};
    const go=()=>{const A=window.APP;if(!A||!A.startTopic)return;const n=document.getElementById('nav_en');
      if(n&&n.getAttribute('aria-pressed')!='true')n.click();A.startTopic('xmas')};
    const tp=document.querySelector('#pick .top');if(tp)tp.after(card());
    const rm=document.getElementById('rMain');if(rm)rm.insertBefore(card(),rm.firstChild);
  });
}
}
