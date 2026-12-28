/* GIAO DIỆN NĂM MỚI 2027. index.html gắn lớp "nm nm-duong" (đếm ngược pháo hoa) hoặc "nm nm-tet" (vườn mai) theo ngày;
   ngoài thời gian đó tệp này không làm gì. Xem thử: ?mau=2 hoặc ?mau=4, tắt: ?mau=0. */
(()=>{
const root=document.documentElement;if(!root.classList.contains('nm'))return;
const tet=root.classList.contains('nm-tet');
const $=s=>document.querySelector(s),f1=n=>+n.toFixed(1);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const add=(el,html,where='beforeend')=>el?.insertAdjacentHTML(where,html);
const down='<svg class="i" aria-hidden="true"><use href="#i-down"/></svg>';
const YEAR=Date.UTC(2026,11,31,17),TET=Date.UTC(2027,1,5,17); // 0 giờ ngày 1/1 và 0 giờ mùng 1 Tết (6/2), giờ Việt Nam

/* ---- Hoa mai ---- */
const flower=(x,y,s,r=0,k=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[0,72,144,216,288].map((a,i)=>`<path d="M0 2C-15-6-19-26-7-36Q0-31 7-36C19-26 15-6 0 2Z" transform="rotate(${a})" fill="${['#ffd21f','#ffdb45','#ffcb0a','#ffe05c','#ffd21f'][(i+k)%5]}"/>`).join('')}<circle r="7" fill="#e59a00"/><path d="M0-6V-14M5-4 11-10M6 1 14 3M3 6 7 13M-3 6-7 13M-6 1-14 3M-5-4-11-10" stroke="#c97a00" stroke-width="1.8" stroke-linecap="round"/></g>`;
const bud=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C-9-6-8-19 0-25 8-19 9-6 0 0Z" fill="#ffcf1a"/><path d="M0 3C-9-1-8-9-5-12L0-6 5-12C8-9 9-1 0 3Z" fill="#4c9a3c"/></g>`;
const leaf=(x,y,r,s=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0C10-14 12-34 0-52-12-34-10-14 0 0Z" fill="#69b84a"/>`;

/* ---- Pháo hoa ---- */
const burst=(cx,cy,r,cols)=>{let o='';for(let k=0;k<3;k++){const R=r*[1,.68,.38][k],m=20-k*4;for(let i=0;i<m;i++){const a=i/m*Math.PI*2+k*.16,x=Math.cos(a),y=Math.sin(a);o+=`<path d="M${f1(cx+x*R*.45)} ${f1(cy+y*R*.45)}L${f1(cx+x*R*.9)} ${f1(cy+y*R*.9)}" stroke="${cols[k]}" stroke-width="${6-k}" stroke-linecap="round"/><circle cx="${f1(cx+x*R)}" cy="${f1(cy+y*R)}" r="${6-k*1.3}" fill="${cols[(k+1)%3]}"/>`}}return `<g class="nm-burst" style="transform-origin:${cx}px ${cy}px">${o}</g>`};

/* ---- Đầu trang ---- */
if(!tet){
 const F=[[165,128,118,['#ffe15a','#8fd9ff','#fff']],[150,150,100,['#8ff0c0','#ffe15a','#fff']],[160,130,112,['#fff','#087a78','#ffe15a']],[158,146,122,['#0a78b8','#fff','#12a35a']]];
 add($('header'),`<div class="nm-w nm-top"><h1 id="nmH"></h1><div><p id="nmP"></p><div class="cta"><a class="btn dl big" href="#nm-apps">${down}Xem và tải tiện ích</a><button type="button" id="nmB" aria-pressed="false">Xem trước lúc giao thừa</button></div></div></div>
 <div class="nm-cd" role="timer" aria-labelledby="nmH">${F.map((f,i)=>`<div><svg viewBox="0 0 320 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${burst(...f)}<path d="M${f[0]} 300Q${f[0]-14} 240 ${f[0]} ${f[1]+62}" fill="none" stroke="${f[3][0]}" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/></svg><p><b id="nm${i}"></b><span id="nml${i}"></span></p></div>`).join('')}</div>`);
 let show=false,t=0;
 const set=(id,v)=>{const e=document.getElementById(id);if(e.textContent!==v)e.textContent=v};
 const draw=()=>{
  clearTimeout(t);
  const now=Date.now(),left=Math.max(0,Math.ceil((YEAR-now)/1000)),done=!left,on=done||show,p=n=>String(n).padStart(2,'0');
  (on?['2','0','2','7']:[p(Math.floor(left/86400)),p(Math.floor(left/3600)%24),p(Math.floor(left/60)%60),p(left%60)]).forEach((v,i)=>set('nm'+i,v));
  (on?['Chúc','mừng','năm','mới']:['ngày','giờ','phút','giây']).forEach((v,i)=>set('nml'+i,v));
  set('nmH',on?'Năm 2027 đã đến':'Cùng đếm ngược tới 2027');
  set('nmP','Đơn giản hóa sự phức tạp, từ '+(done?'những ngày':'giây')+' đầu tiên của năm. Ba tiện ích cho trạm y tế, tải miễn phí.');
  set('nmWish',done?'Chúc bạn một năm 2027 bình an và nhẹ việc.':'Hẹn gặp bạn ở phía bên kia giao thừa.');
  $('#nmB').hidden=done;set('nmB',show?'Quay lại đếm ngược':'Xem trước lúc giao thừa');$('#nmB').setAttribute('aria-pressed',show);
  if(!done)t=setTimeout(draw,1000-now%1000+5);
 };
 add($('footer .wrap'),'<strong class="nm-wish" id="nmWish"></strong>','afterbegin');
 $('#nmB').addEventListener('click',()=>{show=!show;draw()});draw();
}else{
 const fl=[[1392,96,1.25],[1225,150,1.35],[1120,118,1],[1330,190,1.1],[1050,196,1.3],[968,150,.95],[1180,236,.9],[905,226,1.15],[820,190,.85],[1410,270,1.3],[1330,330,1],[760,250,1],[1245,330,1.2],[1385,420,.95],[690,216,.7],[1160,330,.75],[985,262,.75]];
 add($('header'),`<svg class="nm-branch" viewBox="0 0 1440 700" preserveAspectRatio="xMaxYMin slice" aria-hidden="true"><g transform="translate(0 10)"><g fill="none" stroke-linecap="round" stroke="#7a5a3c"><path d="M1470 130C1380 120 1330 150 1240 140S1100 190 1010 190 880 240 770 240" stroke-width="20"/><path d="M1240 142C1190 180 1190 220 1150 320M1100 172C1060 130 1010 130 960 142M900 222C860 190 820 200 800 186M770 240C730 246 710 226 680 214" stroke-width="9"/><path d="M1470 220C1400 230 1370 290 1320 330S1260 320 1230 345M1400 262C1400 330 1400 380 1380 430M1010 190C1000 220 990 240 986 262" stroke-width="10"/></g><path d="M1470 124C1380 114 1330 144 1240 134S1100 184 1010 184 880 234 780 235" fill="none" stroke="#a8825c" stroke-width="5" stroke-linecap="round"/>${[[1080,176,-30],[860,232,200],[1200,150,160],[1370,136,190],[1350,300,-120],[940,206,10],[730,238,170],[1400,350,60],[1270,140,20],[1168,290,110]].map(l=>leaf(...l)).join('')}${[[664,210,-60],[1144,332,190],[956,136,-20],[1378,440,170],[1226,352,220],[800,176,-10],[984,276,180]].map(b=>bud(...b)).join('')}${fl.map((q,i)=>flower(...q,i*47%72,i)).join('')}<g class="nm-petals" fill="#ffd21f">${[[790,420],[840,520],[930,390],[1010,470],[1110,560],[1290,540],[1200,430]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*50})"><path style="animation-delay:-${f1(i*1.3)}s" d="M0 0C-7-4-8-13 0-18 8-13 7-4 0 0Z"/></g>`).join('')}</g></g></svg>
 <div class="nm-w nm-xuan"><p id="nmD"></p><h1>Xuân Đinh Mùi, vạn sự nhẹ nhàng</h1><p>Dũng LAB gửi bạn ba phong bao đầu năm. Bên trong là ba tiện ích giúp việc ở trạm y tế nhanh hơn, tải miễn phí.</p><div class="cta"><a class="btn big" href="#nm-apps">Mở phong bao</a><a class="btn ghost" href="#install">Cách cài đặt</a></div></div>`);
 const n=Math.ceil((TET-Date.now())/864e5);
 $('#nmD').textContent=n>0?`Còn ${n} ngày nữa là Tết`:'Chúc mừng năm mới';
 add($('footer .wrap'),'<strong class="nm-wish">Chúc mừng năm mới Đinh Mùi 2027!</strong>','afterbegin');
}

/* ---- Danh sách tiện ích: lấy tên, phiên bản, nút tải từ phần chọn tiện ích có sẵn của trang ---- */
const wish={'doi-chieu-bhyt':'Tiền nong rõ ràng','icd10-giokedon':'Kê đơn đúng giờ','csdl-ksk':'Dồi dào sức khỏe'};
const items=(window.APPS||[]).filter(a=>a.featured).map((a,i)=>{
 const id=esc(a.id),tab=document.getElementById('tab-'+a.id),link=document.querySelector(`#app-${CSS.escape(a.id)} a[data-dl]`);
 const get=link?`<a class="btn dl" data-dl="${id}" href="${esc(link.href)}" aria-label="Tải ${esc(a.name)}">${down}Tải về</a>`:'';
 const info=`<span class="nm-v">Bản ${esc(a.ver)} · <span data-c="${id}">${esc(tab?.querySelector('[data-c]')?.textContent||'–')}</span> lượt tải</span>`;
 const more=`<a class="nm-more" href="#app-${id}" data-nm="${id}" aria-label="Xem chi tiết ${esc(a.name)}">Xem chi tiết</a>`;
 const icon=`<img class="nm-ic" src="${esc(a.iconId)}" width="84" height="84" alt="">`;
 return tet?`<div class="nm-hang"><i aria-hidden="true"></i><article><svg viewBox="0 0 340 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H340V46Q170 168 0 46Z"/><path d="M0 46Q170 168 340 46" style="fill:none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/></svg>${icon}<div><p class="nm-loc">${esc(wish[a.id]||'Vạn sự hanh thông')}</p><h3>${esc(a.name)}</h3><p>${esc(a.short)}</p>${get}${info}${more}</div></article></div>`
 :`<article><div class="nm-w">${icon}<div class="nm-t"><h3>${esc(a.name)}</h3><p>${esc(a.short)}</p>${more}</div>${a.shots?.[0]?`<img class="nm-shot" src="${esc(a.shots[0])}" loading="lazy" alt="">`:''}<div class="nm-get">${get}${info}</div></div></article>`}).join('');
const hello=esc($('#heroTag').textContent);
add($('#featured'),tet?`<section id="nm-apps"><div class="nm-w"><svg class="nm-bar" viewBox="0 0 1152 70" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 56C160 44 300 64 470 54S800 62 930 52 1090 58 1152 48" fill="none" stroke="#7a5a3c" stroke-width="15" stroke-linecap="round"/><path d="M0 52C160 40 300 60 470 50S800 58 930 48 1090 54 1152 44" fill="none" stroke="#a8825c" stroke-width="4" stroke-linecap="round"/>${leaf(330,54,-30,.7)+leaf(420,50,35,.7)+leaf(810,52,-25,.7)+flower(376,38,.8,12)+flower(770,40,.9,40,2)+flower(842,46,.6,8,1)+flower(560,44,.6,20,3)}</svg><h2 class="nm-sr">Ba phong bao tiện ích</h2><div class="nm-env">${items}</div><p class="nm-hello">${hello}</p></div></section>`
:`<section id="nm-apps"><div class="nm-w nm-h2"><h2>Mang theo gì sang năm mới?</h2><p>${hello}</p></div>${items}</section>`,'beforebegin');
/* Xem chi tiết: chọn đúng tiện ích ở phần giới thiệu bên dưới rồi cuộn tới */
$('#nm-apps').addEventListener('click',e=>{const a=e.target.closest('[data-nm]');if(!a)return;e.preventDefault();document.getElementById('tab-'+a.dataset.nm)?.click();$('#featured').scrollIntoView()});

/* ---- Các bước cài đặt ---- */
$('#install h2').textContent=tet?'Mở phong bao trong 4 bước':'4, 3, 2, 1, cài xong';
document.querySelectorAll('#install .step').forEach((s,i)=>{
 const b=s.querySelector('b'),t=s.querySelector('strong');b.setAttribute('aria-hidden','true');
 if(tet)b.innerHTML=`<svg viewBox="0 0 ${(i+1)*80} 80" width="${(i+1)*44}" height="44">${Array.from({length:i+1},(_,k)=>flower(40+k*80,42,.95,k*20,k)).join('')}</svg>`;
 else{b.textContent=4-i;t.textContent=t.textContent.replace(/^\d+\.\s*/,'')}
});
if(['#nm-apps','#install','#top'].includes(location.hash))$(location.hash).scrollIntoView();

/* ---- Hoa đào rơi: bông đào 5 cánh nhỏ và cánh đào hồng phấn bay theo gió, có nút bật/tắt ở cuối trang ---- */
const cv=document.createElement('canvas');cv.id='nm-dao';cv.setAttribute('aria-hidden','true');document.body.append(cv);
const c=cv.getContext('2d'),slow=matchMedia('(prefers-reduced-motion: reduce)');
const mk=(w,h,fn)=>{const b=document.createElement('canvas');b.width=w;b.height=h;fn(b.getContext('2d'),w,h);return b};
/* Vẽ sẵn cánh hoa đào (có khía lõm nhẹ ở đầu cánh) và bông đào 5 cánh để chạy mượt */
const petalPath=(g,s)=>{
 g.beginPath();g.moveTo(0,s*.84);
 g.bezierCurveTo(-s*.74,s*.42,-s*.78,-s*.5,-s*.18,-s*.86);
 g.quadraticCurveTo(0,-s*.6,s*.18,-s*.86);
 g.bezierCurveTo(s*.78,-s*.5,s*.74,s*.42,0,s*.84);g.closePath();
};
const PETALS=[['#eb5584','#ff9eba','#ffd4e2'],['#e24677','#ff8caf','#ffc7da'],['#f36d97','#ffb2ca','#ffe0eb']].map(([a,b,d])=>mk(48,56,(g,w,h)=>{
 g.translate(w/2,h/2);const gr=g.createLinearGradient(0,22,0,-22);gr.addColorStop(0,a);gr.addColorStop(.52,b);gr.addColorStop(1,d);
 petalPath(g,26);g.fillStyle=gr;g.fill();g.lineWidth=1.2;g.strokeStyle='#d9447378';g.stroke();
 g.beginPath();g.moveTo(0,15);g.quadraticCurveTo(1.5,0,0,-12);g.strokeStyle='#ffffff88';g.lineWidth=1.2;g.stroke();
}));
const FLOWERS=[['#e24878','#ff96b6','#ffd5e3'],['#ed5f8c','#ffacc6','#ffe2ec']].map(([a,b,d])=>mk(80,80,(g,w,h)=>{
 g.translate(w/2,h/2);
 for(let i=0;i<5;i++){
  g.save();g.rotate(i*Math.PI*2/5);g.translate(0,-18.5);
  const gr=g.createLinearGradient(0,16,0,-16);gr.addColorStop(0,a);gr.addColorStop(.52,b);gr.addColorStop(1,d);
  petalPath(g,18.5);g.fillStyle=gr;g.fill();g.lineWidth=1;g.strokeStyle='#d63f6f66';g.stroke();g.restore();
 }
 g.beginPath();g.arc(0,0,5.6,0,Math.PI*2);g.fillStyle='#d93e6d';g.fill();
 for(let i=0;i<8;i++){
  const ang=i*Math.PI*2/8+.2;const x=Math.cos(ang)*11.5,y=Math.sin(ang)*11.5;
  g.beginPath();g.moveTo(0,0);g.lineTo(x,y);g.strokeStyle='#ffe785';g.lineWidth=1.5;g.stroke();
  g.beginPath();g.arc(x,y,2,0,Math.PI*2);g.fillStyle='#f6b700';g.fill();
 }
}));
let W=0,H=0,ps=[],raf=0,last=0,on=true;
try{on=localStorage.getItem('nm_dao')!=='0'}catch(e){}
const spawn=(top)=>{
 const isFl=Math.random()<.34,z=.62+Math.random()*.58;
 return{
  isFl,img:isFl?FLOWERS[Math.random()*FLOWERS.length|0]:PETALS[Math.random()*PETALS.length|0],
  x:Math.random()*(W||innerWidth),y:top?-34-Math.random()*70:Math.random()*(H||innerHeight),
  z,sz:(isFl?26:16)*z,vy:(22+Math.random()*22)*z,vx:(-8+Math.random()*16)*z,
  rot:Math.random()*6.28,vr:(-.9+Math.random()*1.8)*(isFl?.55:1),
  sw:Math.random()*6.28,vsw:.8+Math.random()*1.1,amp:(12+Math.random()*18)*z,
  fl:Math.random()*6.28,vfl:isFl?.7+Math.random()*.7:1.4+Math.random()*1.6,
  al:.72+z*.23
 };
};
function resize(){
 const r=Math.min(devicePixelRatio||1,2),ow=W||innerWidth,oh=H||innerHeight;
 W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;c.setTransform(r,0,0,r,0,0);
 const n=Math.max(16,Math.min(42,Math.round(W/36)+8));
 ps.forEach(p=>{p.x=p.x/ow*W;p.y=p.y/oh*H});
 while(ps.length<n)ps.push(spawn(false));
 if(ps.length>n)ps.length=n;
}
function frame(t){
 const dt=Math.min(.05,(t-last)/1000);last=t;c.clearRect(0,0,W,H);
 const wind=Math.sin(t*.00035)*14+Math.sin(t*.0009)*6;
 for(const p of ps){
  p.sw+=p.vsw*dt;p.fl+=p.vfl*dt;p.rot+=p.vr*dt;
  p.y+=p.vy*dt;p.x+=(p.vx+wind*p.z*.65+Math.cos(p.sw)*p.amp*.65)*dt;
  if(p.y>H+32){Object.assign(p,spawn(true));p.x=Math.random()*W}
  else if(p.x<-40)p.x=W+32;
  else if(p.x>W+40)p.x=-32;
  const sy=p.isFl?.76+.24*Math.cos(p.fl):.34+.66*Math.abs(Math.cos(p.fl));
  c.save();c.globalAlpha=p.al;c.translate(p.x,p.y);c.rotate(p.rot);c.scale(1,sy);
  const w=p.sz,h=p.isFl?w:w*1.2;c.drawImage(p.img,-w/2,-h/2,w,h);c.restore();
 }
 raf=requestAnimationFrame(frame);
}
function run(){cancelAnimationFrame(raf);const go=on&&!slow.matches&&!document.hidden;if(go){last=performance.now();raf=requestAnimationFrame(frame)}else c.clearRect(0,0,W,H)}
resize();run();addEventListener('resize',resize);document.addEventListener('visibilitychange',run);slow.addEventListener('change',run);
add($('footer .wrap'),'<button type="button" id="nmDaoBtn"></button>','beforeend');
const btn=$('#nmDaoBtn'),label=()=>{btn.textContent=on?'Tắt hoa đào rơi':'Bật hoa đào rơi';btn.hidden=slow.matches};label();
btn.addEventListener('click',()=>{on=!on;try{localStorage.setItem('nm_dao',on?'1':'0')}catch(e){}label();run()});
})();
