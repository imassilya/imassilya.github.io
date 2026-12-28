import * as T from 'three';
/* хаос -> порядок -> точка. Прогресс приходит из window.HP (0..1) */
const cv=document.getElementById('haos'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,{lerp:mix,clamp}=T.MathUtils;
const S=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},E=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},rnd=n=>{const x=Math.sin(n*127.1+3.3)*43758.5453;return x-Math.floor(x)};
let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch{document.documentElement.classList.add('no3d')}
if(R){await Promise.race([Promise.all(['500 40px Onest','800 40px Onest'].map(f=>document.fonts.load(f,'Аа1'))),new Promise(r=>setTimeout(r,1500))]).catch(()=>{});
const W=540,H=360,small=innerWidth<821,K=small?.6:1;
const card=(bg,draw)=>{const c=document.createElement('canvas');c.width=W*K;c.height=H*K;const g=c.getContext('2d');g.scale(K,K);g.beginPath();g.roundRect(3,3,W-6,H-6,26);g.fillStyle=bg;g.fill();g.save();g.clip();draw(g);g.restore();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.generateMipmaps=true;return t};
const tx=(g,s,x,y,z,c='#15171a',w=800,sk=0)=>{g.save();g.translate(x,y);if(sk)g.transform(1,-.05,-.18,1,0,0);g.fillStyle=c;g.font=`${w} ${z}px Onest,sans-serif`;String(s).split('\n').forEach((l,i)=>g.fillText(l,0,i*z*1.14));g.restore()};
const ln=(g,x1,y1,x2,y2,c,w=4)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
const phone=(g,x,y,s,c)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=c;g.beginPath();g.moveTo(6.6,10.8);g.bezierCurveTo(8,13.6,10.4,16,13.2,17.4);g.lineTo(15.4,15.2);g.bezierCurveTo(15.7,14.9,16.1,14.8,16.4,14.9);g.bezierCurveTo(17.6,15.3,18.8,15.5,20,15.5);g.bezierCurveTo(20.6,15.5,21,15.9,21,16.5);g.lineTo(21,20);g.bezierCurveTo(21,20.6,20.6,21,20,21);g.bezierCurveTo(10.6,21,3,13.4,3,4);g.bezierCurveTo(3,3.4,3.4,3,4,3);g.lineTo(7.5,3);g.bezierCurveTo(8,3,8.5,3.4,8.5,4);g.bezierCurveTo(8.5,5.2,8.7,6.4,9.1,7.6);g.closePath();g.fill();g.restore()};
/* беспорядок: чем живёт владелец без системы */
const A=[
card('#ffd84a',g=>{tx(g,'Перезвонить\nМарине!!!',44,140,68,'#2b2410',800,1);ln(g,44,268,372,250,'#d63b2f',8)}),
card('#2a1213',g=>{phone(g,36,96,7,'#ff5b52');tx(g,'Пропущенные',216,150,42,'#ffb3ae',500);tx(g,'4',214,272,120,'#ff5b52')}),
card('#ffffff',g=>{g.fillStyle='#e9edf1';g.beginPath();g.roundRect(34,64,430,150,30);g.fill();tx(g,'А на субботу\nесть окошко?',64,128,50,'#15171a',500);tx(g,'не отвечено 3 часа',38,290,34,'#e0463a',500)}),
card('#f7f4ec',g=>{for(let y=0;y<9;y++)ln(g,0,40*y+20,540,40*y+20,'#c9d8ea',2);tx(g,'15:00 Оля',46,92,52,'#2443a8',500,1);tx(g,'16:00 ?',150,176,52,'#2443a8',500,1);tx(g,'отмена',250,262,52,'#d63b2f',800,1);ln(g,40,76,310,66,'#d63b2f',7);ln(g,140,162,340,150,'#d63b2f',7)}),
card('#ffffff',g=>{g.fillStyle='#1d7044';g.fillRect(0,0,540,62);tx(g,'заявки_новая_финал2.xlsx',28,43,30,'#fff',500);for(let i=1;i<5;i++){ln(g,0,62+i*60,540,62+i*60,'#d5dbd6',2);ln(g,i*130,62,i*130,360,'#d5dbd6',2)}tx(g,'######',20,106,30,'#c0392b',500);tx(g,'Игорь',150,166,30);tx(g,'######',280,166,30,'#c0392b',500);tx(g,'кто это?',150,286,30,'#c0392b',500)}),
card('#ff9fc4',g=>tx(g,'Оплатила\nили нет?',48,150,78,'#3b0f22',800,1)),
card('#d9f7c8',g=>{tx(g,'Алло, вы вообще\nработаете?',42,130,54,'#17301a',500);tx(g,'23:48',400,316,32,'#5d8a54',500)}),
card('#ffffff',g=>{tx(g,'Суббота',38,70,40,'#8a8f96',500);g.fillStyle='#ff6b57';g.beginPath();g.roundRect(36,98,300,96,14);g.fill();g.fillStyle='#ffb02e';g.beginPath();g.roundRect(170,140,330,100,14);g.fill();tx(g,'15:00 Анна',58,140,38,'#fff');tx(g,'15:00 Ирина',196,204,38);tx(g,'две записи на одно время',38,312,32,'#e0463a',500)}),
card('#eef1f4',g=>{ln(g,0,10,270,190,'#c3cad2',5);ln(g,540,10,270,190,'#c3cad2',5);tx(g,'RE: RE: RE: прайс',52,290,48)}),
card('#1f6f54',g=>{for(let i=0;i<30;i++){const h=14+rnd(i+90)*110;g.fillStyle=i<9?'#fff':'#ffffff77';g.fillRect(150+i*12,150-h/2,6,h)}g.fillStyle='#fff';g.beginPath();g.arc(82,150,44,0,7);g.fill();g.fillStyle='#1f6f54';g.beginPath();g.moveTo(70,126);g.lineTo(104,150);g.lineTo(70,174);g.fill();tx(g,'голосовое, 3:47',44,296,44,'#fff',500)}),
card('#8fd4ff',g=>tx(g,'Скинуть цену\nИгорю\n(какому?)',42,104,64,'#0a2a3d',800,1)),
card('#17191d',g=>{g.fillStyle='#ff453a';g.beginPath();g.roundRect(44,72,260,150,75);g.fill();tx(g,'99+',76,178,92,'#fff');tx(g,'непрочитанных',46,296,46,'#c9ced4',500)}),
card('#fffdf6',g=>{tx(g,'ЧЕК',210,64,40,'#15171a');for(let i=0;i<4;i++){ln(g,40,104+i*44,300-rnd(i)*80,104+i*44,'#b8b5ab',8);ln(g,430,104+i*44,500,104+i*44,'#b8b5ab',8)}tx(g,'сдача 350?',150,322,46,'#d63b2f',800,1)}),
card('#ffb03b',g=>tx(g,'Где заказ\n№27?!',46,150,84,'#2d1900',800,1))];
/* порядок: четыре ровные группы */
const C=['#ff8fb6','#ff9d66','#5fd49a','#39b4f2'],TT=[['Записана','Записан','Запись'],['Заявка №14','Заявка №15','Заявка №16'],['Оплачено','Оплачено','Оплачено'],['Напомнили','Напомнили','Напомнили']],TS=[['Марина, сб, 15:00','Олег, вс, 11:30','Анна, пн, 18:00'],['ремонт ванной','кухня, 12 м²','под ключ'],['3 270 ₽','1 780 ₽','2 000 ₽'],['за сутки','за 2 часа','ответ: «Приду»']];
const B=C.map((c,k)=>TT[k].map((t,i)=>card(c,g=>{g.fillStyle='#0f1216';g.beginPath();g.arc(74,84,38,0,7);g.fill();g.strokeStyle=c;g.lineWidth=9;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(57,85);g.lineTo(70,98);g.lineTo(93,70);g.stroke();tx(g,t,36,226,72,'#0f1216');tx(g,TS[k][i],38,298,44,'#0f1216cc',500)})));
const sc=new T.Scene,cam=new T.PerspectiveCamera(34,1,.1,90);cam.position.z=20;const TAN=Math.tan(17*Math.PI/180);
const geo=new T.PlaneGeometry(1.5,1,14,6),VS=`uniform float uB,uP;varying vec2 vU;varying vec3 vP;void main(){vU=uv;vec3 p=position;p.z+=uB*(p.x*p.x*.42+sin(p.y*3.+uP)*.09+p.x*p.y*.25);vec4 m=modelViewMatrix*vec4(p,1.);vP=m.xyz;gl_Position=projectionMatrix*m;}`,FS=`uniform sampler2D a,b;uniform vec3 uF;uniform float uD,uO;varying vec2 vU;varying vec3 vP;void main(){bool f=gl_FrontFacing;vec4 c=f?texture2D(a,vU):texture2D(b,vec2(1.-vU.x,vU.y));if(c.a<.4)discard;vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));float l=.62+.5*abs(dot(n,normalize(vec3(-.35,.55,.75))));vec3 k=c.rgb*mix(l,1.,uO);k=mix(k,uF,clamp((-vP.z-20.5)/19.,0.,.86)*(1.-uO));k=mix(k,uF,uD);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`;
const N=72,it=[],F=new T.Color('#0b0b0d');
for(let i=0;i<N;i++){const k=i%4,m=new T.Mesh(geo,new T.ShaderMaterial({side:2,vertexShader:VS,fragmentShader:FS,uniforms:{a:{value:A[i%14]},b:{value:B[k][Math.floor(i/4)%3]},uB:{value:1},uP:{value:rnd(i)*6},uF:{value:F},uD:{value:0},uO:{value:0}}}));m.frustumCulled=false;sc.add(m);
 it.push({m,k,j:Math.floor(i/4),far:i%3===0,a:rnd(i)*6.283,r:rnd(i+.4),z:rnd(i+.7),sp:(.5+rnd(i+7))*(rnd(i+9)>.5?1:-1),s:.95+rnd(i+5)*.75,rx:(rnd(i+11)-.5)*1.5,ry:(rnd(i+12)-.5)*1.5,rz:(rnd(i+13)-.5)*1.7,d:rnd(i+17),ox:0,oy:0})}
