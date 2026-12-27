/* KHUNG CHAT KIỂU YAHOO! (PHÍA KHÁCH)
   Bấm "Chat nhanh" là vào phòng chat chung (chat-room.js); trong phòng có nút "Nhắn riêng" để nói chuyện riêng với chủ trang.
   Nếu phòng chung chưa bật trên Firebase thì khung chỉ có phần nhắn riêng.
   Nút chat chỉ hiện khi cơ sở dữ liệu Firebase đã hoạt động, nên khách không bao giờ gặp khung chat hỏng.
   Mỗi khách có một mã phiên ngẫu nhiên 32 ký tự lưu trên máy; ai không có mã thì không đọc được cuộc chat. */
(()=>{
const C=window.CHAT_CONFIG,KEY='ym_session_v2',MAX=1000,BUZZ_WAIT=8000,SEND_WAIT=700;

const CSS=`
#ym-toggle-btn{position:fixed;right:20px;bottom:20px;z-index:40;min-height:54px;background:linear-gradient(180deg,#a678e8,#6f35c4 48%,#5a22ad);color:#fff;border:1px solid #4a1a94;border-radius:12px;padding:7px 18px 7px 9px;font:700 15px/1.2 "Be Vietnam Pro",system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 22px #3a126e66,inset 0 1px 0 #ffffff80;display:flex;align-items:center;gap:11px;transition:transform .15s,box-shadow .15s}
#ym-toggle-btn:hover{transform:translateY(-2px);box-shadow:0 12px 28px #3a126e80,inset 0 1px 0 #ffffff80}
.ym-ic{position:relative;width:38px;height:38px;flex:none}
.ym-face{display:block;filter:grayscale(1) brightness(1.05)}
.ym-on .ym-face{filter:none}
.ym-face .ym-awake{display:none}.ym-on .ym-face .ym-awake{display:inline}.ym-on .ym-face .ym-sleep{display:none}
#ym-badge{position:absolute;top:-8px;right:-9px;background:#d60000;color:#fff;border:2px solid #fff;border-radius:99px;min-width:22px;padding:1px 5px;font-size:12px;text-align:center;z-index:1}
#ym-chatbox{position:fixed;right:20px;bottom:20px;width:460px;max-width:calc(100vw - 16px);z-index:41;font:14px/1.45 Tahoma,Verdana,"Be Vietnam Pro",sans-serif;color:#222;background:#f9f9f0;border:2px solid #6a3fb5;border-radius:9px 9px 5px 5px;box-shadow:0 18px 46px #2a0a5c66;display:flex;flex-direction:column;overflow:hidden;max-height:calc(100dvh - 28px);animation:ym-in .2s ease-out}
#ym-chatbox.ym-talk{background:#74296f;border-color:#5a1c57}
#ym-toggle-btn[hidden],#ym-badge[hidden],#ym-chatbox[hidden],#ym-chatbox [hidden]{display:none!important}
@media(max-width:520px){#ym-chatbox{right:8px;bottom:8px;width:calc(100vw - 16px)}#ym-toggle-btn{right:12px;bottom:12px}}
@keyframes ym-in{from{opacity:0;transform:translateY(14px)}}
@keyframes ym-buzz{0%,100%{transform:none}20%{transform:translate(-6px,4px)}40%{transform:translate(6px,-4px)}60%{transform:translate(-5px,-3px)}80%{transform:translate(5px,3px)}}
#ym-chatbox.ym-buzzing{animation:ym-buzz .45s ease-in-out 2}
#ym-chatbox button{min-height:0;box-shadow:none;transform:none;font-family:inherit}
#ym-chatbox .ym-i{display:block;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#ym-chatbox button:focus-visible,#ym-toggle-btn:focus-visible,#ym-chatbox a:focus-visible{outline:2px solid #ffd400;outline-offset:1px}
/* thanh tiêu đề */
.ym-header{background:linear-gradient(180deg,#9a78e2 0,#7a4fd0 35%,#6a3cc4 60%,#b196ee 100%);color:#fff;padding:7px 7px 7px 11px;display:flex;align-items:center;gap:9px;flex:none}
.ym-talk .ym-header{background:linear-gradient(180deg,#a45a9f 0,#7d2f78 30%,#6b2367 100%)}
.ym-header b{flex:1;min-width:0;font-size:15.500px;text-shadow:0 1px 1px #0005;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#ym-chatbox .ym-header button{background:none;color:#fff;border:1px solid transparent;border-radius:4px;width:36px;height:32px;padding:0;display:grid;place-items:center;flex:none;cursor:pointer}
#ym-chatbox .ym-header button:hover{background:#ffffff2e;border-color:#ffffff66}
/* màn hình vào chat */
#ym-prechat{padding:18px 20px 16px;overflow-y:auto;margin:0}
.ym-in-w{max-width:300px;margin:0 auto}
.ym-emblem{display:block;margin:0 auto 10px}
.ym-intro{text-align:center;text-wrap:balance;font-size:13.500px;margin-bottom:12px}
.ym-field{margin-bottom:9px}
.ym-field label{display:block;margin-bottom:3px;font-size:14px}
.ym-field input{width:100%;box-sizing:border-box;padding:7px 9px;border:2px solid;border-color:#9a9a94 #d2d2ca #d2d2ca #9a9a94;border-radius:0;background:#fff;color:#222;font:16px/1.3 Tahoma,Verdana,sans-serif}
.ym-field input:focus{outline:2px solid #7a4fd0;outline-offset:0}
.ym-chk{display:flex;align-items:center;gap:8px;min-height:30px;font-size:14px;cursor:pointer}
.ym-chk input{width:18px;height:18px;margin:0;accent-color:#6a3cc4}
.ym-error{color:#c00000;font-size:14px;font-weight:700;margin:4px 0}
.ym-error:empty{display:none}
.ym-field input[aria-invalid=true]{border-color:#c00000;background:#fff3f3}
.ym-field input::placeholder{color:#767676}
/* điện thoại đang mở bàn phím: khung nằm gọn trong phần màn hình còn thấy (xem hàm fit) */
#ym-chatbox.ym-kb{bottom:auto;animation:none}
.ym-kb .ym-emblem,.ym-kb .ym-intro,.ym-kb .ym-top,.ym-kb .ym-chk{display:none}
.ym-kb #ym-prechat{padding:10px 20px}
.ym-kb #ym-start-btn{position:sticky;bottom:0;z-index:1}
.ym-kb #ym-chat-panel,.ym-kb #ym-room{height:auto;flex:1 1 auto}
#ym-chatbox #ym-start-btn{display:block;min-width:170px;margin:0 auto;padding:10px 20px;background:linear-gradient(180deg,#fff,#eadcfb 45%,#d9c0f7);color:#2c1450;border:1px solid #8d7ba8;border-radius:5px;font-size:15px;cursor:pointer}
#ym-chatbox #ym-start-btn:hover{background:linear-gradient(180deg,#fff,#dfc9f9 45%,#cba9f3)}
.ym-priv{font-size:12px;color:#555;margin:12px 0 6px;text-align:center}
#ym-chatbox .ym-back{display:block;margin:0 auto 10px;padding:6px 14px;border:1px solid #8d7ba8;border-radius:5px;background:#f1e8fb;color:#2c1450;font-size:13px;cursor:pointer}
.ym-links{text-align:center;margin:0}.ym-links a{color:#0b6fa4}
/* cửa sổ trò chuyện */
#ym-chat-panel,#ym-room{display:flex;flex-direction:column;height:500px;min-height:0;flex:0 1 auto;padding:0 7px 7px}
.ym-top{display:flex;gap:2px;flex:none;padding:2px 0 5px}
#ym-chatbox .ym-top button,.ym-top a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-width:58px;height:50px;padding:0 7px;border:1px solid transparent;border-radius:4px;background:none;color:#fff;font:12px/1.2 Tahoma,Verdana,"Be Vietnam Pro",sans-serif;text-decoration:none;cursor:pointer;white-space:nowrap}
#ym-chatbox .ym-top button:hover,.ym-top a:hover{background:#ffffff24;border-color:#ffffff4d}
.ym-top a{margin-left:auto}
.ym-stat{display:flex;align-items:center;gap:7px;flex:none;color:#fff;font-size:13px;padding:0 3px 5px}
.ym-status-dot{width:10px;height:10px;flex:none;border-radius:50%;background:#c9bcc8;border:1px solid #fff}
.ym-on .ym-status-dot{background:#4fe05f}
.ym-mid{display:flex;flex:1;min-height:80px;gap:6px}
#ym-messages,#ym-rlog{flex:1;min-width:0;padding:8px 9px;background:#fff;border:1px solid #4b1548;overflow-y:auto;overscroll-behavior:contain}
.ym-side{width:84px;flex:none;display:flex;flex-direction:column;justify-content:space-between;background:#9a6496;border:1px solid #4b1548}
.ym-side span{display:grid;place-items:center;height:84px;background:#fff;color:#74296f;font-size:28px;font-weight:700}
.ym-side img{width:72px;height:72px;object-fit:contain}
#ym-me{background:#efe2f7}
@media(max-width:520px){.ym-side{display:none}}
.ym-msg{margin-bottom:5px;overflow-wrap:anywhere;white-space:pre-wrap}
.ym-msg .ym-nm{color:#3d3d3d;font-weight:700}
.ym-admin .ym-nm{color:#1b1b8f}
.ym-time{font-size:11px;color:#6d6d6d;margin-left:7px;white-space:nowrap}
.ym-big .ym-tx{font-size:30px;line-height:1.2;vertical-align:middle}
.ym-buzz-text .ym-tx{color:#d00000;font-weight:700}
.ym-system{color:#555;font-style:italic;font-size:13px;margin-bottom:9px}
.ym-system a{color:#0b5fa4}
.ym-toolbar{padding:4px 0;display:flex;align-items:center;gap:2px;font-size:12px;color:#fff;flex:none}
#ym-note{flex:1;min-width:0;text-align:right;line-height:1.3;padding-right:4px}
#ym-chatbox .ym-toolbar button{display:flex;align-items:center;justify-content:center;gap:5px;min-width:36px;height:34px;padding:0 7px;border:1px solid transparent;border-radius:4px;background:none;color:#fff;font-size:12px;font-weight:700;white-space:nowrap;flex:none;cursor:pointer}
#ym-chatbox .ym-toolbar button:hover,#ym-chatbox .ym-toolbar button[aria-expanded=true]{background:#ffffff2e;border-color:#ffffff66}
.ym-input-area{display:flex;align-items:center;gap:6px;margin:0;padding:5px;background:#fff;border:1px solid #4b1548;flex:none}
#ym-input,#ym-rin{flex:1;min-width:0;border:0;background:#fff;color:#222;padding:10px 6px;font:16px/1.3 Tahoma,Verdana,"Be Vietnam Pro",sans-serif}
#ym-input:focus,#ym-rin:focus{outline:0}
.ym-input-area:focus-within{box-shadow:0 0 0 2px #ffd400}
#ym-chatbox .ym-send{min-width:62px;height:44px;flex:none;padding:0 12px;background:linear-gradient(180deg,#a4659f,#74296f);color:#fff;border:1px solid #4b1548;border-radius:3px;font-size:14px;cursor:pointer}
#ym-chatbox .ym-hot{background:#ffd83d!important;color:#3a126e!important;font-weight:700}
#ym-chatbox button:disabled{opacity:.5;cursor:default}
@media(prefers-reduced-motion:reduce){#ym-chatbox,#ym-chatbox.ym-buzzing{animation:none}#ym-toggle-btn{transition:none}}`;

const svg=(d,n=20)=>'<svg class="ym-i" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
/* Mặt cười: vàng khi chủ trang trực tuyến, xám và nhắm mắt khi vắng mặt */
let faceN=0;
const face=(n,a='')=>{const g='ym-g'+(++faceN);return '<svg class="ym-face" '+a+' width="'+n+'" height="'+n+'" viewBox="0 0 40 40" aria-hidden="true"><defs><radialGradient id="'+g+'" cx=".36" cy=".28" r=".8"><stop stop-color="#fffbd0"/><stop offset=".45" stop-color="#ffdc2e"/><stop offset="1" stop-color="#e59a00"/></radialGradient></defs><circle cx="20" cy="20" r="18" fill="url(#'+g+')" stroke="#a86b00" stroke-width="1.200"/><g fill="none" stroke="#4a2c00" stroke-width="2.400" stroke-linecap="round"><path d="M10.500 23.500q9.500 11 19 0"/><path class="ym-sleep" d="M10.500 15.500q3 2.500 6 0M23.500 15.500q3 2.500 6 0"/></g><g class="ym-awake" fill="#4a2c00"><ellipse cx="14" cy="15" rx="2.300" ry="3.600"/><ellipse cx="26" cy="15" rx="2.300" ry="3.600"/></g></svg>'};
const EMBLEM='<svg class="ym-emblem" width="118" height="84" viewBox="0 0 118 84" aria-hidden="true"><path d="M50 4c27 0 46 13 46 31S77 66 50 66c-5 0-10-.5-14.500-1.500L17 76l4-18C10 52 4 44 4 35 4 17 23 4 50 4z" fill="#6f1fa8"/><path d="M30 35h.1M50 35h.1M70 35h.1" stroke="#fff" stroke-width="10" stroke-linecap="round"/><g transform="translate(72 40)">'+face(44)+'</g></svg>';
const HTML=`
<button id="ym-toggle-btn" type="button" aria-controls="ym-chatbox"><span class="ym-ic">${face(38)}<span id="ym-badge" hidden></span></span><span>Chat nhanh</span></button>
<div id="ym-chatbox" role="dialog" aria-label="Chat hỗ trợ" hidden>
 <div class="ym-header">${face(22)}<b id="ym-title">Chat hỗ trợ</b>
  <button type="button" id="ym-min-btn" title="Thu nhỏ" aria-label="Thu nhỏ khung chat">${svg('<path d="M5 18h14"/>',18)}</button></div>
 <form id="ym-prechat" novalidate><div class="ym-in-w"><button type="button" class="ym-back" data-room hidden>‹ Về phòng chung</button>
  ${EMBLEM}
  <div class="ym-intro">Nhắn riêng với ${C.adminName}. Chỉ chủ trang đọc được.</div>
  <div class="ym-field"><label for="ym-name">Tên của bạn:</label><input id="ym-name" type="text" maxlength="60" autocomplete="name" enterkeyhint="next"></div>
  <div class="ym-field"><label for="ym-phone">Số điện thoại:</label><input id="ym-phone" type="tel" maxlength="20" autocomplete="tel" placeholder="ví dụ 0912345678" enterkeyhint="next"></div>
  <div class="ym-field"><label for="ym-email">Địa chỉ email:</label><input id="ym-email" type="email" maxlength="120" autocomplete="email" placeholder="ví dụ email@gmail.com" enterkeyhint="go"></div>
  <label class="ym-chk"><input type="checkbox" id="ym-keep" checked>Ghi nhớ tôi trên máy này</label>
  <label class="ym-chk"><input type="checkbox" id="ym-sound" checked>Báo âm thanh khi có tin mới</label>
  <div class="ym-error" id="ym-error" role="alert"></div>
  <button id="ym-start-btn" type="submit">Bắt đầu trò chuyện</button>
  <p class="ym-priv">Thông tin chỉ dùng để trả lời bạn. Đừng gửi mật khẩu, thông tin người bệnh hoặc ảnh chụp có tên người bệnh qua khung chat.</p>
  <p class="ym-links"><a href="${C.zalo}" target="_blank" rel="noopener">Nhắn qua Zalo</a></p>
 </div></form>
 <div id="ym-chat-panel" hidden>
  <div class="ym-top"><button type="button" data-room hidden title="Về phòng chat chung">${svg('<path d="M15 5l-7 7 7 7"/>',24)}Phòng chung</button><button type="button" id="ym-file-btn" title="Gửi ảnh hoặc tệp, tối đa 2 MB">${svg('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.800"/><path d="m4 18 6-5 4 3 3-3 4 4"/>',24)}Ảnh, tệp</button><button type="button" id="ym-edit-info-btn" title="Đổi thông tin của bạn">${svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',24)}Thông tin</button><a href="${C.zalo}" target="_blank" rel="noopener">${svg('<path d="M4 4h16v12H11l-5 4v-4H4z"/>',24)}Zalo</a></div>
  <div class="ym-stat"><span class="ym-status-dot"></span><span id="ym-user-label"></span></div>
  <div class="ym-mid"><div id="ym-messages" role="log" aria-live="polite" tabindex="0"></div><div class="ym-side" aria-hidden="true"><span><img src="img/logo.png" alt=""></span><span id="ym-me"></span></div></div>
  <div class="ym-toolbar"><button type="button" id="ym-emo-btn" title="Biểu tượng cảm xúc" aria-label="Biểu tượng cảm xúc">${svg('<circle cx="12" cy="12" r="9"/><path d="M8 14s1.500 2.500 4 2.500 4-2.500 4-2.500M9 9.500h.01M15 9.500h.01"/>')}</button><button type="button" id="ym-buzz-btn" title="Rung chuông gọi">${svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',17)}BUZZ!!</button><input type="file" id="ym-file" multiple hidden><span id="ym-note">Nhấn Enter để gửi</span></div>
  <form class="ym-input-area" id="ym-form"><input id="ym-input" type="text" maxlength="${MAX}" placeholder="Nhập tin nhắn..." aria-label="Nội dung tin nhắn" autocomplete="off" enterkeyhint="send"><button type="submit" id="ym-send-btn" class="ym-send">Gửi</button></form>
 </div>
 ${window.CHAT_ROOM?CHAT_ROOM.HTML(C.zalo):''}
</div>`;

const $=id=>document.getElementById(id);
let dbUrl='',db=null,ses=null,ref=null,live=false,online=false,connected=false,unread=0,lastBuzz=0,lastSend=0,noteT=0,sending=false,emo=null,offs=[],app=null,roomOn=false,room=null,roomNew=0,view='';

function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||sessionStorage.getItem(KEY));return s&&/^[0-9a-f]{32}$/.test(s.id)&&s.name?s:null}catch(e){return null}}
/* Không chọn "Ghi nhớ": chỉ giữ cuộc chat trong thẻ trình duyệt này, đóng thẻ là quên */
function save(){try{const [a,b]=ses.keep===false?[sessionStorage,localStorage]:[localStorage,sessionStorage];a.setItem(KEY,JSON.stringify(ses));b.removeItem(KEY)}catch(e){}}
function newId(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')}
const wait=(p,ms)=>{let t;return Promise.race([p,new Promise((_,no)=>{t=setTimeout(()=>no(new Error('timeout')),ms)})]).finally(()=>clearTimeout(t))};
const now=()=>firebase.database.ServerValue.TIMESTAMP;

let connecting=null;
function connect(){
 return connecting||(connecting=(async()=>{
  if(!window.firebase?.database)await wait(CHAT_LOAD_SDK(roomOn?['app','auth','database']:['app','database']),20000);
  app=firebase.initializeApp({...C.firebase,databaseURL:dbUrl},'khach');db=app.database();
  db.ref('.info/connected').on('value',s=>{connected=s.val()===true;status()});
  db.ref('public/online').on('value',s=>{online=s.val()===true;status()});
 })().catch(e=>{connecting=null;throw e}));
}
function status(){
 $('ym-chatbox').classList.toggle('ym-on',online&&connected);$('ym-toggle-btn').classList.toggle('ym-on',online);
 $('ym-user-label').textContent=!connected?'Đang kết nối...':C.adminName+(online?' đang trực tuyến':' đang vắng mặt, sẽ trả lời sau');
 room?.status(online,connected);
}
function note(t){$('ym-note').textContent=t;clearTimeout(noteT);noteT=setTimeout(()=>{$('ym-note').textContent='Nhấn Enter để gửi'},5000)}
function beep(){if(ses?.sound===false)return;try{const a=beep.c||(beep.c=new AudioContext()),o=a.createOscillator(),g=a.createGain();o.frequency.value=740;g.gain.setValueAtTime(.12,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.35);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.35)}catch(e){}}
function shake(){const b=$('ym-chatbox');b.classList.remove('ym-buzzing');void b.offsetWidth;b.classList.add('ym-buzzing')}
/* Màn hình cảm ứng: không tự bật bàn phím, vì bàn phím che mất nửa khung chat */
const touch=()=>matchMedia('(pointer:coarse)').matches;
/* Bàn phím điện thoại phủ lên trang mà không làm trang ngắn lại, nên nút gửi và dòng báo lỗi bị che.
   Khi bàn phím mở, đặt khung vào đúng phần màn hình còn nhìn thấy. */
