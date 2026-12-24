{
// App version: "Có gì mới" popup after an update, header version chip, and a banner when a newer version is on the server
const VER=57;
const CHANGES=[
 [57,'Chơi lần lượt, đua có xếp hạng, thêm 240 câu hỏi',['Find It Race và Riddle Race có người thắng: ai chọn đúng nhanh hơn được ⚡, cuối trò có bảng xếp hạng 🥇🥈','Bấm lung tung bị mất điểm: sai một lần thì không sao, từ lần sai thứ hai trong cùng một câu mỗi lần mất 1 ⚡','English Games có trò Take Turns: một câu cho King rồi một câu cho Ethan, mỗi bé có câu vừa sức; bạn này sai thì bạn kia được giúp','Ngân hàng 240 câu hỏi tiếng Anh theo 12 chủ đề: con vật, đồ ăn, màu và hình, số và thời gian, cơ thể, ở nhà, trường học, gia đình và cảm xúc, thời tiết, xe cộ, thiên nhiên, vui chơi','Quiz Time cũng cho chọn chủ đề, và ưu tiên câu bé chưa gặp']],
 [56,'Hai anh em chơi cùng lúc',['English Games có mục Play together: King chơi nửa màn hình xanh, Ethan chơi nửa màn hình đỏ, bấm cùng lúc trên một máy','Find It Race và Riddle Race: cùng nghe một câu, King tìm hình, Ethan đọc chữ','Match Up: King giữ hình, Ethan giữ chữ, hai anh em cùng chọn cho khớp']],
 [55,'Sửa micro trên iPhone, iPad',['Micro trong hội thoại, đọc truyện, nông trại và trò chuyện giữ lại câu bé vừa nói, kể cả khi iPhone không báo đã nghe xong','Nếu micro không nghe được, app báo rõ thay vì đứng im và tự thử cách khác ở lần bấm sau','Sau hai lần không nghe được, hội thoại và truyện có nút Record để bé thu giọng mình rồi nghe lại','⚙️ có thêm nút Kiểm tra micro']],
 [54,'Trò chơi tiếng Anh',['🎮 English Games có ba trò: tìm từ (King nghe rồi tìm hình, Ethan tìm từ trong bảng chữ), câu đố vui What Am I, và câu hỏi vui; đọc và hỏi bằng tiếng Anh','Nút, tiêu đề, lời hướng dẫn và lời khen trong phần Tiếng Anh của hai bé đều bằng tiếng Anh, ví dụ Quay lại thành Back','Nông trại từ vựng, Đọc truyện, Đánh vần tiếng Anh và hội thoại hai anh em cũng nói hoàn toàn bằng tiếng Anh','Nghĩa tiếng Việt của câu và từ vẫn hiện nhỏ bên dưới; phần Ba Mẹ và ⚙️ giữ tiếng Việt']],
 [53,'King màu xanh, Ethan màu đỏ',['Hai bé trai có hình vẽ riêng: King áo xanh dương, Ethan áo đỏ','King màu xanh dương, Ethan màu đỏ: tên, khung lời nói và nút của từng bé ở mọi mục trong app','Mũ, áo, ô, bàn chải và tất của King trong truyện và hội thoại đều đổi sang xanh dương']],
 [52,'King và Ethan, 30 hội thoại ở nhà',['Thêm 14 đoạn hội thoại mới, tổng cộng 30 đoạn: ăn uống, vệ sinh cá nhân, chơi đùa, học tập, sinh hoạt trong gia đình, trước khi đi ngủ; chọn theo buổi hoặc theo chủ đề','Hai anh em King (Bơ) và Ethan (Bắp) là nhân vật trong cả 11 truyện tiếng Anh','Hội thoại hai anh em và phần trò chuyện tiếng Anh gọi hai bé là King và Ethan; phần tiếng Việt vẫn gọi Bơ và Bắp','Mỗi bé có giọng riêng: King cao và trong nhất, Ethan cao vừa; dùng trong hội thoại và những câu hai bé nói trong truyện']],
 [51,'Hai anh em nói chuyện',['16 đoạn hội thoại tiếng Anh ở nhà cho anh và em, từ lúc dậy đến lúc đi ngủ; em nói câu ngắn, anh nói câu dài hơn','Hai anh em cùng diễn, hoặc một bé diễn và app làm vai còn lại; bé nói được chấm từng từ','Mỗi đoạn có nghĩa tiếng Việt, động tác để diễn và câu để dùng thật trong ngày','Mở từ Lộ trình hoặc tab Tiếng Anh, buổi đang diễn ra được xếp lên đầu']],
 [50,'Sửa lỗi iPad không có tiếng',['Mở khoá âm thanh lại đúng cách cho iPad khi bấm vào màn hình','Nếu giọng Google không phát được, app chuyển nhanh sang giọng có sẵn trong máy, không im lặng nữa','Nếu vẫn chưa có tiếng, app hiện nút "🔊 Bấm vào đây để bật tiếng"; mục 🩺 Kiểm tra âm thanh trong ⚙ chỉ rõ cần làm gì']],
 [49,'Xem giờ khó hơn',['Toán Lớp 2, Xem giờ: có đủ các mức 5 phút (5, 10, 20, 35, 40...), mỗi bài đều có câu 50 hoặc 55 phút','Câu cuối bài tập cách nói "giờ kém": 8 giờ 50 phút là 9 giờ kém 10 phút, tiếng Anh là ten to nine','Mặt đồng hồ có vạch từng phút; khi bé chọn sai, app giải thích cách nhìn kim ngắn và kim dài']],
 [48,'Góc luyện tập mới',['📖 Đọc truyện: 11 truyện tranh tiếng Anh theo lớp, chữ sáng lên theo giọng đọc, bé đọc lại được chấm từng từ, có câu hỏi cuối truyện','🔤 Đánh vần tiếng Anh: 16 "nhà vần" (cat, hat, bat...)','🧠 Câu đố toán: Làm theo mẫu, Nối số, Hình vuông kỳ diệu, Điền ô số, Đi chợ','🔁 Ôn câu sai: câu bé làm sai được hỏi lại cuối bài, rồi sau 1 ngày và 3 ngày','🏔️ Nhiệm vụ tháng của từng bé có huy hiệu, và báo cáo tuần trong ⚙','Sửa lỗi: tiến độ Lộ trình và Nông trại nay đồng bộ giữa các máy; nhiệm vụ ngày đổi đúng lúc nửa đêm']],
 [47,'Sửa lỗi đọc số và chữ',['Tập viết số: app đọc "Bé viết đúng số bốn", không còn gọi là "chữ bốn"','Đọc đúng số tiền và giờ trong tiếng Anh như 1,500 dollars, 2:45, 3 p.m. (trước đây bị cắt rời), và 911 đọc là nine one one','Toán tiếng Anh: tên Bắp, Bơ đọc bằng giọng Việt, sửa câu sai như "1 birds"','Giọng đọc không còn đọc nốt câu cũ chen vào khi bé đã trả lời']],
 [46,'Chấm Tập viết chặt hơn',['Bé vẽ lung tung không còn được báo đúng: nét phải đi theo các chấm và đủ các nét','Nét nào lệch thì app xoá riêng nét đó và mời bé tô lại, các nét đúng vẫn giữ']],
 [45,'Đọc tên nút khi bấm',['Bấm các nút chức năng (Lộ trình, Tiếng Anh, Tiếng Việt, Toán, chọn bé, chọn lớp, các mục học) app sẽ đọc tên nút: chữ tiếng Việt đọc tiếng Việt, chữ tiếng Anh đọc tiếng Anh','Có thể tắt trong ⚙ mục Giọng đọc']],
 [44,'Kiểm tra âm thanh',['Nút "🩺 Kiểm tra âm thanh" trong ⚙: thử tiếng bíp, giọng Google, và báo lỗi để gửi cho người hỗ trợ','Nếu giọng Google không phát được, app đọc bằng giọng có sẵn của máy thay vì im lặng']],
 [43,'Giao diện Giáng sinh 🎄',['Tuyết rơi, đèn nhấp nháy, bạn học đội mũ ông già Noel','Chủ đề tiếng Anh mới "Merry Christmas" cho Bắp và Bơ','Giao diện Giáng sinh tự tắt sau Chủ nhật 27/12']],
 [42,'Sửa lỗi không nghe tiếng trên iPad',['Lần chạm đầu tiên là vuốt màn hình thì iPad không bật được tiếng, nay app sẽ thử lại ở lần chạm sau','Nếu iPad vẫn chặn tiếng, app hiện nút xanh "🔊 Bấm vào đây để bật tiếng" và đọc lại câu vừa rồi']],
 [41,'Lộ trình định cư cho Ba Mẹ',['Thẻ "🧭 Lộ trình định cư" trong tab Ba Mẹ: nhập ngày phỏng vấn, ngày bay, app gợi ý giai đoạn và 4 việc mỗi ngày','Tình huống mới: phỏng vấn visa EB-3, vợ/chồng đi kèm, trên máy bay, giới thiệu bản thân, làm ở nhà máy gà','Mục "Thông tin hồ sơ" để câu mẫu dùng đúng thông tin của bạn (chỉ lưu trên máy)','Thông báo phiên bản mới như bảng này']],
 [39,'Nông trại từ vựng',['Gieo hạt, tưới cây, thu hoạch từ tiếng Anh cho Bắp và Bơ']],
 [38,'Toán song ngữ',['Toán đọc cả tiếng Việt và tiếng Anh','Lớp 2: hình học, đổi đơn vị']]
];
window.APP_VER=VER;
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='bbSeenVer'; // per device, not synced
const seen=()=>{try{return +localStorage.getItem(KEY)||0}catch(e){return 0}};
function show(from){
  const list=from?CHANGES.filter(c=>c[0]>from):[];const items=(list.length?list:CHANGES.slice(0,1));
  const d=document.createElement('div');d.className='badgepop verpop';
  d.innerHTML=`<div class="badgecard"><div class="medal">🆕</div><p class="bnew">Có cập nhật mới!</p><h2>Phiên bản v${VER}</h2>`+
   items.map(c=>`<div class="vchg"><b>v${c[0]}: ${esc(c[1])}</b><ul>${c[2].map(x=>'<li>'+esc(x)+'</li>').join('')}</ul></div>`).join('')+
   `<button class="btn blue big">Đã hiểu</button></div>`;
  d.querySelector('button').onclick=()=>{d.remove();try{localStorage.setItem(KEY,VER)}catch(e){}};
  document.body.appendChild(d);
}
function banner(v){
  if($('verBar'))return;const b=document.createElement('button');b.id='verBar';b.className='verbar';
  b.textContent='🆕 Đã có phiên bản v'+v+'. Bấm để cập nhật';
  b.onclick=()=>{const u=new URL(location.href);u.searchParams.set('u',Date.now());location.replace(u.href)};
  document.body.appendChild(b);
}
function check(){fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&+j.v>VER)banner(j.v)}).catch(()=>{})}
document.addEventListener('DOMContentLoaded',()=>{
  const h=document.querySelector('header');
  if(h){const c=document.createElement('button');c.className='verchip';c.id='verChip';c.textContent='v'+VER;c.title='Có gì mới';c.setAttribute('aria-label','Phiên bản v'+VER+', xem có gì mới');c.onclick=()=>show(VER-1);
    const t=$('appTitle');t&&t.after?t.after(c):h.appendChild(c)}
  const s=seen();if(s<VER)setTimeout(()=>show(s),900);
  check();document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
});
}
