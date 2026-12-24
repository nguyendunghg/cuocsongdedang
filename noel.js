/* TRANG TRÍ NOEL. index.html gắn lớp "noel" từ 1/12 đến 6/1; ngoài thời gian đó tệp này không làm gì.
   Xem thử lúc khác: thêm ?noel=1 vào địa chỉ trang. Tắt hẳn: thêm ?noel=0. */
(()=>{
const root=document.documentElement;if(!root.classList.contains('noel'))return;
const $=s=>document.querySelector(s),uri=s=>'url("data:image/svg+xml,'+encodeURIComponent(s)+'")';
const add=(parent,html,where='beforeend')=>parent?.insertAdjacentHTML(where,html);
const SVG='<svg xmlns="http://www.w3.org/2000/svg" ';

/* Mũ */
const hat='viewBox="0 0 48 36"><path d="M7 27C9 13 18 4 28 4c8 0 13 5 14 14-4-4-8-4-10-1 2 4 3 7 3 10z" fill="#d3222f"/><path d="M32 17c2-3 6-3 10 1-1-6-3-10-7-12 0 4-1 8-3 11z" fill="#a81525"/><rect x="3" y="24" width="36" height="9" rx="4.500" fill="#fff" stroke="#cfe0e8"/><circle cx="42" cy="20" r="5" fill="#fff" stroke="#cfe0e8"/></svg>';
root.style.setProperty('--hat',uri(SVG+hat));
add($('nav .logo'),SVG+'class="noel-hat" aria-hidden="true" '+hat);

/* Dây đèn: lớp nền là dây, hai lớp bóng đèn nhấp nháy so le */
const wire='<path d="M0 6Q70 46 140 6T280 6" fill="none" stroke="#2f5d50" stroke-width="2.500"/>'.replace('T280 6','Q210 46 280 6');
const bulb=(x,y,c)=>`<rect x="${x-3}" y="${y-4}" width="6" height="6" rx="1.500" fill="#2f5d50"/><path d="M${x} ${y+17}c-5-3-6-7-6-10a6 6 0 0 1 12 0c0 3-1 7-6 10z" fill="${c}"/><path d="M${x-2.500} ${y+4}v4" stroke="#fff" stroke-width="1.800" stroke-linecap="round" opacity=".8"/>`;
const B=[[20,17,'#e0303c'],[46,25,'#f7b92e'],[72,28,'#17a05e'],[98,25,'#2a8fd6'],[122,16,'#e0303c'],[160,17,'#f7b92e'],[186,25,'#17a05e'],[212,28,'#e0303c'],[238,25,'#f7b92e'],[262,16,'#2a8fd6']];
const tile=x=>uri(SVG+'viewBox="0 0 280 58" width="280" height="58">'+x+'</svg>');
add($('header'),'<div class="noel-lights" aria-hidden="true"><i></i><i></i></div>','afterbegin');
const L=$('.noel-lights');L.style.backgroundImage=tile(wire);
[0,1].forEach(k=>L.children[k].style.backgroundImage=tile(B.filter((_,i)=>i%2===k).map(b=>bulb(...b)).join('')));

/* Làng tuyết */
const pine=(x,y,s,c,deco='')=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-8" width="10" height="16" fill="#7a4a2b"/>${[[0,44],[-27,36],[-52,27]].map(([b,w])=>`<path d="M${-w} ${b-6}L0 ${b-50}L${w} ${b-6}Q0 ${b+7} ${-w} ${b-6}z" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/><path d="M${-w*.42} ${b-31}L0 ${b-51}L${w*.42} ${b-31}q${-w*.12} 7 ${-w*.24} 0t${-w*.24} 1t${-w*.2} 0z" fill="#fff"/>`).join('')}${deco}</g>`;
const star='<path d="M0-122l5 11 12 1.500-9 8 2.500 12L0-95.500-10.500-89.500-8-101.500l-9-8 12-1.500z" fill="#f7b92e" stroke="#d99512" stroke-width="1.500" stroke-linejoin="round"/>';
const balls=[[-22,-12,'#e0303c'],[4,-9,'#f7b92e'],[25,-13,'#2a8fd6'],[-13,-38,'#f7b92e'],[13,-37,'#e0303c'],[0,-62,'#e0303c']].map(([x,y,c],i)=>`<circle class="${i%2?'lit':''}" cx="${x}" cy="${y}" r="4.500" fill="${c}"/>`).join('');
const gift=(x,y,w,h,c,r)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="3" y="${-h}" fill="${c}"/><rect x="${w/2-3}" y="${-h}" width="6" height="${h}" fill="${r}"/><path d="M${w/2} ${-h}c-5-11-17-9-14-3 2 4 9 4 14 3 5 1 12 1 14-3 3-6-9-8-14 3z" fill="none" stroke="${r}" stroke-width="3.500"/></g>`;
const house=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="22" y="-92" width="15" height="34" fill="#8d4a3c"/><path d="M18-92h23v-5q-11-7-23 0z" fill="#fff"/><rect x="-46" y="-52" width="92" height="56" fill="#fff3dd"/><path d="M-60-48L0-96 60-48z" fill="#b52430"/><path d="M-66-46Q-64-54-56-58L-6-98q6-5 12 0l50 40q8 4 10 12-9 5-15-2-8 6-14-3-9 4-14-5-9 3-13-5-6 5-10-1-7 8-14 1-5 8-14 4-5 9-14 5-6 9-16 6-6 5-11-1z" fill="#fff"/><rect x="-9" y="-28" width="20" height="32" rx="2" fill="#0a7a4b"/><circle cx="1" cy="-17" r="5" fill="none" stroke="#e0303c" stroke-width="2.500"/><g class="lit"><rect x="-37" y="-34" width="18" height="18" fill="#ffd05a"/><rect x="21" y="-34" width="18" height="18" fill="#ffd05a"/></g><path d="M-28-34v18M-37-25h18M30-34v18M21-25h18" stroke="#8d4a3c" stroke-width="2"/></g>`;
const snowman=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20-40l-20-13M20-40l20-15" stroke="#7a4a2b" stroke-width="3" stroke-linecap="round"/><circle cy="-18" r="24" fill="#fff" stroke="#c3dbe6" stroke-width="1.500"/><circle cy="-48" r="17" fill="#fff" stroke="#c3dbe6" stroke-width="1.500"/><circle cy="-72" r="13" fill="#fff" stroke="#c3dbe6" stroke-width="1.500"/><path d="M-13-61q13 7 26 0v6q-13 7-26 0z" fill="#d3222f"/><path d="M5-57l9 17-7 2-7-16z" fill="#d3222f"/><rect x="-14" y="-85" width="28" height="4" rx="2" fill="#23424a"/><rect x="-9" y="-101" width="18" height="17" rx="2" fill="#23424a"/><rect x="-9" y="-89" width="18" height="4" fill="#d3222f"/><circle cx="-4.500" cy="-75" r="1.700"/><circle cx="4.500" cy="-75" r="1.700"/><path d="M0-72l12 3-12 1.500z" fill="#ee7d22"/><path d="M-5-66q5 3.500 9 0" fill="none" stroke="#23424a" stroke-width="1.500"/><circle cy="-49" r="1.800"/><circle cy="-42" r="1.800"/></g>`;
const G='#0f7a52',G2='#18936a',F='#a9d5cf';
add($('header'),SVG+'class="noel-town" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'
 +'<path d="M0 150Q180 70 380 138T760 118T1130 128T1440 92V260H0z" fill="#dcf0f6"/>'
 +[[70,140,.7],[150,122,.6],[330,136,.55],[505,146,.65],[560,142,.5],[830,126,.6],[960,136,.7],[1210,126,.6],[1330,112,.75]].map(t=>pine(...t,F)).join('')
 +'<path d="M0 190Q240 128 520 184T1010 172T1440 156V260H0z" fill="#eef8fb"/>'
 +house(250,176,.95)+pine(120,186,1.050,G)+pine(178,190,.8,G2)+pine(352,184,.85,G2)
 +pine(1100,184,.9,G2)+house(1222,174,1.050)+pine(1330,180,1.150,G)+pine(1405,182,.85,G2)
 +'<path d="M0 226Q300 182 620 214T1120 212T1440 206V260H0z" fill="#fff"/>'
 +pine(690,226,1.250,G,balls+star)+gift(733,234,30,24,'#d3222f','#ffe08a')+gift(768,236,24,34,'#2a8fd6','#fff')+gift(620,234,28,28,'#f2b632','#c8202f')
 +snowman(560,230,.95)+snowman(1000,232,.8)+pine(40,226,1.200,G2)
 +'</svg>','afterbegin');

/* Lời chúc: từ 27/12 chuyển sang chúc năm mới */
const d=new Date(),y=d.getFullYear()+(d.getMonth()===11?1:0),xmas=d.getMonth()===11&&d.getDate()<27;
add($('header .by'),`<p class="noel-wish">${SVG}width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10M9.500 3.500L12 6l2.500-2.500M9.500 20.500L12 18l2.500 2.500M3.500 10.500L7 9.500 6 6M20.500 13.500L17 14.500l1 3.500M20.500 10.500L17 9.500 18 6M3.500 13.500L7 14.500 6 18"/></svg>${xmas?'Giáng sinh an lành, chúc mừng năm mới '+y+'!':'Chúc mừng năm mới '+y+'!'}</p>`,'afterend');
const st=document.querySelectorAll('#pulse stop');['#c8202f','#f2b632','#0a7a4b','#c8202f'].forEach((c,i)=>st[i]?.setAttribute('stop-color',c));

/* Tuyết rơi */
const cv=document.createElement('canvas');cv.id='snow';cv.setAttribute('aria-hidden','true');document.body.append(cv);
const c=cv.getContext('2d'),slow=matchMedia('(prefers-reduced-motion: reduce)');
let W,H,fl=[],raf=0,last=0,on=true;try{on=localStorage.getItem('noel_snow')!=='0'}catch(e){}
function resize(){
 const r=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;c.setTransform(r,0,0,r,0,0);
 const n=Math.min(64,Math.round(W/24)+10);
 fl=Array.from({length:n},(_,i)=>fl[i]||{x:Math.random(),y:Math.random()*H,r:1.500+Math.random()*3,p:Math.random()*6.300});
}
function frame(t){
 const dt=Math.min(.05,(t-last)/1000);last=t;c.clearRect(0,0,W,H);
 for(const f of fl){
  f.y+=(18+f.r*13)*dt;f.p+=dt*.8;if(f.y>H+6){f.y=-6;f.x=Math.random()}
  c.beginPath();c.arc(f.x*W+Math.sin(f.p)*14,f.y,f.r,0,6.300);c.fillStyle='#ffffffe0';c.fill();c.lineWidth=.8;c.strokeStyle='#8fc3da80';c.stroke();
 }
 raf=requestAnimationFrame(frame);
}
function run(){cancelAnimationFrame(raf);const go=on&&!slow.matches&&!document.hidden;if(go){last=performance.now();raf=requestAnimationFrame(frame)}else c.clearRect(0,0,W,H)}
resize();run();addEventListener('resize',resize);document.addEventListener('visibilitychange',run);slow.addEventListener('change',run);
add($('footer .wrap'),'<button type="button" id="snowBtn"></button>','afterbegin');
const btn=$('#snowBtn'),label=()=>{btn.textContent=on?'Tắt tuyết rơi':'Bật tuyết rơi';btn.hidden=slow.matches};label();
btn.addEventListener('click',()=>{on=!on;try{localStorage.setItem('noel_snow',on?'1':'0')}catch(e){}label();run()});
})();
