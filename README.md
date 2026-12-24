# Tiện ích cho trạm y tế trên V20

Trang giới thiệu và tải các tiện ích của Nguyễn Dũng. Góp ý: Zalo 0369090996.

- `index.html`: giao diện trang.
- `apps.js`: danh sách ứng dụng, lời giới thiệu, phiên bản.
- `chat.js`, `chat-config.js`, `chat-file.js` (đính kèm ảnh/tệp), `chat-emoji.js` (biểu tượng cảm xúc): khung chat hỗ trợ cho khách (Firebase Realtime Database). Nút chat chỉ hiện khi cơ sở dữ liệu đã tạo và đã dán quy tắc truy cập.
- `quan-tri-chat.html`: trang chủ trang đăng nhập để đọc và trả lời tin nhắn.
- `database.rules.json`: quy tắc truy cập của chat. Dán vào Firebase, Realtime Database, tab Rules, rồi bấm Publish. Người được trả lời chat khai ở nhánh `admins/<UID> = true`.
- `installers/<id>-v<phiên bản>/`: bộ cài. Khi có thư mục mới, GitHub tự tạo bản phát hành để mọi người tải và đếm lượt tải.
