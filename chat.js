/* KHUNG CHAT HỖ TRỢ KIỂU YAHOO! (PHÍA KHÁCH)
   Nút chat chỉ hiện khi cơ sở dữ liệu Firebase đã hoạt động, nên khách không bao giờ gặp khung chat hỏng.
   Mỗi khách có một mã phiên ngẫu nhiên 32 ký tự lưu trên máy; ai không có mã thì không đọc được cuộc chat. */
(()=>{
const C=window.CHAT_CONFIG,KEY='ym_session_v2',MAX=1000,BUZZ_WAIT=8000,SEND_WAIT=700;

const CSS=`
#ym-toggle-btn{position:fixed;right:20px;bottom:20px;z-index:40;min-height:54px;background:linear-gradient(135deg,#8b3ddb,#4a0fa3);color:#fff;border:0;border-radius:99px;padding:8px 20px 8px 10px;font:700 15px/1.2 "Be Vietnam Pro",system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 24px #4a0fa361;display:flex;align-items:center;gap:10px;transition:transform .15s,box-shadow .15s}
#ym-toggle-btn:hover{transform:translateY(-2px);box-shadow:0 12px 30px #4a0fa37a}
.ym-ic{position:relative;width:38px;height:38px;flex:none;border-radius:50%;background:#ffd400;color:#4a0fa3;display:grid;place-items:center}
#ym-badge{position:absolute;top:-6px;right:-2px;background:#d60000;color:#fff;border:2px solid #fff;border-radius:99px;min-width:22px;padding:1px 5px;font-size:12px;text-align:center}
#ym-chatbox{position:fixed;right:20px;bottom:20px;width:370px;max-width:calc(100vw - 24px);z-index:41;font:14px/1.45 "Be Vietnam Pro",system-ui,sans-serif;color:#2a2140;background:#fff;border-radius:20px;box-shadow:0 18px 50px #2a0a5c4d,0 0 0 1px #4a0fa31f;display:flex;flex-direction:column;overflow:hidden;max-height:calc(100dvh - 32px);animation:ym-in .2s ease-out}
#ym-toggle-btn[hidden],#ym-badge[hidden],#ym-chatbox[hidden],#ym-chatbox [hidden]{display:none!important}
@media(max-width:480px){#ym-chatbox{right:12px;bottom:12px}#ym-toggle-btn{right:12px;bottom:12px}}
@keyframes ym-in{from{opacity:0;transform:translateY(14px)}}
@keyframes ym-buzz{0%,100%{transform:none}20%{transform:translate(-6px,4px)}40%{transform:translate(6px,-4px)}60%{transform:translate(-5px,-3px)}80%{transform:translate(5px,3px)}}
#ym-chatbox.ym-buzzing{animation:ym-buzz .45s ease-in-out 2}
#ym-chatbox button{min-height:0;box-shadow:none;transform:none;font-family:inherit}
#ym-chatbox svg,#ym-toggle-btn svg{display:block;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#ym-chatbox button:focus-visible,#ym-toggle-btn:focus-visible{outline:3px solid #ffd400;outline-offset:1px}
.ym-header{background:linear-gradient(135deg,#8b3ddb,#4a0fa3);color:#fff;padding:14px;display:flex;align-items:center;gap:11px;flex:none}
.ym-av{position:relative;width:42px;height:42px;flex:none;border-radius:50%;background:#ffd400;color:#4a0fa3;font-weight:800;font-size:15px;display:grid;place-items:center}
.ym-status-dot{position:absolute;right:-1px;bottom:-1px;width:13px;height:13px;border-radius:50%;background:#b9b3c4;border:2px solid #6424b8}
.ym-ic .ym-status-dot{border-color:#fff}
.ym-on .ym-status-dot{background:#3ddc55}
.ym-who{flex:1;min-width:0;line-height:1.3}
.ym-who b{display:block;font-size:16px}
#ym-user-label{font-size:12.5px;opacity:.92}
#ym-chatbox .ym-header button{background:#ffffff24;color:#fff;border:0;border-radius:50%;width:36px;height:36px;padding:0;display:grid;place-items:center;flex:none;cursor:pointer}
#ym-chatbox .ym-header button:hover{background:#ffffff40}
#ym-prechat{padding:18px;background:#fff;overflow-y:auto;margin:0}
.ym-intro{background:#f5effd;color:#43217a;padding:11px 13px;border-radius:12px;font-size:13.5px;margin-bottom:14px}
.ym-field{margin-bottom:12px}
.ym-field label{display:block;font-weight:600;color:#43366a;margin-bottom:5px;font-size:13px}
.ym-field input,#ym-input{width:100%;box-sizing:border-box;border:1.5px solid #d9cdea;background:#fbf9fe;color:#2a2140;font:16px/1.3 "Be Vietnam Pro",system-ui,sans-serif}
.ym-field input{padding:10px 12px;border-radius:12px}
#ym-input{flex:1;min-width:0;padding:10px 16px;border-radius:99px}
.ym-field input:focus,#ym-input:focus{border-color:#8b3ddb;background:#fff;outline:0;box-shadow:0 0 0 3px #8b3ddb33}
.ym-error{color:#c62828;font-size:13px;min-height:19px;margin-bottom:5px}
#ym-start-btn{width:100%;padding:13px;background:#ffd400;color:#3a0b82;border:0;border-radius:12px;font-size:15px;font-weight:700;cursor:pointer}
#ym-start-btn:hover{background:#ffdf3d}
.ym-priv{font-size:12px;color:#6a6080;margin:12px 0 0}
#ym-chat-panel{display:flex;flex-direction:column;height:470px;min-height:0;flex:0 1 auto}
#ym-messages{flex:1;min-height:80px;padding:14px 12px;background:#f7f4fb;overflow-y:auto;display:flex;flex-direction:column;gap:4px;overscroll-behavior:contain}
.ym-msg{display:flex;align-items:flex-end;gap:7px;max-width:86%;flex:none}
.ym-msg.ym-user{align-self:flex-end}
.ym-msg.ym-admin+.ym-user,.ym-msg.ym-user+.ym-admin{margin-top:9px}
.ym-msg .ym-av{width:28px;height:28px;font-size:11px}
.ym-msg.ym-admin:has(+.ym-admin) .ym-av{visibility:hidden}
.ym-bub{min-width:0;padding:8px 13px;border-radius:18px;background:#fff;box-shadow:0 1px 2px #2a0a5c1f;overflow-wrap:anywhere;white-space:pre-wrap}
.ym-admin .ym-bub{border-bottom-left-radius:5px}
.ym-user .ym-bub{background:#6a28c4;color:#fff;border-bottom-right-radius:5px}
.ym-time{display:block;font-size:11px;color:#716788;margin-top:2px}
.ym-user .ym-time{color:#e4d6fa;text-align:right}
.ym-pic .ym-bub{padding:5px}.ym-pic a.cf-img{margin:0;border-radius:14px}.ym-pic .ym-time{padding:0 7px 2px}
.ym-big .ym-bub{background:none;box-shadow:none;padding:2px 4px;font-size:36px;line-height:1.2}
.ym-big .ym-time{color:#716788}
.ym-buzz-text .ym-bub{background:#ffe9e6;color:#c40000;font-weight:800}
.ym-buzz-text .ym-time{color:#8c4a44;font-weight:400}
.ym-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.ym-msg.ym-system{display:block;align-self:center;max-width:94%;margin-bottom:10px;padding:9px 13px;border-radius:12px;background:#ece3f8;color:#4b3a70;font-size:12.5px;text-align:center;overflow-wrap:anywhere}
.ym-system a{color:#4a0fa3;font-weight:600}
.ym-toolbar{padding:8px 10px 0;display:flex;align-items:center;gap:4px;font-size:12px;color:#6a6080;border-top:1px solid #ebe4f4}
#ym-note{flex:1;min-width:0;text-align:right;line-height:1.3;padding-right:6px}
#ym-chatbox .ym-toolbar button{display:flex;align-items:center;justify-content:center;gap:5px;min-width:36px;height:34px;padding:0 8px;border:0;border-radius:10px;background:none;color:#5b2aa8;font-size:12px;font-weight:700;white-space:nowrap;flex:none;cursor:pointer}
#ym-chatbox .ym-toolbar button:hover,#ym-chatbox .ym-toolbar button[aria-expanded=true]{background:#f0e9fa}
#ym-chatbox #ym-buzz-btn{color:#c40000}
.ym-input-area{display:flex;align-items:center;padding:6px 10px 11px;gap:8px;margin:0}
#ym-chatbox #ym-send-btn{width:44px;height:44px;flex:none;padding:0;display:grid;place-items:center;background:linear-gradient(135deg,#8b3ddb,#4a0fa3);color:#fff;border:0;border-radius:50%;cursor:pointer}
#ym-chatbox button:disabled{opacity:.5;cursor:default}
@media(prefers-reduced-motion:reduce){#ym-chatbox,#ym-chatbox.ym-buzzing{animation:none}#ym-toggle-btn{transition:none}}`;

const svg=(d,n=20)=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
const SHORT=C.adminName.split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase();
const HTML=`
<button id="ym-toggle-btn" type="button" aria-controls="ym-chatbox"><span class="ym-ic">${svg('<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01"/>',22)}<span class="ym-status-dot"></span><span id="ym-badge" hidden></span></span><span>Chat nhanh</span></button>
<div id="ym-chatbox" role="dialog" aria-label="Chat hỗ trợ" hidden>
 <div class="ym-header"><span class="ym-av" aria-hidden="true">${SHORT}<span class="ym-status-dot"></span></span><div class="ym-who"><b>${C.adminName}</b><span id="ym-user-label"></span></div>
  <button type="button" id="ym-edit-info-btn" title="Đổi thông tin của bạn" aria-label="Đổi thông tin của bạn" hidden>${svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',19)}</button>
  <button type="button" id="ym-min-btn" title="Thu nhỏ" aria-label="Thu nhỏ khung chat">${svg('<path d="m6 9 6 6 6-6"/>',21)}</button></div>
 <form id="ym-prechat" novalidate>
  <div class="ym-intro">Xin chào! 👋 Vui lòng nhập <strong>tên, số điện thoại và email</strong> để bắt đầu trò chuyện.</div>
  <div class="ym-field"><label for="ym-name">Tên của bạn *</label><input id="ym-name" type="text" maxlength="60" autocomplete="name" placeholder="Ví dụ: Nguyễn Văn A"></div>
  <div class="ym-field"><label for="ym-phone">Số điện thoại *</label><input id="ym-phone" type="tel" maxlength="20" autocomplete="tel" placeholder="Ví dụ: 0912345678"></div>
  <div class="ym-field"><label for="ym-email">Địa chỉ email *</label><input id="ym-email" type="email" maxlength="120" autocomplete="email" placeholder="Ví dụ: email@gmail.com"></div>
  <div class="ym-error" id="ym-error" role="alert"></div>
  <button id="ym-start-btn" type="submit">Bắt đầu trò chuyện</button>
  <p class="ym-priv">Thông tin chỉ dùng để trả lời bạn. Đừng gửi mật khẩu, thông tin người bệnh hoặc ảnh chụp có tên người bệnh qua khung chat.</p>
 </form>
 <div id="ym-chat-panel" hidden>
  <div id="ym-messages" role="log" aria-live="polite" tabindex="0"></div>
  <div class="ym-toolbar"><button type="button" id="ym-emo-btn" title="Biểu tượng cảm xúc" aria-label="Biểu tượng cảm xúc">${svg('<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2.5 4 2.5 4-2.5 4-2.5M9 9.5h.01M15 9.5h.01"/>')}</button><button type="button" id="ym-file-btn" title="Gửi ảnh hoặc tệp, tối đa 2 MB" aria-label="Gửi ảnh hoặc tệp">${svg('<path d="m21 11-9 9a6 6 0 0 1-8.5-8.5l9-9a4 4 0 0 1 5.7 5.700l-9 9a2 2 0 0 1-2.9-2.900l8.3-8.2"/>')}</button><input type="file" id="ym-file" multiple hidden><button type="button" id="ym-buzz-btn" title="Rung chuông gọi">${svg('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',17)}BUZZ!!</button><span id="ym-note">Nhấn Enter để gửi</span></div>
  <form class="ym-input-area" id="ym-form"><input id="ym-input" type="text" maxlength="${MAX}" placeholder="Nhập tin nhắn..." aria-label="Nội dung tin nhắn" autocomplete="off"><button type="submit" id="ym-send-btn" title="Gửi" aria-label="Gửi">${svg('<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>',22)}</button></form>
 </div>
</div>`;

const $=id=>document.getElementById(id);
let dbUrl='',db=null,ses=null,ref=null,live=false,online=false,connected=false,unread=0,lastBuzz=0,lastSend=0,noteT=0,sending=false,emo=null,offs=[];

function load(){try{const s=JSON.parse(localStorage.getItem(KEY));return s&&/^[0-9a-f]{32}$/.test(s.id)&&s.name?s:null}catch(e){return null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ses))}catch(e){}}
function newId(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')}
const wait=(p,ms)=>{let t;return Promise.race([p,new Promise((_,no)=>{t=setTimeout(()=>no(new Error('timeout')),ms)})]).finally(()=>clearTimeout(t))};
const now=()=>firebase.database.ServerValue.TIMESTAMP;

let connecting=null;
function connect(){
 return connecting||(connecting=(async()=>{
  if(!window.firebase?.database)await wait(CHAT_LOAD_SDK(['app','database']),20000);
  db=firebase.initializeApp({...C.firebase,databaseURL:dbUrl},'khach').database();
  db.ref('.info/connected').on('value',s=>{connected=s.val()===true;status()});
  db.ref('public/online').on('value',s=>{online=s.val()===true;status()});
 })().catch(e=>{connecting=null;throw e}));
}
function status(){
 $('ym-chatbox').classList.toggle('ym-on',online&&connected);$('ym-toggle-btn').classList.toggle('ym-on',online);
 $('ym-user-label').textContent=!connected?'Đang kết nối...':online?'Đang trực tuyến':'Đang vắng mặt, sẽ trả lời sau';
}
function note(t){$('ym-note').textContent=t;clearTimeout(noteT);noteT=setTimeout(()=>{$('ym-note').textContent='Nhấn Enter để gửi'},5000)}
function beep(){try{const a=beep.c||(beep.c=new AudioContext()),o=a.createOscillator(),g=a.createGain();o.frequency.value=740;g.gain.setValueAtTime(.12,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.35);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.35)}catch(e){}}
function shake(){const b=$('ym-chatbox');b.classList.remove('ym-buzzing');void b.offsetWidth;b.classList.add('ym-buzzing')}
const isOpen=()=>!$('ym-chatbox').hidden;
function badge(){$('ym-badge').hidden=!unread;$('ym-badge').textContent=unread>9?'9+':unread}

