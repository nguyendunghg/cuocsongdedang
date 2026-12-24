/* BẢNG BIỂU TƯỢNG CẢM XÚC (dùng chung cho chat.js và quan-tri-chat.html)
   Gõ kiểu Yahoo! như :) :D =)) :x cũng tự đổi thành biểu tượng khi gửi. */
window.CHAT_EMOJI=(()=>{
const LIST='😀 😄 😁 😂 🤣 😊 😉 😍 😘 🥰 😋 😜 😎 🤔 😐 😴 😮 😅 😢 😭 😡 😱 🥳 🤗 👍 👎 👌 🙏 👏 💪 🤝 👋 ❤️ 💜 💯 🔥 ⭐ 🎉 🎁 🌹 ☕ ✅ ❌ ❓ ❗ 💊 🏥 💻'.split(' ');
const NAMES={'👍':'Đồng ý','👎':'Không đồng ý','🙏':'Cảm ơn','❤️':'Trái tim','😀':'Cười','😢':'Buồn','✅':'Xong','❌':'Sai','👋':'Chào','😂':'Cười ra nước mắt','🎉':'Chúc mừng'};
const YAHOO={':)':'😊',':-)':'😊',':(':'😢',':-(':'😢',':((':'😭',':D':'😄',':-D':'😄',';)':'😉',';-)':'😉',':P':'😜',':p':'😜',':x':'😍',':X':'😍',':*':'😘','=))':'🤣',':))':'😂',':O':'😮',':-/':'🤔','B-)':'😎','X(':'😡','<3':'❤️'};
const st=document.createElement('style');
st.textContent=`
.ce-panel{display:grid;grid-template-columns:repeat(auto-fill,minmax(38px,1fr));gap:2px;max-height:172px;overflow-y:auto;padding:8px;background:#fff;border-top:1px solid #e4dcef;overscroll-behavior:contain}
.ce-panel[hidden]{display:none}
.ce-panel button.ce-b{min-height:38px;height:38px;padding:0;border:0;border-radius:9px;background:none;font:22px/1 "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif;cursor:pointer}
.ce-panel button.ce-b:hover{background:#f0e9fa}`;
document.head.append(st);
/* btn: nút mở bảng; input: ô nhập; before: bảng được chèn ngay trước phần tử này; log: khung tin nhắn, giữ ở tin mới nhất khi bảng mở */
function attach(btn,input,before,log){
 const p=document.createElement('div');p.className='ce-panel';p.hidden=true;p.setAttribute('role','group');p.setAttribute('aria-label','Biểu tượng cảm xúc');
 p.append(...LIST.map(e=>{const b=document.createElement('button');b.type='button';b.className='ce-b';b.textContent=e;if(NAMES[e]){b.title=NAMES[e];b.setAttribute('aria-label',NAMES[e])}return b}));
 before.before(p);btn.setAttribute('aria-expanded','false');
 const show=on=>{const end=log.scrollHeight-log.scrollTop-log.clientHeight<90;p.hidden=!on;btn.setAttribute('aria-expanded',on);if(end)log.scrollTop=log.scrollHeight};
 btn.addEventListener('click',()=>show(p.hidden));
 p.addEventListener('click',ev=>{
  const b=ev.target.closest('.ce-b');if(!b)return;
  const s=input.selectionStart??input.value.length,e=input.selectionEnd??s;
  if(input.maxLength>0&&input.value.length-(e-s)+b.textContent.length>input.maxLength)return;
  input.setRangeText(b.textContent,s,e,'end');
  if(matchMedia('(pointer:fine)').matches)input.focus(); /* điện thoại: không bật bàn phím che bảng */
 });
 const esc=ev=>{if(ev.key==='Escape'&&!p.hidden){ev.stopPropagation();show(false);btn.focus()}};
 p.addEventListener('keydown',esc);input.addEventListener('keydown',esc);btn.addEventListener('keydown',esc);
 return {hide:()=>show(false)};
}
const convert=t=>t.replace(/(^|\s)(\S{2,3})(?=\s|$)/g,(m,a,k)=>Object.hasOwn(YAHOO,k)?a+YAHOO[k]:m);
/* Tin chỉ có 1–3 biểu tượng thì hiện to */
const big=t=>/^(?:\p{Extended_Pictographic}[\ufe0f\u200d\p{Emoji_Modifier}]*\s*){1,3}$/u.test(t);
/* Cắt chữ xem trước mà không làm hỏng biểu tượng ở cuối */
const cut=t=>t.slice(0,80).replace(/[\ud800-\udbff]$/,'');
return {attach,convert,big,cut};
})();
