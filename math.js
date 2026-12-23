// Toán vui theo lớp: Chồi, Lá (đếm, cộng trừ có hình), Lớp 1 (so sánh, phạm vi 20), Lớp 2 (nhân chia, phạm vi 100)
{
const A=window.APP,$=i=>document.getElementById(i);
const pick=a=>a[Math.floor(Math.random()*a.length)],rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const NUM=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười'];
const ITEMS=[['🍎','quả táo','apples'],['🐟','con cá','fish'],['🍬','cái kẹo','candies'],['🎈','quả bóng bay','balloons'],['🐥','con gà con','chicks'],['⭐','ngôi sao','stars'],['🍌','quả chuối','bananas'],['🚗','chiếc xe','cars'],['🐸','con ếch','frogs'],['🌸','bông hoa','flowers']];
let viVoice=null;const lv=()=>{try{viVoice=speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang))||null}catch(e){}};lv();
try{speechSynthesis.addEventListener('voiceschanged',lv)}catch(e){}
function say(t){return window.VI?VI.say(t,{rate:.85,pitch:1.15}):Promise.resolve()}
const kid=()=>GRADE.name(GRADE.learner()),big=()=>GRADE.name(GRADE.learner()=='o'?'y':'o'),GR=()=>GRADE.cur();
const sn=n=>n<=10?NUM[n]:String(n),SYM={'>':'lớn hơn','<':'bé hơn','=':'bằng'};
const row=(e,n,cls='')=>`<div class="mrow">${Array.from({length:n},()=>`<span class="mi ${cls}">${e}</span>`).join('')}</div>`;
// 1 apple, 2 apples
const ONE={apples:'apple',candies:'candy',balloons:'balloon',fish:'fish'},cnt1=(n,en)=>n+' '+(n==1?ONE[en]||en:en);
// word problems: return {text, pics html, ans}
const STORIES=[
 ()=>{const a=rnd(1,4),b=rnd(1,5-a),[e,w,en]=pick(ITEMS.slice(0,4));return {t:`${kid()} có ${NUM[a]} ${w}. Mẹ cho ${kid()} thêm ${NUM[b]} ${w.split(' ')[0]} nữa. ${kid()} có tất cả mấy ${w}?`,e:`${kid()} has ${cnt1(a,en)}. Mom gives ${b} more. How many ${en} does ${kid()} have now?`,p:row(e,a)+'<b class="mop">+</b>'+row(e,b,'new'),a:a+b}},
 ()=>{const a=rnd(2,5),b=rnd(1,a-1);return {t:`Có ${NUM[a]} con cá đang bơi. Ối! Chú mèo tham ăn ăn mất ${NUM[b]} con. Còn lại mấy con cá?`,e:`${a} fish are swimming. Oh no! The hungry cat eats ${b}. How many fish are left?`,p:row('🐟',a-b)+row('🐟',b,'gone')+'<span class="mcat">🐱</span>',a:a-b}},
 ()=>{const a=rnd(1,3),b=rnd(1,5-a);return {t:`Trên cành cây có ${NUM[a]} con chim. Bay tới thêm ${NUM[b]} con chim nữa, líu lo líu lo. Trên cây có tất cả mấy con chim?`,e:`${a==1?'There is 1 bird':`There are ${a} birds`} in the tree. ${b==1?'1 more bird flies':b+' more birds fly'} in. Tweet tweet! How many birds are there now?`,p:'<div class="mtree">🌳</div>'+row('🐦',a)+'<b class="mop">+</b>'+row('🐦',b,'new'),a:a+b}},
 ()=>{const a=rnd(3,5),b=rnd(1,2);return {t:`${big()} có ${NUM[a]} cái kẹo. ${big()} cho ${kid()} ${NUM[b]} cái. ${big()} còn lại mấy cái kẹo?`,e:`${big()} has ${a} candies and gives ${b} to ${kid()}. How many candies does ${big()} have left?`,p:row('🍬',a-b)+row('🍬',b,'gone')+'<span class="mcat">🎁</span>',a:a-b}},
 ()=>{const a=rnd(2,5),b=rnd(1,a-1);return {t:`${kid()} cầm ${NUM[a]} quả bóng bay. Gió thổi vù vù, ${NUM[b]} quả bay mất lên trời! ${kid()} còn mấy quả bóng bay?`,e:`${kid()} has ${a} balloons. Whoosh! The wind takes ${b} away. How many balloons are left?`,p:row('🎈',a-b)+row('🎈',b,'fly'),a:a-b}},
 ()=>{const a=rnd(1,3),b=rnd(1,2);return {t:`Có ${NUM[a]} chú vịt đang bơi. Thêm ${NUM[b]} chú vịt nhảy xuống ao, tõm tõm! Có tất cả mấy chú vịt?`,e:`${a==1?'1 duck is':a+' ducks are'} swimming. ${b==1?'1 more duck jumps':b+' more ducks jump'} in. Splash! How many ducks are there now?`,p:row('🦆',a)+'<b class="mop">+</b>'+row('🦆',b,'new'),a:a+b}},
 ()=>{const a=rnd(1,4);return {t:`Mỗi bạn ếch có một cái lá sen. Có ${NUM[a]} bạn ếch. Vậy cần mấy cái lá sen?`,e:`Each frog needs one lily pad. ${a==1?'There is 1 frog':`There are ${a} frogs`}. How many lily pads do we need?`,p:row('🐸',a)+row('🍃',a,'q'),a}},
 ()=>{const a=rnd(2,4),b=rnd(1,a-1);return {t:`Bố nướng ${NUM[a]} cái bánh. Chú cún nhanh chân ăn vụng ${NUM[b]} cái, gâu gâu! Còn lại mấy cái bánh?`,e:`Dad bakes ${a} cookies. The puppy eats ${b}. Woof! How many cookies are left?`,p:row('🍪',a-b)+row('🍪',b,'gone')+'<span class="mcat">🐶</span>',a:a-b}}
];
const ST1=[
 ()=>{const a=rnd(5,12),b=rnd(2,20-a);return {t:`${kid()} có ${a} viên bi. ${big()} cho ${kid()} thêm ${b} viên bi nữa. Hỏi ${kid()} có tất cả bao nhiêu viên bi?`,e:`${kid()} has ${a} marbles. ${big()} gives ${kid()} ${b} more. How many marbles does ${kid()} have in all?`,p:'🔮',a:a+b}},
 ()=>{const a=rnd(6,12),b=rnd(5,20-a);return {t:`Lớp em có ${a} bạn nam và ${b} bạn nữ. Hỏi lớp em có tất cả bao nhiêu bạn?`,e:`My class has ${a} boys and ${b} girls. How many children are in my class?`,p:'👦👧',a:a+b}},
 ()=>{const a=rnd(10,20),b=rnd(2,a-3);return {t:`Mẹ mua ${a} quả trứng. Mẹ dùng ${b} quả để làm bánh. Hỏi còn lại bao nhiêu quả trứng?`,e:`Mom buys ${a} eggs. She uses ${b} eggs to make a cake. How many eggs are left?`,p:'🥚',a:a-b}},
 ()=>{const a=rnd(11,20),b=rnd(2,9);return {t:`Trên xe buýt có ${a} người. Đến bến, có ${b} người xuống xe. Hỏi trên xe còn bao nhiêu người?`,e:`There are ${a} people on the bus. At the stop, ${b} people get off. How many people are still on the bus?`,p:'🚌',a:a-b}},
 ()=>{const a=rnd(1,5)*10,b=rnd(1,9-a/10)*10;return {t:`Hộp thứ nhất có ${a} cái bút chì. Hộp thứ hai có ${b} cái bút chì. Hỏi cả hai hộp có bao nhiêu cái bút chì?`,e:`The first box has ${a} pencils. The second box has ${b} pencils. How many pencils are in both boxes?`,p:'✏️',a:a+b}},
 ()=>{const a=rnd(8,15),b=rnd(2,5);return {t:`Bể cá có ${a} con cá vàng. Bố thả thêm ${b} con nữa. Hỏi bể có tất cả bao nhiêu con cá vàng?`,e:`The tank has ${a} goldfish. Dad adds ${b} more. How many goldfish are in the tank now?`,p:'🐠',a:a+b}}
];
const ST2=[
 ()=>{const a=rnd(25,60),b=rnd(15,95-a);return {t:`Thùng thứ nhất có ${a} lít nước, thùng thứ hai có ${b} lít nước. Hỏi cả hai thùng có bao nhiêu lít nước?`,e:`The first tank holds ${a} liters of water and the second holds ${b} liters. How many liters are there in both tanks?`,p:'🪣',a:a+b}},
 ()=>{const a=rnd(45,95),b=rnd(18,a-10);return {t:`Cửa hàng có ${a} quả bóng, đã bán ${b} quả. Hỏi cửa hàng còn lại bao nhiêu quả bóng?`,e:`A shop has ${a} balls and sells ${b}. How many balls are left?`,p:'⚽',a:a-b}},
 ()=>{const k=pick([2,5]),n=rnd(2,10);return {t:`Mỗi hộp có ${k} cái bánh. Hỏi ${n} hộp như thế có bao nhiêu cái bánh?`,e:`Each box has ${k} cakes. How many cakes are in ${n} boxes?`,p:'🍪',a:k*n}},
 ()=>{const k=pick([2,5]),n=rnd(2,10);return {t:`Có ${k*n} cái kẹo chia đều cho ${k} bạn. Hỏi mỗi bạn được mấy cái kẹo?`,e:`${k*n} candies are shared equally among ${k} friends. How many candies does each friend get?`,p:'🍬',a:n}},
 ()=>{const a=rnd(20,60),b=rnd(5,30);return {t:`${big()} có ${a} nhãn vở. ${kid()} có nhiều hơn ${big()} ${b} nhãn vở. Hỏi ${kid()} có bao nhiêu nhãn vở?`,e:`${big()} has ${a} stickers. ${kid()} has ${b} more stickers than ${big()}. How many stickers does ${kid()} have?`,p:'🏷️',a:a+b}},
 ()=>{const a=rnd(60,99),b=rnd(15,40);return {t:`Sợi dây dài ${a} xăng-ti-mét. Bố cắt đi ${b} xăng-ti-mét. Hỏi sợi dây còn lại dài bao nhiêu xăng-ti-mét?`,e:`A rope is ${a} centimeters long. Dad cuts off ${b} centimeters. How long is the rope now?`,p:'🧵',a:a-b}}
];
// Lớp 1: hình phẳng. Lớp 2: xem đồng hồ.
const SH={tron:'hình tròn',vuong:'hình vuông',tamgiac:'hình tam giác',chunhat:'hình chữ nhật',tugiac:'hình tứ giác'},SHE={tron:'circle',vuong:'square',tamgiac:'triangle',chunhat:'rectangle',tugiac:'quadrilateral'};
const SHC=['#ff6b6b','#4dabf7','#69db7c','#ffa94d','#9775fa'];
function shape(k,c){const f=`fill="${c}" stroke="#1d2440" stroke-width="3"`;
 return `<svg viewBox="0 0 100 100" width="84" height="84">${k=='tron'?`<circle cx="50" cy="50" r="38" ${f}/>`:k=='vuong'?`<rect x="14" y="14" width="72" height="72" ${f}/>`:k=='tamgiac'?`<polygon points="50,10 92,88 8,88" ${f}/>`:k=='tugiac'?`<polygon points="18,22 86,12 92,84 8,74" ${f}/>`:`<rect x="6" y="26" width="88" height="48" ${f}/>`}</svg>`}