function fit(){
 const v=window.visualViewport,b=$('ym-chatbox');if(!v)return;
 const a=document.activeElement,kb=!b.hidden&&touch()&&b.contains(a)&&a.matches('input')&&v.scale<1.1&&document.documentElement.clientHeight-v.height>120;
 b.classList.toggle('ym-kb',kb);
 b.style.top=kb?v.offsetTop+4+'px':'';b.style.maxHeight=kb?v.height-8+'px':'';b.style.height=kb&&$('ym-prechat').hidden?v.height-8+'px':'';
 if(!kb)return;
 const p=$('ym-prechat'),m=$(view==='room'?'ym-rlog':'ym-messages');
 if(!p.hidden){const f=a.closest('.ym-field');if(f){const d=f.getBoundingClientRect(),q=p.getBoundingClientRect();if(d.bottom>q.bottom-62)p.scrollTop+=d.bottom-q.bottom+62;else if(d.top<q.top+6)p.scrollTop-=q.top+6-d.top}}
 else m.scrollTop=m.scrollHeight;
}
const isOpen=()=>!$('ym-chatbox').hidden;
function badge(){const n=unread+roomNew;$('ym-badge').hidden=!n;$('ym-badge').textContent=n>9?'9+':n}
/* Đang mở phần nhắn riêng (không phải phòng chung) */
const onTalk=()=>isOpen()&&view==='talk';

