/* CẤU HÌNH KHUNG CHAT (dùng chung cho chat.js và quan-tri-chat.html)
   Các giá trị Firebase này vốn công khai; dữ liệu khách được bảo vệ bằng quy tắc (Rules) trên Firebase. */
window.CHAT_CONFIG={
 firebase:{
  apiKey:'AIzaSyDiV2wP4KI3_Ixz5vedJiyyxBYhutbgtDE',
  authDomain:'nguyendunghg-10fae.firebaseapp.com',
  projectId:'nguyendunghg-10fae',
  storageBucket:'nguyendunghg-10fae.firebasestorage.app',
  messagingSenderId:'637859648334',
  appId:'1:637859648334:web:a1096fe573fb73f540841f'
 },
 /* Địa chỉ Realtime Database tuỳ khu vực được chọn khi tạo; trang dùng địa chỉ đầu tiên trả lời được. */
 databaseURLs:[
  'https://nguyendunghg-10fae-default-rtdb.asia-southeast1.firebasedatabase.app',
  'https://nguyendunghg-10fae-default-rtdb.firebaseio.com'
 ],
 sdk:'https://www.gstatic.com/firebasejs/10.12.2/',
 adminName:'Nguyễn Dũng',
 zalo:'https://zalo.me/0369090996'
};
/* Trả về địa chỉ cơ sở dữ liệu đang hoạt động, hoặc '' nếu chưa tạo / chưa dán quy tắc.
   Nếu người lạ đọc được toàn bộ dữ liệu (test mode) thì coi như chưa sẵn sàng, để không thu thông tin khách. */
window.CHAT_FIND_DB=async()=>{
 const tries=await Promise.all(window.CHAT_CONFIG.databaseURLs.map(async u=>{
  const get=(path,q)=>{const x=new URL(u);x.pathname=path;if(q)x.searchParams.set('shallow','true');return fetch(x,{cache:'no-store'})};
  try{return (await get('/public.json')).ok&&!(await get('/.json',true)).ok?u:''}catch(e){return ''}
 }));
 return tries.find(Boolean)||'';
};
window.CHAT_LOAD_SDK=async parts=>{
 for(const p of parts)await new Promise((ok,no)=>{
  const s=document.createElement('script');s.src=window.CHAT_CONFIG.sdk+'firebase-'+p+'-compat.js';
  s.onload=ok;s.onerror=()=>{s.remove();no(new Error('sdk'))};document.head.append(s);
 });
};
