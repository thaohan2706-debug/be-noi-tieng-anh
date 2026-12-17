# Bật AI an toàn bằng Cloudflare Worker (miễn phí)

Khoá API được giữ trên máy chủ Cloudflare, không nằm trong trang web, nên không ai xem trộm được.

1. Lấy khoá API: đăng nhập https://console.anthropic.com, vào **API Keys**, bấm **Create Key** rồi sao chép khoá (dạng `sk-ant-...`). Bạn cần nạp một ít tiền vào tài khoản.
2. Tạo tài khoản miễn phí tại https://dash.cloudflare.com.
3. Vào **Workers & Pages**, bấm **Create**, chọn **Create Worker**, đặt tên `be-noi-ai`, rồi bấm **Deploy**.
4. Bấm **Edit code**, xoá hết code mẫu, dán toàn bộ nội dung file `worker.js` vào, rồi bấm **Deploy**.
5. Vào **Settings > Variables and Secrets**, thêm 2 biến:
   - `ANTHROPIC_API_KEY`, loại **Secret**: dán khoá ở bước 1.
   - `ALLOWED_ORIGIN`, loại **Text**: `https://thaohan2706-debug.github.io`
6. Sao chép địa chỉ worker (dạng `https://be-noi-ai.<tên>.workers.dev`) và gửi cho Claude, hoặc tự dán vào file `config.js` ở dòng `window.AI_PROXY = '...'`.

Tuỳ chọn: để giới hạn tối đa 400 lượt mỗi ngày, vào **Storage & Databases > KV**, tạo một namespace, rồi gắn vào worker với tên `LIMITS`.
