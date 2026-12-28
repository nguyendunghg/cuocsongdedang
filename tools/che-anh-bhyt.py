"""Che tên đăng nhập, tên trạm và dấu trang trong hd1.jpg, hd2.jpg của bộ cài Đối chiếu BHYT.

Chạy:  pip install pillow && python3 -I tools/che-anh-bhyt.py bo_cai_goc.bat bo_cai_da_che.bat
Toạ độ che theo cỡ ảnh chụp cũ (rộng khoảng 1900 điểm ảnh). Luôn mở lại hai ảnh sau khi chạy để chắc đã che đúng chỗ.
Từ bản 3.4.2 hai ảnh đã dùng dữ liệu mẫu, không cần chạy, trừ khi thay ảnh chụp mới.
"""
import sys
import copy,zipfile,io,base64,re,glob
from PIL import Image,ImageDraw
src,out=sys.argv[1:3]
raw=open(src,'rb').read(); mk=b'::DU_LIEU::'; k=raw.rindex(mk)+len(mk)
zin=zipfile.ZipFile(io.BytesIO(base64.b64decode(re.sub(rb'[^A-Za-z0-9+/=]',b'',raw[k:]))))
M={'hd1.jpg':[((0,36,1914,73),'#ffffff'),((1838,2,1876,34),'#ffffff'),((1480,82,1898,106),'#0091dc'),((123,167,560,181),'#eeeeee')],
   'hd2.jpg':[((0,38,1900,74),'#ffffff'),((1836,2,1874,35),'#ffffff'),((1730,82,1885,120),'#ffffff'),((28,391,258,415),'#f0f0f0')]}
o=io.BytesIO(); zo=zipfile.ZipFile(o,'w',zipfile.ZIP_DEFLATED,compresslevel=9)
for n in zin.infolist():
    d=zin.read(n)
    if n.filename in M:
        im=Image.open(io.BytesIO(d)).convert('RGB');print(n.filename,im.size); dr=ImageDraw.Draw(im)
        for b,c in M[n.filename]: dr.rectangle(b,fill=c)
        q=io.BytesIO(); im.save(q,'JPEG',quality=88); d=q.getvalue()
    zo.writestr(copy.copy(n),d,zipfile.ZIP_DEFLATED)
zo.close()
b=base64.b64encode(o.getvalue()); body=b'\r\n'.join(b[i:i+76] for i in range(0,len(b),76))
open(out,'wb').write(raw[:k]+b'\r\n'+body+b'\r\n')
# verify exactly as the installer extracts
t=open(out,encoding='utf-8',newline='').read(); z=zipfile.ZipFile(io.BytesIO(base64.b64decode(re.sub(r'[^A-Za-z0-9+/=]','',t[t.rindex('::DU_LIEU::')+11:]))))
print(z.testzip(),[n for n in zin.namelist() if z.read(n)!=zin.read(n)],len(z.namelist())==len(zin.namelist()),raw[:k]==open(out,'rb').read()[:k])
