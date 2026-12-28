/* Dựng ảnh minh hoạ các bước cài đặt vào img/huong-dan/ (hoặc thư mục ghi ở biến OUT).
   Cần Google Chrome (đổi đường dẫn bằng biến CHROME) và phông biểu tượng Noto Color Emoji.
   Chạy:  python3 tools/giai-nen.py && cd tools && npm install && node tao-anh-huong-dan.mjs */
import P from 'puppeteer-core';
import fs from 'fs';import {fileURLToPath} from 'url';
const GOC=fileURLToPath(new URL('..',import.meta.url)),CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const G=GOC+'tools/.tmp/',b64=f=>'data:image/png;base64,'+fs.readFileSync(G+f).toString('base64');
const apps={
 ksk:{f:'CaiDat_TienIch_CSDL_KhamSucKhoe…',n:'Tiện ích CSDL Khám sức khỏe',p:'…\\AppData\\Local\\ChuKyAddin',d:'ChuKyAddin',i:b64('csdl-ksk/TienIch-CSDL-KhamSucKhoe/icons/icon128.png')},
 bhyt:{f:'CaiDat_DoiChieuBHYT_1Click…',n:'Đối chiếu BHYT',p:'C:\\TienIch_YTe\\DoiChieu_BHYT',d:'DoiChieu_BHYT',i:b64('doi-chieu-bhyt/icons/128.png')},
 icd:{f:'CaiDat_ICD10_GioKeDon_1Click…',n:'Tra cứu ICD 10 & Kiểm tra giờ kê đơn',p:'C:\\CuocSongDeDang',d:'CuocSongDeDang',i:b64('icd10-giokedon/icons/icon128.png')}};
