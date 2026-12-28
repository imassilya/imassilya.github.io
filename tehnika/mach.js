import * as T from 'three';
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,{clamp,lerp:mix}=T.MathUtils;
const S=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},V=(x,y,z)=>new T.Vector3(x,y,z);
/* ---------- общий набор деталей ---------- */
const std=(c,r=.55,m=0,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
const M={y:new T.MeshPhysicalMaterial({color:'#f59b00',roughness:.42,clearcoat:.5,clearcoatRoughness:.35}),k:std('#1d2326',.62,.2),d:std('#33393b',.7,.25),s:std('#cfd4d5',.22,1),g:new T.MeshPhysicalMaterial({color:'#23414f',roughness:.08,metalness:.1,clearcoat:1,transparent:true,opacity:.82}),w:std('#f1efe8',.6),r:std('#22262a',.92),st:std('#6d6256',.6,.6),c:std('#cfcac0',.9),earth:std('#6f4527',1)};
const mesh=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o};
/* профиль сбоку (x,y) -> деталь толщиной w по z, с фаской */
const prof=(pts,w,b=.04)=>{const s=Array.isArray(pts)?new T.Shape(pts.map(p=>new T.Vector2(...p))):pts,g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,w-2*b),bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:14});g.translate(0,0,-(w-2*b)/2);return g};
const box=(w,h,d,b=.05)=>prof([[-w/2+b,-h/2+b],[w/2-b,-h/2+b],[w/2-b,h/2-b],[-w/2+b,h/2-b]],d,b);
const cyl=(r,l,n=28)=>{const g=new T.CylinderGeometry(r,r,l,n);g.rotateX(Math.PI/2);return g};
/* гидроцилиндр между двумя точками */
const ram=(p,r)=>{const g=new T.Group;const a=new T.CylinderGeometry(r,r,1,18);a.translate(0,.5,0);const b=mesh(a,M.k,g),c=mesh(a,M.s,g);c.scale.set(.58,1,.58);p.add(g);const u=V(0,1,0),v=V();return(x1,y1,x2,y2,z=0,L=1)=>{v.set(x2-x1,y2-y1,0);const d=v.length();g.position.set(x1,y1,z);g.quaternion.setFromUnitVectors(u,v.normalize());b.scale.y=L;c.scale.y=d}};
const sky=(R,sc)=>{const e=new T.Scene;e.background=new T.Color('#a9cbe0');const q=(c,k,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};q('#fff3dc',9,5,5,-6,7,6);q('#ffffff',3,12,5,0,9,-2);q('#c8965f',.7,30,30,0,-9,0);q('#eef7ff',2.5,4,8,9,3,3);const pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(e,.04).texture;sc.environmentIntensity=.75;pm.dispose()};
const stage=(id,fov)=>{const cv=document.getElementById(id);let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch{document.documentElement.classList.add('no3d');window.onFloor&&window.onFloor(8);window.NO3D=1;dispatchEvent(new Event('resize'));return null}R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;const sc=new T.Scene,cam=new T.PerspectiveCamera(fov,1,.5,260);sky(R,sc);const sun=new T.DirectionalLight('#fff0d6',3.1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sc.add(sun,sun.target);
 const o={R,sc,cam,cv,sun,m:false,W:0,H:0};const size=()=>{o.W=cv.clientWidth;o.H=cv.clientHeight;o.m=o.W<821;R.setPixelRatio(Math.min(devicePixelRatio,o.m?1.6:1.8));R.setSize(o.W,o.H,false);cam.aspect=o.W/o.H;cam.updateProjectionMatrix();o.fit&&o.fit()};size();addEventListener('resize',size);o.size=size;return o};
const rnd=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)};

