/* Čelične trake: jedna ista geometrija se savija iz toka u kovani ukras, pa u šipke kapije.
   Svaka traka je kriva zadata zakrivljenošću, zato se pri prelazu savija kao pravi metal. */
import * as THREE from './lib/three.module.min.js';
const N=6,SEG=innerWidth<820?190:250,RAD=18,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// stanje: x,y,z početak; a ugao; L dužina; w,t poluširina i poludebljina; c0,c1,f,p talas; ct,q uvijanje kraja; cb,qb uvijanje početka; tw uvrtanje; e oblik preseka
const K=['x','y','z','a','L','w','t','c0','c1','f','p','ct','q','cb','qb','tw','r'];
const S=(o)=>K.map(k=>o[k]??0);
const flow=(o,amp,f,p,sl)=>S({...o,f,p,c1:amp*6.283*f/o.L,a:sl-amp*Math.cos(p),qb:6});
let dimW=360,dimH=190,eW=360,eH=190;
const palm=(i,h,m)=>{const s=i%2?1:-1,j=i>>1,k=m?Math.min(.62,h*.172):1.02;return S({x:s*(.16+j*.05)*k,y:(m?-2.9:-5.4)+j*.3*k,z:-j*.55*k,a:Math.PI/2-s*(.05+j*.13),L:[13.9,11.4,8.6][j]*k,w:[.34,.27,.22][j]*k,t:(.23-j*.03)*k,c0:-s*(.02+j*.05)/k,f:1,ct:-s*[2.6,3.1,3.8][j]/k,q:3.4,qb:6})};
/* kapija: cx sredina, W poluširina, y0 dno, H visina šipke */
const gateBox=(n,h,m)=>{if(n===4){const W=m?h*.6:Math.min(h*.5,4.7);return{cx:0,W,y0:m?-2.7:-3.7,H:m?h*1.5:5.9}}
 const W=(m?h*.5:Math.min(h*.36,3.5))*Math.min(1.12,Math.max(.42,eW/460)),H=(m?1.75:6.2)*Math.min(1.2,Math.max(.4,eH/215));return{cx:m?0:h*.5,W,y0:m?-3.75:-4.1,H}};