function draw(s){
 const m=s.val();if(!m)return;
 const mine=m.from!=='admin',buzz=m.kind==='buzz';
 const el=$('ym-m-'+s.key)||document.createElement('div');
 const pic=m.kind==='img'&&m.file,text=buzz?'BUZZ!!':m.text;
 el.id='ym-m-'+s.key;el.className='ym-msg '+(mine?'ym-user':'ym-admin')+(buzz?' ym-buzz-text':pic?' ym-pic':!m.file&&CHAT_EMOJI.big(text)?' ym-big':'');
 const mk=(tag,cls,t)=>{const x=document.createElement(tag);x.className=cls;x.textContent=t;return x};
 const bub=mk('div','ym-bub',''),av=mk('span','ym-av',SHORT);av.setAttribute('aria-hidden','true');
 bub.append(mk('span','ym-sr',(mine?'Bạn':C.adminName)+': '),m.file?CHAT_FILE.node(db,ses.id,m):text,
  mk('span','ym-time',new Date(m.t).toLocaleString('vi-VN',Date.now()-m.t<72e6?{hour:'2-digit',minute:'2-digit'}:{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})));
 el.replaceChildren(...(mine?[bub]:[av,bub]));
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
  if(ready){beep();if(m.kind==='buzz'&&isOpen())shake()}
  if(m.t>(ses.seen||0)){if(isOpen()&&!document.hidden)seen(m.t);else{unread++;badge()}}};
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

