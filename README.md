# Bé nói tiếng Anh

Mini app luyện nói tiếng Anh cho bé 4 và 7 tuổi (hoặc hai anh em cùng chơi), với 33 chủ đề sinh hoạt hằng ngày và 6 bạn học hoạt hình để chọn.

- Nói bằng micro (Chrome, Edge), nghe giọng đọc tiếng Anh, bật webcam để bạn học "nhìn thấy" bé.
- Không cần AI vẫn chạy với bài hội thoại soạn sẵn. Muốn trò chuyện tự do, bật AI miễn phí bằng Cloudflare Workers AI (xem bên dưới).
- Chế độ **Ba Mẹ**: 26 tình huống nhập vai cho người sắp định cư Mỹ (phỏng vấn visa EB-3, vợ/chồng đi kèm, trên máy bay, sân bay, ngân hàng, thuê nhà, bác sĩ, phỏng vấn xin việc, đi làm...). Thẻ **Lộ trình định cư**: nhập ngày phỏng vấn và ngày bay, app gợi ý chặng học, việc mỗi ngày và tài liệu miễn phí.
- Tự nhận ra câu sai thường gặp và gợi ý câu đúng kèm giải thích tiếng Việt.
- Thêm vào màn hình điện thoại như một app (icon Bắp Bơ).
- Mục tiêu mỗi ngày, chuỗi ngày học, luyện nói theo câu mẫu có chấm điểm, đố vui sau bài, bảng tổng kết và sổ câu đã sửa.
- Học chữ tiếng Việt cho bé 4 tuổi: bảng 29 chữ cái có hình, ghép chữ (b + à = bà), trò chơi tìm chữ, đọc bằng giọng tiếng Việt của máy.
- Toán vui cho bé 4 tuổi: đếm số bằng hình, cộng trừ trong phạm vi 5 và 10, toán đố vui có tên Bắp và Bơ.
- Tập viết chữ cái và chữ số: chữ mẫu bằng chấm, mũi tên chỉ chiều, số thứ tự nét, xem mẫu, bé tô bằng ngón tay và được chấm tự động.
- **Hai anh em nói chuyện**: 30 đoạn hội thoại ở nhà theo buổi trong ngày hoặc theo chủ đề cho anh và em cùng diễn, app có thể đóng một vai (`talks.js`, phần diễn ở `play.js`).
- **English Games**: tìm từ, câu đố, câu hỏi bằng tiếng Anh (`games.js`, `play.js`).
- **Góc luyện tập** ở trang Lộ trình: đọc truyện tranh tiếng Anh theo lớp (`stories.js`), đánh vần tiếng Anh theo vần, câu đố toán, ôn câu sai theo khoảng cách ngày, nhiệm vụ tháng (`play.js`).

Chạy: mở `index.html` qua một web server tĩnh, hoặc dùng GitHub Pages.

## Có gì trong app
- 33 chủ đề, mỗi chủ đề có từ mới kèm hình, bài vè, và bài hội thoại soạn sẵn.
- 6 bạn học: cú, mèo, cún, thỏ, gấu, khủng long. Bạn học biết làm trò, kể chuyện cười, chơi tìm kho báu qua camera.
- Nhận xét phát âm: so câu bé nói với câu mẫu, tô vàng từ cần luyện, cho bé nói lại một lần.
- Lộ trình 8 tuần, tự ôn từ cũ trước khi vào chủ đề mới.
- Mục "Dành cho bố mẹ": thời gian học, số câu đã nói, chủ đề đã học, từ còn khó, và giới hạn thời gian mỗi buổi.

## Bật AI miễn phí
Xem [worker/HUONG-DAN.md](worker/HUONG-DAN.md).
