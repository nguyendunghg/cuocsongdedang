#!/usr/bin/env python3
"""Tạo bản ZIP của từng tiện ích từ bộ cài .bat, cho máy bật Smart App Control (Windows chặn mọi tệp .bat tải từ mạng).

Chạy ở thư mục gốc của kho mã:  python3 tools/tao-zip.py
Mỗi ZIP có sẵn cây thư mục, giải nén vào C:\\ là ra đúng nơi cần nạp. Trong ZIP không có tệp .bat/.cmd/.ps1/.vbs.
Ra bản mới: sửa đường dẫn .bat và tên ZIP trong DS, chạy lại, rồi sửa mục zip trong apps.js theo kết quả in ra.
"""
import base64, io, json, os, re, zipfile

# (tệp .bat, dấu đánh dấu phần dữ liệu, thư mục gốc cần bỏ, thư mục trong ZIP, tệp ZIP)
DS = [
    ('installers/csdl-ksk-v2.5.1-2/CaiDat_TienIch_CSDL_KhamSucKhoe_1Click.bat', '::DATA::',
     'TienIch-CSDL-KhamSucKhoe/', 'TienIch_YTe/CSDL_KhamSucKhoe/', 'installers/csdl-ksk-v2.5.1-zip/CSDL_KhamSucKhoe_2.5.1.zip'),
    ('installers/doi-chieu-bhyt-v3.4.2/CaiDat_DoiChieuBHYT_1Click_3.4.2.bat', '::DU_LIEU::',
     '', 'TienIch_YTe/DoiChieu_BHYT/', 'installers/doi-chieu-bhyt-v3.4.2-zip/DoiChieuBHYT_3.4.2.zip'),
    ('installers/icd10-giokedon-v2.4.1-2/CaiDat_ICD10_GioKeDon_1Click_v2.4.1.bat', '::PAYLOAD_START::',
     '', 'CuocSongDeDang/', 'installers/icd10-giokedon-v2.4.1-zip/ICD10_GioKeDon_2.4.1.zip'),
]
BO = ('.bat', '.cmd', '.ps1', '.vbs')

for bat, dau, goc, thu_muc, ra in DS:
    t = open(bat, encoding='utf-8').read()
    vao = zipfile.ZipFile(io.BytesIO(base64.b64decode(re.sub(r'[^A-Za-z0-9+/=]', '', t[t.rindex(dau) + len(dau):]))))
    os.makedirs(os.path.dirname(ra), exist_ok=True)
    with zipfile.ZipFile(ra, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for i in vao.infolist():
            ten = i.filename.replace('\\', '/')
            if i.is_dir() or ten.lower().endswith(BO):
                continue
            assert ten.startswith(goc), ten
            moi = zipfile.ZipInfo(thu_muc + ten[len(goc):], i.date_time)
            moi.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(moi, vao.read(i))
    ver = json.loads(zipfile.ZipFile(ra).read(thu_muc + 'manifest.json'))['version']
    print(ra, 'bản', ver, os.path.getsize(ra), 'byte')
