/* ĐÍNH KÈM ẢNH VÀ TỆP CHO KHUNG CHAT (dùng chung cho chat.js và quan-tri-chat.html)
   Tệp lưu trong Realtime Database, nhánh files/<mã chat>/<mã tệp>, tách khỏi tin nhắn nên chỉ tải khi cần xem.
   Ảnh được thu nhỏ và chuyển sang JPEG trước khi gửi (việc này cũng xoá vị trí chụp trong ảnh). */
window.CHAT_FILE=(()=>{
const MAX=2*1024*1024,IMG_MAX=600*1024,SIDE=1600;
const DOC=/\.(pdf|docx?|xlsx?|pptx?|txt|csv)$/i,PIC=/\.(jpe?g|png|webp|gif|bmp|heic|heif)$/i;
const ACCEPT='image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv';
const cache=new Map();

const st=document.createElement('style');
st.textContent=`
a.cf-img{display:block;margin:3px 0;max-width:100%;border-radius:8px;overflow:hidden;background:#eee9f3;color:#555;font-size:12px;text-align:center;text-decoration:none;cursor:pointer}
a.cf-img img{display:block;width:100%;height:100%;object-fit:contain}
button.cf-file{display:block;min-height:0;max-width:100%;margin:3px 0;padding:7px 10px;border:1px solid #b9b3c4;border-radius:8px;background:#fff;color:#1b4f8f;font:inherit;font-weight:600;text-align:left;white-space:normal;overflow-wrap:anywhere;cursor:pointer}`;
document.head.append(st);

const oops=t=>Object.assign(new Error(t),{say:t});
const kb=n=>n>=1048576?(n/1048576).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(n/1024))+' KB';
/* Bỏ ký tự điều khiển, ký tự đảo chiều chữ (dùng để giả đuôi tệp) và dấu đường dẫn */
function cleanName(name,ext){
 const base=String(name||'').replace(/\.[^.]*$/,'').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069\\/:*?"<>|]/g,' ').replace(/\s+/g,' ').trim();
 return (Array.from(base).slice(0,60).join('').trim()||'tep')+ext.toLowerCase();
}
const toB64=blob=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.slice(r.result.indexOf(',')+1));r.onerror=()=>no(oops('Không đọc được tệp này'));r.readAsDataURL(blob)});
function toBlob(b64,type){const s=atob(b64),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Blob([a],{type})}

async function shrink(file){
 const u=URL.createObjectURL(file),im=new Image();
 try{
  await new Promise((ok,no)=>{im.onload=ok;im.onerror=()=>no(oops('Không mở được ảnh này, hãy thử ảnh JPG hoặc PNG'));im.src=u});
  let k=Math.min(1,SIDE/Math.max(im.naturalWidth,im.naturalHeight));
  for(let q=.85,i=0;i<8;i++){
   const c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));
   const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
   const b=await new Promise(ok=>c.toBlob(ok,'image/jpeg',q));
   if(b&&b.size<=IMG_MAX)return {blob:b,w:c.width,h:c.height};
   if(q>.6)q-=.1;else k*=.75;
  }
  throw oops('Ảnh quá lớn, không thu nhỏ được');
 }finally{URL.revokeObjectURL(u)}
}
/* Đổi tệp người dùng chọn thành dữ liệu sẵn sàng gửi; lỗi có thuộc tính say để hiện cho người dùng */
async function prepare(file){
 if(file.type.startsWith('image/')&&file.type!=='image/svg+xml'||PIC.test(file.name)){
  const s=await shrink(file);
  return {kind:'img',name:cleanName(file.name||'anh','.jpg'),size:s.blob.size,w:s.w,h:s.h,data:await toB64(s.blob)};
 }
 const ext=(DOC.exec(file.name)||[])[0];
 if(!ext)throw oops('Chỉ gửi được ảnh, PDF, Word, Excel, PowerPoint, TXT, CSV');
 if(!file.size)throw oops('Tệp này trống');
 if(file.size>MAX)throw oops('Tệp nặng '+kb(file.size)+', tối đa '+kb(MAX));
 return {kind:'file',name:cleanName(file.name,ext),size:file.size,data:await toB64(file)};
}
const open=f=>({name:f.name,url:URL.createObjectURL(toBlob(f.data,/\.jpg$/.test(f.name)?'image/jpeg':'application/octet-stream'))});

/* Lưu tệp, trả về phần thông tin cần ghi kèm trong tin nhắn */
async function upload(db,id,p){
 const r=db.ref('files/'+id).push();
 await r.set({name:p.name,data:p.data,t:firebase.database.ServerValue.TIMESTAMP});
 cache.set(id+'/'+r.key,Promise.resolve(open(p)));
 return {file:r.key,size:p.size,...(p.kind==='img'?{w:p.w,h:p.h}:{})};
}
function get(db,id,key){
 const k=id+'/'+key;
 if(!cache.has(k)){
  const j=db.ref('files/'+k).once('value').then(s=>{if(!s.exists())throw oops('Tệp không còn');return open(s.val())});
  cache.set(k,j);j.catch(()=>cache.delete(k));
 }
 return cache.get(k);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.cfLoad()}}));

/* Phần hiển thị của một tin nhắn có đính kèm */
function node(db,id,m){
 if(m.kind==='img'){
  const a=document.createElement('a'),w=+m.w||4,h=+m.h||3,k=Math.min(230/w,230/h);
  a.className='cf-img';a.target='_blank';a.rel='noopener';a.textContent='Đang tải ảnh...';
  a.style.width=Math.max(60,Math.round(w*k))+'px';a.style.aspectRatio=w+'/'+h;
  a.cfLoad=()=>get(db,id,m.file).then(f=>{const i=new Image();i.alt=m.text;i.src=f.url;a.href=f.url;a.title='Bấm để xem ảnh lớn';a.onclick=null;a.replaceChildren(i)},
   ()=>{a.textContent='Không tải được ảnh, bấm để thử lại';a.onclick=e=>{e.preventDefault();a.textContent='Đang tải ảnh...';a.cfLoad()}});
  if(cache.has(id+'/'+m.file))a.cfLoad();else io.observe(a);
  return a;
 }
 const b=document.createElement('button'),label='📎 '+m.text+' ('+kb(+m.size||0)+')';
 b.type='button';b.className='cf-file';b.textContent=label;b.title='Bấm để tải về';
 b.addEventListener('click',async()=>{
  b.disabled=true;b.textContent='Đang tải...';
  try{const f=await get(db,id,m.file),a=document.createElement('a');a.href=f.url;a.download=f.name;a.click();b.textContent=label}
  catch(e){b.textContent=label+' – chưa tải được, bấm lại'}
  b.disabled=false;
 });
 return b;
}
/* Lấy ảnh/tệp từ thao tác dán; dán chữ bình thường thì trả về mảng rỗng */
const pasted=e=>e.clipboardData?.getData('text/plain')?[]:[...(e.clipboardData?.files||[])];
return {ACCEPT,prepare,upload,node,pasted,last:p=>p.kind==='img'?'[Ảnh]':('[Tệp] '+p.name).slice(0,80)};
})();