// Vạch phút vẽ bằng nét đứt của hai vòng tròn (60 vạch nhỏ, 12 vạch to), để hình đồng hồ gọn khi lưu vào sổ câu sai
function clock(h,m){const ha=((h%12)+m/60)*30-90,ma=m*6-90,rad=a=>a*Math.PI/180,f=(r,a)=>(50+r*Math.cos(rad(a))).toFixed(1),g=(r,a)=>(50+r*Math.sin(rad(a))).toFixed(1);
 let n='';for(let i=1;i<=12;i++){const a=i*30-90;n+=`<text x="${f(36,a)}" y="${(+g(36,a)+3.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700">${i}</text>`}
 const C=2*Math.PI*44.5,tick=(k,w,len)=>`<circle cx="50" cy="50" r="44.5" fill="none" stroke="#1d2440" stroke-width="${len}" stroke-dasharray="${w} ${(C/k-w).toFixed(3)}" stroke-dashoffset="${w/2}"/>`;
 return `<svg viewBox="0 0 100 100" width="210" height="210"><circle cx="50" cy="50" r="48" fill="#fff" stroke="#1d2440" stroke-width="3"/>${tick(60,.6,2.5)}${tick(12,1.4,4)}${n}<line x1="50" y1="50" x2="${f(19,ha)}" y2="${g(19,ha)}" stroke="#1d2440" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="${f(30,ma)}" y2="${g(30,ma)}" stroke="#e8590c" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3"/></svg>`}
