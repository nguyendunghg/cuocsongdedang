/* Dựng video hướng dẫn cài đặt vào tools/.tmp/video/ (hoặc thư mục ghi ở biến OUT); xem lại rồi mới chép vào video/cai-dat-<ksk|bhyt|icd>.mp4 và .webp.
   Cần Google Chrome (biến CHROME), ffmpeg và phông Noto Color Emoji. Kiểu dáng chung lấy từ tao-anh-huong-dan.mjs.
   Chạy:  python3 tools/giai-nen.py && cd tools && npm install && node tao-video-huong-dan.mjs <ksk|bhyt|icd> [xem]
   Thêm "xem" thì chỉ chụp ảnh thử mỗi cảnh, không dựng video. */
import P from 'puppeteer-core';
import fs from 'fs';import {fileURLToPath} from 'url';
const GOC=fileURLToPath(new URL('..',import.meta.url)),CHROME=process.env.CHROME||'/usr/bin/google-chrome';
import {spawn} from 'child_process';
const G=GOC+'tools/.tmp/',IMG=GOC+'img/',OUT=(process.env.OUT||GOC+'tools/.tmp/video').replace(/\/?$/,'/');
const b64=(f,t='png')=>`data:image/${t};base64,`+fs.readFileSync(f).toString('base64');
const K=process.argv[2],PRE=process.argv[3]==='xem',FPS=25;
const A={
 ksk:{f:'CaiDat_TienIch_CSDL_<wbr>KhamSucKhoe_1Click.bat',n:'Tiện ích CSDL Khám sức khỏe',p:'…\\AppData\\Local\\ChuKyAddin',d:'ChuKyAddin',i:b64(G+'csdl-ksk/TienIch-CSDL-KhamSucKhoe/icons/icon128.png'),
  con:['TIEN ICH CSDL KHAM SUC KHOE','[1/4] Mo goi cai dat...','[2/4] Chep ban moi...','[3/4] Xoa toan bo ban cu...','[4/4] Tim trinh duyet...','DA CHEP XONG.'],shot:b64(IMG+'ksk-tong-quan.webp','webp')},
 bhyt:{f:'CaiDat_DoiChieuBHYT_<wbr>1Click….bat',n:'Đối chiếu BHYT',p:'C:\\TienIch_YTe\\DoiChieu_BHYT',d:'DoiChieu_BHYT',i:b64(G+'doi-chieu-bhyt/icons/128.png'),shot:b64(IMG+'bhyt-kq.jpg','jpeg')},
 icd:{f:'CaiDat_ICD10_GioKeDon_<wbr>1Click….bat',n:'Tra cứu ICD 10 & Kiểm tra giờ kê đơn',p:'C:\\CuocSongDeDang',d:'CuocSongDeDang',i:b64(G+'icd10-giokedon/icons/icon128.png'),
  con:['CAI DAT: ICD 10 & GIO KE DON','Dang giai nen tien ich,','vui long cho trong giay lat...','XONG! Lam theo huong dan o tren','(chi can lam 1 lan).'],shot:b64(IMG+'icd-goi-y.webp','webp')}}[K];
const bat='<svg width="46" height="54" viewBox="0 0 46 54"><path d="M4 2h26l12 12v38H4z" fill="#fff" stroke="#8aa" stroke-width="2"/><path d="M30 2v12h12" fill="#e4eeee" stroke="#8aa" stroke-width="2"/><circle cx="23" cy="33" r="8" fill="none" stroke="#087a78" stroke-width="5" stroke-dasharray="4 2.3"/></svg>';
const br=(url,body)=>`<div class="win"><div class="bar"><s></s><s></s><s></s><span class="omni" id="om">${url}</span></div><div class="pg">${body}</div></div>`;
const head=on=>`<div class="hd"><b>Tiện ích</b><span class="tg" id="tg">Chế độ dành cho<br>nhà phát triển <u id="sw" class="${on?'on':''}"></u></span></div>`;
const E='chrome://extensions';
/* Mỗi cảnh: d giây, n số bước, c lời hướng dẫn, h khung hình,
   m di chuột [bắt đầu, đến, đích], k bấm chuột [lúc, đích], s bật lớp [lúc, đích, lớp, tắt lúc], v hiện dần [lúc, đích, ẩn lúc], y gõ chữ [bắt đầu, xong, đích, chữ] */