/* ================= 1. ЭКСКАВАТОР ================= */
const A=stage('dig',26);
if(A){const{sc,cam}=A;A.sun.position.set(-9,15,12);A.sun.target.position.set(-3,-1,0);{const c=A.sun.shadow.camera;c.left=-14;c.right=12;c.top=11;c.bottom=-11;c.far=50}
/* машина смотрит в +x, потом вся группа развёрнута к левому краю экрана */
const root=new T.Group;root.rotation.y=Math.PI;sc.add(root);root.position.set(4.2,0,0);
const base=new T.Group,house=new T.Group;root.add(base,house);
/* гусеницы */
for(const z of[-1.22,1.22]){const s=new T.Shape;s.absarc(-1.75,.48,.4,Math.PI/2,Math.PI*1.5);s.absarc(1.75,.48,.4,-Math.PI/2,Math.PI/2);mesh(prof(s,.34,.03),M.d,base,0,0,z);
 const N=52,L=3.5,rr=.47,P=2*L+2*Math.PI*rr,shoe=new T.InstancedMesh(box(.24,.07,.62,.015),M.k,N),o=new T.Object3D;for(let i=0;i<N;i++){let d=i/N*P,x,y,a;if(d<L){x=-1.75+d;y=.48+rr;a=0}else if((d-=L)<Math.PI*rr){const t=d/rr;x=1.75+Math.sin(t)*rr;y=.48+Math.cos(t)*rr;a=-t}else if((d-=Math.PI*rr)<L){x=1.75-d;y=.48-rr;a=Math.PI}else{d-=L;const t=d/rr;x=-1.75-Math.sin(t)*rr;y=.48-Math.cos(t)*rr;a=Math.PI-t}o.position.set(x,y,z);o.rotation.z=a;o.updateMatrix();shoe.setMatrixAt(i,o.matrix)}shoe.castShadow=shoe.receiveShadow=true;base.add(shoe);
 for(let i=0;i<6;i++)mesh(cyl(.17,.44),M.st,base,-1.42+i*.57,.3,z);for(const x of[-1.75,1.75]){mesh(cyl(.31,.46),M.y,base,x,.48,z);mesh(cyl(.13,.52),M.k,base,x,.48,z)}}
mesh(box(1.9,.42,2,.06),M.d,base,0,.62,0);{const g=new T.CylinderGeometry(.78,.86,.22,40);mesh(g,M.k,base,0,.93,0)}
/* платформа, кабина, двигатель */
mesh(box(4.1,.24,2.55,.05),M.d,house,-.62,1.14,0);
{const s=new T.Shape;s.moveTo(-2.62,1.24);s.lineTo(-1.95,1.24);s.lineTo(-1.95,2.18);s.lineTo(-2.42,2.18);s.quadraticCurveTo(-2.86,2.1,-2.88,1.66);s.quadraticCurveTo(-2.88,1.3,-2.62,1.24);mesh(prof(s,2.5,.07),M.y,house)}
mesh(box(2.2,.92,1.2,.09),M.y,house,-.84,1.76,.62);mesh(box(1.1,.92,1.16,.09),M.y,house,-1.4,1.76,-.64);mesh(box(1.5,.06,.9,.02),M.k,house,-1.2,2.25,.4);
for(let i=0;i<6;i++)mesh(box(.05,.5,.03,.01),M.k,house,-1.7+i*.12,1.75,-1.24);
{const e=new T.CylinderGeometry(.07,.07,.6,16);mesh(e,M.k,house,-1.75,2.5,.5)}
for(const x of[-1.6,-.3])mesh(cyl(.025,.9),M.k,house,x,2.52,.72);
{/* кабина слева по ходу */const z=-.74,w=1.02;const f=[[-.72,1.24],[.98,1.24],[1.06,1.75],[.78,2.86],[.6,2.98],[-.66,2.98],[-.76,2.86]];const s=new T.Shape(f.map(p=>new T.Vector2(...p)));const h=new T.Path([[-.6,1.8],[-.6,2.84],[.1,2.84],[.1,1.8]].map(p=>new T.Vector2(...p))),h2=new T.Path([[.2,1.42],[.2,2.84],[.66,2.84],[.92,1.78],[.86,1.42]].map(p=>new T.Vector2(...p)));s.holes.push(h,h2);
 for(const k of[-1,1])mesh(prof(s,.06,.015),M.y,house,0,0,z+k*(w/2-.03));mesh(prof([[-.66,1.3],[.9,1.3],[.98,1.76],[.72,2.82],[-.66,2.82]],w-.09,.01),M.g,house,0,0,z);mesh(box(1.5,.07,w+.06,.03),M.y,house,-.05,2.98,z);mesh(box(1.76,.3,w+.05,.03),M.k,house,.13,1.31,z);mesh(box(.5,.62,.5,.08),M.k,house,-.2,1.95,z)}
for(const x of[.7])for(const z of[-.4,-1.05]){mesh(box(.1,.12,.2,.03),M.w,house,x+.05,3.08,z)}
/* стрела */
const L1=5.7,L2=2.9,P0=[.42,1.72];
const boom=new T.Group,stick=new T.Group,buck=new T.Group;house.add(boom,stick,buck);
{const s=new T.Shape;s.moveTo(-.2,-.16);s.quadraticCurveTo(1.6,.2,2.5,.72);s.quadraticCurveTo(3.1,1,3.7,.72);s.lineTo(5.76,-.18);s.absarc(L1,0,.2,-1.2,1.5);s.lineTo(3.9,1.28);s.quadraticCurveTo(2.9,1.76,2.1,1.32);s.quadraticCurveTo(1,.62,-.16,.24);s.absarc(0,0,.24,2.3,4);mesh(prof(s,.46,.03),M.y,boom);mesh(cyl(.13,.72),M.k,boom);mesh(cyl(.12,.66),M.k,boom,L1,0,0);mesh(cyl(.1,.98),M.k,boom,2.3,.82,0);
 for(const z of[-.25,.25]){const c=new T.CatmullRomCurve3([V(.1,.3,z),V(1.4,.98,z),V(2.4,1.54,z),V(3.3,1.6,z),V(4.4,1.1,z),V(5.3,.42,z)]);mesh(new T.TubeGeometry(c,40,.028,8),M.k,boom)}}
{const s=new T.Shape;s.moveTo(-.85,.2);s.lineTo(-.2,-.26);s.quadraticCurveTo(0,-.34,.3,-.26);s.lineTo(L2-.05,-.13);s.absarc(L2,0,.14,-1.7,1.5);s.lineTo(.5,.4);s.lineTo(-.7,.42);s.quadraticCurveTo(-.9,.36,-.85,.2);mesh(prof(s,.36,.03),M.y,stick);mesh(cyl(.09,.5),M.k,stick,L2,0,0)}
/* ковш: шарнир в нуле, зубья внизу */
const TIP=[-.12,-1.5];{const c=new T.CubicBezierCurve(new T.Vector2(.16,.1),new T.Vector2(1.18,-.08),new T.Vector2(1.12,-1.12),new T.Vector2(.02,-1.34)).getPoints(22),s=new T.Shape([...c,new T.Vector2(-.3,-.12),new T.Vector2(-.18,.12)]);for(const z of[-.5,.5])mesh(prof(s,.05,.01),M.st,buck,0,0,z);
 const o=c.map(p=>[p.x,p.y]),i=c.map((p,n)=>{const a=c[Math.max(0,n-1)],b=c[Math.min(22,n+1)],t=new T.Vector2(b.x-a.x,b.y-a.y).normalize();return[p.x+t.y*.06,p.y-t.x*.06]}).reverse();mesh(prof([...o,...i],1.04,.01),M.st,buck);for(let k=0;k<5;k++)mesh(prof([[.12,-1.26],[.1,-1.4],[-.14,-1.54],[-.02,-1.3]],.1,.01),M.s,buck,0,0,-.42+k*.21);for(const z of[-.24,.24])mesh(prof([[-.16,-.14],[.36,.02],[.22,.34],[-.1,.2]],.07,.01),M.st,buck,0,0,z)}
const load=new T.Group;buck.add(load);{const s=new T.Shape([[.1,-.04],[.8,-.3],[.86,-.8],[.4,-1.2],[-.04,-1.26],[-.42,-.7],[-.3,-.1]].map(p=>new T.Vector2(...p)));mesh(prof(s,.92,.05),M.earth,load);for(let i=0;i<16;i++)mesh(new T.DodecahedronGeometry(.13+rnd(i)*.12,0),M.earth,load,-.3-rnd(i+40)*.16,-.2-rnd(i+9)*.9,(rnd(i+77)-.5)*.8).rotation.set(i,i*2,0)}
const rb1=ram(house,.12),rb2=ram(house,.12),rs=ram(house,.115),rk=ram(house,.1),lk=ram(house,.05);
const rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
function pose(tx,ty,phi){const t=rot(...TIP,phi);let px=tx-t[0],py=ty-t[1];let dx=px-P0[0],dy=py-P0[1],d=Math.hypot(dx,dy);const mx=L1+L2-.06;if(d>mx){dx*=mx/d;dy*=mx/d;d=mx;px=P0[0]+dx;py=P0[1]+dy}
 const a1=Math.atan2(dy,dx)+Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1)),ex=P0[0]+Math.cos(a1)*L1,ey=P0[1]+Math.sin(a1)*L1,a2=Math.atan2(py-ey,px-ex);boom.position.set(...P0,0);boom.rotation.z=a1;stick.position.set(ex,ey,0);stick.rotation.z=a2;buck.position.set(px,py,0);buck.rotation.z=phi;
 const at=(X,Y,o,a)=>{const r=rot(X,Y,a);return[o[0]+r[0],o[1]+r[1]]},E=[ex,ey],K=[px,py];const bm=at(2.3,.82,P0,a1);rb1(1.02,1.32,...bm,.42,1.75);rb2(1.02,1.32,...bm,-.42,1.75);const q1=at(2.75,1.5,P0,a1),q2=at(-.72,.28,E,a2);rs(...q1,...q2,0,1.75);const u1=at(.42,.42,E,a2),u2=at(L2-.42,.42,E,a2);rk(...u1,...u2,0,1.2);const u3=at(.14,.26,K,phi);lk(...u2,...u3,.2,.01)}