const tlab=(h,m)=>m?`${h} giờ ${m} phút`:`${h} giờ`,klab=(h,m)=>`${h} giờ kém ${m} phút`;
const HE=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],KE={5:'five',10:'ten',15:'quarter',20:'twenty',25:'twenty-five'};
const tEn=x=>{const k=x.match(/(\d+) giờ kém (\d+)/);if(k)return `${KE[k[2]]} to ${HE[k[1]]}`;const m=x.match(/(\d+) giờ(?: (\d+) phút)?/);return m?(m[2]?`${m[1]}:${m[2].padStart(2,'0')}`:`${m[1]} o'clock`):x};
// Xem giờ Lớp 2, khó dần trong một bài 5 câu: giờ đúng và rưỡi, từng 5 phút, rồi 50 và 55 phút, cuối cùng là cách nói "giờ kém"
function timeQ(i){const h=rnd(1,12),nx=h%12+1,pv=(h+10)%12+1,kem=i>=4;
 const m=pick([[0,15,30,45],[5,10,20,25],[35,40,50,55],[50,55]][i]||[35,40,45,50,50,55,55]);
 const ans=kem?klab(nx,60-m):tlab(h,m);
 // Lỗi hay gặp nhất: kim ngắn gần số tiếp theo nên đọc nhầm sang giờ sau; hoặc đọc số kim dài chỉ thành số phút
 const trap=kem?klab(h,60-m):m?tlab(nx,m):tlab(h,30);
 const more=kem?[klab(nx,m==55?10:55-m),klab(nx%12+1,60-m)]:m?[tlab(h,m/5),tlab(h,m==55?50:m+5),tlab(h,m==5?10:m-5)]:[tlab(nx,0),tlab(pv,0)];
 const c=[ans,trap,pick(more)].sort(()=>Math.random()-.5);
 const why=kem?`Còn ${60-m} phút nữa mới tới ${nx} giờ, nên là ${ans}.`:!m?`Kim dài chỉ số 12 là đúng ${h} giờ.`:(m>30?`Kim ngắn chưa tới số ${nx} nên vẫn là ${h} giờ.`:`Kim ngắn vừa qua số ${h} nên là ${h} giờ.`)+` Kim dài chỉ số ${m/5} là ${m} phút.`;
 const whyEn=kem?`It is ${60-m} minutes before ${nx} o'clock.`:!m?`The long hand is on 12, so it is exactly ${h} o'clock.`:(m>30?`The short hand is not at ${nx} yet, so the hour is still ${h}.`:`The short hand is just past ${h}, so the hour is ${h}.`)+` The long hand is on ${m/5}, so it is ${m} minutes.`;
 const t=kem?'Đồng hồ chỉ mấy giờ kém mấy phút?':'Đồng hồ chỉ mấy giờ?';
 return {html:`<p class="mstory">${t}</p><div class="mclock">${clock(h,m)}</div>`,say:t,en:kem?'How many minutes to the next hour?':'What time is it?',ans,why,whyEn,choices:c.map(x=>[x,x+`<small>${tEn(x)}</small>`]),name:x=>x,nameEn:tEn}}
