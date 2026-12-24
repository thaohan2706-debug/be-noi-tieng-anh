// Truyện tranh tiếng Anh ngắn (tự viết) và "nhà vần" để tập đánh vần tiếng Anh.
// Truyện: lv 1 = Chồi/Lá, 2 = Lớp 1, 3 = Lớp 2. p: [hình, câu tiếng Anh, nghĩa]; q: [câu hỏi, nghĩa, [đáp án đúng, sai, sai]] mỗi đáp án [hình, chữ].
// Trang có lời của hai bé thêm ô thứ tư: giọng cho từng cụm theo dấu câu (y = King, o = Ethan, - = người kể), ký tự cuối dùng cho các cụm còn lại.
// Không dùng dấu ngoặc kép trong câu tiếng Anh: phần tô chữ theo giọng đọc tách câu theo dấu câu.
// Nhân vật chính là hai anh em: King (em, 4 tuổi, 🧒) và Ethan (anh, 7 tuổi, 👦). Cả hai là bé trai (he). Đồ của King màu xanh dương, của Ethan màu đỏ.
window.STORIES=[
{id:'redhat',lv:1,t:'The Blue Hat',vi:'Chiếc mũ xanh dương',e:'🧒🧢',c:'#d3e4ff',p:[
 ['🧒🧢','King has a blue hat.','King có một chiếc mũ xanh dương.'],
 ['🌬️🧢','Oh no! The hat can fly!','Ôi không! Chiếc mũ bay mất rồi!'],
 ['👦🏃','Run, Ethan, run!','Chạy đi Ethan, chạy đi!','y'],
 ['🐶🧢','The dog has the hat.','Bạn cún nhặt được chiếc mũ.'],
 ['🧒❤️🐶','Thank you, dog!','Cảm ơn bạn cún!','y']],
 q:[['What color is the hat?','Chiếc mũ màu gì?',[['🔵','blue'],['🔴','red'],['🟢','green']]],['Who finds the hat?','Ai nhặt được mũ?',[['🐶','the dog'],['🐱','the cat'],['🐔','the hen']]]]},
{id:'onebanana',lv:1,t:'One Banana',vi:'Một quả chuối',e:'🧒🍌',c:'#fff0a8',p:[
 ['🧒','King is hungry.','King đói bụng.'],
 ['🧒🍌','King sees one banana.','King thấy một quả chuối.'],
 ['👦😢','Ethan is hungry too.','Ethan cũng đói bụng.'],
 ['🧒🍌👦','Here you are, Ethan!','Mời Ethan ăn nhé!','y'],
 ['😋😋','They eat it together. Yum!','Hai anh em cùng ăn. Ngon quá!']],
 q:[['What does King see?','King thấy gì?',[['🍌','a banana'],['🍎','an apple'],['🥕','a carrot']]],['Who is hungry too?','Ai cũng đói bụng?',[['👦','Ethan'],['🐮','the cow'],['🦆','the duck']]]]},
{id:'sleepybear',lv:1,t:'Sleepy King',vi:'King buồn ngủ',e:'🧒🌙',c:'#cfd8ff',p:[
 ['🧒🥱','King is sleepy.','King buồn ngủ.'],
 ['🧒🛁','King takes a bath.','King đi tắm.'],
 ['👦📖','Ethan reads a book.','Ethan đọc sách.'],
 ['🌙⭐','They see the moon.','Hai anh em nhìn thấy mặt trăng.'],
 ['🧒👦💤','Good night, King! Good night, Ethan!','Chúc King ngủ ngon! Chúc Ethan ngủ ngon!']],
 q:[['What does Ethan read?','Ethan đọc gì?',[['📖','a book'],['🎈','a balloon'],['🍞','bread']]],['What do they see at night?','Ban đêm hai anh em thấy gì?',[['🌙','the moon'],['🌞','the sun'],['🌈','a rainbow']]]]},
{id:'bigbox',lv:1,t:'The Big Box',vi:'Chiếc hộp to',e:'📦🐸',c:'#d8f5d0',p:[
 ['🧒📦','King sees a big box.','King thấy một chiếc hộp to.'],
 ['📦❓','What is in the box?','Trong hộp có gì nhỉ?'],
 ['👦🎾','Is it a ball, Ethan? No!','Có phải quả bóng không Ethan? Không phải!'],
 ['🚗','Is it a car? No!','Ô tô à? Không phải!'],
 ['📦🐸','It is a frog! Hop, hop, hop!','Là một chú ếch! Nhảy, nhảy, nhảy!']],
 q:[['What is in the box?','Trong hộp có gì?',[['🐸','a frog'],['🎾','a ball'],['🚗','a car']]],['The box is...','Chiếc hộp thế nào?',[['🐘','big'],['🐜','small'],['🔥','hot']]]]},
{id:'loudfrog',lv:2,t:'The Frog Who Sings',vi:'Chú ếch thích hát',e:'🐸🎤',c:'#d8f5d0',p:[
 ['🐸🎤','Fred the frog likes to sing at night.','Ếch Fred thích hát vào ban đêm.'],
 ['🐸🎶','Ribbit, ribbit! He sings very loudly.','Ộp ộp! Chú hát rất to.'],
 ['👦🧒😫','King and Ethan cannot sleep.','King và Ethan không ngủ được.'],
 ['👦🐸','Please sing in the morning, says Ethan.','Ethan nói: Bạn hát vào buổi sáng nhé.','o-'],
 ['🌞🐸','Now Fred sings when the sun comes up.','Bây giờ Fred hát khi mặt trời mọc.'],
 ['👦🧒🐸','King and Ethan wake up and dance with him!','King và Ethan thức dậy và nhảy múa cùng chú!']],
 q:[['Who likes to sing?','Ai thích hát?',[['🐸','the frog'],['🦆','the duck'],['🐱','the cat']]],['Who cannot sleep?','Ai không ngủ được?',[['👦🧒','King and Ethan'],['🐶','the dogs'],['🐻','the bears']]],['When does Fred sing now?','Bây giờ Fred hát khi nào?',[['🌞','in the morning'],['🌙','at night'],['🌧️','in the rain']]]]},
{id:'rainyday',lv:2,t:'A Rainy Day',vi:'Một ngày mưa',e:'🌧️☂️',c:'#cdeaff',p:[
 ['🌧️','It is raining today.','Hôm nay trời mưa.'],
 ['👦😞','Ethan cannot play soccer.','Ethan không chơi đá bóng được.'],
 ['🧒☂️','King has a blue umbrella.','King có một chiếc ô màu xanh dương.'],
 ['👦🧒💦','They jump in the water. Splash, splash!','Hai anh em nhảy vào vũng nước. Tõm, tõm!'],
 ['🌈','Look! The rain stops. There is a rainbow.','Nhìn kìa! Mưa tạnh rồi. Có cầu vồng.'],
 ['👦🧒😄','I like rainy days, says Ethan.','Ethan nói: Mình thích ngày mưa.','o-']],
 q:[['What is the weather like?','Thời tiết thế nào?',[['🌧️','rainy'],['☀️','sunny'],['❄️','snowy']]],['What does King have?','King có gì?',[['☂️','an umbrella'],['🚲','a bike'],['🎂','a cake']]],['What do they see after the rain?','Sau cơn mưa hai anh em thấy gì?',[['🌈','a rainbow'],['🌙','the moon'],['✈️','a plane']]]]},
{id:'sunflower',lv:2,t:'King and the Sunflower',vi:'King và bông hướng dương',e:'🌱🌻',c:'#e2f7c8',p:[
 ['🧒🌰','King has a tiny seed.','King có một hạt giống bé xíu.'],
 ['🧒🕳️','He puts it in the ground.','King gieo hạt xuống đất.'],
 ['🧒💧','Every day he gives it water.','Mỗi ngày King đều tưới nước.'],
 ['🌱','One day, Ethan sees a little green leaf.','Một ngày kia, Ethan thấy một chiếc lá xanh nhỏ.'],
 ['🌱☀️','The sun is warm. The plant grows and grows.','Nắng ấm áp. Cây lớn dần, lớn dần.'],
 ['🌻👦🧒','Wow! It is a big yellow sunflower!','Ồ! Đó là một bông hoa hướng dương vàng thật to!']],
 q:[['What does King give the seed?','King cho hạt giống cái gì?',[['💧','water'],['🥛','milk'],['🍬','candy']]],['What color is the flower?','Bông hoa màu gì?',[['🟡','yellow'],['🔵','blue'],['🔴','red']]],['The seed is...','Hạt giống thế nào?',[['🐜','tiny'],['🐘','big'],['🧊','cold']]]]},
{id:'slowsnail',lv:3,t:'The Slow Snail',vi:'Bạn ốc sên chậm chạp',e:'🐌🏁',c:'#ffe3c2',p:[
 ['👦🧒🐌','Ethan and King are watching a race. Sam the snail is in it.','Ethan và King đang xem chạy thi. Ốc sên Sam cũng tham gia.'],
 ['🐰😂','You are too slow, laughs the rabbit.','Thỏ cười: Cậu chậm quá.'],
 ['🏁','Ready, set, go! Everyone runs fast, but Sam moves slowly.','Sẵn sàng, chạy! Ai cũng chạy nhanh, còn Sam bò chậm rãi.'],
 ['🐌👂','On the way, Sam hears a small voice. Help me, please!','Trên đường, Sam nghe một tiếng gọi nhỏ: Giúp tôi với!'],
 ['🐜💧','An ant is in the water. Sam gives her a leaf, and she climbs out.','Bạn kiến bị rơi xuống nước. Sam đưa chiếc lá, và bạn ấy trèo lên được.'],
 ['🐌🐜','Sam finishes last, but the ant tells King and Ethan the story.','Sam về cuối cùng, nhưng bạn kiến kể chuyện này cho King và Ethan.'],
 ['👦🐌🏅','You are our hero, says Ethan. Being kind is better than being fast.','Ethan nói: Bạn là người hùng. Tốt bụng còn quý hơn chạy nhanh.','o-']],
 q:[['Why does the rabbit laugh?','Vì sao thỏ cười?',[['🐌','Sam is slow'],['🐜','Sam is small'],['😴','Sam is sleepy']]],['Who needs help?','Ai cần giúp đỡ?',[['🐜','the ant'],['🐰','the rabbit'],['🐦','the bird']]],['What does Sam give the ant?','Sam đưa cho kiến cái gì?',[['🍃','a leaf'],['🍎','an apple'],['🏅','a medal']]]]},
{id:'newschool',lv:3,t:'First Day at a New School',vi:'Ngày đầu ở trường mới',e:'🏫🎒',c:'#d9e8ff',p:[
 ['👦🎒','Today is Ethan\'s first day at a new school.','Hôm nay là ngày đầu tiên của Ethan ở trường mới.'],
 ['👦😟','He feels nervous because everyone is new.','Ethan hồi hộp vì chưa quen ai cả.'],
 ['👩‍🏫','The teacher smiles and says, Welcome to our class!','Cô giáo mỉm cười và nói: Chào mừng con đến lớp!'],
 ['👦🥪','At lunch, he sits alone with his lunch box.','Giờ ăn trưa, Ethan ngồi một mình với hộp cơm.'],
 ['👧👋','A girl asks, Can I sit with you? My name is Mia.','Một bạn gái hỏi: Mình ngồi cùng được không? Mình tên là Mia.'],
 ['👦👧⚽','After lunch, they play ball with three more kids.','Ăn xong, hai bạn chơi bóng cùng ba bạn nữa.'],
 ['👦🏠🧒','At home Ethan says, King, I made new friends today!','Về nhà Ethan nói: King ơi, hôm nay anh có bạn mới!','-o']],
 q:[['How does Ethan feel in the morning?','Buổi sáng Ethan thấy thế nào?',[['😟','nervous'],['😡','angry'],['🤒','sick']]],['Who sits with Ethan?','Ai ngồi cùng Ethan?',[['👧','Mia'],['👩‍🏫','the teacher'],['👩','Mom']]],['What do they do after lunch?','Ăn trưa xong các bạn làm gì?',[['⚽','play ball'],['📖','read books'],['😴','take a nap']]]]},
{id:'supermarket',lv:3,t:'Lost at the Store',vi:'Lạc ở siêu thị',e:'🛒🧒',c:'#ffe0ec',p:[
 ['👩👦🧒🛒','King goes to the store with Mom and Ethan.','King đi siêu thị cùng mẹ và Ethan.'],
 ['🧒🧸','He stops to look at a teddy bear.','King dừng lại ngắm một chú gấu bông.'],
 ['🧒❓','He turns around, but Mom and Ethan are not there.','King quay lại, nhưng không thấy mẹ và Ethan đâu.'],
 ['🧒🛑','King does not run. He stays calm and looks for a worker.','King không chạy lung tung. King bình tĩnh tìm cô nhân viên.'],
 ['🧒👩‍💼','Excuse me, I am lost. My mom has a blue shirt.','Cháu xin lỗi, cháu bị lạc. Mẹ cháu mặc áo màu xanh dương.','y'],
 ['📢','The worker calls Mom on the speaker.','Cô nhân viên gọi mẹ bằng loa.'],
 ['👩🤗🧒👦','Mom and Ethan come quickly. You did the right thing, King!','Mẹ và Ethan đến ngay. King đã làm đúng rồi!']],
 q:[['What does King stop to look at?','King dừng lại ngắm gì?',[['🧸','a teddy bear'],['🍰','a cake'],['🐶','a dog']]],['Who does King ask for help?','King nhờ ai giúp?',[['👩‍💼','a worker'],['👨‍🍳','a cook'],['👵','Grandma']]],['What color is Mom\'s shirt?','Áo của mẹ màu gì?',[['🔵','blue'],['🟢','green'],['🔴','red']]]]},
{id:'moonsoup',lv:3,t:'Soup for Grandma',vi:'Món súp cho bà',e:'👵🍲',c:'#fdebc8',p:[
 ['👵🤒','Grandma is sick, so she stays in bed.','Bà bị ốm nên bà nằm nghỉ trên giường.'],
 ['👦🧒💡','Ethan and King want to make soup for her.','Ethan và King muốn nấu súp cho bà.'],
 ['🥕🥔','They wash the carrots and the potatoes.','Hai anh em rửa cà rốt và khoai tây.'],
 ['👨🔪','Dad cuts them because the knife is sharp.','Bố cắt rau củ vì con dao rất sắc.'],
 ['🍲🧂','King adds salt, but it is too much!','King cho muối, nhưng cho nhiều quá!'],
 ['👵😂','Grandma takes a sip and laughs. It tastes like the sea!','Bà nếm một thìa rồi cười. Mặn như nước biển!'],
 ['👵❤️','But it is made with love, so I feel better already.','Nhưng súp nấu bằng tình yêu, nên bà thấy khoẻ hơn rồi.']],
 q:[['Why does Grandma stay in bed?','Vì sao bà nằm trên giường?',[['🤒','she is sick'],['😡','she is angry'],['🎉','it is her birthday']]],['Who cuts the carrots?','Ai cắt cà rốt?',[['👨','Dad'],['🧒','King'],['👦','Ethan']]],['What is wrong with the soup?','Món súp bị làm sao?',[['🧂','too much salt'],['🍬','too sweet'],['🧊','too cold']]]]}
];
// Nhà vần: [vần, cấp (1 = âm ngắn, 2 = âm dài và vần khó), [[âm đầu, hình, nghĩa]...]]
window.PHON=[
['at',1,[['c','🐱','con mèo'],['h','🎩','cái mũ'],['b','🦇','con dơi'],['r','🐀','con chuột']]],
['an',1,[['v','🚐','xe van'],['p','🍳','cái chảo'],['m','👨','người đàn ông'],['c','🥫','cái lon']]],
['ig',1,[['p','🐷','con lợn'],['b','🐘','to'],['d','⛏️','đào']]],
['og',1,[['d','🐶','con chó'],['fr','🐸','con ếch'],['j','🏃','chạy bộ']]],
['ug',1,[['b','🐛','con bọ'],['m','☕','cái cốc'],['h','🤗','cái ôm']]],
['en',1,[['h','🐔','gà mái'],['p','🖊️','cái bút'],['t','🔟','mười']]],
['un',1,[['s','☀️','mặt trời'],['r','🏃','chạy'],['b','🍞','bánh mì tròn']]],
['et',1,[['n','🥅','cái lưới'],['j','✈️','máy bay phản lực'],['w','💦','ướt']]],
['ake',2,[['c','🎂','bánh ngọt'],['l','🏞️','cái hồ'],['sn','🐍','con rắn']]],
['ee',2,[['b','🐝','con ong'],['tr','🌳','cái cây'],['thr','3️⃣','số ba']]],
['oat',2,[['b','⛵','con thuyền'],['g','🐐','con dê'],['c','🧥','áo khoác']]],
['ain',2,[['r','🌧️','mưa'],['tr','🚆','tàu hoả'],['br','🧠','bộ não']]],
['all',2,[['b','⚽','quả bóng'],['w','🧱','bức tường'],['f','🍂','rơi']]],
['ing',2,[['k','🤴','nhà vua'],['r','💍','cái nhẫn'],['s','🎤','hát']]],
['ight',2,[['n','🌃','ban đêm'],['l','💡','ánh sáng'],['f','🥊','đánh nhau']]],
['ish',2,[['f','🐟','con cá'],['d','🍽️','cái đĩa'],['w','🌠','điều ước']]]
];
