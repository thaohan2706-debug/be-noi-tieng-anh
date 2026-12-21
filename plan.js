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
 {k:'pre',t:'Từ bây giờ đến ngày phỏng vấn',ids:['a_aboutme','a_eb3','a_spouse'],tips:[
  'Thuộc lòng thông tin trong hồ sơ của chính mình: tên công ty bảo lãnh, thành phố và bang, chức danh công việc, mức lương, ngày cưới, ngày sinh của các con.',
  'Cả hai vợ chồng cùng luyện: người đứng đơn luyện "EB-3 visa interview", người đi kèm luyện "Spouse at the interview". Hai người hỏi chéo nhau mỗi tối.',
  'Luôn trả lời thật và khớp với giấy tờ. Không hiểu thì nói "Could you repeat that, please?" hoặc xin phiên dịch, đừng đoán bừa.']},
 {k:'fly',t:'Sau phỏng vấn, trước khi bay',ids:['a_plane','a_airport','a_phone'],tips:[
  'Luyện câu trên máy bay, quá cảnh và nhập cảnh. Ghi sẵn địa chỉ nơi ở tại Mỹ ra giấy và tập đọc to.',
  'Tập đánh vần tên mình theo bảng chữ cái tiếng Anh (N-G-U-Y-E-N), sẽ dùng rất nhiều lần.']},
 {k:'m1',t:'Tháng 1 đến 3 ở Mỹ',ids:['a_ssn','a_bank','a_rent','a_grocery','a_doctor','a_school','a_bus'],tips:[
  'Làm giấy tờ: thẻ An sinh xã hội, tài khoản ngân hàng, bằng lái hoặc ID, đăng ký trường cho con.',
  'Đăng ký lớp ESL miễn phí cho người lớn: hỏi thư viện, adult school hoặc community college gần nhà ("free ESL classes near me").']},
 {k:'work',t:'Đi làm và hoà nhập',ids:['a_firstday','a_coworker','a_boss','a_nail'],tips:[
  'Luyện tình huống ở chỗ làm: chấm công, hỏi quản lý, nói chuyện với đồng nghiệp.',
  'Mỗi tuần học 10 từ chuyên ngành của công việc mình (tìm "English for" + tên nghề trên YouTube).']}
];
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
  if(fl!=null&&fl<0)return -fl>90?3:2;
  if(iv!=null&&iv<0)return 1;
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
  <h4>📚 Học thêm miễn phí</h4>
  <div class="pres">${RES.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</div>
  <p class="note">Câu trả lời mẫu trong app chỉ để luyện nói. Khi phỏng vấn thật, hãy nói đúng thông tin trong hồ sơ của mình.</p>`;
  box.open=wasOpen;
}
document.addEventListener('DOMContentLoaded',()=>{
  const box=$('movePlan');if(!box)return;render();
  box.addEventListener('change',e=>{const el=e.target;
    if(el.id=='pIv'){put('kidsEnPlanIv',el.value);render()}
    else if(el.id=='pFly'){put('kidsEnPlanFly',el.value);render()}
    else if(el.dataset.k){const dd=J('kidsEnPlanDay',{d:'',x:[]});let x=dd.d==today()?dd.x:[];x=x.filter(k=>k!=el.dataset.k);if(el.checked)x.push(el.dataset.k);put('kidsEnPlanDay',{d:today(),x});
      if(el.checked&&x.length==DAILY.length&&window.APP){APP.confetti();APP.status('Xong hết việc hôm nay! Giỏi lắm!')}render()}});
  box.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b&&window.APP)APP.startTopic(b.dataset.id)});
  box.addEventListener('toggle',()=>{if(box.open)render()});
});
}