const gateBar=(n)=>(i,h,m)=>{const g=gateBox(n,h,m),u=i/5*2-1,k=m?.62:1;return S({x:g.cx+u*g.W*.93,y:g.y0,a:Math.PI/2,L:g.H*(1+.2*Math.cos(u*1.35))+1.7*(m?.5:1),w:.13*(m?.5:1),t:.13*(m?.5:1),f:1,ct:(i<3?1:-1)*(m?11:5.2),q:13,qb:6,tw:5+(i%2),r:.785})};
const STATES=[
 // 0 tok
 (i,h,m)=>m?flow({x:-h-1.6,y:-5.9+i*.58-(i%2)*.3,z:-i*.5+(i%2)*1.3,L:(h*2+6)*1.12,w:[.56,.46,.66,.36,.52,.28][i],t:.18,tw:.16*(i%2?1:-1),r:.2+.22*i},.6+i*.045,.92,2.5+i*.17,.36-i*.03)
  :flow({x:-h-1.6,y:-2-i*.8-(i%2)*.4,z:-i*.5+(i%2)*1.3,L:(h*2+6)*1.12,w:[.62,.5,.74,.4,.58,.32][i],t:.19,tw:.16*(i%2?1:-1),r:.2+.22*i},.56+i*.04,.98,5.75+i*.16,.21-i*.04),
 // 1 mirniji luk
 (i,h,m)=>flow({x:-h-1.6,y:(m?1.7:5.2)-i*(m?.7:1.05),z:-i*.45-1.2,L:(h*2+6)*1.1,w:[.36,.54,.3,.48,.34,.42][i],t:.16,tw:.4*(i%2?1:-1),r:.3*i},.42+i*.05,.9,.2+i*.2,-.13+i*.03),
 // 2 ravne šipke
 (i,h,m)=>S({x:-(m?h*.8:5.6),y:(m?.9:1.9)-i*(m?.46:.78),z:0,a:0,L:m?h*1.6:11.2,w:m?.1:.17,t:m?.1:.17,f:1,qb:6,q:3,r:.785}),
 palm,gateBar(4),gateBar(5),
 // 6 tok na kraju
 (i,h,m)=>flow({x:-h-1.6,y:(m?-3.6:-3.1)+i*(m?.42:.62),z:-i*.5+(i%2)*1.2,L:(h*2+6)*1.12,w:[.5,.4,.6,.34,.48,.28][i],t:.17,tw:.2*(i%2?1:-1),r:.3*i},.5+i*.05,1.05,1.4+i*.2,.02+i*.03)
];
function env(r,dark){const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d'),G=(y0,y1,s)=>{const l=g.createLinearGradient(0,y0,0,y1);s.forEach(([o,k])=>l.addColorStop(o,k));return l};
 if(!dark){g.fillStyle=G(0,512,[[0,'#e9ebf0'],[.16,'#c3c6cf'],[.3,'#8d919c'],[.4,'#4c4f59'],[.47,'#1d1f26'],[.5,'#dfe2e8'],[.55,'#f4f5f8'],[.63,'#a4a8b3'],[.74,'#5c606b'],[.84,'#31343c'],[.92,'#8f939e'],[1,'#d5d8df']]);g.fillRect(0,0,1024,512);
  const spot=(x,y,rx,ry,k)=>{g.save();g.translate(x,y);g.scale(rx,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,k);q.addColorStop(1,k.slice(0,7)+'00');g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()};
  spot(250,170,150,60,'#f3f4f7ee');spot(620,345,170,44,'#e8eaefdd');spot(768,256,240,52,'#565a66ee');spot(800,190,150,24,'#ffffffff');spot(690,322,110,18,'#f2f3f6ff');spot(660,226,70,13,'#ff9f78dd');spot(735,222,80,11,'#7fd2ffdd');spot(850,292,90,13,'#b79bffcc');spot(905,300,60,10,'#ffc2a5cc');spot(480,236,120,24,'#ff8a52ee');spot(570,252,110,22,'#4fb4f5ee');spot(900,228,120,22,'#f2b23fdd');spot(90,300,130,28,'#ff9d6bcc');spot(330,250,110,20,'#5bbde8cc')}
 else{g.fillStyle=G(0,512,[[0,'#1a1b20'],[.3,'#0b0b0e'],[.5,'#050506'],[.75,'#0e0e12'],[1,'#17171c']]);g.fillRect(0,0,1024,512);
  const strip=(x,y,w,h,k)=>{const l=g.createLinearGradient(0,y,0,y+h);l.addColorStop(0,k+'00');l.addColorStop(.5,k);l.addColorStop(1,k+'00');g.fillStyle=l;g.fillRect(x,y,w,h)};
  const soft=(x,y,rx,ry,k)=>{g.save();g.translate(x,y);g.scale(rx,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,k);q.addColorStop(1,k.slice(0,7)+'00');g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()};soft(768,196,250,96,'#c9cbd8');soft(640,300,170,60,'#6f7284');soft(880,320,150,50,'#8d8fa3');strip(640,168,250,34,'#ffffff');strip(700,296,160,22,'#e6e7f2');strip(60,90,300,70,'#ffffff');strip(470,70,190,90,'#f4f5ff');strip(760,130,230,46,'#ffffff');strip(140,330,330,60,'#c9ccda');strip(620,350,300,44,'#ffffff');strip(400,226,120,20,'#ffab7d');strip(530,240,110,18,'#8ccfff');strip(930,232,94,18,'#bda6ff')}
 const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;const p=new THREE.PMREMGenerator(r),o=p.fromEquirectangular(t).texture;t.dispose();p.dispose();return o}
const RP=[...Array(RAD+1)].map((_,j)=>{const t=j/RAD*6.2832,c=Math.cos(t),d=Math.sin(t),e=.55,p=(v,k)=>Math.sign(v)*Math.abs(v)**k;return[p(c,e),p(d,e),p(c,2-e),p(d,2-e)]});

