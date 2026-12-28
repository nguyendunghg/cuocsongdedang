# Hướng dẫn cho trợ lý lập trình (Antigravity, Gemini, Claude...)

Đọc tệp này trước khi sửa. Chủ trang là Nguyễn Dũng, viết tiếng Việt: hãy trả lời, đặt tên commit và viết chú thích bằng tiếng Việt.

## Dự án là gì

Trang https://dunglab.io.vn/ giới thiệu và cho tải miễn phí ba tiện ích trình duyệt cho trạm y tế: Đối chiếu BHYT, Tra cứu ICD 10 & Kiểm tra giờ kê đơn, Tiện ích CSDL Khám sức khỏe.

- HTML, CSS và JavaScript thuần, không có bước build. GitHub Pages phục vụ thẳng nhánh `main`: **đẩy lên `main` là trang thật đổi sau khoảng một phút**.
- Kho này công khai, và mọi tệp ở đây cũng mở được qua dunglab.io.vn. Không đưa vào mật khẩu, khóa bí mật, thông tin người bệnh, tên đăng nhập hay ảnh chụp màn hình có dữ liệu thật.
- Danh sách từng tệp và công dụng nằm trong `README.md`.

## Cách làm việc

1. `git pull` trước khi sửa, vì có thể có trợ lý khác cũng đẩy lên `main`. Không `push --force`.
2. Xem thử: `python3 -m http.server 8000` ở thư mục gốc, mở `http://localhost:8000/`. Kiểm tra cả cỡ điện thoại (khoảng 390px) và máy tính, không để tràn ngang.
3. Không có bộ kiểm thử tự động. Mở bảng điều khiển của trình duyệt xem có lỗi, rồi bấm thử phần vừa sửa.
4. Sau khi đẩy lên, mở trang thật kiểm tra lại.

Khi chạy ở localhost, khung chat và bộ đếm vẫn nối tới Firebase thật: đừng gửi tin thử vào phòng chung. Muốn thử quy tắc hay chat thì dùng Firebase Emulator.

## Ra bản mới của một tiện ích

1. **Kiểm tra thông tin riêng trong bộ cài**: chạy `python3 tools/giai-nen.py` để giải nén ra `tools/.tmp/<id>/`, rồi mở từng ảnh và tìm tên đăng nhập, tên trạm, số điện thoại lạ, dữ liệu người bệnh. Với Đối chiếu BHYT, mở kỹ `hd1.jpg` và `hd2.jpg`. Hai ảnh này phải là dữ liệu mẫu (bản 3.4.2 đã vậy); nếu là ảnh chụp thật thì chạy `tools/che-anh-bhyt.py` rồi mở ảnh xem lại.
2. Đặt bộ cài vào `installers/<id>-v<phiên bản>/`, mỗi thư mục một tệp. Workflow `release.yml` tự tạo bản phát hành có tag trùng tên thư mục.
3. Sửa `ver`, `tag`, `fileName`, `fileSize` (đúng số byte), `news`, `updated` trong `apps.js`.
4. Chờ workflow chạy xong, bấm thử nút tải trên trang thật.

Cần nhớ:

- Giữ nguyên `id` của tiện ích (`doi-chieu-bhyt`, `icd10-giokedon`, `csdl-ksk`). Lượt tải được cộng từ mọi bản phát hành có tag bắt đầu bằng `id`, nên xóa bản phát hành cũ là mất lượt tải.
- Sửa bộ cài mà giữ nguyên phiên bản thì dùng tag mới, ví dụ `csdl-ksk-v2.5.1-2`. Workflow bỏ qua tag đã có.
- Tệp `.bat` giữ nguyên từng byte (`.gitattributes` đã đặt `*.bat -text`). Tiện ích nằm ở cuối tệp dưới dạng ZIP mã hóa base64.
- Bộ cài CSDL Khám sức khỏe tự kiểm tra mã SHA-256 của phần dữ liệu. Sửa nội dung bên trong thì phải cập nhật mã này, nếu không bộ cài báo hỏng.
- Trang chỉ hiện ba tiện ích trên, theo ý chủ trang. Đừng tự thêm tiện ích khác.
- Tệp trên Google Drive đổi thì trang không tự đổi theo, phải chép bản mới vào kho.

## Hướng dẫn cài đặt bằng ảnh và video