function draw(s){
 const m=s.val();if(!m)return;
 const mine=m.from!=='admin',buzz=m.kind==='buzz';
 const el=$('ym-m-'+s.key)||document.createElement('div');
 const pic=m.kind==='img'&&m.file,text=buzz?'BUZZ!!':m.text;
 el.id='ym-m-'+s.key;el.className='ym-msg '+(mine?'ym-user':'ym-admin')+(buzz?' ym-buzz-text':pic?' ym-pic':!m.file&&CHAT_EMOJI.big(text)?' ym-big':'');
 const mk=(tag,cls,t)=>{const x=document.createElement(tag);x.className=cls;x.textContent=t;return x};
 el.replaceChildren(mk('span','ym-nm',(mine?ses.name:C.adminName)+': '),m.file?CHAT_FILE.node(db,ses.id,m):mk('span','ym-tx',text),
  mk('span','ym-time',new Date(m.t).toLocaleString('vi-VN',Date.now()-m.t<72e6?{hour:'2-digit',minute:'2-digit'}:{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})));
 const box=$('ym-messages'),end=box.scrollHeight-box.scrollTop-box.clientHeight<80;
 if(!el.isConnected)box.append(el);
 if(end||mine)box.scrollTop=box.scrollHeight;
}
function system(){
 const el=document.createElement('div'),a=document.createElement('a');el.className='ym-msg ym-system';
 a.href=C.zalo;a.target='_blank';a.rel='noopener';a.textContent='nhắn Zalo';
 el.append('Xin chào '+ses.name+'! Bạn cứ để lại tin nhắn, câu trả lời sẽ hiện ở đây khi bạn mở lại trang. Cần gấp, hãy ',a,'.');
 $('ym-messages').replaceChildren(el);
}
function listen(){
 if(live)return;live=true;system();
 ref=db.ref('chats/'+ses.id);
 const q=ref.child('messages').limitToLast(200);
 let ready=false;
 const add=s=>{draw(s);const m=s.val();if(m.from!=='admin')return;
  if(ready){beep();if(m.kind==='buzz'&&onTalk())shake()}
  if(m.t>(ses.seen||0)){if(onTalk()&&!document.hidden)seen(m.t);else{unread++;badge();if(view==='room')$('ym-rpriv').classList.add('ym-hot')}}};
 const fail=()=>{stop();note('Mất kết nối cuộc chat. Hãy tải lại trang.')};
 q.on('child_added',add,fail);q.on('child_changed',draw);q.on('child_removed',s=>$('ym-m-'+s.key)?.remove());
 q.once('value').then(()=>{ready=true},()=>{});
 offs=[()=>q.off()];
}
function stop(){offs.forEach(f=>f());offs=[];live=false}
function seen(t){ses.seen=Math.max(ses.seen||0,t||Date.now());save()}