/* ---------- грунт ---------- */
const tex=(()=>{const c=document.createElement('canvas');c.width=2048;c.height=1024;const g=c.getContext('2d'),px=128;/* 16 x 8 м */const wave=(x,b,a,f)=>b+Math.sin(x/2048*Math.PI*2*f)*a+Math.sin(x/2048*Math.PI*2*(f*3)+b)*a*.4;const lay=[[0,'#43301f'],[.42,'#8a5a30'],[1.45,'#b4713a'],[2.7,'#7c4a2b'],[4.1,'#4b2c1c'],[5.6,'#24150f']];lay.forEach(([d,col],i)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,1024);for(let x=0;x<=2048;x+=8)g.lineTo(x,i?wave(x,d*px,10,i+1):0);g.lineTo(2048,1024);g.fill()});
 for(let i=0;i<9000;i++){const x=rnd(i)*2048,y=rnd(i+.37)*1024;g.fillStyle=rnd(i+.7)>.5?'rgba(255,225,180,.09)':'rgba(20,8,0,.13)';const r=1+rnd(i+.11)*4;g.fillRect(x,y,r*2,r)}
 for(let i=0;i<230;i++){const x=rnd(i+300)*2048,y=60+Math.pow(rnd(i+500),.8)*600,r=3+rnd(i+700)*13;g.fillStyle=['#cdb493','#a98a66','#6c5139','#d9c7a8'][i%4];g.globalAlpha=.75;g.beginPath();g.ellipse(x,y,r*1.4,r,rnd(i)*3,0,7);g.fill();g.globalAlpha=1}
 const f=g.createLinearGradient(0,4.4*px,0,6.2*px);f.addColorStop(0,'#24150f00');f.addColorStop(1,'#24150f');g.fillStyle=f;g.fillRect(0,4.4*px,2048,1024);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=8;return t})();
