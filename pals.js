// Character pals: each draws with the same parts so the CSS animations work for all
window.PALS={
 owl:{name:'Ollie',kind:'owl',vi:'Cú Ollie',snd:'Hoot hoot',voice:'airy',pitch:1.25,body:'#a86b35',belly:'#f6d7a7',arm:'#8a5a2b',
  ears:'<path class="ear" d="M70 70 L85 20 L115 55Z M230 70 L215 20 L185 55Z" fill="#8a5a2b"/>',
  mouth:'<path class="beak" d="M138 138 L162 138 L150 160Z" fill="#ff9f1c"/>',feet:'#ff9f1c',extra:'',eyeRing:1},
 cat:{name:'Mimi',kind:'cat',vi:'Mèo Mimi',snd:'Meow meow',voice:'glassy',pitch:1.35,body:'#f4a259',belly:'#fde4c3',
  ears:'<path class="ear" d="M62 85 L78 18 L125 60Z M238 85 L222 18 L175 60Z" fill="#f4a259"/><path d="M78 40 L90 70 L108 60Z M222 40 L210 70 L192 60Z" fill="#ffb3c8"/>',
  mouth:'<g class="beak"><path d="M142 142 L158 142 L150 152Z" fill="#ff5d8f"/><path d="M150 152q-8 10-16 4M150 152q8 10 16 4" stroke="#1d2440" stroke-width="4" fill="none" stroke-linecap="round"/></g>',
  extra:'<path d="M95 150 H55 M95 160 L58 172 M205 150 H245 M205 160 L242 172" stroke="#1d2440" stroke-width="3" stroke-linecap="round"/><path d="M110 55q40-15 80 0" stroke="#d98236" stroke-width="8" fill="none" stroke-linecap="round"/>',feet:'#f4a259'},
 dog:{name:'Bobo',kind:'puppy',vi:'Cún Bobo',snd:'Woof woof',voice:'rounded',pitch:1.1,body:'#c69c6d',belly:'#f3e3cc',
  ears:'<path class="ear" d="M68 60 q-40 20 -25 110 q30 0 40-60Z M232 60 q40 20 25 110 q-30 0 -40-60Z" fill="#6b4226"/>',
  mouth:'<g class="beak"><ellipse cx="150" cy="142" rx="15" ry="11" fill="#1d2440"/><path d="M140 160 q10 22 20 0Z" fill="#ff5d8f"/></g>',
  extra:'<ellipse cx="190" cy="105" rx="34" ry="30" fill="#6b4226" opacity=".35"/>',feet:'#6b4226'},
 bunny:{name:'Lulu',kind:'bunny',vi:'Thỏ Lulu',snd:'Boing boing',voice:'airy',pitch:1.4,body:'#f1f1f6',belly:'#ffffff',
  ears:'<g class="ear"><ellipse cx="110" cy="22" rx="20" ry="60" fill="#e4e4ee"/><ellipse cx="190" cy="22" rx="20" ry="60" fill="#e4e4ee"/><ellipse cx="110" cy="26" rx="9" ry="44" fill="#ffb3c8"/><ellipse cx="190" cy="26" rx="9" ry="44" fill="#ffb3c8"/></g>',
  mouth:'<g class="beak"><ellipse cx="150" cy="142" rx="9" ry="7" fill="#ff5d8f"/><rect x="142" y="152" width="16" height="14" rx="3" fill="#fff" stroke="#1d2440" stroke-width="2"/></g>',extra:'',feet:'#e4e4ee'},
 bear:{name:'Teddy',kind:'bear cub',vi:'Gấu Teddy',snd:'Grr-hug',voice:'rounded',pitch:.95,body:'#8d5a3b',belly:'#d9b08c',
  ears:'<g class="ear"><circle cx="72" cy="55" r="30" fill="#8d5a3b"/><circle cx="228" cy="55" r="30" fill="#8d5a3b"/><circle cx="72" cy="55" r="15" fill="#d9b08c"/><circle cx="228" cy="55" r="15" fill="#d9b08c"/></g>',
  mouth:'<g class="beak"><ellipse cx="150" cy="150" rx="28" ry="20" fill="#d9b08c"/><ellipse cx="150" cy="142" rx="11" ry="8" fill="#1d2440"/></g>',extra:'',feet:'#5e3a24'},
 dino:{name:'Dino',kind:'little dinosaur',vi:'Khủng long Dino',snd:'Roar',voice:'buttery',pitch:1.05,body:'#5fbf6a',belly:'#d9f5c5',
  ears:'<path class="ear" d="M150 28 l14 -26 l10 30Z M118 36 l6 -28 l18 24Z M182 36 l18 -24 l6 28Z" fill="#ff9f1c"/>',
  mouth:'<path class="beak" d="M125 148 q25 20 50 0Z" fill="#1d2440"/>',extra:'<circle cx="138" cy="138" r="3" fill="#2d7a37"/><circle cx="162" cy="138" r="3" fill="#2d7a37"/>',feet:'#3f9a4a'}
};
window.drawPal=function(p){
  return `<ellipse cx="150" cy="268" rx="95" ry="10" fill="#000" opacity=".12"/><g class="body">${p.ears}
  <ellipse cx="150" cy="150" rx="100" ry="110" fill="${p.body}"/><ellipse cx="150" cy="178" rx="65" ry="78" fill="${p.belly}"/>
  ${p.eyeRing?'<circle cx="110" cy="110" r="38" fill="#fff"/><circle cx="190" cy="110" r="38" fill="#fff"/>':'<circle cx="112" cy="108" r="26" fill="#fff"/><circle cx="188" cy="108" r="26" fill="#fff"/>'}
  <g class="eyes"><g class="eye"><circle cx="114" cy="110" r="16" fill="#1d2440"/><circle cx="120" cy="103" r="6" fill="#fff"/></g><g class="eye"><circle cx="186" cy="110" r="16" fill="#1d2440"/><circle cx="192" cy="103" r="6" fill="#fff"/></g></g>
  <path class="happy" d="M94 113q18-22 36 0M170 113q18-22 36 0" stroke="#1d2440" stroke-width="8" fill="none" stroke-linecap="round"/>
  <circle cx="80" cy="150" r="12" fill="#ff8fab" opacity=".5"/><circle cx="220" cy="150" r="12" fill="#ff8fab" opacity=".5"/>
  ${p.extra}${p.mouth}
  <path class="wing l" d="M52 150q-25 30 -5 70q20-15 25-50Z" fill="${p.arm||p.feet}"/><path class="wing r" d="M248 150q25 30 5 70q-20-15 -25-50Z" fill="${p.arm||p.feet}"/>
  <ellipse cx="115" cy="256" rx="22" ry="10" fill="${p.feet}"/><ellipse cx="185" cy="256" rx="22" ry="10" fill="${p.feet}"/>
  <g class="hat"><rect x="100" y="${p.kind=='bunny'?72:48}" width="100" height="14" rx="7" fill="#2f6fec"/><path d="M150 ${p.kind=='bunny'?42:18} L198 ${p.kind=='bunny'?74:50} L102 ${p.kind=='bunny'?74:50}Z" fill="#2f6fec"/><circle cx="150" cy="${p.kind=='bunny'?42:18}" r="8" fill="#ff5d8f"/></g></g>`;
};