const info=()=>({name:ses.name,phone:ses.phone,email:ses.email,t:now()});
async function push(kind,text,p){
 const go=async()=>{
  const more=p?await CHAT_FILE.upload(db,ses.id,p):{},k=ref.child('messages').push().key;
  return ref.update({['messages/'+k]:{from:'khach',kind,text,t:now(),...more},last:{from:'khach',text:p?CHAT_FILE.last(p):CHAT_EMOJI.cut(text),t:now()}});
 };
 try{await go()}
 catch(e){ /* cuộc chat đã bị chủ trang xoá: tạo lại thông tin rồi gửi lại một lần */
  await ref.child('info').set(info());await go();
 }
}
async function send(e){
 e.preventDefault();
 const i=$('ym-input'),text=CHAT_EMOJI.convert(i.value.trim()).slice(0,MAX);
 if(!text||!ref)return;
 if(Date.now()-lastSend<SEND_WAIT){note('Bạn gửi hơi nhanh, chờ một chút nhé');return}
 lastSend=Date.now();i.value='';i.focus();emo.hide();
 if(!connected)note('Đang mất mạng, tin sẽ gửi khi có mạng lại');
 try{await push('msg',text)}catch(x){if(!i.value)i.value=text;note('Chưa gửi được, hãy bấm Gửi lại')}
}
async function attach(files){
 if(!files.length||!ref)return;
 if(sending){note('Đang gửi tệp trước, chờ một chút nhé');return}
 sending=true;$('ym-file-btn').disabled=true;
 const list=[...files].slice(0,5);let err=files.length>5?'Mỗi lần gửi tối đa 5 tệp':'';
 for(const [i,f] of list.entries()){
  clearTimeout(noteT);$('ym-note').textContent='Đang gửi tệp '+(i+1)+'/'+list.length+(connected?'...':', chờ có mạng...');
  try{const p=await CHAT_FILE.prepare(f);await push(p.kind,p.name,p)}catch(x){err=x.say||'Chưa gửi được tệp, hãy thử lại'}
 }
 sending=false;$('ym-file-btn').disabled=false;note(err||'Đã gửi');
}
async function buzz(){
 const left=BUZZ_WAIT-(Date.now()-lastBuzz);
 if(left>0){note('Chờ '+Math.ceil(left/1000)+' giây rồi BUZZ tiếp nhé');return}
 if(!ref)return;
 lastBuzz=lastSend=Date.now();shake();
 try{await push('buzz','BUZZ!!')}catch(x){note('Chưa gửi được BUZZ')}
}