const X0=-30,X1=30,N=600,zF=2.35,zB=-.95,gm=new T.BufferGeometry,pos=new Float32Array((N+1)*6*3),uv=new Float32Array((N+1)*6*2),nor=new Float32Array((N+1)*6*3),idx=[];
for(let i=0;i<N;i++){for(const s of[0,2,4]){const a=i*6+s,b=a+1,c=a+6,d=a+7;idx.push(a,b,c,b,d,c)}}gm.setAttribute('position',new T.BufferAttribute(pos,3));gm.setAttribute('uv',new T.BufferAttribute(uv,2));gm.setAttribute('normal',new T.BufferAttribute(nor,3));gm.setIndex(idx);
const gmesh=new T.Mesh(gm,new T.MeshStandardMaterial({map:tex,roughness:1,side:2}));gmesh.receiveShadow=true;gmesh.frustumCulled=false;sc.add(gmesh);
const top=mesh(new T.PlaneGeometry(220,60).rotateX(-Math.PI/2),std('#c79a62',1),sc,0,0,zB-30);top.castShadow=false;
/* верх площадки перед ямой того же цвета: отдельная полоса */
const strip=new T.BufferGeometry,sp=new Float32Array((N+1)*2*3),si=[];for(let i=0;i<N;i++){const a=i*2;si.push(a,a+1,a+2,a+1,a+3,a+2)}strip.setAttribute('position',new T.BufferAttribute(sp,3));strip.setIndex(si);strip.setAttribute('normal',new T.BufferAttribute(Float32Array.from({length:(N+1)*6},(_,i)=>i%3===1?1:0),3));const smesh=new T.Mesh(strip,std('#c79a62',1,0,{side:2}));smesh.receiveShadow=true;smesh.frustumCulled=false;sc.add(smesh);
const DP=[1.1,2.2,3.3],PH=[[.05,.33],[.33,.61],[.61,.89]];
const far=k=>8.05-.32*k,near=k=>3.35+.18*k,PF=(k,x)=>-DP[k]*S(near(k)-.1,near(k)+.75,x)*(1-S(far(k)-.75,far(k)+.1,x));
/* возвращает состояние по прокрутке */
function plan(p){let r={x:6.5,y:1.5,a:.35,sw:0,load:0,k:-1,dig:0,done:0,dump:0};for(let k=0;k<3;k++){const[a,b]=PH[k];if(p>=b){r.done=k+1;continue}if(p<a)break;const u=(p-a)/(b-a);r.k=k;const f=far(k)-.25,n=near(k)+.35;
  if(u<.13){const t=S(0,.13,u);r.x=mix(k?6.6:6.5,f,t);r.y=mix(1.5,.05+(k?PF(k-1,f):0),t);r.a=mix(.35,.5,t)}
  else if(u<.5){const t=S(.13,.5,u);r.dig=t||.0001;r.x=mix(f,n,t);r.y=PF(k,r.x);r.a=mix(.5,-.75,t);r.load=S(.1,.8,t)}
  else if(u<.64){const t=S(.5,.64,u);r.dig=1;r.x=mix(n,5.6,t);r.y=mix(PF(k,n),2.3,t);r.a=mix(-.75,-1.5,t);r.load=1}
  else if(u<.9){r.dig=1;r.x=5.6;r.y=2.3+S(.64,.74,u)*.4;const o=S(.74,.8,u);r.a=mix(-1.5,.55,o);r.load=1-S(.745,.79,u);r.dump=clamp((u-.75)/.15,0,1);r.sw=u<.74?S(.64,.735,u):1-S(.81,.9,u)}
  else{const t=S(.9,1,u);r.dig=1;r.x=mix(5.6,6.6,t);r.y=mix(2.7,1.5,t);r.a=mix(.55,.35,t)}
  break}if(r.done===3){const t=S(.89,.97,p);r.x=mix(6.6,5.2,t);r.y=mix(1.5,2.6,t);r.a=mix(.35,-.5,t)}return r}