const L=[];
L.push({d:3.2,c:'',h:`<div class="ttl"><img src="${A.i}"><h1>Cài đặt<br>${A.n}</h1><p id="t2">Làm theo từng bước, khoảng 1 phút</p></div>`,v:[[.5,'#t2']]});
L.push({d:6.4,n:1,c:'Bấm “Tải về”. Nếu trình duyệt hỏi, chọn “Giữ lại”.',h:br('dunglab.io.vn',`<div class="dl"><span class="go" id="go">⤓ Tải về</span><div class="pop" id="pop"><small>Tệp vừa tải xuống</small><div>${bat}<b>${A.f}</b></div><span class="keep"><em id="kp">Giữ lại</em><em>Xoá</em></span></div></div>`),
 s:[[.7,'#go','hl',2.4],[3.4,'#kp','hl']],m:[[.7,1.8,'#go'],[3.4,4.5,'#kp']],k:[[2,'#go'],[4.8,'#kp']],v:[[2.4,'#pop']]});
L.push({d:4.6,n:2,c:'Mở thư mục Tải xuống, nháy đúp chuột vào tệp.',h:`<div class="win"><div class="bar ex">📁 Tải xuống</div><div class="pg"><div class="row" id="rw">${bat}<div><b>${A.f}</b><small>Windows Batch File</small></div></div></div></div>`,
 s:[[.6,'#rw','hl'],[2.2,'#rw','sel']],m:[[.6,1.9,'#rw']],k:[[2.2,'#rw'],[2.5,'#rw']]});
L.push({d:7,n:3,c:'Nếu Windows hỏi, bấm “More info” rồi “Run anyway”. Không hỏi thì bỏ qua.',h:`<div class="blue"><h2>Windows protected your PC</h2><p>Microsoft Defender SmartScreen prevented an unrecognized app from starting.</p><p id="mi"><span class="lk" id="ml">More info</span></p><p id="ap">App: CaiDat_….bat<br>Publisher: Unknown publisher</p><div class="r"><em id="ra">Run anyway</em><em>Don't run</em></div></div>`,
 s:[[1,'#ml','hl',3.2],[3.9,'#ra','hl']],m:[[1,2.4,'#ml'],[3.9,5.2,'#ra']],k:[[2.8,'#ml'],[5.6,'#ra']],v:[[0,'#mi',3.1],[3.2,'#ap'],[3.2,'#ra']]});
let N=4;
if(K==='bhyt')L.push({d:8.4,n:N++,c:'Bấm OK để cài. Khi bộ cài báo đã cài mới, bấm OK lần nữa.',h:`<div class="stk"><p id="wt">Đang cài, chờ vài giây…</p><div class="dlg" id="d1"><div class="tt">Đối chiếu BHYT</div><div class="ct"><i class="inf">i</i><div><b>CÀI ĐẶT TIỆN ÍCH Đối chiếu BHYT</b><p>Bộ cài sẽ xóa bản cũ, cài bản mới và tạo biểu tượng ngoài Desktop.</p><p>Bấm OK để bắt đầu, Cancel để thoát.</p></div></div><div class="ft"><em class="pri" id="o1">OK</em><em>Cancel</em></div></div><div class="dlg" id="d2"><div class="tt">Đối chiếu BHYT</div><div class="ct"><i class="inf">i</i><div><b>ĐÃ CÀI MỚI Đối chiếu BHYT</b><p>Đường dẫn đã chép sẵn, chỉ cần Ctrl+V.</p><p>Bước cuối: làm theo trang hướng dẫn vừa mở.</p></div></div><div class="ft"><em class="pri" id="o2">OK</em></div></div></div>`,
 s:[[1.2,'#o1','hl'],[5.4,'#o2','hl']],m:[[1.2,2.5,'#o1'],[5.4,6.4,'#o2']],k:[[2.9,'#o1'],[6.8,'#o2']],v:[[3.3,'#wt',4.4],[0,'#d1',3.2],[4.7,'#d2']]});