let R,cam,scene,mat,E0,E1,bars=[],rails=[],orn=[],GL,GR,D=23.5,hw=8,mob=false,dk=0,cv,base=null,U={heat:{value:0},hot:{value:0},ht:{value:0}};
/* ciljne i trenutne vrednosti */
const T={m:0,dark:0,thick:1,heat:0,rough:.13,ry:0,rx:0,open:0,cz:1,spin:0,ox:0,oy:0},V={...T,grow:0};let px=0,py=0,run=false,born=0,last=0;
/* usijane trake na početku strane: jačina i mesto žara po traci */
const HOT=[0,.62,0,0,.5,0];
function build(_,bi=-1){const g=new THREE.BufferGeometry(),n=(SEG+1)*(RAD+1),ix=[];g.setAttribute('aH',new THREE.BufferAttribute(new Float32Array(n).fill(bi>=0&&bi<N?HOT[bi]:0),1));g.setAttribute('aU',new THREE.BufferAttribute(Float32Array.from({length:n},(_,k)=>Math.floor(k/(RAD+1))/SEG),1));g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(n*3),3).setUsage(THREE.DynamicDrawUsage));
 for(let i=0;i<SEG;i++)for(let j=0;j<RAD;j++){const a=i*(RAD+1)+j,b=a+RAD+1;ix.push(a,a+1,b,b,a+1,b+1)}g.setIndex(ix);const o=new THREE.Mesh(g,mat);o.frustumCulled=false;return o}
const ease=t=>t*t*(3-2*t);
/* meni: oblik prelazi pravo u oblik, bez prolaska kroz one između */
const MD=2.5,CUR=[];let mt=null,mp=1,ms=0,me=0,FR=null,sc=0,s0=0;
function menuMorph(t){if(!Metal.soft){mt=null;FR=null;return}if(mt===null){mt=T.m;me=V.m;FR=null;return}if(T.m!==mt){mt=T.m;FR=CUR.map(x=>x.slice());s0=sc;ms=t}if(FR){mp=calm?1:Math.min(1,(t-ms)/MD)}}
function shape(o,i,time){const m=Math.max(0,Math.min(STATES.length-1.0001,V.m)),k=Math.floor(m),st=i*.045,f=ease(Math.min(1,Math.max(0,(m-k)*(1+.225)-st))),A=base[k][i],B=base[k+1][i],v={};if(FR){const q=(1-Math.cos(Math.PI*Math.min(1,Math.max(0,mp*1.12-i*.02))))/2,F=FR[i],G=base[mt][i];const q1=Math.min(1,q*2.4),q2=Math.max(0,q*2.4-1.4);K.forEach((n,j)=>v[n]=F[j]+(G[j]-F[j])*(n==='ct'||n==='cb'?(Math.abs(G[j])<Math.abs(F[j])?q1:q2):q))}else K.forEach((n,j)=>v[n]=A[j]+(B[j]-A[j])*f);CUR[i]=K.map(n=>v[n]);
 const pv=i<3?GL:GR,g=calm?1:Math.min(1,Math.max(.002,V.grow*1.5-i*.1));o.position.x=-pv.position.x;v.w*=V.thick;v.t*=V.thick;
 const P=o.geometry.attributes.position.array,Q=o.geometry.attributes.normal.array,ds=v.L*g/SEG;let x=v.x,y=v.y,a=v.a,n=0;const w=Math.abs(v.c1)>.03&&!calm,br=w?Math.sin(time*.35+i*1.3)*.07:0,ph=w?Math.sin(time*.26+i*.45)*.24:0;a-=v.c1*v.L/(6.283*v.f)*(Math.cos(v.p+ph)-Math.cos(v.p));
 for(let s=0;s<=SEG;s++){const s1=s/SEG,u=s1*g,tp=Math.min(1,s1*26,(1-s1)*26),taper=.35+.65*Math.sqrt(tp*(2-tp));
  const kv=v.c0+v.c1*(1+br)*Math.sin(u*6.283*v.f+v.p+ph)+v.ct*Math.pow(u,v.q)+v.cb*Math.pow(1-u,v.qb);
  if(s){a+=kv*ds;x+=Math.cos(a)*ds;y+=Math.sin(a)*ds}
  const tx=Math.cos(a),ty=Math.sin(a),nx=-ty,ny=tx,rot=v.r+v.tw*6.283*(u<.18?0:u>.72?1:(u-.18)/.54)+(w?Math.sin(time*.3+u*3+i)*.09:0),cr=Math.cos(rot),sr=Math.sin(rot),z=v.z+Math.sin(u*3.1+i+(w?time*.2:0))*.4*Math.min(1,Math.abs(v.c1)*9);
  for(let j=0;j<=RAD;j++){const q=RP[j],X=q[0]*v.w*taper,Z=q[1]*v.t*taper;let NX=q[2]/v.w,NZ=q[3]/v.t;const l=Math.hypot(NX,NZ)||1;NX/=l;NZ/=l;
   const X1=X*cr-Z*sr,Z1=X*sr+Z*cr,N1=NX*cr-NZ*sr,M1=NX*sr+NZ*cr;P[n]=x+nx*X1;P[n+1]=y+ny*X1;P[n+2]=z+Z1;Q[n]=nx*N1;Q[n+1]=ny*N1;Q[n+2]=M1;n+=3}}
 o.geometry.attributes.position.needsUpdate=o.geometry.attributes.normal.needsUpdate=true}