let mode='dem',lim=5,R=null,busy=false,MCB=null;
// Song ngữ: bi = Việt + Anh (mặc định), vi = chỉ tiếng Việt, en = chỉ tiếng Anh
let LANG=(()=>{try{return localStorage.getItem('kidsEnMathLang')||'bi'}catch(e){return 'bi'}})();
// Tên bé (Bắp, Bơ) trong câu tiếng Anh vẫn đọc bằng giọng Việt. Câu bị cắt ngang thì không đọc nốt phần còn lại.
async function enSay(t){if(!window.VI)return;for(const p of A.nameParts(t)||[{t}]){if(!/[\p{L}\d]/u.test(p.t))continue;
 if((p.vi?await say(p.t):await VI.en(p.t,.85,false))===false)return false}}
async function sayBoth(vi,en){if(LANG!='en'&&await say(vi)===false)return;if(LANG!='vi'&&en)await enSay(en)}
const sayQ=q=>sayBoth(q.say,q.en);
const SYME={'>':'greater than','<':'less than','=':'equal'};
function opts(ans,max){if(typeof ans=='string')return ['>','<','='];const s=new Set([ans]);const d=ans>20?[-10,-2,-1,1,2,10]:[-2,-1,1,2];let g=0;while(s.size<3&&g++<50){const x=ans+pick(d);if(x>=0&&x<=max)s.add(x)}return [...s].sort(()=>Math.random()-.5)}
function newQ(){const g=GR();
 if(mode=='hinh')return hinh();
 if((g=='l1'||g=='l2')&&mode=='viet'){
  if(g=='l1'){const ks=['tron','vuong','tamgiac','chunhat'].sort(()=>Math.random()-.5).slice(0,3),k=ks[0];const o=[...ks].sort(()=>Math.random()-.5);
    return {html:`<p class="mstory">Đâu là ${SH[k]}?</p>`,say:`Đâu là ${SH[k]}? Bé chọn đúng hình nhé!`,en:`Which one is the ${SHE[k]}?`,ans:k,choices:o.map((x,i)=>[x,shape(x,SHC[i])]),name:x=>SH[x],nameEn:x=>'the '+SHE[x]}}
  return timeQ(R?R.i:0)}
 if(g=='l1'||g=='l2'){
  if(mode=='dem'&&g=='l1'){if(Math.random()<.6){const a=rnd(0,20),b=Math.random()<.2?a:rnd(0,20);const ans=a>b?'>':a<b?'<':'=';
     return {html:`<p class="mstory">Điền dấu đúng: lớn hơn, bé hơn hay bằng?</p><div class="meq">${a} <span class="mq">?</span> ${b}</div>`,say:`${sn(a)} và ${sn(b)}. Chọn dấu đúng nhé!`,en:`${a} and ${b}. Greater than, less than, or equal?`,ans,max:0}}
    const a=rnd(1,19),after=Math.random()<.5;return {html:`<p class="mstory">Số liền ${after?'sau':'trước'} của ${a} là số nào?</p><div class="meq">${after?a+' → ':''}<span class="mq">?</span>${after?'':' ← '+a}</div>`,say:`Số liền ${after?'sau':'trước'} của ${sn(a)} là số nào?`,en:`What number comes ${after?'after':'before'} ${a}?`,ans:after?a+1:a-1,max:20}}
  if(mode=='dem'){const k=pick([2,5]),n=rnd(1,10);if(Math.random()<.6)return {html:`<div class="meq">${k} × ${n} = <span class="mq">?</span></div>`,say:`${sn(k)} nhân ${sn(n)} bằng mấy?`,en:`What is ${k} times ${n}?`,ans:k*n,max:50};
    return {html:`<div class="meq">${k*n} : ${k} = <span class="mq">?</span></div>`,say:`${sn(k*n)} chia ${sn(k)} bằng mấy?`,en:`What is ${k*n} divided by ${k}?`,ans:n,max:50}}
  if(mode=='tinh'){const plus=Math.random()<.5;let a,b;
    if(g=='l1'){if(Math.random()<.3){a=rnd(1,8)*10;b=plus?rnd(1,9-a/10)*10:rnd(1,a/10)*10}else if(plus){a=rnd(2,15);b=rnd(1,20-a)}else{a=rnd(5,20);b=rnd(1,a-1)}}
    else{if(plus){a=rnd(15,79);b=rnd(8,99-a)}else{a=rnd(30,99);b=rnd(11,a-5)}}
    if(!plus&&b>a)[a,b]=[b,a];const ans=plus?a+b:a-b;
    return {html:`<div class="meq">${a} ${plus?'+':'−'} ${b} = <span class="mq">?</span></div>`,say:`${sn(a)} ${plus?'cộng':'trừ'} ${sn(b)} bằng mấy?`,en:`What is ${a} ${plus?'plus':'minus'} ${b}?`,ans,max:100}}
  const st=pick(g=='l1'?ST1:ST2)();return {html:`<p class="mstory">${st.t}</p><div class="mpics"><span class="mbig">${st.p}</span></div>`,say:st.t,en:st.e,ans:st.a,max:100};
 }
 lim=g=='choi'?5:10;
 if(mode=='dem'){const n=rnd(1,lim==5?5:10),[e,w,en]=pick(ITEMS);return {html:`<div class="mcount">${Array.from({length:n},()=>`<button class="mi tap">${e}</button>`).join('')}</div>`,say:`Có bao nhiêu ${w}? Bé bấm vào từng ${w.split(' ')[0]} để đếm nhé!`,en:`How many ${en}? Tap each one to count!`,ans:n,max:10}}
 if(mode=='tinh'){const plus=Math.random()<.55;let a,b;if(plus){a=rnd(1,lim-1);b=rnd(1,lim-a)}else{a=rnd(2,lim);b=rnd(1,a-1)}const [e]=pick(ITEMS);
  const ans=plus?a+b:a-b;return {html:`<div class="meq">${a} ${plus?'+':'−'} ${b} = <span class="mq">?</span></div>`+(plus?row(e,a)+'<b class="mop">+</b>'+row(e,b,'new'):row(e,a-b)+row(e,b,'gone')),say:`${NUM[a]} ${plus?'cộng':'trừ'} ${NUM[b]} bằng mấy?`,en:`What is ${a} ${plus?'plus':'minus'} ${b}?`,ans,max:10}}
 const st=pick(STORIES)();return {html:`<p class="mstory">${st.t}</p><div class="mpics">${st.p}</div>`,say:st.t,en:st.e,ans:st.a,max:10};
}
// Hình học Lớp 2: tứ giác, khối trụ, khối cầu, đường gấp khúc, đơn vị đo độ dài
function hinh(){const t=rnd(1,4);
 if(t==1){const ks=['tugiac','tamgiac','tron','vuong'].sort(()=>Math.random()-.5).slice(0,3);const k=ks.includes('tugiac')&&Math.random()<.6?'tugiac':ks[0];
  return {html:`<p class="mstory">Đâu là ${SH[k]}?</p>`,say:`Đâu là ${SH[k]}?`,en:`Which one is the ${SHE[k]}?`,ans:k,choices:ks.sort(()=>Math.random()-.5).map((x,i)=>[x,shape(x,SHC[i])]),name:x=>SH[x],nameEn:x=>'the '+SHE[x]}}
 if(t==2){const K={tru:['🥫','khối trụ','cylinder'],cau:['⚽','khối cầu','sphere'],lp:['🎲','khối lập phương','cube']};const k=pick(['tru','cau','tru','cau','lp']);
  return {html:`<p class="mstory">Đồ vật nào có dạng ${K[k][1]}?</p>`,say:`Đồ vật nào có dạng ${K[k][1]}?`,en:`Which object is shaped like a ${K[k][2]}?`,ans:k,choices:Object.keys(K).sort(()=>Math.random()-.5).map(x=>[x,`<span class="mbig">${K[x][0]}</span>`]),name:x=>K[x][1],nameEn:x=>'the '+K[x][2]}}
 if(t==3){const s=[rnd(2,9),rnd(2,9),rnd(2,9)];const P=[[10,80],[40,25],[75,70],[110,20]];
  const lab=s.map((v,i)=>`<text x="${(P[i][0]+P[i+1][0])/2}" y="${(P[i][1]+P[i+1][1])/2-6}" font-size="11" font-weight="800" text-anchor="middle" fill="#e8590c">${v} cm</text>`).join('');
  const svg=`<svg viewBox="0 0 120 95" width="240" height="190"><polyline points="${P.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#2f6fec" stroke-width="4" stroke-linejoin="round"/>${P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#1d2440"/>`).join('')}${lab}</svg>`;
  return {html:`<p class="mstory">Đường gấp khúc dài bao nhiêu xăng-ti-mét?</p><div class="mclock">${svg}</div>`,say:`Đường gấp khúc gồm ba đoạn: ${s.join(' xăng-ti-mét, ')} xăng-ti-mét. Đường gấp khúc dài bao nhiêu xăng-ti-mét?`,en:`This broken line has three parts: ${s.join(', ')} centimeters. How long is it in all?`,ans:s[0]+s[1]+s[2],max:40}}
 const k=rnd(2,9),U=pick([['1 dm','cm',10,'1 decimeter','centimeters'],['1 m','dm',10,'1 meter','decimeters'],['1 m','cm',100,'1 meter','centimeters'],[`${k} dm`,'cm',k*10,`${k} decimeters`,'centimeters'],[`${k*10} cm`,'dm',k,`${k*10} centimeters`,'decimeters']]);
 const vu={cm:'xăng-ti-mét',dm:'đề-xi-mét',m:'mét'};
 return {html:`<p class="mstory">Đổi đơn vị đo độ dài</p><div class="meq">${U[0]} = <span class="mq">?</span> ${U[1]}</div>`,say:`${U[0].replace(/(\d+) (cm|dm|m)/,(x,n,u)=>n+' '+vu[u])} bằng bao nhiêu ${vu[U[1]]}?`,en:`${U[3]} equals how many ${U[4]}?`,ans:U[2],max:120}}
const LBL={choi:'Đếm số',la:'Đếm số',l1:'So sánh',l2:'Nhân chia'},LBL4={choi:'Tập viết',la:'Tập viết',l1:'Hình học',l2:'Xem giờ'};
const LE={dem:{choi:'Count',la:'Count',l1:'Compare',l2:'Times & divide'},tinh:'Add & subtract',do:'Word problems',viet:{choi:'Write',la:'Write',l1:'Shapes',l2:'Time'},hinh:'Geometry'};
const tl=(k,vi)=>{const e=typeof LE[k]=='string'?LE[k]:LE[k][GR()];return LANG=='vi'?vi:LANG=='en'?e:`${vi}<small>${e}</small>`};
function render(){if(mode=='hinh'&&GR()!='l2')mode='dem';$('mt_hinh').hidden=GR()!='l2';for(const k of ['dem','tinh','do','viet','hinh'])$('mt_'+k).setAttribute('aria-pressed',mode==k);
 $('mt_dem').innerHTML=tl('dem',LBL[GR()]);$('mt_viet').innerHTML=tl('viet',LBL4[GR()]);$('mt_tinh').innerHTML=tl('tinh','Cộng trừ');$('mt_do').innerHTML=tl('do','Toán đố');$('mt_hinh').innerHTML=tl('hinh','Hình học');
 $('mLang').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==LANG));
 $('mLim').hidden=true;if(mode=='viet'&&(GR()=='choi'||GR()=='la')){window.WRITE.mount($('mBody'),'digits');return}for(const n of [5,10])$('ml_'+n).setAttribute('aria-pressed',lim==n);
 if(!R)R={i:0,ok:0,n:5,redo:[]};const B=$('mBody');
 const redo=R.i>=R.n&&R.redo.length>0; // câu sai được hỏi lại một lần ở cuối bài
 if(R.i>=R.n&&!redo){B.innerHTML=`<div class="vdone"><span>${R.ok==R.n?'🏆':'🎉'}</span><p>${kid()} làm đúng ${R.ok}/${R.n} câu!</p><button class="btn blue big" id="mAgain">Chơi tiếp</button></div>`;
  if(MCB){const cb=MCB;MCB=null;const ok=R.ok,n=R.n;setTimeout(()=>cb(ok,n),1800)}if(R.ok>=R.n-1)A.confetti();sayBoth(R.ok==R.n?`Hoan hô! ${kid()} giỏi toán quá!`:`${kid()} giỏi lắm! Mình chơi tiếp nhé!`,R.ok==R.n?`Hooray! ${kid()} is a math star!`:`Great job, ${kid()}! Let's play again!`);$('mAgain').onclick=()=>{R=null;render()};return}
 const q=redo?R.redo.shift():newQ();R.q=q;let cnt=0;
 B.innerHTML=`<p class="vhint">${GRADE.G[GR()].vi} · ${redo?'🔁 Làm lại câu lúc nãy':`Câu ${R.i+1}/${R.n}`}</p>${q.html}${LANG!='vi'&&q.en?`<p class="men">🇬🇧 ${q.en}</p>`:''}<button class="btn fun" id="mHear">🔊 Nghe lại</button><div class="mopts${q.name?' wide':''}${q.why?' mtime':''}">${(q.choices||(q.choices=opts(q.ans,q.max).map(n=>[n,n]))).map(([v,h])=>`<button data-n="${v}">${h}</button>`).join('')}</div>`;
 $('mHear').onclick=()=>sayQ(q);
 B.querySelectorAll('.tap').forEach(b=>b.onclick=()=>{if(b.classList.contains('on'))return;b.classList.add('on');cnt++;b.dataset.k=cnt;LANG=='en'?enSay(String(cnt)):say(NUM[cnt]||String(cnt))});
 B.querySelector('.mopts').onclick=async e=>{const b=e.target.closest('button');if(!b||busy)return;busy=true;const n=typeof q.ans=='string'?b.dataset.n:+b.dataset.n;const nm=x=>q.name?q.name(x):typeof x=='string'?SYM[x]:sn(x),ne=x=>q.nameEn?q.nameEn(x):typeof x=='string'?SYME[x]:String(x);
  const qm=B.querySelector('.mq');let wait=700;
  if(n==q.ans){b.classList.add('ok');if(qm)qm.textContent=n;if(!redo)R.ok++;A.addStar();A.owlDo&&A.owlDo('joy');await sayBoth(pick(['Đúng rồi!','Giỏi quá!','Hoan hô!','Chính xác!'])+' Là '+nm(n)+'.',pick(['Correct!','Great job!','Well done!'])+' It is '+ne(n)+'.')}
  else{b.classList.add('no');B.querySelector(`.mopts [data-n="${q.ans}"]`).classList.add('ok');if(qm)qm.textContent=q.ans;if(!redo){R.redo.push(q);window.PLAY&&PLAY.addMis({s:'m',html:q.html.replace(/<button class="mi tap">(.*?)<\/button>/g,'<span class="mi">$1</span>'),say:q.say.replace(/ Bé bấm vào từng.*$/,''),en:q.en.replace(/ Tap each one to count!$/,''),opts:q.choices.map(c=>[String(c[0]),String(c[1])]),ans:String(q.ans),r:nm(q.ans),re:ne(q.ans),l:q.say.replace(/ Bé .*nhé!$/,'')+' → '+nm(q.ans)})}if(q.why){wait=2500;B.querySelector('.mopts').insertAdjacentHTML('beforebegin',`<p class="mwhy">💡 ${LANG=='en'?q.whyEn:q.why}</p>`)}
   await sayBoth('Chưa đúng rồi. Đáp án là '+nm(q.ans)+'.'+(q.why?' '+q.why:''),'Not quite. The answer is '+ne(q.ans)+'.'+(q.whyEn?' '+q.whyEn:''))}
  setTimeout(()=>{busy=false;if(!redo)R.i++;render()},wait)};
 sayQ(q);
}
for(const k of ['dem','tinh','do','viet','hinh'])$('mt_'+k).onclick=()=>{mode=k;R=null;render()};
$('mLang').onclick=e=>{const b=e.target.closest('button');if(!b)return;LANG=b.dataset.l;try{localStorage.setItem('kidsEnMathLang',LANG)}catch(x){}try{window.VI&&VI.stop()}catch(x){}R=null;render()};
for(const n of [5,10])$('ml_'+n).onclick=()=>{lim=n;R=null;render()};
GRADE.mount($('gradeM'),{kid:true});GRADE.on(()=>{if(!$('math').hidden){R=null;render()}});
$('mathBtn').onclick=()=>{$('pick').hidden=true;$('math').hidden=false;mode='dem';R=null;render();$('math').scrollIntoView({behavior:'smooth',block:'start'});A.bubble('Mình cùng chơi toán nhé!')};
window.MATH={start(m,cb){$('pick').hidden=true;$('road').hidden=true;$('math').hidden=false;mode=m;R=null;MCB=cb||null;render();window.scrollTo({top:0})},cancel(){MCB=null},both:sayBoth,lang:()=>LANG};
$('mBack').onclick=()=>{try{window.VI&&VI.stop()}catch(e){}$('math').hidden=true;$('pick').hidden=false};
}