else L.push({d:4.8,n:'…',c:'Bộ cài tự chạy và chép sẵn đường dẫn. Chờ vài giây.',h:`<div class="con">${A.con.map((x,i)=>`<div id="c${i}" class="${/XONG/.test(x)?'gr':''}">${x}</div>`).join('')}</div>`,v:A.con.map((x,i)=>[.2+i*.5,'#c'+i])});
const own=K==='bhyt';
L.push({d:own?8:6.6,n:N++,c:own?'Gõ chrome://extensions, nhấn Enter, rồi gạt nút này sang màu xanh.':'Trang Tiện ích tự mở. Gạt “Chế độ dành cho nhà phát triển” sang màu xanh.',h:br(own?'<span id="ty"></span>':E,`<div id="pgx">${head(0)}<div class="bt" id="bt"><span>Tải tiện ích đã giải nén</span></div></div>`),
 y:own?[[1.2,3,'#ty',E]]:[],v:[...(own?[[3.4,'#pgx']]:[]),[own?6.3:4.1,'#bt']],s:[...(own?[[.4,'#om','hl',3.3]]:[]),[own?4:1.6,'#tg','hl'],[own?6:3.8,'#sw','on']],m:[own?[4,5.6,'#sw']:[1.6,3.4,'#sw']],k:[[own?6:3.8,'#sw']]});
L.push({d:4.4,n:N++,c:'Bấm “Tải tiện ích đã giải nén”.',h:br(E,head(1)+'<div class="bt"><span id="ld">Tải tiện ích đã giải nén</span></div>'),s:[[.5,'#ld','hl']],m:[[.6,1.9,'#ld']],k:[[2.6,'#ld']]});
L.push({d:9,n:N++,c:'Bấm vào ô đường dẫn, nhấn Ctrl+V, nhấn Enter, rồi bấm “Chọn thư mục”.',h:`<div class="dlg f"><div class="tt">Chọn thư mục tiện ích</div><div class="ad"><span id="ad"><i id="pa">${A.p}</i></span></div><div class="ky"><kbd id="k1">Ctrl</kbd> + <kbd id="k2">V</kbd> &nbsp;rồi&nbsp; <kbd id="k3">Enter</kbd></div><div class="fo">Thư mục: <b id="fo">${A.d}</b></div><div class="ft"><em class="pri" id="ch">Chọn thư mục</em><em>Hủy</em></div></div>`,
 s:[[.7,'#ad','hl',4.6],[2.8,'#k1','dn',3.7],[3,'#k2','dn',3.7],[4.5,'#k3','dn',5.2],[5.6,'#ch','hl']],m:[[.7,1.9,'#ad'],[5.6,6.9,'#ch']],k:[[2.2,'#ad'],[7.4,'#ch']],v:[[3.2,'#pa'],[4.8,'#fo']]});
