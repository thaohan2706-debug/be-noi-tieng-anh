{
// "Lộ trình định cư" card for Ba Mẹ mode: dates, current stage, daily routine, free resources
const $=id=>document.getElementById(id);
const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const days=s=>{if(!s)return null;const t=new Date(s+'T00:00:00');return Math.round((t-new Date(today()+'T00:00:00'))/864e5)};
const T=id=>(window.ADULT_TOPICS||[]).find(t=>t.id==id);

const STAGES=[
 {k:'wait',t:'Đang chờ duyệt hồ sơ (Bộ Lao động, I-140, chờ lịch)',ids:['a_aboutme','a_poultry','a_coworker','a_neighbor'],tips:[
  'Giai đoạn này thường kéo dài, đó là lợi thế: mỗi ngày học đều 25 đến 30 phút thì đến ngày phỏng vấn sẽ nói được.',
  'Học vững phần nền: giới thiệu bản thân, gia đình, nghề nghiệp. Chồng học thêm từ vựng công việc cắt, tỉa thịt gà.',
  'Hỏi văn phòng hỗ trợ hồ sơ số hồ sơ và mốc thời gian dự kiến, rồi nhập ngày phỏng vấn ở trên khi có lịch.']},
 {k:'pre',t:'Có lịch phỏng vấn: luyện phỏng vấn',ids:['a_eb3','a_spouse','a_aboutme'],tips:[
  'Chồng (người đứng đơn) luyện "EB-3 visa interview", vợ (người đi kèm) luyện "Spouse at the interview". Hai người hỏi chéo nhau mỗi tối.',
  'Thuộc lòng thông tin trong hồ sơ: tên công ty, thành phố và bang, chức danh công việc, mức lương, năm cưới, ngày sinh của các con. Điền ở mục "Thông tin hồ sơ" bên dưới để câu mẫu dùng đúng thông tin của bạn.',
  'Luôn trả lời thật và khớp với giấy tờ. Không hiểu thì nói "Could you repeat that, please?" hoặc xin phiên dịch, đừng đoán bừa.']},
 {k:'fly',t:'Sau phỏng vấn, trước khi bay',ids:['a_plane','a_airport','a_phone'],tips:[
  'Luyện câu trên máy bay, quá cảnh và nhập cảnh. Ghi sẵn địa chỉ nơi ở tại Mỹ ra giấy và tập đọc to.',
  'Tập đánh vần tên mình theo bảng chữ cái tiếng Anh (ví dụ N-G-U-Y-E-N), sẽ dùng rất nhiều lần.']},
 {k:'m1',t:'Tháng 1 đến 3 ở Mỹ',ids:['a_ssn','a_bank','a_rent','a_grocery','a_doctor','a_school','a_bus'],tips:[
  'Làm giấy tờ: thẻ An sinh xã hội, tài khoản ngân hàng, bằng lái hoặc ID, đăng ký trường cho con.',
  'Đăng ký lớp ESL miễn phí cho người lớn: hỏi thư viện, adult school hoặc community college gần nhà ("free ESL classes near me").']},
 {k:'work',t:'Đi làm và hoà nhập',ids:['a_firstday','a_poultry','a_coworker','a_boss'],tips:[
  'Luyện tình huống ở chỗ làm: chấm công, đồ bảo hộ, dây chuyền, báo khi bị thương, hỏi quản lý.',
  'Vợ có thể học thêm nghề khác (ví dụ "English for Nail Technicians" trên YouTube) nếu muốn đi làm.']}
];
// Personal file details: only stored on this device (and the family's own sync), never in the code
const ME=()=>J('kidsEnPlanMe',{});
function applyMe(){
  const m=ME(),O=window.ADULT_OFF;if(!O||!O.a_eb3||!O.a_spouse)return;
  const emp=m.emp||'ABC Foods',city=m.city||'',job=m.job||'poultry cutter and trimmer',pay=m.pay||'',yr=m.yr||'';
  const at=city?' in '+city:'';
  O.a_eb3[2][2]=['My employer is '+emp+'.','I will work for '+emp+at+'.'];
  O.a_eb3[3][2]=['I will work as a '+job+'.','I will cut and trim chicken on the line.'];
  O.a_eb3[4][2]=pay?['About '+pay+' dollars an hour.','The pay is '+pay+' dollars an hour.']:['I do not remember exactly. It is in my job offer.','About 16 dollars an hour.'];
  O.a_spouse[1][2]=yr?['We got married in '+yr+'.','We have been married since '+yr+'.']:['We got married in 2017.','We married in June 2017.'];
  O.a_spouse[2][2]=['He will work for '+emp+at+'.','He will work as a '+job+'.'];
}
const DAILY=[
 ['app','10 phút trong app: 1 tình huống theo lộ trình, rồi bấm "Luyện nói"'],
 ['vid','1 video ngắn 3 đến 5 phút: nghe lần 1 làm quen, lần 2 xem phụ đề, lần 3 dừng từng câu đọc theo, lần 4 nói lại không nhìn phụ đề'],
 ['pod','Nghe podcast khi nấu ăn hoặc đi đường (tắt màn hình vẫn nghe được)'],
 ['kid','Nói 3 câu tiếng Anh với Bắp và Bơ hoặc với vợ/chồng']
];
const YT=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const RES=[
 ['🎬 English for Beginners',YT('English for Beginners')],
 ['🎬 American English Conversation',YT('American English Conversation')],
 ['🎬 Daily English Conversation',YT('Daily English Conversation')],
 ['🎬 Câu hỏi phỏng vấn visa EB-3',YT('EB-3 visa interview questions')],
 ['🎬 English for Nail Technicians',YT('English for Nail Technicians')],
 ['📻 VOA Learning English','https://learningenglish.voanews.com/'],
 ['📻 BBC 6 Minute English','https://www.bbc.co.uk/learningenglish/english/features/6-minute-english'],
 ['🇺🇸 USA Learns (miễn phí cho người nhập cư)','https://www.usalearns.org/']
];

function stageNow(){
  const iv=days(J('kidsEnPlanIv','')),fl=days(J('kidsEnPlanFly',''));
  if(fl!=null&&fl<0)return -fl>90?4:3;
  if(iv!=null&&iv<0)return 2;
  if(iv!=null)return 1;
  return 0;
}
function count(){
  const iv=days(J('kidsEnPlanIv','')),fl=days(J('kidsEnPlanFly',''));const out=[];
  if(iv!=null&&iv>=0)out.push(iv==0?'Hôm nay phỏng vấn, chúc may mắn!':'Còn <b>'+iv+'</b> ngày đến phỏng vấn');
  if(fl!=null&&fl>=0)out.push(fl==0?'Hôm nay bay!':'Còn <b>'+fl+'</b> ngày đến ngày bay');
  if(fl!=null&&fl<0)out.push('Đã ở Mỹ <b>'+(-fl)+'</b> ngày');
  if(iv!=null&&iv>=0&&iv<=30)out.push('Gần phỏng vấn: mỗi ngày luyện "EB-3 visa interview" và "Spouse at the interview"');
  return out.join(' · ')||'Nhập ngày dự kiến để app tính thời gian và gợi ý chặng học.';
}
function render(){
  const box=$('movePlan');if(!box)return;
  const cur=stageNow(),dd=J('kidsEnPlanDay',{d:'',x:[]}),done=dd.d==today()?dd.x:[],sd=J('kidsEnDone',{});
  const wasOpen=box.open;
  box.innerHTML=`<summary>🧭 Lộ trình định cư cho Ba Mẹ <small>${done.length}/${DAILY.length} việc hôm nay</small></summary>
  <div class="pdates"><label>Ngày phỏng vấn dự kiến <input type="date" id="pIv" value="${esc(J('kidsEnPlanIv',''))}"></label>
  <label>Ngày bay dự kiến <input type="date" id="pFly" value="${esc(J('kidsEnPlanFly',''))}"></label></div>
  <p class="pcount">${count()}</p>
  <h4>✅ Mỗi ngày 25 đến 30 phút</h4>
  <div class="pdaily">${DAILY.map(([k,t])=>`<label><input type="checkbox" data-k="${k}" ${done.includes(k)?'checked':''}> ${esc(t)}</label>`).join('')}</div>
  <h4>🗺️ Các giai đoạn</h4>
  ${STAGES.map((s,i)=>`<div class="pstage ${i==cur?'now':''}"><b>${i==cur?'👉 ':''}${i+1}. ${esc(s.t)}</b>
   <div class="pathrow">${s.ids.map(id=>{const t=T(id);return t?`<button class="chip ${sd[id]?'done':''}" data-id="${id}">${sd[id]?'✓ ':''}${esc(t.vi)}</button>`:''}).join('')}</div>
   ${i==cur?'<ul>'+s.tips.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>':''}</div>`).join('')}
  <h4>🗂️ Thông tin hồ sơ (chỉ lưu trên máy nhà mình)</h4>
  <p class="note">Điền để câu trả lời mẫu khi luyện phỏng vấn dùng đúng thông tin của bạn. Để trống nếu chưa biết.</p>
  <div class="pdates pme">${[['emp','Tên công ty','ABC Foods'],['city','Thành phố, bang','Dallas, Texas'],['job','Chức danh (tiếng Anh)','poultry cutter and trimmer'],['pay','Lương mỗi giờ (đô)','16'],['yr','Năm cưới','2017']].map(([k,n,ph])=>`<label>${n}<input data-me="${k}" value="${esc(ME()[k]||'')}" placeholder="${esc(ph)}" maxlength="60"></label>`).join('')}</div>
  <h4>📚 Học thêm miễn phí</h4>
  <div class="pres">${RES.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</div>
  <p class="note">Câu trả lời mẫu trong app chỉ để luyện nói. Khi phỏng vấn thật, hãy nói đúng thông tin trong hồ sơ của mình.</p>`;
  box.open=wasOpen;
}
document.addEventListener('DOMContentLoaded',()=>{
  applyMe();const box=$('movePlan');if(!box)return;render();
  box.addEventListener('change',e=>{const el=e.target;
    if(el.id=='pIv'){put('kidsEnPlanIv',el.value);render()}
    else if(el.id=='pFly'){put('kidsEnPlanFly',el.value);render()}
    else if(el.dataset.me){const m=ME();m[el.dataset.me]=el.value.trim();put('kidsEnPlanMe',m);applyMe()}
    else if(el.dataset.k){const dd=J('kidsEnPlanDay',{d:'',x:[]});let x=dd.d==today()?dd.x:[];x=x.filter(k=>k!=el.dataset.k);if(el.checked)x.push(el.dataset.k);put('kidsEnPlanDay',{d:today(),x});
      if(el.checked&&x.length==DAILY.length&&window.APP){APP.confetti();APP.status('Xong hết việc hôm nay! Giỏi lắm!')}render()}});
  box.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b&&window.APP)APP.startTopic(b.dataset.id)});
  box.addEventListener('toggle',()=>{if(box.open)render()});
});
}
