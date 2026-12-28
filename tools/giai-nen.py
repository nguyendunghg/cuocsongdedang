#!/usr/bin/env python3
"""Giải nén mã nguồn tiện ích nằm trong các bộ cài .bat ra tools/.tmp/<id>/ để đọc, hoặc để lấy biểu tượng dựng ảnh và video.

Chạy ở đâu cũng được:  python3 tools/giai-nen.py
Chỉ đọc bộ cài, không sửa. Thư mục tools/.tmp/ không đưa lên GitHub.
"""
import base64, io, re, shutil, zipfile
from pathlib import Path

GOC = Path(__file__).resolve().parent.parent
DAU = (b'::DATA::', b'::DU_LIEU::', b'::PAYLOAD_START::')  # dấu mở đầu phần dữ liệu, mỗi bộ cài dùng một dấu

for bat in sorted(GOC.glob('installers/*/*.bat')):
    ma = re.sub(r'-v\d.*$', '', bat.parent.name)
    raw = bat.read_bytes()
    dau = max(DAU, key=raw.rfind)
    goi = base64.b64decode(re.sub(rb'[^A-Za-z0-9+/=]', b'', raw[raw.rindex(dau) + len(dau):]))
    ra = GOC / 'tools' / '.tmp' / ma
    shutil.rmtree(ra, ignore_errors=True)
    with zipfile.ZipFile(io.BytesIO(goi)) as z:
        z.extractall(ra)
        print(bat.parent.name, '->', ra.relative_to(GOC), len(z.namelist()), 'tệp')
