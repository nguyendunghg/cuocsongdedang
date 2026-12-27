/* PHÒNG CHAT CHUNG (dùng chung cho chat.js và quan-tri-chat.html)
   Ai mở trang cũng đọc được toàn bộ phòng. Muốn nhắn thì chọn một tên hiển thị; máy khách đăng nhập ẩn danh Firebase
   để có mã riêng, nhờ đó quy tắc chống gửi dồn dập và chủ trang chặn được từng người.
   Dữ liệu nằm ở nhánh room, tách hẳn các cuộc chat riêng trong nhánh chats (chỉ chủ trang và chính khách đọc được). */
window.CHAT_ROOM=(()=>{
const NAME=30,TEXT=500,PAGE=50,GAP=2000,KEY='ym_room_v1';
const clean=(s,n)=>Array.from(String(s||'').replace(/[\u0000-\u001f\u007f\u200b\u200e\u200f\u2028-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim()).slice(0,n).join('').slice(0,n).replace(/[\ud800-\udbff]$/,'').trim();
/* Cùng điều kiện với quy tắc trên Firebase: không đường link, không dãy từ 9 chữ số (số điện thoại, CCCD, mã thẻ) */
const bad=t=>/https?:|www[.]/i.test(t)?'Phòng chung không gửi được đường link.':/[0-9]([ .-]?[0-9]){8}/.test(t)?'Ai cũng xem được phòng này, nên không gửi số điện thoại, CCCD hay mã thẻ.':'';
const hue=uid=>{let h=0;for(const c of String(uid))h=(h*31+c.charCodeAt(0))>>>0;return ['#1b1b8f','#8a1d5c','#0b6b4f','#8a4b00','#5a2ca0','#00607a','#a02020','#3f6000'][h%8]};
const when=t=>new Date(t).toLocaleString('vi-VN',Date.now()-t<72e6?{hour:'2-digit',minute:'2-digit'}:{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});

/* Tin mới nhất của phòng; null = phòng chưa được bật trên Firebase */
async function probe(base){
 const x=new URL(base);x.pathname='/room/messages.json';x.searchParams.set('orderBy','"$key"');x.searchParams.set('limitToLast','1');
 try{const r=await fetch(x,{cache:'no-store'});if(!r.ok)return null;const v=Object.values(await r.json()||{})[0];return {t:v?.t||0}}catch(e){return null}
}

const CSS=`
.ym-more{display:block;margin:0 auto 9px;padding:6px 14px;border:1px solid #b79bd0;border-radius:5px;background:#f4ecfb;color:#4a1a94;font-size:13px;cursor:pointer}
.ym-boss{background:#74296f;color:#fff;border-radius:4px;padding:0 5px;font-size:11px;font-weight:700;margin-right:4px}
#ym-chatbox .ym-del{background:none;border:0;color:#6d6d6d;font-size:12px;text-decoration:underline;padding:4px 6px;cursor:pointer}
.ym-join{padding:8px;background:#fff;border:1px solid #4b1548;flex:none;margin:0}
.ym-join p{margin:0 0 7px;font-size:13px;color:#444;line-height:1.35}
.ym-join div{display:flex;gap:6px}
.ym-join input{flex:1;min-width:0;padding:8px 9px;border:1px solid #9a9a94;border-radius:3px;background:#fff;color:#222;font:16px/1.3 Tahoma,Verdana,"Be Vietnam Pro",sans-serif}
#ym-chatbox .ym-join button{height:44px;padding:0 14px;background:linear-gradient(180deg,#a4659f,#74296f);color:#fff;border:1px solid #4b1548;border-radius:3px;font-size:14px;cursor:pointer;flex:none}
#ym-rnote{flex:1;min-width:0;text-align:right;line-height:1.3;padding-right:4px}
#ym-rnote.ym-warn{color:#ffe97a;font-weight:700}`;
const icon=d=>'<svg class="ym-i" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';
const HTML=(zalo)=>`<div id="ym-room" hidden>
 <div class="ym-top"><button type="button" id="ym-rname" title="Đổi tên hiển thị">${icon('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>')}Đổi tên</button><button type="button" id="ym-rpriv" title="Nhắn riêng, chỉ chủ trang đọc được">${icon('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>')}Nhắn riêng</button><a href="${zalo}" target="_blank" rel="noopener">${icon('<path d="M4 4h16v12H11l-5 4v-4H4z"/>')}Zalo</a></div>
 <div class="ym-stat"><span class="ym-status-dot"></span><span id="ym-rstat">Đang kết nối...</span></div>
 <div class="ym-mid"><div id="ym-rlog" role="log" aria-live="polite" tabindex="0"></div></div>
 <div class="ym-toolbar"><button type="button" id="ym-remo" title="Biểu tượng cảm xúc" aria-label="Biểu tượng cảm xúc"><svg class="ym-i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.500 2.500 4 2.500 4-2.500 4-2.500M9 9.500h.01M15 9.500h.01"/></svg></button><span id="ym-rnote" role="status"></span></div>
 <form class="ym-join" id="ym-rjoin" novalidate><p>Ai mở trang cũng đọc được tin nhắn ở đây. Đừng gửi số điện thoại, mật khẩu hay thông tin người bệnh.</p><div><input id="ym-rnm" type="text" maxlength="${NAME}" placeholder="Tên hiển thị của bạn" aria-label="Tên hiển thị của bạn" autocomplete="nickname" enterkeyhint="go"><button type="submit">Vào chat</button></div></form>
 <form class="ym-input-area" id="ym-rform" hidden><input id="ym-rin" type="text" maxlength="${TEXT}" placeholder="Nhắn cho mọi người..." aria-label="Tin nhắn gửi cả phòng" autocomplete="off" enterkeyhint="send"><button type="submit" id="ym-rsend" class="ym-send">Gửi</button></form>
</div>`;

/* Phòng chat phía khách. o: {db, app, visible, alert, focus, seenAt} */
function guest(o){
 const $=id=>document.getElementById(id),log=$('ym-rlog'),ref=o.db.ref('room/messages'),app=o.app;
 let me={name:'',seen:0},uid='',open=true,oldest='',busy=false,ready=false,noteT=0,lastSend=0,sending=false;
 try{Object.assign(me,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(me))}catch(e){}};
 const note=(t,warn)=>{const n=$('ym-rnote');n.textContent=t;n.classList.toggle('ym-warn',!!warn);clearTimeout(noteT);noteT=setTimeout(()=>{n.textContent='';n.classList.remove('ym-warn')},7000)};
 const mk=(tag,cls,t)=>{const x=document.createElement(tag);x.className=cls;x.textContent=t;return x};
 const emo=CHAT_EMOJI.attach($('ym-remo'),$('ym-rin'),$('ym-rform'),log);

 const more=mk('button','ym-more','Xem tin cũ hơn');more.type='button';more.hidden=true;
 const empty=mk('div','ym-msg ym-system','Phòng chưa có tin nào. Bạn mở lời trước nhé!');empty.hidden=true;
 log.replaceChildren(more,empty);

 function draw(k,m){
  if(!m||$('ym-r'+k))return;
  const mine=m.uid===uid,el=document.createElement('div'),nm=mk('span','ym-nm',m.name+': ');
  el.id='ym-r'+k;el.dataset.k=k;el.className='ym-msg'+(CHAT_EMOJI.big(m.text)?' ym-big':'');nm.style.color=hue(m.uid);
  if(m.boss===true)el.append(mk('span','ym-boss','Chủ trang'));
  el.append(nm,mk('span','ym-tx',m.text),mk('span','ym-time',when(m.t)));
  if(mine){const d=mk('button','ym-del','Xoá');d.type='button';d.title='Xoá tin này của bạn';el.append(d)}
  const end=log.scrollHeight-log.scrollTop-log.clientHeight<90;
  let next=null;for(let x=log.lastElementChild;x&&x.dataset.k&&x.dataset.k>k;x=x.previousElementSibling)next=x;
  log.insertBefore(el,next);empty.hidden=true;
  if(end||mine&&!next)log.scrollTop=log.scrollHeight;
 }
 const blank=()=>{empty.hidden=!!log.querySelector('[data-k]')};
 const q=ref.orderByKey().limitToLast(PAGE);
 q.on('child_added',s=>{
  const m=s.val();draw(s.key,m);if(!ready)return;
  if(m.uid!==uid){if(o.visible())seen(m.t);else if(m.t>me.seen)o.alert()}
 },()=>{$('ym-rstat').textContent='Chưa vào được phòng, hãy tải lại trang'});
 /* child_removed cũng xảy ra khi tin cũ trôi khỏi 50 tin mới nhất, nên hỏi lại xem tin đã bị xoá thật chưa */
 q.on('child_removed',s=>ref.child(s.key).once('value').then(x=>{if(!x.exists()){$('ym-r'+s.key)?.remove();blank()}},()=>{}));
 q.once('value').then(s=>{
  let n=0,t=0;s.forEach(x=>{n++;oldest=oldest||x.key;t=Math.max(t,x.val().t)});
  ready=true;more.hidden=n<PAGE;blank();log.scrollTop=log.scrollHeight;if(o.visible())seen(t);
 },()=>{});
 more.addEventListener('click',async()=>{
  if(busy)return;busy=true;more.textContent='Đang tải...';
  try{
   const s=await ref.orderByKey().endBefore(oldest).limitToLast(PAGE).once('value'),h=log.scrollHeight,y=log.scrollTop;let n=0,first='';
   s.forEach(x=>{n++;first=first||x.key;draw(x.key,x.val())});
   if(first)oldest=first;more.hidden=n<PAGE;log.scrollTop=y+log.scrollHeight-h;
  }catch(e){note('Chưa tải được tin cũ, hãy bấm lại',true)}
  more.textContent='Xem tin cũ hơn';busy=false;
 });
 log.addEventListener('click',e=>{const d=e.target.closest('.ym-del');if(!d)return;
  if(d.dataset.sure){d.disabled=true;ref.child(d.parentNode.dataset.k).remove().catch(()=>{d.disabled=false;note('Chưa xoá được, hãy thử lại',true)});return}
  d.dataset.sure=1;d.textContent='Bấm lần nữa để xoá';setTimeout(()=>{delete d.dataset.sure;d.textContent='Xoá'},4000)});

 function seen(t){if(t>me.seen){me.seen=t;save()}}
 function mode(edit){
  const join=edit||!me.name;$('ym-rjoin').hidden=!join||!open;$('ym-rform').hidden=join||!open;$('ym-rname').hidden=!me.name||!open;$('ym-remo').hidden=join||!open;
  if(join){emo.hide();$('ym-rnm').value=me.name}
 }
 app.auth().onAuthStateChanged(u=>{const old=uid;uid=u?.uid||'';if(uid!==old)for(const el of [...log.querySelectorAll('[data-k]')])ref.child(el.dataset.k).once('value').then(s=>{if(s.exists()&&s.val().uid===uid&&!el.querySelector('.ym-del')){el.remove();draw(s.key,s.val())}},()=>{})});
 o.db.ref('room/open').on('value',s=>{open=s.val()!==false;mode(false);if(!open)note('Chủ trang đang tạm đóng phòng',true)},()=>{});
 mode(false);

 $('ym-rname').addEventListener('click',()=>{mode($('ym-rjoin').hidden);if(!$('ym-rjoin').hidden)$('ym-rnm').focus()});
 $('ym-rjoin').addEventListener('submit',async e=>{
  e.preventDefault();const n=clean($('ym-rnm').value,NAME),b=e.target.querySelector('button');
  if(!n)return note('Bạn chưa nhập tên hiển thị',true);
  if(bad(n))return note(bad(n),true);
  b.disabled=true;
  try{if(!app.auth().currentUser)await app.auth().signInAnonymously();me.name=n;save();mode(false);o.focus($('ym-rin'))}
  catch(x){note('Chưa vào được phòng. Kiểm tra mạng rồi bấm lại nhé.',true)}
  b.disabled=false;
 });
 $('ym-rform').addEventListener('submit',async e=>{
  e.preventDefault();const i=$('ym-rin'),text=clean(CHAT_EMOJI.convert(i.value.trim()),TEXT);
  if(!text||sending)return;
  if(bad(text))return note(bad(text),true);
  if(Date.now()-lastSend<GAP)return note('Bạn gửi hơi nhanh, chờ 2 giây nhé',true);
  sending=true;i.value='';emo.hide();
  try{
   if(!app.auth().currentUser)await app.auth().signInAnonymously();
   const id=app.auth().currentUser.uid,k=ref.push().key,t=firebase.database.ServerValue.TIMESTAMP;
   await o.db.ref('room').update({['messages/'+k]:{uid:id,name:me.name,text,t},['users/'+id]:{t,m:k}});
   lastSend=Date.now();log.scrollTop=log.scrollHeight;
  }catch(x){
   if(!i.value)i.value=text;
   const id=app.auth().currentUser?.uid,ban=id&&await o.db.ref('room/bans/'+id).once('value').then(s=>s.exists(),()=>false);
   note(ban?'Chủ trang đã chặn bạn gửi tin trong phòng này':'Chưa gửi được, chờ vài giây rồi bấm Gửi lại',true);
  }
  sending=false;
 });
 return {status(on,conn){$('ym-rstat').textContent=!conn?'Đang kết nối...':'Ai cũng xem được · Chủ trang '+(on?'đang trực tuyến':'đang vắng mặt')},
  shown(){log.scrollTop=log.scrollHeight;const l=log.lastElementChild;if(l?.dataset.k)seen(Date.now())}};
}
const seenAt=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}').seen||0}catch(e){return 0}};
return {probe,guest,clean,bad,hue,when,seenAt,CSS,HTML,TEXT};
})();
