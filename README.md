# Cô Loan Dạy Toán — Hiểu Bản Chất • Vững Tư Duy • Chinh Phục Toán THPT

Landing Page giới thiệu năng lực giảng dạy, phương pháp 4 bước (**Hiểu → Làm → Rèn → Tiến bộ**), lộ trình chương trình dự kiến (**Toán 10, 11, 12 & Chuyên đề Casio**) và đăng ký nhận **Sổ tay Công thức Toán 10–11–12 (PDF)** cho **Cô Dương Thị Ánh Loan** — Giáo viên Toán THPT hạng II, Trường THPT Bình Thủy, TP. Cần Thơ.

## Cấu trúc dự án
- `public/index.html`, `public/styles.css`, `public/script.js`: Giao diện chuẩn Responsive Mobile (`360px+`) & Desktop (`1440px+`), bảng màu `edtech-navy`.
- `public/assets/`: Chân dung Cô Loan, ảnh đại diện, poster Demo 9:16, sơ đồ phương pháp 4 bước và bộ học liệu số CTGDPT 2018.
- `vercel.json`: Cấu hình triển khai tĩnh trên Vercel (`outputDirectory: "public"`).
- `server.py` & `start.bat`: Chạy xem thử cục bộ nhanh tại `http://127.0.0.1:8791`.

## Tùy chỉnh nhanh trước khi xuất bản chính thức
Mở `public/script.js` và cập nhật `SITE_CONFIG`:
- `hotlineDisplay`, `hotlineRaw`, `zaloPhone`: Số Hotline / Zalo chính thức của Cô Loan.
- `demoVideoEmbedUrl`: Link YouTube Embed video giảng mẫu (`https://www.youtube.com/embed/<VIDEO_ID>?autoplay=1&rel=0`).
- `googleSheetWebhookUrl`: Link Google Apps Script Web App để tự động lưu đăng ký về Google Sheets.

## Triển khai Online
- **Production URL (Vercel):** `https://co-loan-day-toan.vercel.app`
- **GitHub Repository:** `https://github.com/khoachaybo-dev/co-loan-day-toan`