const heap=new T.Group;sc.add(heap);{const g=new T.ConeGeometry(1,1,40,10),q=g.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i)+.5,x=q.getX(i),z=q.getZ(i),k=1+(rnd(Math.round(x*9)+Math.round(z*9)*3)-.5)*.22;q.setXYZ(i,x*k,Math.pow(y,1.25),z*k)}g.computeVertexNormals();mesh(g,M.earth,heap)}
const NC=70,clod=new T.InstancedMesh(new T.DodecahedronGeometry(.11,0),M.earth,NC),co=new T.Object3D;clod.castShadow=true;clod.frustumCulled=false;sc.add(clod);
let p=0,mx=0,my=0,first=true;const labels=[...document.querySelectorAll('.dm')],v=V(),SW=-1.95;
function shape(r){for(let i=0;i<=N;i++){const x=X0+(X1-X0)*i/N,l=4.2-x;let h=0;if(l>2.6&&l<9){for(let k=0;k<r.done;k++)h=Math.min(h,PF(k,l));if(r.k>=0&&r.dig>0)if(l>=r.x-.02||r.dig===1)h=Math.min(h,PF(r.k,l))}
  h+=h<-.05?Math.sin(x*23)*.02+Math.sin(x*61)*.012:0;const b=i*18,put=(n,y,z,nx,ny,nz,uu,vv)=>{const j=b+n*3;pos[j]=x;pos[j+1]=y;pos[j+2]=z;nor[j]=nx;nor[j+1]=ny;nor[j+2]=nz;uv[i*12+n*2]=uu;uv[i*12+n*2+1]=vv};const u=x/16,VV=y=>1+y/8;
  put(0,h,zF,0,0,1,u,VV(h));put(1,-14,zF,0,0,1,u,-.75);put(2,h,zB,0,.9,.4,u,VV(Math.min(h,-.02)));put(3,h,zF,0,.9,.4,u,VV(Math.min(h,-.02)));put(4,0,zB,0,.1,1,u,1);put(5,h,zB,0,.1,1,u,VV(h));
  sp[i*6]=x;sp[i*6+1]=h<-.04?-20:.004;sp[i*6+2]=zB-.01;sp[i*6+3]=x;sp[i*6+4]=h<-.04?-20:.004;sp[i*6+5]=zF}
 gm.attributes.position.needsUpdate=gm.attributes.uv.needsUpdate=gm.attributes.normal.needsUpdate=true;strip.attributes.position.needsUpdate=true}
