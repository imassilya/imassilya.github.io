import * as T from 'three';
const cv=document.getElementById('gl'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let R;
try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch{cv.style.display='none'}
if(R){
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const sc=new T.Scene,cam=new T.PerspectiveCamera(26,1,.1,100);
/* мягкий студийный свет вместо готовой карты окружения */
{const e=new T.Scene;e.background=new T.Color('#0c3a3b');const box=(c,k,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
box('#fff3df',9,5,7,-7,4,4);box('#ffffff',5,9,2.500,0,9,0);box('#ffe3bb',7,1.600,9,8,1,2);box('#8fd0c8',2.200,8,4,4,-5,-7);box('#f6e7cf',3,3,3,2,2,9);
const pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(e,.035).texture}
const key=new T.DirectionalLight('#fff0d8',1.600);key.position.set(-4,6,5);sc.add(key);
const G=new T.Group;sc.add(G);
/* коронка: сфера, вытянутая в моляр, с четырьмя буграми и бороздами */
const crown=(()=>{const g=new T.SphereGeometry(1,220,160),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const h=Math.hypot(x,z)||1e-6,c=h<1e-5?1:x/h,s=h<1e-5?0:z/h,a=Math.asin(T.MathUtils.clamp(y,-1,1))/(Math.PI/2),n=a>0?3.100:3.100-.900*T.MathUtils.smoothstep(-a,0,.7),sq=(Math.abs(c)**n+Math.abs(s)**n)**(-1/n);
 let r,Y;if(a>=0){r=Math.max(0,Math.cos(a*Math.PI/2))**.62;Y=.46*Math.sin(a*Math.PI/2)**.8}else{const t=-a;r=t<.8?1-.300*T.MathUtils.smoothstep(t,.05,.8):.7*Math.sqrt(Math.max(0,1-((t-.8)/.2)**2));Y=-1.020*T.MathUtils.smoothstep(t,0,.92)**.92}
 let X=c*sq*r*.98,Z=s*sq*r*.9;if(a>0){const w=T.MathUtils.smoothstep(a,.06,.4);let q=0;for(const[u,v,k]of[[-.44,-.4,.34],[.46,-.38,.31],[-.45,.4,.29],[.43,.42,.33]])q+=k*Math.exp(-((X-u)**2+(Z-v)**2)/.085);q-=.200*Math.exp(-(X*X)/.010)*(1-Math.min(1,Math.abs(Z)*.9))+.200*Math.exp(-(Z*Z)/.011)*(1-Math.min(1,Math.abs(X)*.9));q-=.110*Math.exp(-(X*X+Z*Z)/.12);Y+=q*w}
 else{const f=.030*Math.exp(-(X*X)/.05)*T.MathUtils.smoothstep(-a,.05,.5);Z*=1-f*2.200}
 p.setXYZ(i,X,Y,Z)}g.computeVertexNormals();return new T.Mesh(g,new T.MeshPhysicalMaterial({color:'#f2e9da',roughness:.24,clearcoat:.85,clearcoatRoughness:.12,sheen:.5,sheenColor:new T.Color('#ffe7cc'),envMapIntensity:.82}))})();
const ti=new T.MeshPhysicalMaterial({color:'#b9c0c0',metalness:1,roughness:.27,envMapIntensity:1.250}),au=new T.MeshPhysicalMaterial({color:'#d8b98a',metalness:1,roughness:.22,envMapIntensity:1.200});
const L=a=>new T.LatheGeometry(a.map(v=>new T.Vector2(...v)),128);
const abut=new T.Group;abut.add(new T.Mesh(L([[0,.62],[.17,.62],[.19,.60],[.36,.60],[.385,.57],[.45,-.10],[.60,-.24],[.63,-.30],[.60,-.36],[.44,-.50],[.36,-.56],[.30,-.60],[.28,-.86],[0,-.88]]),au));{const h=new T.Mesh(new T.CylinderGeometry(.15,.15,.06,6),new T.MeshStandardMaterial({color:'#2a2a26',metalness:.6,roughness:.6}));h.position.y=.605;abut.add(h)}
/* имплант: резьба считается по поверхности */
const impl=(()=>{const N=200,M=620,P=[],I=[],H=2.500;for(let j=0;j<=M;j++){const v=j/M,y=-v*H;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,ph=(y*5.200+i/N)%1,f=((ph%1)+1)%1,tri=1-Math.abs(f*2-1),th=T.MathUtils.smoothstep(tri,.28,.78),on=T.MathUtils.smoothstep(v,.09,.14)*(1-T.MathUtils.smoothstep(v,.93,.985));let r=(.47-.13*v**1.400)-.085*on*(1-th);if(v>.95)r*=Math.sqrt(Math.max(0,1-((v-.95)/.05)**2));if(v<.02)r-=.03*(1-v/.02);P.push(Math.cos(a)*r,y,Math.sin(a)*r)}}
 for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+N+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const o=new T.Group;o.add(new T.Mesh(g,ti));const c=new T.Mesh(L([[.44,0],[.32,.0],[.30,-.03],[.27,-.5],[0,-.5]]),new T.MeshStandardMaterial({color:'#6d7676',metalness:1,roughness:.35,side:2}));o.add(c);return o})();
ti.side=2;G.add(crown,abut,impl);
const wire=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0,3.200,0),new T.Vector3(0,-4.200,0)]),new T.LineDashedMaterial({color:'#f3eadb',transparent:true,opacity:0,dashSize:.05,gapSize:.06}));wire.computeLineDistances();G.add(wire);
let W=0,Hh=0,m=false;const size=()=>{W=cv.clientWidth;Hh=cv.clientHeight;m=W<821;R.setPixelRatio(Math.min(devicePixelRatio,m?1.750:2));R.setSize(W,Hh,false);cam.aspect=W/Hh;cam.updateProjectionMatrix()};size();addEventListener('resize',size);
const s=(a,b,x)=>T.MathUtils.smootherstep(x,a,b),mix=T.MathUtils.lerp;let p=0,mx=0,my=0,first=true;
function draw(t){const to=window.IMPL||0;p+=(to-p)*(first||calm?1:.1);first=false;mx+=((window.MX||0)-mx)*.05;my+=((window.MY||0)-my)*.05;
 const ex=s(.08,.26,p)*(1-s(.78,.93,p)),foc=[s(.14,.26,p)*(1-s(.34,.42,p)),s(.36,.46,p)*(1-s(.54,.62,p)),s(.56,.68,p)*(1-s(.76,.84,p))];
 crown.position.y=mix(.78,2.050,ex);abut.position.y=mix(.18,.20,ex);impl.position.y=mix(-.34,-1.050,ex);
 wire.material.opacity=ex*.45;
 const f=foc[0]*1.750+foc[1]*.050-foc[2]*2.700;G.position.y=-f*(m?.8:.86)+(m?.0:.05)+.25*(1-ex);
 crown.rotation.y=.35+p*5+ (calm?0:t*.00012);abut.rotation.y=p*4;impl.rotation.y=-p*9-(calm?0:t*.0001);
 crown.rotation.x=foc[0]*.62;abut.rotation.x=foc[1]*.2;G.rotation.z=.13-ex*.05+mx*.03;G.rotation.x=.16+my*.05;G.rotation.y=mx*.18;
 const z=mix(14.500,10.200,Math.max(...foc)),d=m?z*1.420:z;cam.position.set(0,.35,d);cam.lookAt(0,m?-1.450*(d/14):0,0);G.position.x=m?0:Math.min(2.250,cam.aspect*1.220);R.render(sc,cam)}
const loop=t=>{if(window.IMPL_ON||first)draw(t);requestAnimationFrame(loop)};requestAnimationFrame(loop);window.__draw=x=>{window.IMPL=x;first=true;draw(0)}}
