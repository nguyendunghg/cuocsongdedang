/* ĐỒNG HỒ THEO GIỜ VIỆT NAM VÀ BỘ ĐẾM LƯỢT TRUY CẬP (cuối trang)
   Bộ đếm nằm ở stats/visits trên Firebase; quy tắc chỉ cho tăng đúng 1 mỗi lần. Chưa dán quy tắc thì ô bộ đếm tự ẩn. */
(()=>{
const $=id=>document.getElementById(id);
const part=new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh',hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit',weekday:'long',day:'numeric',month:'numeric',year:'numeric'});
function tick(){
 const n=new Date(),p=Object.fromEntries(part.formatToParts(n).map(x=>[x.type,x.value]));
 $('ckH').textContent=p.hour+':'+p.minute;$('ckS').textContent=p.second;
 const w=p.weekday,t=w[0].toUpperCase()+w.slice(1)+', ngày '+p.day+' tháng '+p.month+' năm '+p.year;
 if($('ckD').textContent!==t)$('ckD').textContent=t;
 setTimeout(tick,1000-n.getMilliseconds()+5);
}
tick();

/* Mỗi lần mở trang tính một lượt; tải lại hoặc bấm qua lại trong cùng thẻ không tính thêm. */
(async()=>{
 const u=new URL(window.CHAT_CONFIG.databaseURLs[0]);u.pathname='/stats/visits.json';
 let seen=navigator.webdriver&&!window.COUNT_TEST;try{seen=seen||!!sessionStorage.getItem('visited')}catch(e){}
 const r=await fetch(u,seen?{cache:'no-store'}:{method:'PUT',body:'{".sv":{"increment":1}}'});
 if(!r.ok)return;
 const n=await r.json();if(!Number.isFinite(n))return;
 if(!seen)try{sessionStorage.setItem('visited','1')}catch(e){}
 const s=String(n).padStart(6,'0');
 $('cvN').replaceChildren(...[...s].map(x=>{const i=document.createElement('i');i.textContent=x;return i}));
 $('cvN').setAttribute('aria-label',n.toLocaleString('vi-VN')+' lượt truy cập');
 $('cvBox').hidden=false;
})().catch(()=>{});
})();