let last='';
function draw(t){p+=((window.DIG||0)-p)*(first||calm?1:.13);first=false;mx+=((window.MX||0)-mx)*.06;my+=((window.MY||0)-my)*.06;const r=plan(p),id=1-S(0,.05,p),br=calm?0:Math.sin(t*.0009)*.09;
 pose(r.x+id*(1-mx*.8),r.y+id*(-my*.9-.35+br),r.a+id*(mx*.25+.1));house.rotation.y=-r.sw*SW*-1+id*mx*-.06;load.scale.setScalar(Math.max(.001,r.load));load.visible=r.load>.02;load.position.set(.25*(1-r.load),-.6*(1-r.load),0);
 const key=r.done+'|'+r.k+'|'+(r.dig>0&&r.dig<1?r.x.toFixed(2):r.dig>=1);if(key!==last){last=key;shape(r)}
 /* куча растёт там, куда разворачивается ковш */
 const am=r.done+(r.k>=0?S(.2,.9,r.dump):0),R0=5.6,ha=Math.PI-(SW);v.set(0,0,0);root.updateMatrixWorld(true);const hx=4.2-Math.cos(SW)*R0,hz=-Math.abs(Math.sin(SW))*R0;heap.position.set(hx,-.02,hz);heap.scale.set(.001+1.35*Math.cbrt(am)*1.05,.001+.95*Math.cbrt(am),.001+1.35*Math.cbrt(am)*1.05);heap.visible=am>.01;
 for(let i=0;i<NC;i++){let on=false;if(r.dump>0&&r.dump<1){const s=(r.dump-rnd(i)*.45)/.5;if(s>0&&s<1){on=true;buck.getWorldPosition(v);co.position.set(v.x+(rnd(i+1.3)-.5)*.9,v.y-.5-s*s*3.2,v.z+(rnd(i+2.7)-.5)*1.1);if(co.position.y<.1)on=false;co.scale.setScalar(.5+rnd(i+5)*1.2);co.rotation.set(i+s*4,i*2,s*5)}}else if(r.dig>0&&r.dig<1&&i<26){const s=(r.dig*7+rnd(i))%1;on=true;co.position.set(4.2-r.x-.15+(rnd(i+3)-.5)*.6,r.y+.35+s*.5-s*s*.9,(rnd(i+8)-.5)*1.1);co.scale.setScalar(.35+rnd(i+5)*.7);co.rotation.set(i,s*3,0)}if(!on)co.scale.setScalar(.0001);co.updateMatrix();clod.setMatrixAt(i,co.matrix)}clod.instanceMatrix.needsUpdate=true;
 /* камера опускается вслед за ковшом */
 const g=S(.03,.62,p),z=A.m?1:0,as=cam.aspect,D=A.m?mix(31,33,g):Math.max(19.5,34/as)*mix(1,1.02,g),e=S(.9,1,p);cam.position.set(mix(1.4,-1,g)+mx*.5*id-(A.m?.4:0),mix(3.3,2.1,g)-e*3.2,D);cam.lookAt(A.m?mix(1.1,.3,g):mix(.1,-.6,g),(A.m?mix(2.9,-.6,g):mix(3.05,-.25,g))-e*3.6,0);A.R.render(sc,cam);
 window.DEPTH=r.done===3?3.3:Math.max(0,...DP.slice(0,r.done),r.k>=0&&r.dig>0?-Math.min(0,r.dig<1?r.y:PF(r.k,5.6)):0);
 labels.forEach((l,i)=>{v.set(4.2-8.5,-(i+1),zF).project(cam);l.style.transform=`translate(${((v.x+1)/2*A.W).toFixed(1)}px,${((1-v.y)/2*A.H).toFixed(1)}px)`;l.classList.toggle('on',window.DEPTH>=i+.95)});window.onDepth&&window.onDepth(window.DEPTH,p)}
window.__pose=pose;const loop=t=>{if(!window.HOLD&&(first||window.DIG_ON!==false))draw(t);requestAnimationFrame(loop)};requestAnimationFrame(loop);window.__dig=x=>{window.DIG=x;first=true;draw(0)}}