let Q=1,w=0,h=0,mob=false,VW=1,VH=1;const size=()=>{w=cv.clientWidth;h=cv.clientHeight;mob=w<821;R.setPixelRatio(Math.min(devicePixelRatio,1.6)*Q);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();VH=2*20*TAN;VW=VH*cam.aspect};size();addEventListener('resize',size);
let p=0,first=true,mx=0,my=0,t0=0;const q1=new T.Quaternion,q2=new T.Quaternion,e=new T.Euler,P0=new T.Vector3,P1=new T.Vector3,dotEl=document.getElementById('tochka'),dark=new T.Color('#0b0b0d'),light=new T.Color('#f3f1ec');
function draw(t){if(!t0)t0=t;const T0=t*.001;p+=((window.HP||0)-p)*(first||calm?1:.14);first=false;mx+=((window.MX||0)-mx)*.06;my+=((window.MY||0)-my)*.06;
 const intro=calm?1:1-Math.pow(1-clamp((t-t0)/1500,0,1),4);F.copy(dark).lerp(light,S(.2,.34,p));
 /* где точка на экране */const r=dotEl.getBoundingClientRect(),cr=cv.getBoundingClientRect(),dx=((r.left+r.width/2-cr.left)/w-.5)*VW,dy=(.5-(r.top+r.height/2-cr.top)/h)*VH;
 const cols=mob?6:12,rows=N/cols,cw=mob?VW*.94/6:Math.min(VW*.93/12,1.72),ch=cw/1.5,gap=mob?.1:.12,rowH=mob?Math.min(ch+gap,(VH*.635-.45)/12):ch+gap,wallH=rows*rowH,topY=mob?VH*.5-VH*.36:VH*.5-VH*.40,act=window.CAT??-1;let land=0;
 for(const o of it){const u=o.m.material.uniforms,k=E(.09+o.d*.13,.25+o.d*.13,p),c=E(.62+o.d*.09,.74+o.d*.09,p);
  /* хаос: летают вокруг заголовка */const a=o.a+T0*.045*o.sp+p*2.2*o.sp,rr=o.far?.25+o.r*1.1:(mob?1.02:1.05)+o.r*.42,z=(o.far?-15+o.z*8:-3+o.z*6)-(1-intro)*30,pz=(20-z)/20;let x=Math.cos(a)*VW*.5*rr*(o.far?1:mob?.98:.86)*pz,y=Math.sin(a)*VH*.5*rr*(o.far?1:.88)*pz+Math.sin(T0*.7+o.a*3)*.25;
  if(!calm){const qx=mx*VW*.5*pz,qy=-my*VH*.5*pz,ddx=x-qx,ddy=y-qy,d=Math.hypot(ddx,ddy)||1,f=window.PT?Math.max(0,1-d/3.4)*2.1:0;o.ox+=(ddx/d*f-o.ox)*.08;o.oy+=(ddy/d*f-o.oy)*.08;x+=o.ox;y+=o.oy}
  P0.set(x,y,z);e.set(o.rx+Math.sin(T0*.5*o.sp+o.a)*.4,o.ry+Math.cos(T0*.42*o.sp+o.a)*.5,o.rz+T0*.05*o.sp);q1.setFromEuler(e);
  /* порядок: ровная стена по группам */const g=mob?(o.j%18):o.j,cc=mob?g%6:o.k*3+g%3,rw=mob?o.k*3+Math.floor(g/6):Math.floor(g/3);P1.set((cc-(cols-1)/2)*(cw+(mob?0:.0))*1.0,topY-rowH*(rw+.5)-(mob?o.k*.1:0),0);if(!mob)P1.x+=(o.k-1.5)*.14;e.set(0,Math.PI,0);q2.setFromEuler(e);
  const arc=Math.sin(k*Math.PI);o.m.position.lerpVectors(P0,P1,k);o.m.position.z+=arc*(2+o.r*3);o.m.quaternion.slerpQuaternions(q1,q2,k);let s=mix(o.s*(mob?.78:1.12),mob?Math.min((cw-gap*.6)/1.5,rowH*.9):(cw-gap*.6)/1.5,k);
  /* точка: всё сжимается в неё */if(c>0){const an=(1-c)*(2.4+o.d)*(o.k%2?1:-1),lx=o.m.position.x-dx,ly=o.m.position.y-dy,q=(1-c);o.m.position.set(dx+(lx*Math.cos(an*c)-ly*Math.sin(an*c))*q,dy+(lx*Math.sin(an*c)+ly*Math.cos(an*c))*q,Math.sin(c*Math.PI)*2.5);o.m.rotateZ(c*5*(o.d-.5));s*=1-c*.96}
  if(c>.985)land++;o.m.visible=c<.985;o.m.scale.setScalar(s*(k<.01?intro:1));u.uB.value=(1-k)*(.8+.5*Math.sin(T0*.8+o.a));u.uO.value=k;const dm=act>=0&&o.k!==act&&k>.95&&c<.02?.72:0;u.uD.value+=(dm-u.uD.value)*(calm?1:.14)}
 cam.position.x=mx*.5*(1-S(.1,.3,p));cam.position.y=-my*.35*(1-S(.1,.3,p));cam.lookAt(0,0,0);R.render(sc,cam);window.onHaos&&window.onHaos(p,land/N)}
/* если устройство не успевает, снижаем чёткость, а не скорость */
let lt=0,av=16,cn=0;const loop=t=>{if(!window.HOLD&&window.H_ON!==false){draw(t);const d=t-lt;if(d<200){av+=(d-av)*.05;if(++cn>60&&av>23&&Q>.5){Q-=.2;cn=0;av=16;size()}}}lt=t;requestAnimationFrame(loop)};requestAnimationFrame(loop);window.__h=(x,t=4000)=>{window.HP=x;first=true;t0=1;draw(t)};document.documentElement.classList.add('ok3d')}
