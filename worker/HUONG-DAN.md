# Bật AI miễn phí bằng Cloudflare Workers AI

Hoàn toàn miễn phí: không cần khoá API, không cần thẻ ngân hàng. Gói miễn phí của Cloudflare cho 10.000 "neuron" mỗi ngày, đủ khoảng 500 lượt trò chuyện. Hết lượt thì app tự chuyển sang bài soạn sẵn, và lượt được làm mới lúc 7 giờ sáng (giờ Việt Nam). Cloudflare không tự trừ tiền.

1. Tạo tài khoản miễn phí tại https://dash.cloudflare.com/sign-up (chỉ cần email).
2. Vào **Workers & Pages**, bấm **Create**, chọn **Start with Hello World!**, đặt tên `be-noi-ai`, rồi bấm **Deploy**.
3. Bấm **Edit code**, xoá hết code mẫu, dán toàn bộ nội dung file [worker.js](worker.js) vào, rồi bấm **Deploy**.
4. Quay lại trang worker, vào **Settings > Bindings**, bấm **Add**, chọn **Workers AI**, đặt **Variable name** là `AI`, rồi bấm **Deploy**.
5. Sao chép địa chỉ worker (dạng `https://be-noi-ai.<tên>.workers.dev`) và gửi cho Claude để gắn vào app.
