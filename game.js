const $=s=>document.querySelector(s),c=$('canvas'),x=c.getContext('2d'),W=2000,H=420,TILT=.62,COL=['#35d0c0','#ff8a3d'];
const TIPE={tembak:1,lompat:.8,area:1.6,perisai:.7,sembuh:1};
let pilih=0,U=[],shots,rains,me,on=false,T=0,wave,last=0,jx=0,jy=0,keys={},foto='';
const semua=()=>HERO.concat(milikku);
function daftar(){$('#list').textContent='';semua().forEach((h,i)=>{const b=document.createElement('button');b.textContent=h.n;if(h.img){const g=new Image(48,64);g.src=h.img;g.alt='';g.style.display='block';b.prepend(g)}if(i==pilih)b.className='on';b.onclick=()=>{pilih=i;daftar()};$('#list').append(b)});info()}
function info(){const h=semua()[pilih],box=$('#info'),peran={Bara:'Petarung jarak dekat',Gatra:'Tank, tahan banting',Tirta:'Penyembuh tim',Sekar:'Pemanah jarak jauh',Wulan:'Penyihir, serangan besar'};
const arti={tembak:p=>'proyektil lurus, '+p+' damage',lompat:p=>'menerjang maju, '+p+' damage saat mendarat',area:p=>'ledakan area di posisi musuh, '+p+' damage',perisai:p=>'menahan '+p+' damage selama 4 detik',sembuh:p=>'memulihkan '+p+' darah untuk tim di dekatmu'};
box.textContent='';const baris=s=>{const e=document.createElement('p');e.style.margin='4px 0';e.textContent=s;box.append(e)};
baris(h.n+': '+(peran[h.n]||'Hero buatanmu'));baris('Darah '+h.hp+', serang '+h.atk+', jangkauan '+h.rg);
h.s.forEach(([t,p,cd],i)=>baris(['Skill 1 (J)','Skill 2 (K)','Ulti (L)'][i]+': '+arti[t](p)+'. Jeda '+cd+' detik.'));baris('Kekuatan skill naik 10 tiap level.')}
function unit(t,k,px,py,hp,dmg,range,rate,spd,r){const u={t,k,x:px,y:py,hp,max:hp,dmg,range,rate,spd,r,cd:0,dead:0,mati:0,sh:0,sht:0,born:0,rc:0,sc:[0,0,0],lv:1,xp:0,fx:t?-1:1,fy:0};U.push(u);return u}
function start(){U=[];shots=[];rains=[];T=0;wave=1;const all=semua();
for(const t of[0,1]){const p=v=>t?W-v:v;unit(t,'base',p(90),210,1400,45,210,1,0,48);unit(t,'tower',p(560),210,1200,55,220,1,0,30);
const sisa=all.map((h,i)=>i).filter(i=>t||i!=pilih).sort(()=>Math.random()-.5);
for(let j=0;j<3;j++){const h=all[!t&&j==0?pilih:sisa.pop()];gambar(h);const u=unit(t,'hero',p(200),130+j*80,h.hp,h.atk,h.rg,.8,145,18);u.h=h;if(!t&&j==0)me=u}}
on=true;$('#menu').style.display='none'}
const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),hidup=u=>u.hp>0,bang=u=>u.k=='tower'||u.k=='base';
const kebal=u=>u.k=='base'&&U.some(v=>v.k=='tower'&&v.t==u.t&&hidup(v));
function dekat(u,maks,f){let b=null;for(const v of U){if(v.t==u.t||!hidup(v)||kebal(v)||f&&!f(v))continue;const n=d(u,v)-v.r;if(n<maks){maks=n;b=v}}return b}
const nilai=t=>U.reduce((a,u)=>a+(u.t==t&&bang(u)&&hidup(u)?u.hp:0),0);
function akhir(menang){on=false;(menang?[523,659,784,1047]:[392,330,262,196]).forEach((f,i)=>nada(f,.3,'square',.12,i*.18));$('#menu').style.display='';$('#hasil').textContent=menang?'Kamu menang! Main lagi?':'Kamu kalah. Coba lagi?'}
function luka(v,n,t){if(!hidup(v)||kebal(v))return;if(bang(v))n*=1+T/90;const s=Math.min(v.sh,n);v.sh-=s;n-=s;if(n<=0)return;v.hp-=n;v.rc=0;if(v.hp>0)return;
for(const h of U)if(h.k=='hero'&&h.t==t&&d(h,v)<450){h.xp+=v.k=='min'?1:5;while(h.xp>=h.lv*5){h.xp-=h.lv*5;h.lv++;h.max+=80;h.hp+=hidup(h)?80:0;h.dmg+=7}}
if(v.k=='hero'){v.mati++;v.dead=Math.min(40,1+v.mati*4)}
if(v.k=='base')akhir(v.t==1)}
function jalan(u,dx,dy,dt){const n=Math.hypot(dx,dy);if(n<.1)return;u.fx=dx/n;u.fy=dy/n;u.w=.12;if(Math.abs(dx)>.1)u.hd=Math.sign(dx);const s=u.spd*dt*Math.min(1,n);u.x=Math.max(30,Math.min(W-30,u.x+u.fx*s));u.y=Math.max(40,Math.min(H-40,u.y+u.fy*s))}
function skill(u,i){if(!on||u.sc[i]>0||!hidup(u))return;const[tp,p0,cd]=u.h.s[i],p=p0+u.lv*10,m=dekat(u,420,v=>v.k=='hero')||dekat(u,420);
if(tp=='area'){if(!m)return;rains.push({x:m.x,y:m.y,s:.7,dmg:p,t:u.t})}
else if(tp=='tembak'){let ax=u.fx,ay=u.fy;if(m){const n=d(u,m)||1;ax=(m.x-u.x)/n;ay=(m.y-u.y)/n}shots.push({x:u.x,y:u.y,vx:ax*500,vy:ay*500,life:.85,dmg:p,t:u.t,kena:new Set})}
else if(tp=='lompat'){jalan(u,u.fx,u.fy,1);for(const v of U)if(v.t!=u.t&&d(u,v)<70+v.r)luka(v,p,u.t)}
else if(tp=='perisai'){u.sh=p;u.sht=4}
else for(const v of U)if(v.t==u.t&&v.k=='hero'&&hidup(v)&&d(u,v)<220){v.hp=Math.min(v.max,v.hp+p);v.born=.6}
u.an=[tp,.6];if(m)u.hd=m.x<u.x?-1:1;u.rc=0;u.sc[i]=cd;if(u==me)nada(i==2?220:520+i*180,i==2?.5:.15,'sawtooth',.1)}
function update(dt){if((T+=dt)>=360)return akhir(nilai(0)>nilai(1));
if((wave-=dt)<=0){wave=14;for(const t of[0,1])for(let i=0;i<3;i++)unit(t,'min',t?W-150:150,170+i*40,190+T,14+T/5,i==2?130:30,1,60,11)}
for(const u of U){if(!on)return;
if(u.k=='hero'){u.sc=u.sc.map(v=>Math.max(0,v-dt));if((u.sht-=dt)<=0)u.sh=0;
if(!hidup(u)){if((u.dead-=dt)<=0){u.hp=u.max;u.x=u.t?W-180:180;u.y=210;u.born=1.2}continue}
if(Math.hypot(u.x-(u.t?W-90:90),u.y-210)<150)u.hp=Math.min(u.max,u.hp+90*dt)}
if(!hidup(u))continue;u.cd-=dt;u.born-=dt;u.w-=dt;if(u.an&&(u.an[1]-=dt)<=0)u.an=0;
const m=bang(u)&&dekat(u,u.range,v=>v.k=='min')||dekat(u,u.range);
if(m&&u.cd<=0){u.cd=u.rate;u.an=['serang',.3];u.hd=m.x<u.x?-1:1;shots.push({x:u.x,y:u.y,v:m,dmg:u.dmg*(u.k=='min'&&bang(m)?2:1),t:u.t})}
if(u==me){const dx=jx+(keys.d||0)-(keys.a||0),dy=jy+(keys.s||0)-(keys.w||0);jalan(u,dx,dy,dt);if(Math.hypot(dx,dy)>.1)u.rc=0;else if(u.rc>0&&(u.rc-=dt)<=0){u.x=180;u.y=210;u.born=1.2}}
else if(u.k=='hero'){const rumah=u.t?W-90:90,di=Math.abs(u.x-rumah)<150;
if(u.hp<u.max*.3||di&&u.hp<u.max*.85)jalan(u,rumah-u.x,210-u.y,dt);else{
const g=dekat(u,330,v=>v.k!='base'&&v.k!='tower');
if(g){if(d(u,g)>u.range)jalan(u,g.x-u.x,g.y-u.y,dt);if(g.k=='hero')for(let i=0;i<3;i++)skill(u,i)}
else if(!m){const k=U.filter(v=>v.t==u.t&&v.k=='min'&&hidup(v)).map(v=>v.x),depan=k.length?(u.t?Math.min(...k):Math.max(...k)):(u.t?W-600:600),gx=depan+(u.t?30:-30);if(Math.abs(gx-u.x)>10)jalan(u,gx-u.x,0,dt)}}}
else if(u.k=='min'&&!m){const g=dekat(u,200)||dekat(u,W,bang);if(g)jalan(u,g.x-u.x,g.y-u.y,dt)}}
for(const s of shots){if(s.v){const n=d(s,s.v),g=600*dt;if(n<=g){luka(s.v,s.dmg,s.t);s.life=-1}else{s.x+=(s.v.x-s.x)/n*g;s.y+=(s.v.y-s.y)/n*g}}
else{s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;for(const v of U)if(v.t!=s.t&&!s.kena.has(v)&&d(s,v)<v.r+10){s.kena.add(v);luka(v,s.dmg*(bang(v)?.3:1),s.t)}}}
shots=shots.filter(s=>!(s.life<0));
for(const r of rains)if((r.s-=dt)<=0)for(const v of U)if(v.t!=r.t&&d(r,v)<90+v.r)luka(v,r.dmg,r.t);
rains=rains.filter(r=>r.s>0);U=U.filter(u=>hidup(u)||u.k=='hero'||u.k=='base')}
function oval(px,py,r,col,garis){x.beginPath();x.ellipse(px,py,r,r*TILT,0,0,7);if(garis){x.strokeStyle=col;x.lineWidth=4;x.stroke()}else{x.fillStyle=col;x.fill()}}
function tulis(s,px,py,f){x.fillStyle='#fff';x.font='bold '+f+'px system-ui';x.textAlign='center';x.fillText(s,px,py)}
function garis(col,w,...p){x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()}
function bulat(col,a,b,r){x.fillStyle=col;x.beginPath();x.arc(a,b,r,0,7);x.fill()}
function aksi(u,el,px,py){const a=u.an?u.an[0]:'',p=u.an?1-u.an[1]/(a=='serang'?.3:.6):0,k=Math.sin(Math.min(1,p)*3.14),t=performance.now()/90,s=u.w>0?Math.sin(t):0,n=u.h.badan?u.h.n:'';
x.save();x.translate(px,py-Math.abs(s)*3-(a=='lompat'?k*40:0));x.scale(u.hd||(u.t?-1:1),1);if(!n)x.rotate(a=='serang'||a=='tembak'?k*.25:s*.06);
const tw=64*el.width/el.height;x.drawImage(el,-tw/2,-64-(!n&&a=='sembuh'?k*8:0),tw,64);
if(n){x.scale(.5,.5);x.translate(-48,-128);let L=[22-s*8,84],R=[74+s*8,80],putar=0;
if(a=='serang'){if(n=='Bara'){R=[64+k*24,44+p*40];putar=-1+p*2.6}else if(n=='Sekar'){R=[88,62];L=[68-k*30,62]}else R=[74+k*18,70-k*12]}
if(a=='tembak'){R=[92,58];L=n=='Sekar'?[36,58]:[80,70]}
if(a=='area'){R=[72,20];L=[86,46];if(n=='Bara')putar=p*6.3;if(n=='Gatra'){L=[40,30];R=[76,30+p*60]}}
if(a=='sembuh'){L=[16,22];R=[80,22]}
if(a=='perisai'){L=[70,74];R=[82,58]}
if(a=='lompat'){L=[8,58];R=[84,46];putar=.8}
garis('#c98a62',8,32,62,L[0],L[1]);garis('#c98a62',8,64,62,R[0],R[1]);bulat('#e8ad80',L[0],L[1],6);
x.save();x.translate(R[0],R[1]);x.rotate(putar);
if(n=='Bara'){garis('#d9dee6',8,0,0,14,-46);garis('#5a3a20',6,-8,-4,12,4)}
if(n=='Gatra'){x.fillStyle='#8aa6b8';x.beginPath();x.moveTo(-14,-20);x.lineTo(16,-16);x.lineTo(12,18);x.lineTo(0,28);x.lineTo(-12,16);x.fill();garis('#f2c14e',4,1,-14,1,20)}
if(n=='Tirta'){garis('#8b5a2b',6,0,30,0,-34);bulat('#6ff0c0',0,-38,a?13:9)}
if(n=='Sekar'){garis('#8b5a2b',5,-6,-32,8,-18,12,0,8,18,-6,32);garis('#eee',2,-6,-32,a=='serang'||a=='tembak'?L[0]-R[0]:-6,0,-6,32)}
if(n=='Wulan'){bulat('#ffb347',4,-12,a?10+k*8:9);bulat('#ff6a3d',4,-12,5)}
x.restore();bulat('#e8ad80',R[0],R[1],6)}
x.restore();
if(a=='sembuh'){x.fillStyle='#8dffb0';for(let i=0;i<4;i++){const f=(p+i/4)%1,gx=px-24+i*16,gy=py-20-f*60;x.fillRect(gx-2,gy-7,4,14);x.fillRect(gx-7,gy-2,14,4)}}}
function draw(){const w=c.clientWidth,h=c.clientHeight,q=devicePixelRatio||1;if(c.width!=Math.round(w*q)||c.height!=Math.round(h*q)){c.width=Math.round(w*q);c.height=Math.round(h*q)}
x.setTransform(q,0,0,q,0,0);x.fillStyle='#12352b';x.fillRect(0,0,w,h);if(!me)return;
const z=Math.min(w/620,h/420,1.6)*(w<h?1.35:1),vw=w/z;x.translate(-Math.max(0,Math.min(W-vw,me.x-vw/2))*z,h*.45-H*TILT*z/2);x.scale(z,z);
x.fillStyle='#2f7a4f';x.fillRect(0,0,W,H*TILT);x.fillStyle='#c9a66b';x.fillRect(0,130*TILT,W,160*TILT);
for(let i=0;i<W;i+=90){oval(i+20,8,34,'#1d5a3c');oval(i+60,H*TILT,38,'#1d5a3c')}
for(const r of rains)oval(r.x,r.y*TILT,90,'#fff3a466');
for(const u of[...U].sort((a,b)=>a.y-b.y)){if(!hidup(u))continue;const px=u.x,py=u.y*TILT,col=COL[u.t],t=u.k=='base'?70:u.k=='tower'?90:u.k=='hero'?30:12;
oval(px,py,u.r*1.2,'#0004');if(u==me)oval(px,py,u.r*1.3,'#fff',1);
let atas=py-t-u.r;const el=u.h&&u.h.el;
if(el&&el.complete&&el.naturalWidth){oval(px,py,u.r,col,1);aksi(u,el,px,py);atas=py-64}
else{x.fillStyle=bang(u)?'#7b867d':col;x.fillRect(px-u.r*.65,py-t,u.r*1.3,t);oval(px,py-t-(u.k=='hero'?u.r*.4:0),u.r*.75,col)}
const bw=u.r*2.4,by=atas-10;x.fillStyle='#000a';x.fillRect(px-bw/2,by,bw,5);x.fillStyle=kebal(u)?'#aaa':col;x.fillRect(px-bw/2,by,bw*u.hp/u.max,5);
if(u.h)tulis(u.h.n+' '+u.lv,px,by-4,11);if(u.sh>0)oval(px,py-20,u.r*1.6,'#bde9ff',1);
if(u.rc>0){const f=(performance.now()/900)%1;oval(px,py,36,'#7ff6ff',1);oval(px,py-f*80,28,'#7ff6ff',1)}
if(u.born>0){const f=Math.min(1,u.born/1.2);x.globalAlpha=f;x.fillStyle='#fff6b0';x.fillRect(px-20*f,py-150,40*f,150);oval(px,py,20+(1-f)*60,'#fff6b0',1);x.globalAlpha=1}}
for(const s of shots)oval(s.x,s.y*TILT-18,s.v?5:11,s.t?'#ffd0a8':'#eaffb0');
x.setTransform(q,0,0,q,0,0);const s=Math.max(0,Math.ceil(360-T));tulis(Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),w/2,28,18);if(!hidup(me))tulis('Hidup lagi dalam '+Math.ceil(me.dead),w/2,60,22)}
const B=[...document.querySelectorAll('#sk button')];B.slice(0,3).forEach((b,i)=>b.onpointerdown=()=>skill(me,i));
const pulang=()=>{if(on&&hidup(me))me.rc=3};$('#pulang').onpointerdown=pulang;
const joy=$('#joy'),knob=$('#knob');let pid=null;
function geser(e){const r=joy.getBoundingClientRect(),a=(e.clientX-r.left-55)/45,b=(e.clientY-r.top-55)/45,n=Math.max(1,Math.hypot(a,b));jx=a/n;jy=b/n;knob.style.transform=`translate(${jx*35}px,${jy*35}px)`}
joy.onpointerdown=e=>{pid=e.pointerId;joy.setPointerCapture(pid);geser(e)};joy.onpointermove=e=>{if(e.pointerId==pid)geser(e)};
joy.onpointerup=joy.onpointercancel=()=>{pid=null;jx=jy=0;knob.style.transform=''};
onkeydown=e=>{if(!on)return;const k=e.key.toLowerCase();keys[k]=1;const i=['j','k','l'].indexOf(k);if(i>=0)skill(me,i);if(k=='b')pulang()};
onkeyup=e=>keys[e.key.toLowerCase()]=0;onblur=()=>keys={};