const n=k=>`<i class="n">${k}</i>`;
const br=(url,body,o='')=>`<div class="win"><div class="bar"><s></s><s></s><s></s><span class="omni ${o}">${url}</span></div><div class="pg">${body}</div></div>`;
const head=(on,hl)=>`<div class="hd"><b>Tiện ích</b><span class="tg ${hl?'hl':''}">${hl?n(2):''}Chế độ dành cho<br>nhà phát triển <u class="${on?'on':''}"></u></span></div>`;
const bat=`<svg width="46" height="54" viewBox="0 0 46 54"><path d="M4 2h26l12 12v38H4z" fill="#fff" stroke="#8aa" stroke-width="2"/><path d="M30 2v12h12" fill="#e4eeee" stroke="#8aa" stroke-width="2"/><circle cx="23" cy="33" r="8" fill="none" stroke="#087a78" stroke-width="5" stroke-dasharray="4 2.3"/></svg>`;
const S={
 'mo-tien-ich':br(`<i class="n" style="top:-3px;left:-24px">1</i>chrome://extensions`,head(1,1)+`<div class="bt"><span>Tải tiện ích đã giải nén</span></div>`,'hl'),
 'nap-tien-ich':br('chrome://extensions',head(1,0)+`<div class="bt"><span class="hl">Tải tiện ích đã giải nén</span></div><div class="pt">☝ Bấm nút này</div>`),
 'windows-hoi':`<div class="two"><div class="blue"><h2>Windows protected your PC</h2><p>Microsoft Defender SmartScreen prevented an unrecognized app.</p><p><span class="hl lk">${n(1)}More info</span></p><div class="r"><em>Don't run</em></div></div><div class="blue"><h2>Windows protected your PC</h2><p>App: CaiDat_….bat<br>Publisher: Unknown publisher</p><div class="r"><em class="hl">${n(2)}Run anyway</em><em>Don't run</em></div></div></div>`,
 'bhyt-hop-thoai':`<div class="dlg"><div class="tt">Đối chiếu BHYT</div><div class="ct"><i class="inf">i</i><div><b>CÀI ĐẶT TIỆN ÍCH Đối chiếu BHYT</b><p>Bộ cài sẽ xóa bản cũ, cài bản mới và tạo biểu tượng ngoài Desktop.</p><p>Bấm OK để bắt đầu, Cancel để thoát.</p></div></div><div class="ft"><em class="hl pri">OK</em><em>Cancel</em></div></div>`,
 'icd-hop-thoai':`<div class="dlg"><div class="tt">Cài đặt tiện ích V20: đã có bản cũ</div><div class="ct"><i class="inf w">!</i><div><b>Máy này đã có bản cài trước</b><p>Yes: xoá hết, cài mới hoàn toàn<br><strong>No: chỉ cập nhật, giữ cài đặt cũ</strong><br>Cancel: dừng, không thay đổi gì</p></div></div><div class="ft"><em>Yes</em><em class="hl pri">No</em><em>Cancel</em></div></div>`,
 'bhyt-dung':`<div class="desk"><div class="ic"><span class="hl"><img src="${apps.bhyt.i}"></span>Doi chieu BHYT</div><div class="tip">Nháy đúp biểu tượng này<br>ngoài màn hình Desktop</div><div class="task"></div></div>`,
 'bhyt-tai-lai':br('chrome://extensions',head(1,0)+`<div class="card" style="margin-top:16px"><img src="${apps.bhyt.i}"><div><b>Đối chiếu BHYT</b><small>Đã cài bản trước</small></div><span class="rl hl">↻</span><u class="on"></u></div><div class="pt" style="text-align:right;padding-right:62px;margin-top:9px">Bấm nút tải lại ☝</div>`)
};
for(const[k,a]of Object.entries(apps)){
 S[k+'-tai-ve']=br('dunglab.io.vn',`<div class="dl"><span class="go hl">${n(1)}⤓ Tải về</span><div class="pop"><small>Tệp vừa tải xuống</small><div>${bat}<b>${a.f.replaceAll('_','_<wbr>')}.bat</b></div><span class="keep">${n(2)}Nếu được hỏi: bấm <b>Giữ lại</b></span></div></div>`);
 S[k+'-chay']=`<div class="win"><div class="bar ex">📁 Tải xuống</div><div class="pg"><div class="row hl">${bat}<div><b>${a.f.replaceAll('_','_<wbr>')}.bat</b><small>Windows Batch File</small></div></div><div class="pt" style="margin-top:18px;text-align:center">☝ Nháy đúp chuột vào tệp này</div></div></div>`;
 S[k+'-thu-muc']=`<div class="dlg f"><div class="tt">Chọn thư mục tiện ích</div><div class="ad"><span class="hl">${n(1)}${a.p}</span></div><div class="ky"><kbd>Ctrl</kbd> + <kbd>V</kbd> để dán, rồi nhấn <kbd>Enter</kbd></div><div class="fo">Thư mục: <b>${a.d}</b></div><div class="ft"><em class="hl pri">${n(2)}Chọn thư mục</em><em>Hủy</em></div></div>`;
 S[k+'-xong']=br('chrome://extensions',head(1,0)+`<div class="card hl"><img src="${a.i}"><div><b>${a.n}</b><small>Đang bật</small></div><u class="on"></u></div>`);
}
const css=`*{box-sizing:border-box}body{margin:0;font:500 18px/1.4 "Be Vietnam Pro","Noto Color Emoji";color:#0d3b3c}
#c{width:480px;height:300px;padding:18px;background:linear-gradient(135deg,#dff5ee,#dcecf9);display:flex;align-items:center;justify-content:center;overflow:hidden}
.win,.dlg{width:100%;background:#fff;border-radius:14px;box-shadow:0 8px 24px #0d3b3c2b;overflow:hidden}.win{height:100%}
.bar{height:50px;background:#e6eded;display:flex;align-items:center;gap:7px;padding:0 14px}.bar s{width:11px;height:11px;border-radius:9px;background:#b4c4c4}.ex{font-weight:600}
.omni{flex:1;margin-left:8px;background:#fff;border-radius:9px;padding:3px 12px;font-weight:600}
.pg{padding:16px 18px}.hd{display:flex;justify-content:space-between;align-items:center}.hd>b{font-size:21px}
.tg{position:relative;font-size:16px;line-height:1.25;padding:5px 60px 5px 10px}u{display:inline-block;width:42px;height:24px;border-radius:20px;background:#aaa;position:relative;flex:none}.tg u{position:absolute;right:8px;top:13px}u.on{background:#1a73e8}u:after{content:"";position:absolute;width:18px;height:18px;border-radius:9px;background:#fff;top:3px;left:3px}u.on:after{left:21px}
.hl{outline:4px solid #e0342b;outline-offset:3px;border-radius:9px;position:relative}
.n{position:absolute;left:-19px;top:-21px;width:30px;height:30px;border-radius:50%;background:#e0342b;color:#fff;font:800 17px/30px "Be Vietnam Pro";text-align:center;border:0;z-index:2;box-shadow:0 0 0 2px #fff}
.bt{margin-top:26px}.bt span{display:inline-block;border:1.5px solid #c3d2d8;border-radius:9px;padding:8px 14px;color:#1a62c8;font-weight:700}
.pt{color:#c3261e;font-weight:700;margin-top:16px;padding-left:8px}
.two{display:flex;gap:12px;width:100%;height:100%}.blue{flex:1;background:#0b5fb0;color:#fff;padding:16px;font-size:15px;position:relative;border-radius:8px}.blue h2{font-size:19px;line-height:1.25;margin:0 0 10px}.blue p{margin:0 0 16px;line-height:1.35}.lk{text-decoration:underline;font-weight:700;font-size:18px;margin-left:12px;padding:2px 6px;display:inline-block}.r{position:absolute;right:12px;left:12px;bottom:14px;display:flex;flex-direction:column;gap:12px;align-items:flex-end}.blue em{font-style:normal;border:2px solid #fff;padding:5px 14px;font-weight:700;font-size:16px}
.blue .hl,.desk .hl{outline-color:#ffd83d}.blue .n{background:#ffd83d;color:#0d3b3c}
.tt{padding:11px 18px;font-weight:700;border-bottom:1px solid #dde7e7}.ct{display:flex;gap:14px;padding:16px 18px;font-size:17px}.ct p{margin:7px 0 0}.inf{flex:none;width:40px;height:40px;border-radius:50%;background:#1a73e8;color:#fff;font:800 24px/40px "Be Vietnam Pro";text-align:center}.inf.w{background:#f0a800}
.ft{display:flex;justify-content:flex-end;gap:16px;padding:14px 18px;background:#f1f6f6}.ft em{font-style:normal;border:1.5px solid #b4c4c4;border-radius:7px;padding:5px 18px;background:#fff;font-weight:600}.ft .pri{background:#1a73e8;color:#fff;border-color:#1a73e8}
.ad{padding:20px 26px 0}.ad span{display:block;border:1.5px solid #b4c4c4;padding:7px 12px;font-weight:700}.ky,.fo{padding:14px 24px 0;font-size:17px}.fo{padding-bottom:16px}kbd{font:700 15px "Be Vietnam Pro";background:#0d3b3c;color:#fff;border-radius:6px;padding:3px 9px}
.card{display:flex;align-items:center;gap:13px;border:1.5px solid #d5e1e4;border-radius:12px;padding:14px;margin-top:24px}.card img{width:50px;height:50px}.card div{flex:1;line-height:1.3}.card small,.row small{display:block;color:#4b6b6b;font-size:16px;margin-top:3px}.rl{font-size:27px;line-height:34px;width:36px;text-align:center;font-weight:700}
.row{display:flex;align-items:center;gap:14px;padding:12px;margin:14px 6px 0;background:#e3f1fd}
.dl{display:flex;gap:20px;align-items:flex-start;padding-top:12px}.go{background:#0a8050;color:#fff;font-weight:700;padding:12px 14px;white-space:nowrap;margin-left:8px}.pop{flex:1;border:1.5px solid #d5e1e4;border-radius:12px;padding:12px;box-shadow:0 5px 14px #0d3b3c22;font-size:16px;line-height:1.3}.pop small{font-size:15px;color:#4b6b6b}.pop>div{display:flex;gap:10px;align-items:center;margin:8px 0 14px}.pop svg{flex:none;width:34px}.keep{position:relative;display:block;background:#fff4c2;border-radius:8px;padding:7px 8px 7px 22px}.keep .n{left:-16px;top:3px}
.desk{width:100%;height:100%;border-radius:14px;background:linear-gradient(140deg,#0a86c8,#087a78);position:relative;color:#fff;overflow:hidden}.ic{position:absolute;left:34px;top:34px;width:130px;text-align:center;font-weight:600;font-size:17px}.ic span{display:block;width:78px;margin:0 auto 14px}.ic img{width:78px;display:block}.tip{position:absolute;left:186px;top:58px;font-weight:700;font-size:19px}.task{position:absolute;left:0;right:0;bottom:0;height:34px;background:#0d3b3ccc}`;
const b=await P.launch({executablePath:CHROME,headless:true,args:['--no-sandbox']});const p=await b.newPage();await p.setViewport({width:480,height:300,deviceScaleFactor:2.5});
await p.setContent(`<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800&display=block"><style>${css}</style><div id=c></div>`,{waitUntil:'networkidle0'});
const out=(process.env.OUT||GOC+'img/huong-dan').replace(/\/?$/,'/');fs.mkdirSync(out,{recursive:true});
for(const[k,h]of Object.entries(S)){const over=await p.evaluate(async h=>{c.innerHTML=h;await document.fonts.ready;await Promise.all([...c.querySelectorAll('img')].map(i=>i.decode()));const w=c.firstElementChild;return[w.scrollHeight>w.clientHeight+1,w.offsetHeight>264,document.fonts.check('700 18px "Be Vietnam Pro"')]},h);await p.screenshot({path:out+k+'.webp',type:'webp',quality:86});console.log(k,...over)}
await b.close();