/* okvir i prečke kapije */
function curl(sg){const o=build(0,-1),v=Object.fromEntries(K.map(k=>[k,0]));Object.assign(v,{L:2.9,w:.052,t:.052,c0:.95*sg,f:1,ct:6.4*sg,cb:6.4*sg,q:5,qb:5,r:.785});v.a=Math.PI/2-sg*(.95*2.9+2*6.4*2.9/6)/2;const P=o.geometry.attributes.position.array,Q=o.geometry.attributes.normal.array,ds=v.L/SEG;let x=0,y=0,a=v.a,n=0;
 for(let i=0;i<=SEG;i++){const u=i/SEG;if(i){a+=(v.c0+v.ct*u**5+v.cb*(1-u)**5)*ds;x+=Math.cos(a)*ds;y+=Math.sin(a)*ds}const nx=-Math.sin(a),ny=Math.cos(a),tp=Math.min(1,u*20,(1-u)*20),k=.4+.6*Math.sqrt(tp*(2-tp));for(let j=0;j<=RAD;j++){const q=RP[j],X=q[0]*.062*k,Z=q[1]*.062*k;const l=Math.hypot(q[2],q[3])||1;P[n]=x+nx*X;P[n+1]=y+ny*X;P[n+2]=Z;Q[n]=nx*q[2]/l;Q[n+1]=ny*q[2]/l;Q[n+2]=q[3]/l;n+=3}}
 const g=o.geometry;g.computeBoundingBox();const b=g.boundingBox;g.translate(sg>0?-b.max.x-.05:-b.min.x+.05,-(b.min.y+b.max.y)/2,0);return o}
