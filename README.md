# Tiện ích cho trạm y tế trên V20

Trang giới thiệu và tải các tiện ích của Nguyễn Dũng: https://dunglab.io.vn/. Góp ý: Zalo 0369090996.

- `index.html`: giao diện trang.
- `CNAME`: tên miền riêng dunglab.io.vn của trang, đừng xóa. DNS quản lý tại Nhân Hòa.
- `apps.js`: danh sách ứng dụng, lời giới thiệu, phiên bản.
- `chat.js`, `chat-config.js`, `chat-file.js` (đính kèm ảnh/tệp), `chat-emoji.js` (biểu tượng cảm xúc): khung chat hỗ trợ cho khách (Firebase Realtime Database). Nút chat chỉ hiện khi cơ sở dữ liệu đã tạo và đã dán quy tắc truy cập.
- `clock.js`: đồng hồ giờ Việt Nam và bộ đếm lượt truy cập ở cuối trang. Ô bộ đếm chỉ hiện khi Firebase có quy tắc `stats` trong `database.rules.json`.
- `noel.js`, `noel.css`: trang trí Noel, tự bật từ 1/12 đến 6/1. Xem thử thêm `?noel=1`, tắt thêm `?noel=0`.
- `nam-moi.js`, `nam-moi.css`: giao diện năm mới 2027, tự đổi theo ngày: đếm ngược pháo hoa đến hết 3/1/2027, vườn mai đón Tết từ 4/1 đến hết 20/2/2027, sau đó trang trở lại bình thường; kèm hiệu ứng hoa đào rơi (có nút bật/tắt ở cuối trang). Mốc ngày nằm ở đầu `index.html`. Xem thử thêm `?mau=2` hoặc `?mau=4`, tắt thêm `?mau=0`.
- `quan-tri-chat.html`: trang chủ trang đăng nhập để đọc và trả lời tin nhắn.
- `database.rules.json`: quy tắc truy cập của chat. Dán vào Firebase, Realtime Database, tab Rules, rồi bấm Publish. Người được trả lời chat khai ở nhánh `admins/<UID> = true`.
- `installers/<id>-v<phiên bản>/`: bộ cài. Khi có thư mục mới, GitHub tự tạo bản phát hành để mọi người tải và đếm lượt tải.
- `AGENTS.md`: hướng dẫn cho trợ lý lập trình (Antigravity, Gemini, Claude...) khi sửa trang.
- `tools/`: giải nén bộ cài để đọc mã (`giai-nen.py`), dựng ảnh và video hướng dẫn cài đặt, che thông tin riêng trong ảnh của bộ cài Đối chiếu BHYT. Không ảnh hưởng tới trang.
