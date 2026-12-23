/* DANH SÁCH ỨNG DỤNG CỦA TRANG
   Ra bản mới: 1) đặt bộ cài vào installers/<id>-v<phiên bản>/  2) sửa ver, tag, fileName, fileSize, news, updated bên dưới.
   Lượt tải các bản cũ vẫn được cộng dồn theo id, nên đừng đổi id. */
window.REPO='nguyendunghg/cuocsongdedang'; // tên kho GitHub chứa các bản phát hành
window.APPS=[
 {id:'doi-chieu-bhyt',featured:true,name:'Đối chiếu BHYT',ver:'3.0.0',cat:'Tiện ích trình duyệt',color:'#e8251a',iconId:'img/icon-bhyt.svg',
  tag:'doi-chieu-bhyt-v3.0.0',fileName:'CaiDat_DoiChieuBHYT_1Click_3.0.0.bat',fileSize:1635562,updated:Date.parse('2026-12-23'),
  short:'Tự lấy dữ liệu từ V20 và Cổng GDBHYT, đối chiếu lượt khám, chênh lệch tiền và kiểm tra thẻ BHYT.',
  desc:'Cuối kỳ, việc so khớp lượt khám giữa phần mềm V20 và Cổng Giám định BHYT thường phải làm tay trên hai file Excel. Đối chiếu BHYT làm việc đó trong một lần bấm: tự xuất file từ hai nơi, ghép từng lượt khám, tô đỏ chỗ lệch và cho xuất file Excel kết quả.',
  feats:['Một nút “Lấy dữ liệu và đối chiếu”: tự xuất Mẫu 79 (4210) từ V20 và danh sách hồ sơ từ Cổng GDBHYT rồi so khớp luôn','Chọn kỳ theo Ngày, Tháng, Quý hoặc Năm; bấm nhanh Hôm nay, Hôm qua, 7 ngày qua, Từ đầu tháng','Kết luận rõ ràng: số lượt sai lệch, thiếu hoặc thừa trên Cổng, tổng chi hai bên và phần chênh lệch','Lọc theo cột lệch, tìm tên không dấu, bấm một dòng để so từng trường','Kiểm tra thẻ BHYT trên cổng BHXH','Xuất Excel kết quả có tô màu và ghi chú từng ô lỗi'],
  news:'Giao diện mới, chọn kỳ theo Ngày/Tháng/Quý/Năm, thanh tiến độ và nút Dừng, bảng kết luận đầu trang, lọc theo cột lệch.',
  plat:'Google Chrome, Cốc Cốc · Windows',
  req:'Máy Windows có Google Chrome hoặc Cốc Cốc. Đã đăng nhập sẵn phần mềm V20 và Cổng GDBHYT trên cùng trình duyệt.',
  guide:'1. Tải tệp CaiDat_DoiChieuBHYT_1Click_3.0.0.bat về máy.\n2. Nháy đúp để chạy, bấm OK ở hộp thoại. Nếu Windows hiện “Windows protected your PC”, bấm “More info” → “Run anyway”.\n3. Làm theo trang hướng dẫn vừa mở: “Tải tiện ích đã giải nén” → Ctrl+V đường dẫn → “Chọn thư mục”. Nếu đã cài bản trước, chỉ cần bấm Tải lại (↻) ở thẻ tiện ích.\n4. Mở công cụ bằng biểu tượng “Doi chieu BHYT” ngoài Desktop.\nBộ cài tự xoá bản cũ và giữ nguyên thư mục Desktop\\DoiChieu_BHYT chứa các file Excel đã xuất.',
  shots:['img/bhyt-kq.jpg','img/bhyt-auto.jpg','img/bhyt-xem.jpg','img/bhyt-the.jpg'],
  caps:['Kết luận ngay đầu trang: bao nhiêu lượt cần xử lý, lệch bao nhiêu tiền','Chọn kỳ theo Ngày, Tháng, Quý hoặc Năm rồi bấm một nút','Bấm một dòng để so từng trường V20 và Cổng','Kiểm tra thẻ BHYT trên cổng BHXH']},
 {id:'icd10-giokedon',featured:true,name:'Tra cứu ICD 10 & Kiểm tra giờ kê đơn',ver:'2.3.1',cat:'Tiện ích trình duyệt',color:'#0b5c73',iconId:'img/icon-icd.svg',
  tag:'icd10-giokedon-v2.3.1',fileName:'CaiDat_ICD10_GioKeDon_1Click_v2.3.1.bat',fileSize:1722491,updated:Date.parse('2026-12-23'),
  short:'Một tiện ích cho V20 gộp cảnh báo mã ICD-10/YHCT 2026, kiểm soát giờ khám và ký phần Giám đốc trên Bảng kê BHYT Mẫu 697.',
  desc:'Tiện ích chạy ngay trên phần mềm V20 (v20.ytecoso.vn), giúp nhân viên trạm y tế nhập đúng mã bệnh, kê đơn đúng giờ và ký bảng kê nhanh mà không phải chuyển qua lại nhiều cửa sổ.',
  feats:['Gợi ý mã ICD-10 2026 (TT06/2026, QĐ 1849) và mã YHCT ngay khi gõ vào ô bệnh trên V20, gõ không dấu cũng được','Ô mã đổi màu xanh, cam, đỏ kèm lý do; có nút chuyển sang ô Bệnh kèm','Kiểm soát giờ khám: báo khi giờ khám sớm hơn giờ đăng ký, hỏi lại khi lưu đơn ngoài giờ','Giấy chuyển viện ngoài giờ, ngày lễ: nhắc tích Cấp cứu, có nút tích giúp','Chữ ký Quản Lý: ký phần Giám đốc / Phụ trách trạm trên Bảng kê BHYT Mẫu 697','Hướng dẫn bằng hình ngay trong tiện ích; bộ cài 1 click tự gỡ bản cũ và giữ cài đặt'],
  news:'Thêm trang Hướng dẫn bằng hình ảnh, làm lại giao diện cửa sổ tiện ích, thanh nổi và hộp cảnh báo giờ kê đơn.',
  plat:'Google Chrome, Cốc Cốc (Edge nếu máy không có 2 trình duyệt này) · Windows',
  req:'Máy Windows có Google Chrome hoặc Cốc Cốc. Tài khoản đăng nhập phần mềm V20.',
  guide:'1. Tải tệp CaiDat_ICD10_GioKeDon_1Click_v2.3.1.bat về máy.\n2. Nháy đúp để chạy. Nếu Windows hiện “Windows protected your PC”, bấm “More info” → “Run anyway”.\n3. Trình duyệt tự mở trang hướng dẫn: bật “Chế độ dành cho nhà phát triển” → “Tải tiện ích đã giải nén” → Ctrl+V đường dẫn đã chép sẵn → “Chọn thư mục” (chỉ làm 1 lần).\n4. Mở lại trang v20.ytecoso.vn (F5) là dùng được.\nCập nhật bản mới: chỉ cần chạy lại tệp cài. Gỡ bỏ: chạy GoBo_CuocSongDeDang.bat trong thư mục C:\\CuocSongDeDang.',
  shots:['img/icd-goi-y.webp','img/icd-tra-cuu.webp','img/icd-ke-don.webp','img/icd-loi-ma.webp','img/icd-chuyen-vien.webp','img/icd-gio-kham.webp'],
  caps:['Gõ “huyet ap” vào ô Bệnh chính, bảng gợi ý mã hiện ngay','Cửa sổ tra cứu: tìm theo mã hoặc tên có dấu, không dấu','Cảnh báo khi lưu đơn ngoài giờ khám','Ô mã báo đỏ kèm lý do và cách sửa','Nhắc tích Cấp cứu trên giấy chuyển viện ngoài giờ','Cài giờ khám sáng, chiều và ngày làm việc của trạm']},
 {id:'chu-ky-addin',name:'Chèn Ảnh Chữ Ký (kéo thả)',cat:'Tiện ích trình duyệt',color:'#1b4fd8',iconId:'img/icon-chuky.svg',plat:'Google Chrome, Cốc Cốc',updated:1765270000000,
  short:'Kéo thả ảnh chữ ký vào ô ký trên CSDLKSK và V20.',
  desc:'Thay vì ký bằng chuột, chỉ cần kéo ảnh chữ ký có sẵn vào khung ký trên admin.csdlksk.vn hoặc V20.'},
 {id:'addin-ke-don',name:'Gợi ý kê đơn theo SĐK',cat:'Tiện ích trình duyệt',color:'#d9821e',iconId:'img/icon-kedon.svg',plat:'Google Chrome',updated:1764990000000,
  short:'Gợi ý cách dùng thuốc theo số đăng ký và cảnh báo sai liều khi kê đơn trên V20.',
  desc:'Tra thông tin thuốc theo SĐK của Cục Quản lý Dược, cảnh báo khi liều, tuổi hoặc cân nặng không phù hợp. Có chức năng gửi góp ý.'}
];