const cl01=x=>Math.min(1,Math.max(0,x));
function box(){const r=.42,sh=new THREE.Shape(),a=1-r;sh.moveTo(-a,-1);sh.lineTo(a,-1);sh.quadraticCurveTo(1,-1,1,-a);sh.lineTo(1,a);sh.quadraticCurveTo(1,1,a,1);sh.lineTo(-a,1);sh.quadraticCurveTo(-1,1,-1,a);sh.lineTo(-1,-a);sh.quadraticCurveTo(-1,-1,-a,-1);const g=new THREE.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false,curveSegments:5});g.rotateY(Math.PI/2);g.setAttribute('aH',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count),1));g.setAttribute('aU',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count),1));return g}
function frameGate(){const m=FR?5:V.m,f=ease(Math.min(1,Math.max(0,m-4))),a=gateBox(4,hw,mob),b=gateBox(5,hw,mob),g={};for(const k in a)g[k]=a[k]+(b[k]-a[k])*f;
 const s=sc=FR?(mt===5?s0+(1-s0)*ease(cl01((mp-.45)/.55)):s0*(1-ease(cl01(mp/.4)))):m<4?ease(Math.min(1,Math.max(0,(m-3.45)/.55))):m>5?1-ease(Math.min(1,(m-5)/.35)):1,e=mob?.055:.085;GL.position.x=g.cx-g.W;GR.position.x=g.cx+g.W;
 orn.forEach((o,i)=>{const L=i<6,k=i%6,q=Math.max(.001,ease(Math.min(1,Math.max(0,s*2.2-1-k*.03)))),sx=L?1:-1;o.visible=s>.4;const W=g.W;if(k<2){o.position.set(sx*W*.442,g.y0+g.H*.62,0);o.scale.setScalar(q*Math.min(W*.52,g.H*.27))}else{o.position.set(sx*W*(k<4?.256:.628),g.y0+g.H*.165,0);o.scale.setScalar(q*Math.min(W*.2,g.H*.1))}});
 GL.rotation.y=V.open*1.75;GR.rotation.y=-V.open*1.75;
 rails.forEach((o,i)=>{const L=i<5,k=i%5;o.visible=s>.01;const h=g.H,W=g.W-.05;if(k<3){const y=[.03,.3,.93][k]*h+g.y0;o.position.set(0,y,0);o.rotation.z=L?0:Math.PI;o.scale.set(Math.max(.001,W*Math.min(1,s*1.4-k*.15>0?s*1.4-k*.15:0.001)),e,e)}
  else{const x=k===3?0:(L?W-e:-(W-e));o.position.set(x,g.y0-.12*h*0,0);o.rotation.z=Math.PI/2;o.scale.set(Math.max(.001,h*(k===3?.96:1.02)*s),e*1.25,e*1.25)}})}
let sw=0,sh=0,pr=9,fa=0,fn=0;
function size(){const w=innerWidth,h=w<820&&cv.clientHeight||innerHeight;sw=w;sh=innerHeight;R.setPixelRatio(Math.min(pr,devicePixelRatio||1,w<800?1.6:1.5));R.setSize(w,h,false);cam.aspect=w/h;D=5/Math.tan(cam.fov*Math.PI/360);cam.updateProjectionMatrix();hw=5*cam.aspect;mob=w<820;states()}
function states(){base=STATES.map(f=>[...Array(N)].map((_,i)=>f(i,hw,mob)))}
function frame(t){if(!run)return;requestAnimationFrame(frame);if(document.hidden)return;/* slabiji telefon: malo manja rezolucija metala umesto trzanja */const d=t-last*1000;if(d>4&&d<120){fa+=d;if(++fn===40){const a=fa/40;fa=fn=0;const c=R.getPixelRatio();if(a>21&&c>1.05){pr=Math.max(1,c*.85);R.setPixelRatio(pr)}}}draw(t/1000)}
const Q={};let gd=1.5;
function draw(t){const el=Math.min(.12,Math.max(0,t-last));last=t;const e=k=>calm?1:1-Math.exp(-el*k);for(const k in T){if(Metal.soft&&!calm){if(!(k in Q))Q[k]=V[k];Q[k]+=(T[k]-Q[k])*e(1.7);V[k]+=(Q[k]-V[k])*e(1.7)}else{V[k]+=(T[k]-V[k])*e(k==='dark'?14:12);Q[k]=V[k]}}if(!born)born=t;V.grow=calm?1:1-Math.pow(1-Math.min(1,(t-born)/gd),3);
 if(Math.abs(dimW-eW)+Math.abs(dimH-eH)>.2){eW+=(dimW-eW)*e(6);eH+=(dimH-eH)*e(6);base[5]=[...Array(N)].map((_,i)=>STATES[5](i,hw,mob))}
 const d=V.dark>.5;scene.environment=d?E1:E0;mat.envMapIntensity=(.2+.8*Math.abs(V.dark*2-1))*(d?1.7:.92);mat.iridescence=1;mat.roughness=V.rough;U.heat.value=V.heat;U.hot.value=mt===null?Math.max(0,1-V.m*1.7):0;U.ht.value=calm?0:t;
 scene.environmentRotation.set(calm?0:Math.sin(t*.21)*.12+(mt===null?V.m:me)*.1,calm?0:t*.16+(mt===null?V.m:me)*1.3+V.spin,0);
 scene.rotation.y=V.ry+(calm?0:(mx+=(px*.07-mx)*e(4)));scene.rotation.x=V.rx+(calm?0:(my+=(py*.05-my)*e(4)));cam.position.z=D*V.cz;scene.position.set(V.ox*hw,V.oy,0);menuMorph(t);frameGate();bars.forEach((b,i)=>shape(b,i,t));R.render(scene,cam)}