/* ================= 2. АВТОКРАН И ДОМ ================= */
const B=stage('lift',30);
if(B){const{sc,cam}=B;const FL=8,FH=2.8,BX=-9.5;{const c=B.sun.shadow.camera;c.left=-32;c.right=26;c.top=44;c.bottom=-18;c.far=150}B.sun.position.set(-26,46,34);B.sun.target.position.set(-3,10,0);
const gr=mesh(new T.PlaneGeometry(400,400).rotateX(-Math.PI/2),std('#b98d5a',1),sc);gr.castShadow=false;
/* шасси */
const tr=new T.Group;sc.add(tr);tr.position.set(6.4,0,11.5);
mesh(box(11.4,.5,1.5,.05),M.k,tr,.6,1.15,0);mesh(box(8.2,.3,2.5,.05),M.y,tr,-.7,1.52,0);
for(const x of[4.9,2.9,-2.3,-3.8])for(const z of[-1,1]){mesh(cyl(.56,.42,36),M.r,tr,x,.56,z);mesh(cyl(.3,.46),M.y,tr,x,.56,z);mesh(cyl(.13,.5),M.k,tr,x,.56,z)}
{const s=new T.Shape([[4.1,.95],[6.55,.95],[6.6,1.6],[6.35,2.75],[6.1,2.9],[4.1,2.9]].map(q=>new T.Vector2(...q)));mesh(prof(s,2.5,.07),M.y,tr);mesh(prof([[4.75,1.9],[6.3,1.9],[6.12,2.66],[4.75,2.66]],2.58,.01),M.g,tr);mesh(box(.12,.75,2.1,.02),M.g,tr,6.42,2.25,0).rotation.z=.2;mesh(box(.2,.35,2.5,.05),M.k,tr,6.6,1.02,0);for(const z of[-.9,.9])mesh(box(.08,.18,.36,.02),M.w,tr,6.68,1.42,z)}
for(const x of[-5,1.6])for(const z of[-1,1]){mesh(box(.3,.26,1.7,.03),M.d,tr,x,1.02,z*1.9);mesh(cyl(.09,.9).rotateX(Math.PI/2),M.s,tr,x,.5,z*2.6);mesh(box(.75,.12,.75,.03),M.k,tr,x,.07,z*2.6)}
/* поворотная часть */
const up=new T.Group;tr.add(up);up.position.set(-2.2,1.7,0);mesh(new T.CylinderGeometry(.85,.95,.3,40),M.k,up,0,.1,0);mesh(box(3.1,.7,2.2,.07),M.y,up,-.4,.6,0);mesh(box(.95,1,2.5,.1),M.d,up,-2.05,.75,0);{const s=prof([[-.5,.4],[1.2,.4],[1.35,1.1],[1,2.05],[-.5,2.05]],.86,.05);mesh(s,M.y,up,.5,0,1.15);mesh(prof([[-.3,1],[1.2,1],[.95,1.9],[-.3,1.9]],.94,.01),M.g,up,.5,0,1.15)}
/* телескоп */
const piv=new T.Group;up.add(piv);piv.position.set(-1.1,1.35,0);const SEC=[],SL=8.6;for(let i=0;i<5;i++){const w=.86-i*.12,g=new T.Group;mesh(box(SL,w*1.12,w,.05),i%2?M.w:M.y,g,SL/2,0,0);mesh(box(.28,w*1.12+.12,w+.12,.03),M.k,g,SL-.1,0,0);piv.add(g);SEC.push(g)}
const head=new T.Group;SEC[4].add(head);head.position.set(SL,0,0);mesh(cyl(.3,.34),M.k,head,.1,-.1,0);const lr=(()=>{const g=new T.Group,a=new T.CylinderGeometry(.19,.19,1,18);a.translate(0,.5,0);const b=mesh(a,M.k,g),c=mesh(a,M.s,g);c.scale.set(.62,1,.62);up.add(g);const q=V(),u=V(0,1,0);return(s,e)=>{q.copy(e).sub(s);const d=q.length();g.position.copy(s);g.quaternion.setFromUnitVectors(u,q.normalize());b.scale.y=2.4;c.scale.y=d}})();
/* трос, крюк, плита */
const rope=mesh(new T.CylinderGeometry(.035,.035,1,8),M.k,sc),hook=new T.Group;sc.add(hook);mesh(box(.42,.62,.3,.06),M.y,hook,0,0,0);mesh(new T.TorusGeometry(.17,.055,10,24,4.4),M.k,hook,0,-.5,0).rotation.z=2;
const slab=box(9.4,.32,7,.03),panel=box(3.1,.32,7,.03),side=box(3.14,.32,7,.03),sl=mesh(panel,M.c,sc),sg=[0,1,2,3].map(()=>mesh(new T.CylinderGeometry(.022,.022,1,6),M.k,sc));
/* дом */
const floors=[];for(let f=0;f<FL;f++){const g=new T.Group;g.position.set(BX,f*FH,0);for(const x of[-4,-1.35,1.35,4])for(const z of[-3,3])mesh(box(.42,FH-.3,.42,.02),M.c,g,x,(FH-.3)/2,z);const wl=mesh(box(.3,FH-.3,3.4,.02),M.c,g,0,(FH-.3)/2,-1);const gl=new T.Group;for(const x of[-2.68,0,2.68])mesh(box(2.2,FH-.5,.08,.01),M.g,gl,x,(FH-.3)/2,3);g.add(gl);const s=mesh(panel,M.c,g,0,FH-.16,0),sd=[-1,1].map(k=>mesh(side,M.c,g,k*3.13,FH-.16,0));g.userData={s,gl,sd};sc.add(g);floors.push(g)}
mesh(box(10,.3,7.6,.03),M.c,sc,BX,-.08,0);for(let i=0;i<FL-1;i++)0;
const pile=[...Array(4)].map((_,i)=>mesh(panel,M.c,sc,BX,.2+i*.36,9));
B.fit=()=>B.m?cam.setViewOffset(B.W,B.H,0,-B.H*.235,B.W,B.H):cam.setViewOffset(B.W,B.H,B.W*.15,0,B.W,B.H);B.fit();let q=0,first=true,first0=true,HM=9;const a=V(),b=V(),d=V(),ux=V(1,0,0);
function draw(t){q+=((window.UP||0)-q)*(first||calm?1:.12);first=false;const e=S(.03,.94,q)*0+clamp((q-.05)/.86,0,1)*FL,n=Math.min(FL-1,Math.floor(e)),u=e>=FL?1:e-n,put=S(.78,.9,u),fin=e>=FL;
 floors.forEach((g,i)=>{const built=i<n||(i===n&&(fin||u>.0));g.visible=i<n||fin||i===n;const gy=i<n||fin?1:S(0,.3,u);g.children.forEach(c=>{if(c.isMesh&&c!==g.userData.s&&!g.userData.sd.includes(c))c.scale.y=Math.max(.001,gy),c.position.y=(FH-.3)/2*gy});g.userData.s.visible=i<n||fin;{const w=i<n||fin?1:S(.22,.46,u);g.userData.sd.forEach((c,k)=>{c.visible=w>.01;c.scale.x=Math.max(.01,w);c.position.x=(k?1:-1)*(4.7-1.57*w)})}g.userData.gl.visible=i<n-1||fin;});
 const top=(n+1)*FH-.16,y0=1.7,lift=S(.08,.6,u),over=S(.56,.78,u);let sx=BX,sy=mix(mix(y0,top+1.6,lift),top,put),sz=mix(9,0,over);if(fin){sy=top+2.4+S(0,.06,q-.94)*1.5;sz=0}else if(u>.9){sy=top+S(.9,1,u)*1.6}
 sl.visible=!fin&&u<=.9;sl.position.set(sx,sy,sz);pile.forEach((o,i)=>o.visible=!fin);
 const hy=sl.visible?sy+2.3:sy+2.2+(fin?0:0),bz=u>.9&&!fin?mix(0,9,S(.9,1,u)):sz;const sway=calm?0:Math.sin(t*.0011)*.12;hook.position.set(sx+sway,hy,sl.visible?sz:bz);
 /* стрела проходит выше ближнего угла дома */const lev=fin?FL:n+S(0,.3,u),H=Math.max(hy+2.6,sy+5.2,3+(lev*FH+1.5-3)/.655);HM=first0||calm?H:mix(HM,H,H>HM?.3:.12);first0=false;a.set(sx,H,hook.position.z);/* носок стрелы */
 tr.updateMatrixWorld(true);b.copy(a).sub(tr.position).sub(up.position);const yaw=Math.atan2(-b.z,b.x);up.rotation.y=yaw;const R=Math.hypot(b.x,b.z)+1.1,h=b.y-1.35,L=Math.hypot(R,h),an=Math.atan2(h,R);piv.rotation.z=an;const ext=clamp((L-SL)/4,.3,SL-.7);SEC.forEach((g,i)=>g.position.x=i*ext);
 lr(d.set(.7,.7,0).clone(),V(-1.1+Math.cos(an)*4.2+Math.sin(an)*.4,1.35+Math.sin(an)*4.2-Math.cos(an)*.4,0));
 rope.position.set((a.x+hook.position.x)/2,(H+hy)/2,hook.position.z);rope.scale.y=H-hy;rope.rotation.z=Math.atan2(a.x-hook.position.x,H-hy)*-1;
 sg.forEach((g,i)=>{g.visible=sl.visible;if(!g.visible)return;const x=sx+(i%2?1.2:-1.2),z=sz+(i<2?2.6:-2.6),A1=V(x,sy+.1,z),B1=V(hook.position.x,hy-.5,hook.position.z);d.copy(B1).sub(A1);g.scale.y=d.length();g.position.copy(A1).add(B1).multiplyScalar(.5);g.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())});
 const K=Math.max(HM,B.m?20:22),cy=K*.46,D0=Math.max((K+2.5-cy)/.268,(cy+2)/.268+13),D=B.m?D0*1.8:Math.max(D0,58/cam.aspect);cam.position.set(B.m?1:2+(window.MX||0)*1.5,cy+2.5,D);cam.lookAt(B.m?-2.5:-4,cy,0);B.R.render(sc,cam);window.onFloor&&window.onFloor(fin?FL:n+(u>.88?1:0),H)}
const loop=t=>{if(!window.HOLD&&(first||window.UP_ON))draw(t);requestAnimationFrame(loop)};requestAnimationFrame(loop);window.__clr=()=>{/* зазор между стрелой и верхом дома */const p0=piv.getWorldPosition(V()),p1=head.getWorldPosition(V()),top=Math.max(...floors.filter(g=>g.visible).map(g=>g.position.y+FH*(g.children[0].scale.y)));let m=99;for(let i=0;i<=400;i++){const c=p0.clone().lerp(p1,i/400);if(Math.abs(c.x-BX)<4.9&&Math.abs(c.z)<3.7)m=Math.min(m,c.y-top)}return m};window.__up=x=>{window.UP=x;first=first0=true;draw(0)}}

export{T,M,mesh,prof,box,cyl,sky,A,B};if(A){A.root=A.sc.children.find(o=>o.isGroup)}if(B){B.tr=B.sc.children.find(o=>o.isGroup)}