function showForm(){
 if(ses)for(const k of['name','phone','email'])$('ym-'+k).value=ses[k]||'';
 $('ym-start-btn').textContent=ses?'Lưu và tiếp tục chat':'Bắt đầu trò chuyện';
 $('ym-prechat').hidden=false;$('ym-chat-panel').hidden=true;$('ym-edit-info-btn').hidden=true;$('ym-name').focus();
}
function showChat(){
 $('ym-prechat').hidden=true;$('ym-chat-panel').hidden=false;$('ym-edit-info-btn').hidden=false;listen();status();
 const b=$('ym-messages');b.scrollTop=b.scrollHeight;$('ym-input').focus();
}
async function start(e){
 e.preventDefault();
 const v=k=>$('ym-'+k).value.trim(),err=t=>{$('ym-error').textContent=t},name=v('name'),phone=v('phone'),email=v('email');
 if(!name){err('Bạn chưa nhập tên.');$('ym-name').focus();return}
 if(!/^(\+?84|0)\d{9,10}$/.test(phone.replace(/[\s.()-]/g,''))){err('Số điện thoại chưa đúng, ví dụ 0912345678.');$('ym-phone').focus();return}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){err('Email chưa đúng, ví dụ email@gmail.com.');$('ym-email').focus();return}
 err('');const btn=$('ym-start-btn'),lbl=btn.textContent,old=ses;btn.disabled=true;btn.textContent='Đang kết nối...';
 try{
  await connect();
  ses={...(old||{id:newId()}),name,phone:phone.replace(/[\s.()-]/g,''),email};
  await wait(db.ref('chats/'+ses.id+'/info').set(info()),15000);
  save();btn.textContent=lbl;showChat();
 }catch(x){ses=old;btn.textContent=lbl;err('Chưa kết nối được. Kiểm tra mạng rồi bấm lại nhé.')}
 btn.disabled=false;
}
async function open(){
 $('ym-chatbox').hidden=false;$('ym-toggle-btn').hidden=true;
 if(!ses){showForm();connect().catch(()=>{});return}
 $('ym-prechat').hidden=true;$('ym-chat-panel').hidden=false;status();
 try{await connect();unread=0;badge();seen();showChat()}catch(e){$('ym-user-label').textContent='Chưa kết nối được, hãy mở lại khung chat'}
}
function close(){$('ym-chatbox').hidden=true;$('ym-toggle-btn').hidden=false;$('ym-toggle-btn').focus()}