let mx=0,my=0;
function init(){cv=document.getElementById('metal');try{R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'})}catch{document.documentElement.classList.add('nogl');return false}
 R.toneMapping=THREE.NoToneMapping;scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(24,1,.05,120);E0=env(R,false);E1=env(R,true);
 mat=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:1,roughness:.13,iridescence:.85,iridescenceIOR:1.5,iridescenceThicknessRange:[260,260],side:THREE.FrontSide});
 mat.onBeforeCompile=s=>{s.uniforms.uHeat=U.heat;s.uniforms.uHot=U.hot;s.uniforms.uHt=U.ht;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aU;varying float vU;attribute float aH;varying float vH;').replace('#include <begin_vertex>','#include <begin_vertex>\nvU=aU;vH=aH;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vU;uniform float uHeat;varying float vH;uniform float uHot;uniform float uHt;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat hh=uHeat*smoothstep(.25,1.,vU);float fr=pow(abs(dot(normalize(vViewPosition),normal)),2.2);totalEmissiveRadiance+=mix(vec3(.30,.012,.002),vec3(.95,.20,.025),hh*hh)*hh*(.10+.95*fr);diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.10,.045),min(1.,hh*1.25));\nif(vH>.01&&uHot>.004){float c=vH+.035*sin(uHt*.33+vH*20.),dd=abs(vU-c);float g=(1.-smoothstep(.02,.34,dd))*(.93+.07*sin(uHt*1.1+vU*17.))*uHot;float f2=pow(abs(dot(normalize(vViewPosition),normal)),1.35);vec3 hc=mix(vec3(.34,.012,.002),vec3(.95,.13,.012),smoothstep(.05,.5,g));hc=mix(hc,vec3(1.,.50,.10),smoothstep(.5,1.,g)*f2);float k=smoothstep(.0,.42,g);totalEmissiveRadiance+=hc*k*(.42+.62*f2);diffuseColor.rgb*=mix(vec3(1.),vec3(.30,.09,.04),k);}')};
 bars=[...Array(N)].map((_,i)=>build(0,i));GL=new THREE.Group();GR=new THREE.Group();scene.add(GL,GR);bars.forEach((b,i)=>(i<3?GL:GR).add(b));const bg=box();for(let i=0;i<10;i++){const o=new THREE.Mesh(bg,mat);o.frustumCulled=false;rails.push(o);(i<5?GL:GR).add(o)}
 for(let i=0;i<12;i++){const o=curl(i%2?-1:1);orn.push(o);(i<6?GL:GR).add(o)}
 size();addEventListener('resize',()=>{/* adresna traka na telefonu ne sme da pravi novo platno */if(innerWidth<820&&innerWidth===sw&&Math.abs(innerHeight-sh)<160)return;size();if(!run||calm)draw(0)});addEventListener('pointermove',e=>{px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1},{passive:true});return true}
window.Metal={ok:false,soft:0,T,V,set(o,now){Object.assign(T,o);if(now){Object.assign(V,o);Object.assign(Q,o)}if(this.ok&&calm&&run)draw(0)},grow(d=1.5){gd=d;born=0;V.grow=0},dim(w,h){dimW=w;dimH=h},on(v){if(!this.ok)return;if(v&&!run){run=true;calm?draw(0):requestAnimationFrame(frame)}else if(!v)run=false},shot(o,t=9){Object.assign(T,o);Object.assign(V,o);born=.001;V.grow=1;last=t;eW=dimW;eH=dimH;states();draw(t);}};
Metal.ok=init();dispatchEvent(new Event('metal'));