/* Ba màn hình của khung: phòng chung, form thông tin và cuộc nhắn riêng */
function swap(v){
 view=v;$('ym-prechat').hidden=v!=='form';$('ym-chat-panel').hidden=v!=='talk';if(roomOn)$('ym-room').hidden=v!=='room';
 $('ym-chatbox').classList.toggle('ym-talk',v!=='form');
}
function showForm(){
 if(ses){for(const k of['name','phone','email'])$('ym-'+k).value=ses[k]||'';$('ym-keep').checked=ses.keep!==false;$('ym-sound').checked=ses.sound!==false}
 swap('form');$('ym-title').textContent=roomOn?'Nhắn riêng':'Chat hỗ trợ';
 $('ym-start-btn').textContent=ses?'Lưu và tiếp tục chat':'Bắt đầu trò chuyện';
 if(!touch())$('ym-name').focus();fit();
}
function talk(){
 swap('talk');
 $('ym-title').textContent=C.adminName+(roomOn?' - Nhắn riêng':' - Chat hỗ trợ');$('ym-me').textContent=(ses.name.split(/\s+/).pop().match(/\p{L}/u)?.[0]||'?').toUpperCase();
}
function showChat(){
 talk();listen();status();
 const b=$('ym-messages');b.scrollTop=b.scrollHeight;if(!touch())$('ym-input').focus();fit();
}
async function start(e){
 e.preventDefault();
 const v=k=>$('ym-'+k).value.trim(),name=v('name'),phone=v('phone'),email=v('email');
 /* Lỗi hiện ngay dưới ô sai; lỗi kết nối hiện ngay trên nút bắt đầu */
 const err=(t,k)=>{
  const e=$('ym-error');e.textContent=t;for(const f of['name','phone','email'])$('ym-'+f).toggleAttribute('aria-invalid',false);
  if(!k){$('ym-start-btn').before(e);return}
  const i=$('ym-'+k);i.after(e);i.setAttribute('aria-invalid','true');i.focus();fit();
 };
 if(!name)return err('Bạn chưa nhập tên.','name');
 if(!/^(\+?84|0)\d{9,10}$/.test(phone.replace(/[\s.()-]/g,'')))return err(phone?'Số điện thoại chưa đúng, ví dụ 0912345678.':'Bạn chưa nhập số điện thoại.','phone');
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))return err(email?'Email chưa đúng, ví dụ email@gmail.com.':'Bạn chưa nhập email.','email');
 err('');const btn=$('ym-start-btn'),lbl=btn.textContent,old=ses;btn.disabled=true;btn.textContent='Đang kết nối...';
 try{
  await connect();
  ses={...(old||{id:newId()}),name,phone:phone.replace(/[\s.()-]/g,''),email,keep:$('ym-keep').checked,sound:$('ym-sound').checked};
  await wait(db.ref('chats/'+ses.id+'/info').set(info()),15000);
  save();btn.textContent=lbl;showChat();
 }catch(x){ses=old;btn.textContent=lbl;err('Chưa kết nối được. Kiểm tra mạng rồi bấm lại nhé.')}
 btn.disabled=false;
}
async function showRoom(){
 swap('room');$('ym-title').textContent='Phòng chat chung';roomNew=0;badge();fit();
 try{
  await connect();
  if(!room)room=CHAT_ROOM.guest({db,app,visible:()=>isOpen()&&view==='room'&&!document.hidden,alert:()=>{roomNew++;badge()},focus:i=>{if(!touch())i.focus();fit()}});
  status();room.shown();
 }catch(e){$('ym-rstat').textContent='Chưa kết nối được, hãy mở lại khung chat'}
}
function open(){
 $('ym-chatbox').hidden=false;$('ym-toggle-btn').hidden=true;
 return roomOn&&!unread?showRoom():priv();
}
async function priv(){
 if(roomOn)$('ym-rpriv').classList.remove('ym-hot');
 if(!ses){showForm();connect().catch(()=>{});return}
 talk();status();
 try{await connect();unread=0;badge();seen();showChat()}catch(e){$('ym-user-label').textContent='Chưa kết nối được, hãy mở lại khung chat'}
}
function close(){$('ym-chatbox').hidden=true;fit();$('ym-toggle-btn').hidden=false;$('ym-toggle-btn').focus()}