L.push({d:4.6,n:N++,c:'Thẻ tiện ích hiện ra, công tắc màu xanh là đã cài xong.',h:br(E,head(1)+`<div class="card" id="cd"><img src="${A.i}"><div><b>${A.n}</b><small>Đang bật</small></div><u class="on"></u></div>`),v:[[.5,'#cd']],s:[[1.5,'#cd','hl']]});
const shot=`<div class="sh ${K==='ksk'?'':'cv'}" id="sh"><img src="${A.shot}"></div>`;
if(own)L.push({d:7,n:N++,c:'Nháy đúp biểu tượng “Doi chieu BHYT” ngoài Desktop để dùng.',h:`<div class="stk"><div class="desk"><div class="ic"><span id="ik"><img src="${A.i}"></span>Doi chieu BHYT</div><div class="task"></div></div>${shot}</div>`,s:[[.5,'#ik','hl',2.9]],m:[[.6,1.9,'#ik']],k:[[2.3,'#ik'],[2.6,'#ik']],v:[[3.3,'#sh']],hide:3.2});
else L.push({d:5.4,n:N++,c:K==='ksk'?'Mở admin.csdlksk.vn, bấm bong bóng ở mép phải để mở bảng tiện ích.':'Mở lại v20.ytecoso.vn (F5). Gõ tên bệnh, bảng gợi ý mã sẽ hiện ra.',h:shot,v:[[.1,'#sh']]});
if(K==='bhyt')L.push({d:6,n:'↻',c:'Đã cài bản trước? Chạy bộ cài mới rồi chỉ cần bấm nút tải lại (↻).',h:br(E,head(1)+`<div class="card"><img src="${A.i}"><div><b>Đối chiếu BHYT</b><small>Đã cài bản trước</small></div><span class="rl" id="rl">↻</span><u class="on"></u></div>`),s:[[.8,'#rl','hl']],m:[[.8,2.3,'#rl']],k:[[3,'#rl']]});
if(K==='icd')L.push({d:6.6,n:'↻',c:'Đã cài bản trước? Bấm No để cập nhật và giữ cài đặt đang dùng.',h:`<div class="dlg"><div class="tt">Cài đặt tiện ích V20: đã có bản cũ</div><div class="ct"><i class="inf w">!</i><div><b>Máy này đã có bản cài trước</b><p>Yes: xoá hết, cài mới hoàn toàn<br><strong>No: chỉ cập nhật, giữ cài đặt cũ</strong><br>Cancel: dừng, không thay đổi gì</p></div></div><div class="ft"><em>Yes</em><em class="pri" id="no">No</em><em>Cancel</em></div></div>`,s:[[1,'#no','hl']],m:[[1,2.6,'#no']],k:[[3.6,'#no']]});
if(K==='ksk')L.push({d:4.6,n:'↻',c:'Lần sau có bản mới: chỉ cần tải và chạy lại tệp cài.',h:`<div class="win"><div class="bar ex">📁 Tải xuống</div><div class="pg"><div class="row" id="rw">${bat}<div><b>${A.f}</b><small>Ảnh chữ ký và họ tên vẫn còn</small></div></div></div></div>`,s:[[1,'#rw','sel']],m:[[.5,1.6,'#rw']],k:[[2,'#rw'],[2.3,'#rw']]});
L.push({d:3.4,c:'',h:`<div class="ttl"><img src="${b64(IMG+'logo.png')}"><h1>Xong!</h1><p>Cần giúp? Bấm “Chat nhanh” trên<br><b>dunglab.io.vn</b></p></div>`});