async function init(){
 if(!window.CHAT_FILE||!window.CHAT_EMOJI)return;dbUrl=await CHAT_FIND_DB();if(!dbUrl)return;
 const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
 const w=document.createElement('div');w.innerHTML=HTML;document.body.append(...w.children);
 ses=load();
 $('ym-toggle-btn').addEventListener('click',open);$('ym-min-btn').addEventListener('click',close);
 $('ym-chatbox').addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing)close()});
 $('ym-prechat').addEventListener('submit',start);$('ym-form').addEventListener('submit',send);
 /* Bộ gõ tiếng Việt: Enter lúc đang ghép dấu không được gửi tin */
 $('ym-input').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.isComposing)e.preventDefault()});
 emo=CHAT_EMOJI.attach($('ym-emo-btn'),$('ym-input'),$('ym-form'),$('ym-messages'));
 $('ym-file').accept=CHAT_FILE.ACCEPT;$('ym-file-btn').addEventListener('click',()=>$('ym-file').click());
 $('ym-file').addEventListener('change',e=>{const f=[...e.target.files];e.target.value='';attach(f)});
 $('ym-input').addEventListener('paste',e=>{const f=CHAT_FILE.pasted(e);if(f.length){e.preventDefault();attach(f)}});
 $('ym-buzz-btn').addEventListener('click',buzz);$('ym-edit-info-btn').addEventListener('click',showForm);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&isOpen()&&live){unread=0;badge();seen()}});
 /* Khách cũ: nghe tin trả lời ngay cả khi khung chat đang thu nhỏ */
 if(ses)connect().then(listen).catch(()=>{});
}
if(document.readyState==='complete')init();else addEventListener('load',init);
})();
