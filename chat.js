/* KHUNG CHAT HỖ TRỢ KIỂU YAHOO! (PHÍA KHÁCH)
   Nút chat chỉ hiện khi cơ sở dữ liệu Firebase đã hoạt động, nên khách không bao giờ gặp khung chat hỏng.
   Mỗi khách có một mã phiên ngẫu nhiên 32 ký tự lưu trên máy; ai không có mã thì không đọc được cuộc chat. */
(()=>{
const C=window.CHAT_CONFIG,KEY='ym_session_v2',MAX=1000,BUZZ_WAIT=8000,SEND_WAIT=700;

const CSS=`
#ym-toggle-btn{position:fixed;right:20px;bottom:20px;z-index:40;min-height:46px;background:linear-gradient(180deg,#7b2cbf,#400090);color:#fff;border:2px solid #ffd400;border-radius:28px;padding:10px 18px;font:bold 14px/1.2 Tahoma,Arial,sans-serif;cursor:pointer;box-shadow:0 4px 12px #0000004d;display:flex;align-items:center;gap:8px}
#ym-badge{background:#d60000;color:#fff;border-radius:99px;min-width:20px;padding:2px 6px;font-size:12px;text-align:center}
#ym-chatbox{position:fixed;right:20px;bottom:20px;width:330px;max-width:calc(100vw - 24px);z-index:41;font:13px/1.4 Tahoma,Arial,sans-serif;color:#222;background:#f4f1f8;border:2px solid #400090;border-radius:8px 8px 4px 4px;box-shadow:0 8px 24px #00000059;display:flex;flex-direction:column;overflow:hidden;max-height:calc(100dvh - 32px)}
#ym-toggle-btn[hidden],#ym-file[hidden],#ym-badge[hidden],#ym-chatbox[hidden],#ym-prechat[hidden],#ym-chat-panel[hidden]{display:none}
@media(max-width:420px){#ym-chatbox{right:12px;bottom:12px}#ym-toggle-btn{right:12px;bottom:12px}}
@keyframes ym-buzz{0%,100%{transform:none}20%{transform:translate(-6px,4px)}40%{transform:translate(6px,-4px)}60%{transform:translate(-5px,-3px)}80%{transform:translate(5px,3px)}}
#ym-chatbox.ym-buzzing{animation:ym-buzz .45s ease-in-out 2}
#ym-chatbox button{min-height:0;box-shadow:none;transform:none;font-family:inherit}
#ym-chatbox button:focus-visible,#ym-chatbox input:focus-visible,#ym-toggle-btn:focus-visible{outline:3px solid #ffd400;outline-offset:1px}
.ym-header{background:linear-gradient(180deg,#7b2cbf,#400090);color:#fff;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #ffd400}
.ym-header-title{font-weight:bold;display:flex;align-items:center;gap:7px}
.ym-status-dot{width:10px;height:10px;flex:none;background:#b9b3c4;border:1px solid #fff;border-radius:50%;display:inline-block}
.ym-on .ym-status-dot{background:#3ddc55}
#ym-chatbox .ym-header button{background:#ffffff2e;color:#fff;border:1px solid #ffffff73;border-radius:3px;width:32px;height:28px;padding:0;font-size:15px;font-weight:bold;cursor:pointer}
#ym-prechat{padding:14px;background:#fff;overflow-y:auto;margin:0}
.ym-intro{background:#fff9db;border:1px solid #f0d55c;color:#400090;padding:8px 10px;border-radius:4px;font-size:12.5px;margin-bottom:12px}
.ym-field{margin-bottom:10px}
.ym-field label{display:block;font-weight:bold;color:#333;margin-bottom:4px;font-size:12.5px}
.ym-field input,#ym-input{width:100%;box-sizing:border-box;padding:8px 9px;border:1px solid #9d7dc4;border-radius:3px;font:16px/1.3 Tahoma,Arial,sans-serif;background:#fff;color:#222}
.ym-error{color:#c62828;font-size:12.5px;min-height:17px;margin-bottom:4px}
#ym-start-btn{width:100%;padding:11px;background:linear-gradient(180deg,#ffe047,#f5b800);color:#400090;border:1px solid #b88600;border-radius:4px;font-size:14px;font-weight:bold;cursor:pointer}
.ym-priv{font-size:11.5px;color:#666;margin:10px 0 0}
#ym-chat-panel{display:flex;flex-direction:column;height:400px;min-height:0;flex:0 1 auto}
.ym-user-bar{background:#ece4f5;border-bottom:1px solid #c9b5e0;padding:5px 10px;font-size:12px;color:#400090;display:flex;justify-content:space-between;align-items:center;gap:8px}
#ym-chatbox .ym-user-bar button{background:none;border:0;padding:4px 0;color:#555;text-decoration:underline;cursor:pointer;font-size:12px;font-weight:normal;flex:none}
#ym-messages{flex:1;min-height:80px;padding:10px;background:#fff;overflow-y:auto;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}
.ym-msg{overflow-wrap:anywhere;white-space:pre-wrap;font-size:13.5px}
.ym-msg b{color:#5c5c5c}.ym-msg.ym-admin b{color:#400090}
.ym-msg.ym-buzz-text{color:#d60000;font-weight:bold}
.ym-msg.ym-system{color:#666;font-style:italic;font-size:12px;text-align:center}
.ym-msg.ym-system a{color:#400090}
.ym-time{color:#767676;font-size:11px;margin-left:5px;font-weight:normal}
.ym-toolbar{background:#f0eaf7;border-top:1px solid #d2c1e6;padding:5px 8px;display:flex;align-items:center;gap:8px;font-size:12px;color:#555}
#ym-chatbox .ym-toolbar button{background:#fff;border:1px solid #b59cd4;border-radius:3px;padding:5px 9px;font-size:12px;font-weight:bold;color:#d60000;cursor:pointer}
.ym-input-area{display:flex;padding:7px;gap:6px;background:#e9e0f2;border-top:1px solid #d2c1e6;margin:0}
#ym-send-btn{background:linear-gradient(180deg,#7b2cbf,#400090);color:#fff;border:1px solid #2a0060;border-radius:3px;padding:0 15px;font-weight:bold;cursor:pointer}
#ym-chatbox .ym-toolbar button{white-space:nowrap;flex:none}
#ym-chatbox #ym-file-btn{color:#400090}
#ym-chatbox button:disabled{opacity:.55;cursor:default}
@media(prefers-reduced-motion:reduce){#ym-chatbox.ym-buzzing{animation:none}}`;

const HTML=`
<button id="ym-toggle-btn" type="button" aria-controls="ym-chatbox"><span class="ym-status-dot"></span><span>Chat nhanh</span><span id="ym-badge" hidden></span></button>
<div id="ym-chatbox" role="dialog" aria-label="Chat hỗ trợ" hidden>
 <div class="ym-header"><div class="ym-header-title"><span class="ym-status-dot"></span><span>Chat hỗ trợ</span></div><button type="button" id="ym-min-btn" title="Thu nhỏ" aria-label="Thu nhỏ khung chat">_</button></div>
 <form id="ym-prechat" novalidate>
  <div class="ym-intro">Vui lòng nhập <strong>tên, số điện thoại và email</strong> để bắt đầu trò chuyện trực tiếp.</div>
  <div class="ym-field"><label for="ym-name">Tên của bạn *</label><input id="ym-name" type="text" maxlength="60" autocomplete="name" placeholder="Ví dụ: Nguyễn Văn A"></div>
  <div class="ym-field"><label for="ym-phone">Số điện thoại *</label><input id="ym-phone" type="tel" maxlength="20" autocomplete="tel" placeholder="Ví dụ: 0912345678"></div>
  <div class="ym-field"><label for="ym-email">Địa chỉ email *</label><input id="ym-email" type="email" maxlength="120" autocomplete="email" placeholder="Ví dụ: email@gmail.com"></div>
  <div class="ym-error" id="ym-error" role="alert"></div>
  <button id="ym-start-btn" type="submit">Bắt đầu trò chuyện</button>
  <p class="ym-priv">Thông tin chỉ dùng để trả lời bạn. Đừng gửi mật khẩu, thông tin người bệnh hoặc ảnh chụp có tên người bệnh qua khung chat.</p>
 </form>
 <div id="ym-chat-panel" hidden>
  <div class="ym-user-bar"><span id="ym-user-label"></span><button type="button" id="ym-edit-info-btn">Đổi thông tin</button></div>
  <div id="ym-messages" role="log" aria-live="polite" tabindex="0"></div>
  <div class="ym-toolbar"><button type="button" id="ym-file-btn" title="Gửi ảnh hoặc tệp, tối đa 2 MB">📎 Ảnh/Tệp</button><input type="file" id="ym-file" multiple hidden><button type="button" id="ym-buzz-btn">BUZZ!!</button><span id="ym-note">Nhấn Enter để gửi</span></div>
  <form class="ym-input-area" id="ym-form"><input id="ym-input" type="text" maxlength="${MAX}" placeholder="Nhập tin nhắn..." aria-label="Nội dung tin nhắn" autocomplete="off"><button type="submit" id="ym-send-btn">Gửi</button></form>
 </div>
</div>`;

const $=id=>document.getElementById(id);
let dbUrl='',db=null,ses=null,ref=null,live=false,online=false,connected=false,unread=0,lastBuzz=0,lastSend=0,noteT=0,sending=false,offs=[];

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
 $('ym-user-label').textContent=!connected?'Đang kết nối...':online?C.adminName+' đang trực tuyến':C.adminName+' đang vắng mặt';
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
 el.id='ym-m-'+s.key;el.className='ym-msg '+(mine?'ym-user':'ym-admin')+(buzz?' ym-buzz-text':'');
 const b=document.createElement('b');b.textContent=(mine?'Bạn':C.adminName)+': ';
 const t=document.createElement('span');t.className='ym-time';t.textContent=new Date(m.t).toLocaleString('vi-VN',Date.now()-m.t<72e6?{hour:'2-digit',minute:'2-digit'}:{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
 el.replaceChildren(b,buzz?'BUZZ!!':m.file?CHAT_FILE.node(db,ses.id,m):m.text,t);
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
  return ref.update({['messages/'+k]:{from:'khach',kind,text,t:now(),...more},last:{from:'khach',text:p?CHAT_FILE.last(p):text.slice(0,80),t:now()}});
 };
 try{await go()}
 catch(e){ /* cuộc chat đã bị chủ trang xoá: tạo lại thông tin rồi gửi lại một lần */
  await ref.child('info').set(info());await go();
 }
}
async function send(e){
 e.preventDefault();
 const i=$('ym-input'),text=i.value.trim();
 if(!text||!ref)return;
 if(Date.now()-lastSend<SEND_WAIT){note('Bạn gửi hơi nhanh, chờ một chút nhé');return}
 lastSend=Date.now();i.value='';i.focus();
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
 $('ym-prechat').hidden=false;$('ym-chat-panel').hidden=true;$('ym-name').focus();
}
function showChat(){
 $('ym-prechat').hidden=true;$('ym-chat-panel').hidden=false;listen();status();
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
 if(!window.CHAT_FILE)return;dbUrl=await CHAT_FIND_DB();if(!dbUrl)return;
 const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
 const w=document.createElement('div');w.innerHTML=HTML;document.body.append(...w.children);
 ses=load();
 $('ym-toggle-btn').addEventListener('click',open);$('ym-min-btn').addEventListener('click',close);
 $('ym-chatbox').addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.isComposing)close()});
 $('ym-prechat').addEventListener('submit',start);$('ym-form').addEventListener('submit',send);
 /* Bộ gõ tiếng Việt: Enter lúc đang ghép dấu không được gửi tin */
 $('ym-input').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.isComposing)e.preventDefault()});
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