const gen=fs.readFileSync(new URL('tao-anh-huong-dan.mjs',import.meta.url),'utf8');
const base=gen.match(/const css=`([\s\S]*?)`;/)[1];
const css=base+`
body{width:480px;height:360px;overflow:hidden;background:#0d3b3c}#c{position:relative;height:296px}
.ttl{text-align:center}.ttl img{width:92px;height:92px;object-fit:contain}.ttl h1{font-size:27px;line-height:1.25;margin:12px 0 8px}.ttl p{margin:0;color:#24595a}
#cap{height:60px;display:flex;align-items:center;gap:12px;padding:0 16px;color:#fff;font:600 17.5px/1.3 "Be Vietnam Pro"}#cap i{flex:none;width:36px;height:36px;border-radius:50%;background:#22bf63;color:#06302f;font:800 19px/36px "Be Vietnam Pro","Noto Color Emoji";text-align:center}
#pb{height:4px;background:#ffffff26}#pb b{display:block;height:4px;background:#ffe97a}
#cur{position:absolute;left:0;top:0;width:30px;height:34px;z-index:9;filter:drop-shadow(0 2px 2px #0006)}#rp{position:absolute;width:46px;height:46px;margin:-23px;border-radius:50%;border:4px solid #e0342b;z-index:8}
.keep{display:flex;gap:10px;background:none;padding:0}.keep em{font-style:normal;border:1.5px solid #b4c4c4;border-radius:8px;padding:5px 12px;font-weight:700}#kp{background:#1a73e8;color:#fff}
.row{background:none}.row.sel{background:#cfe6fb}.blue{width:100%;height:100%;font-size:17px;padding:20px 22px;flex:none}.blue h2{font-size:25px}.blue #ap{position:absolute;top:142px;left:22px}.blue .r{flex-direction:row;justify-content:flex-end;gap:16px;right:20px;bottom:18px}.blue .r em{font-size:18px}
.con{width:100%;height:100%;background:#0c0c0c;color:#e6e6e6;border-radius:10px;padding:20px;font:500 17px/1.85 "DejaVu Sans Mono",monospace}.con .gr{color:#5ee27a}
.stk{position:relative;width:100%;height:100%;display:flex;align-items:center}.stk>*{position:absolute;left:0;right:0}.stk>.sh{top:0;bottom:0}
.sh{width:100%;height:100%;border-radius:14px;overflow:hidden;background:#fff;display:flex;align-items:center;box-shadow:0 8px 24px #0d3b3c2b}.sh img{width:100%;height:100%;object-fit:contain}
.ad i{font-style:normal}#cap span,.ttl h1{text-wrap:balance}.ttl h1{font-size:25px}#wt{text-align:center;font-size:21px;font-weight:700}.sh.cv img{object-fit:cover;object-position:left center}.ad span{min-height:42px}kbd.dn{background:#e0342b}#om #ty:after{content:"|";color:#1a73e8}`;
const b=await P.launch({executablePath:CHROME,headless:true,args:['--no-sandbox']});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.setViewport({width:480,height:360,deviceScaleFactor:8/3});
await p.setContent(`<link rel=stylesheet href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800&display=block"><style>${css}</style><div id=c></div><div id=cap><i></i><span></span></div><div id=pb><b></b></div><svg id=cur viewBox="0 0 30 34"><path d="M3 2v24l6-5 4 10 5-2-4-10h8z" fill="#fff" stroke="#0d3b3c" stroke-width="2" stroke-linejoin="round"/></svg><div id=rp></div>`,{waitUntil:'networkidle0'});
await p.evaluate(async L=>{
 await Promise.all([500,600,700,800].map(w=>document.fonts.load(w+' 18px "Be Vietnam Pro"','Đặt tiện ích')));
 const q=s=>document.querySelector(s),T=L.reduce((a,x)=>a+x.d,0),ez=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};let on=-1,last='',end=[330,250];
 for(const x of L){const d=document.createElement('div');d.innerHTML=x.h;await Promise.all([...d.querySelectorAll('img')].map(i=>i.decode()))}
 /* đặt khung hình tại giây t; trả về false nếu giống hệt khung trước */
 window.at=async t=>{
  let i=0,u=t;while(i<L.length-1&&u>=L[i].d)u-=L[i++].d;const x=L[i];
  if(i!==on){on=i;q('#c').innerHTML=x.h;await Promise.all([...q('#c').querySelectorAll('img')].map(g=>g.decode()));q('#cap').style.visibility=x.c?'visible':'hidden';q('#cap i').textContent=x.n??'';q('#cap span').textContent=x.c}
  for(const[a,s,c,z]of x.s||[])q(s).classList.remove(c);for(const[a,s,c,z]of x.s||[])if(u>=a&&!(u>=z))q(s).classList.add(c);
  let key=i;const S=(e,k,v)=>{e.style[k]=v;key+='|'+v};
  for(const[a,s,z]of x.v||[]){const g=ez((u-a)/.35)*(z?1-ez((u-z)/.2):1),e=q(s);S(e,'opacity',g.toFixed(2));S(e,'transform',a?`translateY(${((1-ez((u-a)/.35))*12).toFixed(1)}px)`:'')}
  for(const[a,z,s,w]of x.y||[]){const n=Math.round(w.length*Math.max(0,Math.min(1,(u-a)/(z-a))));q(s).textContent=w.slice(0,n);key+='|'+n}
  key+='|'+(x.s||[]).map(([a,,,z])=>+(u>=a&&!(u>=z))).join('');
  S(q('#c').firstElementChild,'opacity',ez(u/.25).toFixed(2));
  const mid=s=>{const r=q(s).getBoundingClientRect();return[r.left+Math.min(r.width*.6,r.width-16),r.top+r.height*.72]};
  let c=null;if(x.m){c=[400,275];for(const[a,z,s]of x.m){if(u<a)break;const e=mid(s),g=ez((u-a)/(z-a));c=[c[0]+(e[0]-c[0])*g,c[1]+(e[1]-c[1])*g]}}
  S(q('#cur'),'display',c&&!(u>=x.hide)?'block':'none');if(c)S(q('#cur'),'transform',`translate(${(c[0]-3).toFixed(1)}px,${(c[1]-2).toFixed(1)}px)`);
  const k=(x.k||[]).filter(([a])=>u>=a&&u<a+.35).pop();S(q('#rp'),'display',k?'block':'none');if(k&&c){q('#rp').style.left=c[0]+'px';q('#rp').style.top=c[1]+'px';const g=(u-k[0])/.35;S(q('#rp'),'transform',`scale(${(.4+g).toFixed(2)})`);S(q('#rp'),'opacity',(1-g*.8).toFixed(2))}
  S(q('#pb b'),'width',(Math.round(t/T*240)/2.4).toFixed(2)+'%');
  if(key===last)return false;last=key;return true};
},L);
const T=L.reduce((a,x)=>a+x.d,0);fs.mkdirSync(OUT,{recursive:true});
if(PRE){let t=0,j=0;for(const x of L){for(const f of x.d>6.5&&x.k?[.42,.97]:[.95]){await p.evaluate(t=>at(t),t+x.d*f);
  const o=await p.evaluate(()=>{const c=document.querySelector('#c').getBoundingClientRect(),s=document.querySelector('#cap span');return[...document.querySelectorAll('#c *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>c.right+1||r.bottom>c.bottom+1}).length+(s.offsetHeight>54?100:0)});if(o)console.log(K,'tran canh',j,o);
  await p.screenshot({path:`${OUT}p-${K}-${String(j++).padStart(2,'0')}.jpg`,type:'jpeg',quality:80})}t+=x.d}console.log(K,T.toFixed(1)+'s',j)}
else{
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','slow','-crf','23','-tune','animation','-g','125','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-threads','1','-movflags','+faststart',`${OUT}${K}.mp4`],{stdio:['pipe','inherit','inherit']});
 let buf,n=0;const F=Math.round(T*FPS);
 for(let f=0;f<F;f++){if(await p.evaluate(t=>at(t),f/FPS)||!buf){buf=await p.screenshot({type:'jpeg',quality:93});n++}if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));
 await p.evaluate(()=>at(1.6));await p.screenshot({path:`${OUT}${K}.webp`,type:'webp',quality:86});
 console.log(K,T.toFixed(1)+'s',F+' khung, chup '+n,(fs.statSync(`${OUT}${K}.mp4`).size/1048576).toFixed(2)+' MB')}
await b.close();
