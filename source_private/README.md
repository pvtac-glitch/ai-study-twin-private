# AI Study Twin — Trợ lý Tự học & Giao tiếp Tiếng Anh 60 Phút

Phiên bản nâng cấp đã tách riêng giao diện, logic và ngân hàng dữ liệu, hỗ trợ **2 chế độ sử dụng** (Bản Thường & Bản Cao) và công cụ tạo **mã QR chia sẻ cộng đồng**.

## 1. Cấu trúc thư mục

```text
ai-study-twin/
├── index.html                  # Giao diện chính gọn nhẹ
├── app.js                      # Logic ứng dụng, chế độ Bản Thường / Bản Cao, kết nối Gemini API & QR
├── data/
│   ├── topics-knowledge.js     # 14 chủ đề kiến thức nền (Nghe, Đọc, 10 Từ vựng, Ngữ pháp)
│   ├── topics-situations.js    # 10 tình huống giao tiếp thực tế hằng ngày
│   ├── qa-bank.js              # 480 câu hỏi Nghe & Đọc biên soạn tay (24 chủ đề × 20 câu)
│   └── grammar-bank.js         # 480 câu hỏi Ngữ pháp bám sát chủ điểm (24 chủ đề × 2 bài × 10 câu)
└── README.md                   # Hướng dẫn đưa lên GitHub Pages & tạo QR chia sẻ
```

## 2. Hai chế độ sử dụng

- **Bản Thường (Miễn phí, không cần API key)**
  - Đầy đủ Nghe (2 bài × 5 câu), Đọc (2 bài × 5 câu), 10 Từ vựng (kèm IPA & phát âm), Ngữ pháp (2 bài × 10 câu) — chấm tự động kèm dẫn chứng/giải thích tiếng Việt.
  - Phần Nói & Viết vẫn luyện tập (thu âm Micro, nghe bài mẫu, xem bài mẫu tham khảo) nhưng **không chấm điểm AI**.

- **Bản Cao (Người dùng tự đăng ký Gemini API Key)**
  - Mở nút **Bản Thường / Bản Cao** trên thanh tiêu đề → dán Gemini API key lấy miễn phí tại `https://aistudio.google.com/apikey`.
  - Key **chỉ lưu trong `localStorage` của trình duyệt người dùng** và gửi trực tiếp đến Google Gemini API — không hề lưu trên mã nguồn hay máy chủ của bạn.
  - Chấm điểm Nói & Viết chi tiết bằng JSON rubric (`gemini-2.5-flash` hoặc `gemini-2.5-flash-lite`): điểm tổng, điểm từng tiêu chí, điểm tốt, lỗi cần sửa và phiên bản nâng cấp tự nhiên.

## 3. Đưa lên GitHub Pages & tạo mã QR chia sẻ

1. Đăng nhập GitHub và tạo một Repository mới (ví dụ: `ai-study-twin`).
2. Tải toàn bộ thư mục này (`index.html`, `app.js`, thư mục `data/`) lên nhánh `main`.
3. Vào **Settings → Pages → Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main` / `/ (root)` → nhấn **Save**.
4. Sau 1–2 phút, GitHub cấp cho bạn đường link dạng:
   `https://<ten-tai-khoan>.github.io/ai-study-twin/`
5. Mở link đó, nhấn nút **Mã QR** trên thanh tiêu đề của ứng dụng → tải ảnh QR về để in dán lớp học hoặc gửi cộng đồng.

## 4. Lưu ý bảo mật về "giấu code"

- Với **GitHub Pages miễn phí**, repo ở chế độ công khai nên người dùng chỉ quét QR mở web sẽ dùng trực tiếp giao diện học tập, nhưng người rành kỹ thuật vẫn có thể mở `F12` xem các file HTML/JS/data trên trình duyệt.
- Nếu muốn giấu mã nguồn trên GitHub (người khác không vào xem repo trực tiếp), bạn có thể nâng cấp GitHub Pro để bật Pages cho **Private Repository**, hoặc triển khai qua **Cloudflare Pages** từ repo Private (miễn phí).
- Để hạn chế sao chép code trực tiếp từ trình duyệt, bạn có thể minify/nén `app.js` và các file trong `data/` trước khi đẩy lên host.