async function init(){
 if(!window.CHAT_FILE||!window.CHAT_EMOJI)return;dbUrl=await CHAT_FIND_DB();if(!dbUrl)return;
 const top=window.CHAT_ROOM?await CHAT_ROOM.probe(dbUrl):null;roomOn=!!top;
 const st=document.createElement('style');st.textContent=CSS+(roomOn?CHAT_ROOM.CSS:'');document.head.append(st);
 const w=document.createElement('div');w.innerHTML=HTML;document.body.append(...w.children);
 ses=load();if(roomOn){if(CHAT_ROOM.seenAt()&&top.t>CHAT_ROOM.seenAt())roomNew=1;badge()}
 for(const b of document.querySelectorAll('#ym-chatbox [data-room]')){b.hidden=!roomOn;b.addEventListener('click',showRoom)}
 $('ym-rpriv')?.addEventListener('click',priv);
 $('ym-toggle-btn').addEventListener('click',open);$('ym-min-btn').addEventListener('click',close);
 $('ym-chatbox').addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing)close()});
 $('ym-prechat').addEventListener('submit',start);$('ym-form').addEventListener('submit',send);
 /* Bấm nút không làm bàn phím điện thoại đóng lại giữa chừng */
 for(const b of['ym-send-btn','ym-start-btn','ym-rsend'])$(b)?.addEventListener('mousedown',e=>e.preventDefault());
 for(const t of['resize','scroll'])window.visualViewport?.addEventListener(t,fit);
 $('ym-chatbox').addEventListener('focusin',fit);$('ym-chatbox').addEventListener('focusout',()=>setTimeout(fit,60));
 /* Bộ gõ tiếng Việt: Enter lúc đang ghép dấu không được gửi tin */
 $('ym-input').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.isComposing)e.preventDefault()});
 emo=CHAT_EMOJI.attach($('ym-emo-btn'),$('ym-input'),$('ym-form'),$('ym-messages'));
 $('ym-file').accept=CHAT_FILE.ACCEPT;$('ym-file-btn').addEventListener('click',()=>$('ym-file').click());
 $('ym-file').addEventListener('change',e=>{const f=[...e.target.files];e.target.value='';attach(f)});
 $('ym-input').addEventListener('paste',e=>{const f=CHAT_FILE.pasted(e);if(f.length){e.preventDefault();attach(f)}});
 $('ym-buzz-btn').addEventListener('click',buzz);$('ym-edit-info-btn').addEventListener('click',showForm);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&onTalk()&&live){unread=0;badge();seen()}});
 /* Khách cũ: nghe tin trả lời ngay cả khi khung chat đang thu nhỏ */
 if(ses)connect().then(listen).catch(()=>{});
}
if(document.readyState==='complete')init();else addEventListener('load',init);
})();