- Nội dung các bước nằm ở `steps`, `update`, `notes`, `video` trong `apps.js`. Ảnh ở `img/huong-dan/`, video ở `video/`.
- Ảnh và video là hình vẽ minh họa, không ghi số phiên bản. Ra bản mới không phải dựng lại, trừ khi các bước cài thay đổi.
- Dựng lại bằng `tools/tao-anh-huong-dan.mjs` và `tools/tao-video-huong-dan.mjs`. Cách chạy ghi ở đầu mỗi tệp.
- Bộ cài Đối chiếu BHYT chỉ mở trang hướng dẫn. Hai bộ cài còn lại mở cả trang Tiện ích của trình duyệt.

## Máy bị Smart App Control chặn

Windows 11 bật Smart App Control sẽ chặn mọi tệp `.bat` tải từ mạng, không có nút cho chạy tiếp. Trang đã có hướng dẫn tắt.

Nhánh `ban-zip-smart-app-control` có sẵn bản ZIP cho cả ba tiện ích, không cần chạy `.bat`. **Nhánh này chưa đưa lên trang và đang chờ chủ trang quyết định**, đừng tự gộp vào `main`.

## Giao diện theo mùa

Mốc ngày nằm trong đoạn script ở phần đầu `index.html`, tính theo giờ Việt Nam.

| Thời gian | Giao diện | Xem thử |
|---|---|---|
| đến hết 3/1/2027 | Đếm ngược pháo hoa (`nam-moi.*`) | `?mau=2` |
| 4/1 đến hết 20/2/2027 | Vườn mai đón Tết Đinh Mùi (`nam-moi.*`) | `?mau=4` |
| từ 21/2/2027 | Trang bình thường | `?mau=0` |
| 1/12 đến 6/1 hằng năm | Noel (`noel.*`), nhường chỗ khi có giao diện năm mới | `?noel=1`, tắt `?noel=0` |

Chủ trang đã chọn thứ tự: mẫu pháo hoa đến hết Tết Dương lịch, rồi vườn mai cho Tết Đinh Mùi. Mùng 1 Tết Đinh Mùi là thứ Bảy 6/2/2027. Lịch âm có sẵn trong Node (`Intl`, lịch `chinese`) trả về 7/2, sai một ngày, nên đừng dùng để tính.

## Chat và Firebase

- Dự án Firebase `nguyendunghg-10fae`, Realtime Database đặt tại Singapore. Các giá trị trong `chat-config.js` vốn công khai; dữ liệu được bảo vệ bằng quy tắc.
- Quy tắc nằm ở `database.rules.json`. **Đẩy tệp này lên GitHub không làm Firebase đổi theo.** Chủ trang phải dán vào Firebase, Realtime Database, tab Rules, rồi bấm Publish. Hỏi chủ trang trước khi đổi quy tắc.
- `room/` là phòng chung, ai cũng đọc được. `chats/` và `files/` là nhắn riêng, có số điện thoại và email của khách, phải giữ kín. Đừng nới quyền đọc của hai nhánh này.
- Phòng chung cần đăng nhập ẩn danh (Anonymous) đang bật trong Firebase Authentication. Thiếu thì trang tự quay về khung chat cũ.
- Phòng chung chỉ nhận chữ: không ảnh, không đường link, không dãy từ 9 chữ số, mỗi tin cách nhau 2 giây. Điều kiện này có ở cả `chat-room.js` lẫn quy tắc, sửa một nơi phải sửa nơi kia.
- Chủ trang trả lời tại `quan-tri-chat.html`, đăng nhập Google. Quyền được khai ở nhánh `admins/<UID> = true`.
- Khung chat theo phong cách Yahoo! Messenger cổ điển, nhưng không dùng tên hay logo Yahoo và không có ô mật khẩu.

## Nội dung và thương hiệu

- Tiêu đề khi chia sẻ link: “LAB- Nguyễn Dũng”. Mô tả: “Chia sẻ miễn phí mọi thứ trên đời”. Các thẻ này phải giống nhau ở `index.html`, `lab/index.html`, `404.html`, `quan-tri-chat.html`.
- Đổi ảnh xem trước thì đặt tên tệp mới, vì Zalo và các ứng dụng chat nhớ ảnh cũ. `https://dunglab.io.vn/lab/` là link dự phòng để gửi qua Zalo.
- Tiêu đề trang: “Đơn giản hóa sự phức tạp!”. Khẩu hiệu: “Simplifying complexity”.
- Màu theo logo: xanh ngọc, xanh lá, xanh dương, vàng nhạt, nền sáng. Không dùng mảng đỏ hay nền tối.
- Chủ trang đã yêu cầu bỏ phần giới thiệu “Chữ ký Quản Lý / Mẫu 697”, đừng thêm lại.
- Không xóa tệp `CNAME`, đó là tên miền của trang. DNS quản lý tại Nhân Hòa.
