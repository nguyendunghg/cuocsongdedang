/* DANH SÁCH ỨNG DỤNG CỦA TRANG
   Ra bản mới: 1) đặt bộ cài vào installers/<id>-v<phiên bản>/  2) sửa ver, tag, fileName, fileSize, news, updated bên dưới.
   Lượt tải các bản cũ vẫn được cộng dồn theo id, nên đừng đổi id. */
window.REPO='nguyendunghg/cuocsongdedang'; // tên kho GitHub chứa các bản phát hành
window.APPS=[
 {id:'csdl-ksk',featured:true,name:'Tiện ích CSDL Khám sức khỏe',ver:'2.5.0',cat:'Tiện ích trình duyệt',color:'#0f9aa8',iconId:'img/icon-ksk.svg',
  tag:'csdl-ksk-v2.5.0',fileName:'CaiDat_TienIch_CSDL_KhamSucKhoe_1Click.bat',fileSize:884217,updated:Date.parse('2026-12-24'),
  short:'Xuất danh sách phiếu khám ra Excel, lọc phiếu trùng và chèn ảnh chữ ký trên trang CSDL Khám sức khỏe.',
  desc:'Trang CSDL Khám sức khỏe chia danh sách phiếu thành nhiều trang nhỏ, nên muốn tổng hợp hay tìm người bị nhập trùng thường phải làm tay. Tiện ích này tự lật từng trang và gom lại thành một file Excel, chỉ ra phiếu trùng, và chèn ảnh chữ ký vào khung ký chỉ bằng một lần kéo thả.',
  feats:['Tự quét danh sách phiếu khám qua nhiều trang, báo thời gian còn lại rồi xuất ra một file Excel','Dừng giữa chừng hoặc lỡ nhấn F5 vẫn quét tiếp được phần còn lại','Lọc phiếu trùng theo họ tên, 3 số đầu và 3 số cuối của số định danh, năm sinh; dùng được cả file .xls, .xlsx có sẵn','Xuất danh sách trùng hoặc danh sách đã bỏ trùng','Chèn ảnh chữ ký kèm họ tên vào khung ký, tự xoá nền trắng, xem trước trên phiếu','Bảng thu nhỏ thành bong bóng ở mép màn hình, kéo đi chỗ khác được','Xử lý ngay trên máy, không gửi dữ liệu đi đâu'],
  news:'Tiện ích nay chỉ chạy trên trang admin.csdlksk.vn, không còn hiện trên V20 và các trang khác.',
  plat:'Google Chrome, Cốc Cốc · Windows',
  req:'Máy Windows có Google Chrome hoặc Cốc Cốc. Tài khoản đăng nhập trang CSDL Khám sức khỏe (admin.csdlksk.vn).',
  guide:'1. Tải tệp CaiDat_TienIch_CSDL_KhamSucKhoe_1Click.bat về máy.\n2. Nháy đúp để chạy. Nếu Windows hiện “Windows protected your PC”, bấm “More info” → “Run anyway”.\n3. Trình duyệt tự mở trang hướng dẫn: bật “Chế độ dành cho nhà phát triển” → “Tải tiện ích đã giải nén” → Ctrl+V đường dẫn đã chép sẵn → “Chọn thư mục” (chỉ làm 1 lần).\n4. Mở trang admin.csdlksk.vn, bấm bong bóng ở mép phải màn hình để mở bảng tiện ích.\nCập nhật bản mới: chỉ cần chạy lại tệp cài, ảnh chữ ký và họ tên đã nhập vẫn còn. Nếu đang dùng bản 2.1 trở về trước, bấm thêm nút tải lại (↻) ở thẻ tiện ích một lần.\nLưu ý: file Excel xuất ra có thông tin cá nhân của người khám, cần cất giữ cẩn thận. Chỉ dùng ảnh chữ ký của chính mình hoặc khi người ký đã đồng ý.',
  shots:['img/ksk-tong-quan.webp','img/ksk-xuat-excel.webp','img/ksk-loc-trung.webp','img/ksk-chu-ky.webp'],
  caps:['Ba việc trong một bảng: lọc trùng, xuất Excel và chữ ký','Quét hết các trang rồi tải về một file Excel','Tìm người bị nhập trùng từ file Excel hoặc từ dữ liệu vừa quét','Tải ảnh chữ ký lên, xem trước rồi chèn vào khung ký']},
 {id:'doi-chieu-bhyt',featured:true,name:'Đối chiếu BHYT',ver:'3.4.0',cat:'Tiện ích trình duyệt',color:'#e8251a',iconId:'img/icon-bhyt.svg',
  tag:'doi-chieu-bhyt-v3.4.0',fileName:'CaiDat_DoiChieuBHYT_1Click_3.4.0.bat',fileSize:1663356,updated:Date.parse('2026-12-23'),
  short:'Tự lấy dữ liệu từ V20 và Cổng GDBHYT, đối chiếu lượt khám, chênh lệch tiền và kiểm tra thẻ BHYT.',
  desc:'Cuối kỳ, việc so khớp lượt khám giữa phần mềm V20 và Cổng Giám định BHYT thường phải làm tay trên hai file Excel. Đối chiếu BHYT làm việc đó trong một lần bấm: tự xuất file từ hai nơi, ghép từng lượt khám, tô đỏ chỗ lệch và cho xuất file Excel kết quả.',
  feats:['Một nút “Lấy dữ liệu và đối chiếu”: tự xuất Mẫu 79 (4210) từ V20 và danh sách hồ sơ từ Cổng GDBHYT rồi so khớp luôn','Chọn kỳ theo Ngày, Tháng, Quý hoặc Năm; bấm nhanh Hôm nay, Hôm qua, 7 ngày qua, Từ đầu tháng','Kết luận rõ ràng: số lượt sai lệch, thiếu hoặc thừa trên Cổng, tổng chi hai bên và phần chênh lệch','Lọc theo cột lệch, tìm tên không dấu, bấm một dòng để so từng trường','Kiểm tra thẻ BHYT trên cổng BHXH','Xuất Excel kết quả có tô màu và ghi chú từng ô lỗi'],
  news:'Khi tra thẻ, công cụ báo rõ thẻ nào phải sửa trên V20 và thẻ nào đã có thẻ mới nhưng thẻ cũ vẫn còn hạn. Thẻ khớp hết thì có nút mở thẳng trang Theo dõi liên thông BHYT trên V20. Thêm chế độ toàn màn hình.',
  plat:'Google Chrome, Cốc Cốc · Windows',
  req:'Máy Windows có Google Chrome hoặc Cốc Cốc. Đã đăng nhập sẵn phần mềm V20 và Cổng GDBHYT trên cùng trình duyệt.',
  guide:'1. Tải tệp CaiDat_DoiChieuBHYT_1Click_3.4.0.bat về máy.\n2. Nháy đúp để chạy, bấm OK ở hộp thoại. Nếu Windows hiện “Windows protected your PC”, bấm “More info” → “Run anyway”.\n3. Làm theo trang hướng dẫn vừa mở: “Tải tiện ích đã giải nén” → Ctrl+V đường dẫn → “Chọn thư mục”. Nếu đã cài bản trước, chỉ cần bấm Tải lại (↻) ở thẻ tiện ích.\n4. Mở công cụ bằng biểu tượng “Doi chieu BHYT” ngoài Desktop.\nBộ cài tự xoá bản cũ và giữ nguyên thư mục Desktop\\DoiChieu_BHYT chứa các file Excel đã xuất.',
  shots:['img/bhyt-kq.jpg','img/bhyt-auto.jpg','img/bhyt-xem.jpg','img/bhyt-the.jpg'],
  caps:['Kết luận ngay đầu trang: bao nhiêu lượt cần xử lý, lệch bao nhiêu tiền','Chọn kỳ theo Ngày, Tháng, Quý hoặc Năm rồi bấm một nút','Bấm một dòng để so từng trường V20 và Cổng','Kiểm tra thẻ BHYT trên cổng BHXH']},
 {id:'icd10-giokedon',featured:true,name:'Tra cứu ICD 10 & Kiểm tra giờ kê đơn',ver:'2.4.0',cat:'Tiện ích trình duyệt',color:'#0b5c73',iconId:'img/icon-icd.svg',
  tag:'icd10-giokedon-v2.4.0',fileName:'CaiDat_ICD10_GioKeDon_1Click_v2.4.0.bat',fileSize:1729634,updated:Date.parse('2026-12-23'),
  short:'Một tiện ích cho V20 gộp cảnh báo mã ICD-10/YHCT 2026 và kiểm soát giờ khám.',
  desc:'Tiện ích chạy ngay trên phần mềm V20 (v20.ytecoso.vn), giúp nhân viên trạm y tế nhập đúng mã bệnh và kê đơn đúng giờ mà không phải chuyển qua lại nhiều cửa sổ.',
  feats:['Gợi ý mã ICD-10 2026 (TT06/2026, QĐ 1849) và mã YHCT ngay khi gõ vào ô bệnh trên V20, gõ không dấu cũng được','Ô mã đổi màu xanh, cam, đỏ kèm lý do; có nút chuyển sang ô Bệnh kèm','Kiểm soát giờ khám: báo khi giờ khám sớm hơn giờ đăng ký, hỏi lại khi lưu đơn ngoài giờ','Giấy chuyển viện ngoài giờ, ngày lễ: nhắc tích Cấp cứu, có nút tích giúp','Hướng dẫn bằng hình ngay trong tiện ích; bộ cài 1 click cho chọn giữ cài đặt cũ hoặc cài mới hoàn toàn'],
  news:'Khi máy đã có bản cũ, bộ cài hỏi trước: xoá hết để cài mới hoàn toàn, chỉ cập nhật và giữ cài đặt, hoặc dừng lại.',
  plat:'Google Chrome, Cốc Cốc (Edge nếu máy không có 2 trình duyệt này) · Windows',
  req:'Máy Windows có Google Chrome hoặc Cốc Cốc. Tài khoản đăng nhập phần mềm V20.',
  guide:'1. Tải tệp CaiDat_ICD10_GioKeDon_1Click_v2.4.0.bat về máy.\n2. Nháy đúp để chạy. Nếu Windows hiện “Windows protected your PC”, bấm “More info” → “Run anyway”. Nếu máy đã có bản cũ: bấm No để cập nhật và giữ cài đặt, Yes để xoá hết và cài mới (mất ảnh chữ ký, PIN, giờ khám đã chỉnh), Cancel để dừng.\n3. Trình duyệt tự mở trang hướng dẫn: bật “Chế độ dành cho nhà phát triển” → “Tải tiện ích đã giải nén” → Ctrl+V đường dẫn đã chép sẵn → “Chọn thư mục” (chỉ làm 1 lần).\n4. Mở lại trang v20.ytecoso.vn (F5) là dùng được.\nCập nhật bản mới: chỉ cần chạy lại tệp cài. Gỡ bỏ: chạy GoBo_CuocSongDeDang.bat trong thư mục C:\\CuocSongDeDang.',
  shots:['img/icd-goi-y.webp','img/icd-tra-cuu.webp','img/icd-ke-don.webp','img/icd-loi-ma.webp','img/icd-chuyen-vien.webp','img/icd-gio-kham.webp'],
  caps:['Gõ “huyet ap” vào ô Bệnh chính, bảng gợi ý mã hiện ngay','Cửa sổ tra cứu: tìm theo mã hoặc tên có dấu, không dấu','Cảnh báo khi lưu đơn ngoài giờ khám','Ô mã báo đỏ kèm lý do và cách sửa','Nhắc tích Cấp cứu trên giấy chuyển viện ngoài giờ','Cài giờ khám sáng, chiều và ngày làm việc của trạm']}
];
