// Trò chơi tiếng Anh: câu đố "What am I?" và câu hỏi vui (tự viết). lv 1 = Chồi, Lá, Lớp 1; lv 2 = Lớp 2.
// Mỗi câu: [câu tiếng Anh, nghĩa, [đáp án đúng, sai, sai...]], mỗi đáp án [hình, chữ].
window.RIDDLES={
1:[
['I say meow. I like milk. What am I?','Tôi kêu meo meo. Tôi thích sữa. Tôi là gì?',[['🐱','a cat'],['🐶','a dog'],['🐟','a fish']]],
['I am yellow. Monkeys love me. What am I?','Tôi màu vàng. Khỉ rất thích tôi. Tôi là gì?',[['🍌','a banana'],['🍓','a strawberry'],['🥕','a carrot']]],
['I am hot. I am up in the sky in the day. What am I?','Tôi rất nóng. Ban ngày tôi ở trên trời. Tôi là gì?',[['☀️','the sun'],['🌙','the moon'],['☂️','an umbrella']]],
['I can swim. I live in water. What am I?','Tôi biết bơi. Tôi sống dưới nước. Tôi là gì?',[['🐟','a fish'],['🐔','a hen'],['🐱','a cat']]],
['I am big. I have a long nose. What am I?','Tôi to lớn. Tôi có cái mũi dài. Tôi là gì?',[['🐘','an elephant'],['🐭','a mouse'],['🐸','a frog']]],
['I have four wheels. Beep, beep! What am I?','Tôi có bốn bánh. Bíp bíp! Tôi là gì?',[['🚗','a car'],['⛵','a boat'],['✈️','a plane']]],
['I am cold and sweet. You lick me. What am I?','Tôi lạnh và ngọt. Bạn liếm tôi. Tôi là gì?',[['🍦','an ice cream'],['🍞','bread'],['🥚','an egg']]],
['I am green. I hop, hop, hop! What am I?','Tôi màu xanh lá. Tôi nhảy, nhảy, nhảy! Tôi là gì?',[['🐸','a frog'],['🐻','a bear'],['🐮','a cow']]],
['I have long ears. I love carrots. What am I?','Tôi có đôi tai dài. Tôi thích cà rốt. Tôi là gì?',[['🐰','a rabbit'],['🐷','a pig'],['🦆','a duck']]],
['You sleep on me at night. What am I?','Ban đêm bạn ngủ trên tôi. Tôi là gì?',[['🛏️','a bed'],['🪑','a chair'],['🚪','a door']]],
['I say moo. I give you milk. What am I?','Tôi kêu ụm bò. Tôi cho bạn sữa. Tôi là gì?',[['🐮','a cow'],['🐑','a sheep'],['🐶','a dog']]],
['You open me when it rains. What am I?','Bạn mở tôi ra khi trời mưa. Tôi là gì?',[['☂️','an umbrella'],['🧢','a hat'],['👟','a shoe']]]
],
2:[
['I have two hands, but I cannot clap. What am I?','Tôi có hai kim (hands cũng là tay), nhưng không vỗ tay được. Tôi là gì?',[['🕒','a clock'],['🧸','a teddy bear'],['🐵','a monkey'],['🧤','a glove']]],
['I have many teeth, but I cannot bite. What am I?','Tôi có nhiều răng, nhưng không cắn được. Tôi là gì?',[['🪮','a comb'],['🦈','a shark'],['🐊','a crocodile'],['🥄','a spoon']]],
['The more you wash with me, the smaller I get. What am I?','Bạn càng rửa với tôi, tôi càng nhỏ lại. Tôi là gì?',[['🧼','soap'],['🛁','a bathtub'],['🧦','a sock'],['🪥','a toothbrush']]],
['I have a neck, but I have no head. What am I?','Tôi có cổ, nhưng không có đầu. Tôi là gì?',[['🍾','a bottle'],['🦒','a giraffe'],['🎩','a hat'],['🐍','a snake']]],
['I am full of words, but I cannot talk. What am I?','Tôi đầy chữ, nhưng không nói được. Tôi là gì?',[['📖','a book'],['🦜','a parrot'],['📻','a radio'],['👩‍🏫','a teacher']]],
['I get wet when I dry you. What am I?','Khi lau khô cho bạn thì tôi bị ướt. Tôi là gì?',[['🧻','a towel'],['🌧️','rain'],['🐟','a fish'],['🔥','fire']]],
['I go up when the rain comes down. What am I?','Khi mưa rơi xuống thì tôi giơ lên. Tôi là gì?',[['☂️','an umbrella'],['🪁','a kite'],['🌈','a rainbow'],['🎈','a balloon']]],
['I carry my house on my back. I am very slow. What am I?','Tôi mang nhà trên lưng. Tôi rất chậm. Tôi là gì?',[['🐌','a snail'],['🐎','a horse'],['🚚','a truck'],['🐦','a bird']]],
['I have four legs, but I cannot walk. What am I?','Tôi có bốn chân, nhưng không đi được. Tôi là gì?',[['🪑','a chair'],['🐕','a dog'],['🐎','a horse'],['🐜','an ant']]],
['I am tall when I am new and short when I am old. What am I?','Lúc mới tôi cao, lúc cũ tôi thấp. Tôi là gì?',[['🕯️','a candle'],['🌳','a tree'],['👦','a boy'],['🏠','a house']]],
['I have keys, but I cannot open a door. What am I?','Tôi có phím (keys cũng là chìa khoá), nhưng không mở được cửa. Tôi là gì?',[['🎹','a piano'],['🚪','a door'],['🔒','a lock'],['🚗','a car']]],
['I have black and white stripes. I look like a horse. What am I?','Tôi có sọc đen trắng. Trông tôi giống ngựa. Tôi là gì?',[['🦓','a zebra'],['🐼','a panda'],['🐄','a cow'],['🐯','a tiger']]],
['I fly all day, but I never leave my string. What am I?','Tôi bay cả ngày, nhưng không rời sợi dây. Tôi là gì?',[['🪁','a kite'],['🦅','an eagle'],['🐝','a bee'],['🚀','a rocket']]],
['I have eight legs. I make a web. What am I?','Tôi có tám chân. Tôi giăng tơ. Tôi là gì?',[['🕷️','a spider'],['🐜','an ant'],['🦋','a butterfly'],['🦀','a crab']]]
]};
window.QUIZZES={
1:[
['What color is a banana?','Quả chuối màu gì?',[['🟡','yellow'],['🔵','blue'],['🟣','purple']]],
['What color is the grass?','Cỏ màu gì?',[['🟢','green'],['🔴','red'],['⚫','black']]],
['Which one can fly?','Con nào biết bay?',[['🐦','a bird'],['🐷','a pig'],['🐢','a turtle']]],
['Which one is a fruit?','Cái nào là trái cây?',[['🍎','an apple'],['🚗','a car'],['🧦','a sock']]],
['What do you wear on your feet?','Con đi gì ở chân?',[['👟','shoes'],['🧢','a hat'],['👓','glasses']]],
['Which animal says woof?','Con gì kêu gâu gâu?',[['🐶','a dog'],['🐱','a cat'],['🐮','a cow']]],
['What do you use to brush your teeth?','Con dùng gì để đánh răng?',[['🪥','a toothbrush'],['🥄','a spoon'],['✏️','a pencil']]],
['Which one is big?','Con nào to?',[['🐘','an elephant'],['🐜','an ant'],['🐭','a mouse']]],
['Which one is cold?','Cái nào lạnh?',[['🧊','ice'],['🔥','fire'],['☀️','the sun']]],
['What do we see at night?','Ban đêm mình thấy gì?',[['🌙','the moon'],['☀️','the sun'],['🌈','a rainbow']]],
['How many eyes do you have?','Con có mấy mắt?',[['2️⃣','two'],['5️⃣','five'],['1️⃣','one']]],
['What do you drink?','Con uống gì?',[['🥛','milk'],['🍞','bread'],['⚽','a ball']]]
],
2:[
['How many days are there in a week?','Một tuần có mấy ngày?',[['7️⃣','seven'],['5️⃣','five'],['🔟','ten'],['6️⃣','six']]],
['What day comes after Monday?','Sau thứ Hai là thứ mấy?',[['📅','Tuesday'],['📅','Sunday'],['📅','Friday'],['📅','Thursday']]],
['Which animal is the tallest?','Con nào cao nhất?',[['🦒','a giraffe'],['🐘','an elephant'],['🐎','a horse'],['🐻','a bear']]],
['What do bees make?','Ong làm ra gì?',[['🍯','honey'],['🥛','milk'],['🧀','cheese'],['🍫','chocolate']]],
['What do plants need to grow?','Cây cần gì để lớn?',[['💧','water and sun'],['🍭','candy'],['🧦','socks'],['📺','TV']]],
['Where does a doctor work?','Bác sĩ làm việc ở đâu?',[['🏥','in a hospital'],['🏫','in a school'],['🚒','in a fire truck'],['🛒','in a store']]],
['What is the opposite of hot?','Trái nghĩa của nóng là gì?',[['❄️','cold'],['🐢','slow'],['🐘','big'],['😀','happy']]],
['How many legs does a spider have?','Con nhện có mấy chân?',[['8️⃣','eight'],['6️⃣','six'],['4️⃣','four'],['2️⃣','two']]],
['Which month comes first in the year?','Tháng nào đầu tiên trong năm?',[['📅','January'],['📅','June'],['📅','December'],['📅','March']]],
['What do we call a baby cat?','Mèo con gọi là gì?',[['🐱','a kitten'],['🐶','a puppy'],['🐥','a chick'],['🐑','a lamb']]],
['What do you say when someone gives you a gift?','Con nói gì khi được tặng quà?',[['🎁','Thank you!'],['👋','Goodbye!'],['😴','Good night!'],['🙏','I am sorry!']]],
['What color do you get when you mix blue and yellow?','Trộn màu xanh dương với màu vàng được màu gì?',[['🟢','green'],['🟠','orange'],['🟣','purple'],['🟤','brown']]],
['Which one is the fastest?','Cái nào nhanh nhất?',[['✈️','a plane'],['🚲','a bike'],['🚗','a car'],['🐌','a snail']]],
['What do you do at a red light?','Con làm gì khi đèn đỏ?',[['🛑','stop'],['🏃','run'],['💃','dance'],['🛌','sleep']]]
]};
// Từ dùng cho Find It! và Word Search: danh từ dễ, mỗi từ một hình rõ ràng.
window.FINDW='cat🐱 dog🐶 fish🐟 bird🐦 cow🐮 pig🐷 duck🦆 frog🐸 bear🐻 lion🦁 horse🐴 monkey🐵 rabbit🐰 mouse🐭 bee🐝 ant🐜 snake🐍 apple🍎 banana🍌 grapes🍇 lemon🍋 carrot🥕 corn🌽 egg🥚 bread🍞 cake🎂 milk🥛 pizza🍕 cheese🧀 ball⚽ car🚗 bus🚌 train🚆 bike🚲 boat⛵ plane✈️ sun☀️ moon🌙 star⭐ tree🌳 flower🌸 house🏠 door🚪 bed🛏️ chair🪑 book📖 pencil✏️ shoe👟 sock🧦 hat🎩 shirt👕 kite🪁 drum🥁 clock🕒'.split(' ').map(x=>{const w=x.match(/^[a-z]+/)[0];return [w,x.slice(w.length)]});
