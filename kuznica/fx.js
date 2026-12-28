/* Režija: skrol vodi metal, fotografije i tekst */
const FX=(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=t=>t*t*(3-2*t),root=document.documentElement;
let lenis=null,io,E={},home=false,vel=0,run=0,ly=0,run0=0;
if(!calm&&fine&&window.Lenis){lenis=new Lenis({lerp:.14,wheelMultiplier:1.2,smoothWheel:true})}
/* reči u maskama */
function split(el){if(el.dataset.ok)return;el.dataset.ok=1;el._src=el.innerHTML;let n=0;const walk=p=>{[...p.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const o=document.createElement('span'),i=document.createElement('span');o.className='o';i.className='i';i.style.setProperty('--n',n++);i.textContent=w;o.append(i);f.append(o)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)})};walk(el)}
function scrub(el){if(el.dataset.ok)return;el.dataset.ok=1;el._src=el.innerHTML;el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ')}
/* priča: p, stanje, debljina, žar, hrapavost, okret, otvorenost, kamera, foto */
const KEY=[[0,2,1,0,.13,-.35,1.12],[.11,2,1,0,.13,0,1],[.22,2,1,0,.13,0,.94],[.35,3,.13,0,.13,0,1],[.44,3,.13,0,.13,.25,1],[.51,2.72,1,1,.2,.1,.9],[.62,3,1,.95,.2,-.3,.95],[.69,3,1,0,.32,0,1],[.82,3,1,0,.09,6.283,1],[.94,4,1,0,.13,6.283,1],[1,4,1,0,.13,6.283,1]];
const at=p=>{let i=0;while(i<KEY.length-2&&p>KEY[i+1][0])i++;const a=KEY[i],b=KEY[i+1],t=ez(cl((p-a[0])/(b[0]-a[0])));return a.map((v,j)=>v+(b[j]-v)*t)};
/* boje vojvođanskih fasada */
const WALL=[[222,212,194],[236,190,168],[230,200,144],[220,200,211],[150,178,128],[240,182,80]];
const STEP=[0,.13,.285,.475,.665,.845,1.001];
function collect(){E={};$$('[data-s]').forEach(e=>E[e.dataset.s]=e);home=!!E.hero;root.classList.toggle('home',home);root.classList.toggle('metal',home);if(!home)root.classList.remove('dark')}
/* p: 0..1 dok je odeljak zakačen, e: 0..1 dok ulazi */
const pos=k=>{const r=E[k].getBoundingClientRect(),h=innerHeight;return{p:cl(-r.top/Math.max(1,r.height-h)),e:cl(1-r.top/h),r}};
function step(now){if(api.open||closing)return;const h=innerHeight,mob=innerWidth<820,H=pos('hero'),S=pos('say'),C=pos('cat'),Y=pos('story'),Q=pos('est'),Z=pos('end'),t={dark:0,thick:1,heat:0,rough:.13,ry:0,rx:0,open:0,cz:1,m:0,ox:0,oy:0};let o=1;
 // ulaz i proletanje kroz trake
 E.hero.style.setProperty('--p',H.p);t.m=S.e*1;t.cz=1-.5*ez(H.p)*(1-ez(cl(S.p*1.6)));t.ry=.3*ez(H.p)-.42*S.p;t.rx=-.16*ez(H.p)+.14*S.p;t.oy=1.9*ez(H.p)*(1-ez(S.e))+(mob?3.3:1.15)*ez(S.e);
 const w=[...E.say.querySelector('.scrub').children];w.forEach((x,i)=>x.style.opacity=.13+.87*cl(S.p*1.25*(w.length+5)-i,0,5)/5);
 // grupe: fotografija se otvara kao lamele
 if((S.e>0||C.e>0)&&Y.e<1)E.cat.querySelectorAll('image:not([href])').forEach(x=>x.setAttribute('href',x.dataset.h));
 if(C.e>0&&Y.e<1){const G=E.cat._g||(E.cat._g=[...E.cat.querySelectorAll('.cp')]),T1=E.cat._t||(E.cat._t=[...E.cat.querySelectorAll('.cn>a')]),n=G.length,q=C.p*(n-1+.3);
  const wk=cl(q,0,n-1),wi=Math.min(n-2,Math.floor(wk)),wt=ez(cl((wk-wi-.3)/.4)),wc=WALL[wi].map((x,j)=>Math.round(x+(WALL[wi+1][j]-x)*wt));E.cat.style.setProperty('--wall',`rgb(${wc})`);
  G.forEach((e,i)=>{const v=i?cl((q-i+.64)/.62):cl(C.e*1.25-.35),o=i<n-1?cl((q-i-.3)/.46):0,on=v>0&&o<1;e.style.visibility=on?'visible':'hidden';if(on){e.style.setProperty('--q',v.toFixed(4));e.style.setProperty('--o',o.toFixed(4));e.firstElementChild.style.transform=`scale(${.95+.05*v+.05*o}) translate(${(kx*-8).toFixed(1)}px,${(ky*-6).toFixed(1)}px)`}});
  const a=cl(Math.round(q),0,n-1);T1.forEach((x,i)=>{x.classList.toggle('on',i===a);x.classList.toggle('pre',i<a)});E.cat.style.setProperty('--b',C.p)}
 if(C.e>0){t.m=1;t.oy=mob?3.3:1.15;t.ry=-.42;t.rx=.14;o=1-ez(cl(C.e*1.5));}
 // priča o kovanju
 if(Y.e>0){const k=at(Y.p);[t.m,t.thick,t.heat,t.rough,t.ry,t.cz]=k.slice(1);t.rx=0;if(mob)t.cz=Math.max(1.02,t.cz);if(Y.p<=0){t.m=1+Y.e;t.ry=-.42+.07*Y.e;t.cz=1+.12*Y.e}const sh=ez(Y.e);if(mob)t.oy=1.25*sh+3.3*(1-sh);else{t.ox=.27*sh;t.oy=1.15*(1-sh)}t.dark=Y.r.top<h*.5?1:0;o=ez(cl(Y.e*2-.7));
  if(Y.r.bottom>-60){const f=E.story,X=f._x||(f._x=[...f.querySelectorAll('.sx')]);let a=-1;if(Y.p>.015)for(let i=0;i<6;i++)if(Y.p>=STEP[i])a=i;X.forEach((x,i)=>{x.classList.toggle('on',i===a);x.classList.toggle('pre',i<a)});f.classList.toggle('go',Y.p>.015);
  let z=0;for(let i=0;i<6;i++)if(Y.p>=STEP[i])z=i+cl((Y.p-STEP[i])/(STEP[i+1]-STEP[i]));f.style.setProperty('--r',z/6);[...f.querySelectorAll('.rail li')].forEach((x,i)=>x.classList.toggle('on',i<=a));
  const dm=cl((Y.p-.13)/.09)*cl((.3-Y.p)/.028);f.style.setProperty('--d',dm);const b=f.querySelector('.dim b'),tx=Math.round(360*ez(cl((Y.p-.13)/.11)))+' cm';if(b.textContent!==tx)b.textContent=tx}}
 // proračun: živa kapija
 if(Q.e>0){const x=ez(cl(Q.e*1.1));t.m=4+x;t.ry=6.283-.3*x+.25*Q.p;t.cz=1;if(mob)t.oy=1.25*(1-x);else{t.ox=.27*(1-x);t.oy=0}t.dark=Q.r.bottom>h*.5?1:0;o=1}
 if(Z.e>0){t.m=5+ez(cl(Z.e*1.15));t.ry=6.283-.05*(1-Z.e);t.cz=1;t.open=0;t.oy=(mob?-1.15:-5.9)*Z.e;o=cl(((E.end._v||(E.end._v=E.end.querySelector('.vis'))).getBoundingClientRect().top/h-.62)/.24)}
 root.classList.toggle('dark',!!t.dark);const M=$('#metal');M.style.opacity=o;if(window.Metal){Metal.set(t,now);Metal.on(o>.004)}}
let first=0,kx=0,ky=0;if(fine&&!calm)addEventListener('pointermove',e=>{kx=e.clientX/innerWidth*2-1;ky=e.clientY/innerHeight*2-1;if(home&&first<1)first=1},{passive:true});
function loop(t){requestAnimationFrame(loop);lenis?.raf(t);const y=scrollY,d=y-ly;vel+=(d-vel)*.14;if(Math.abs(d)>3){root.classList.toggle('up',d>0&&y>300&&!api.open)}root.classList.toggle('sc',y>60);ly=y;if(home&&!document.hidden&&(Math.abs(d)>.05||Math.abs(vel)>.02||first>0)){step(false);first--}}
/* prelaz između strana */
let sl;
function slats(f){if(calm){f();return}if(!sl){sl=document.createElement('div');sl.id='slats';sl.innerHTML=[...Array(9)].map((_,i)=>`<i style="--k:${i}"></i>`).join('');document.body.append(sl)}sl.className='in';setTimeout(()=>{f();sl.className='out';setTimeout(()=>sl.className='',560)},430)}
function mount(app){collect();app.querySelectorAll('.sp').forEach(split);app.querySelectorAll('.scrub').forEach(scrub);lenis?.resize()}
function enter(app){io?.disconnect();app.classList.toggle('anim',!calm);mount(app);io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('in')}}),{threshold:.12,rootMargin:'0px 0px -7% 0px'});app.querySelectorAll('.rv,.tl,.sp').forEach(e=>io.observe(e));first=4;if(api.open||closing)return;if(home)step(true);else window.Metal&&Metal.on(false)}
function still(app){io?.disconnect();app.classList.remove('anim');mount(app);first=4;if(home)step(true)}
addEventListener('metal',()=>{first=4;if(home)step(true)});addEventListener('resize',()=>first=4);requestAnimationFrame(loop);
/* jezik: menja se samo tekst, slike i zaglavlje ostaju na mestu */
function patch(o,html){const n=document.createElement(o.tagName);n.innerHTML=html;kids(o,n)}
function kids(o,n){if(o._src!=null){const h=n.innerHTML;if(h!==o._src){delete o.dataset.ok;o._src=null;o.innerHTML=h}return}
 const A=[...o.childNodes],B=[...n.childNodes];if(A.length!==B.length||A.some((x,i)=>x.nodeName!==B[i].nodeName)){o.replaceChildren(...B);return}
 A.forEach((x,i)=>{const y=B[i];if(x.nodeType===3){if(x.data!==y.data)x.data=y.data;return}if(x.nodeType!==1)return;for(const t of y.attributes)if(!/^(style|class|src|value|checked|selected)$/.test(t.name)&&x.getAttribute(t.name)!==t.value)x.setAttribute(t.name,t.value);kids(x,y)})}
function swap(e,t){if(e.textContent===t)return;if(!e.textContent||calm||!e.animate){e.textContent=t;return}const c=e.cloneNode(true),b=e.parentNode;if(e.closest('.mb')){const up=root.classList.contains('mo');e.textContent=t;e.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease'});return}
 e.style.display='inline-block';e.animate([{transform:'none',opacity:1},{transform:'translateY(-60%)',opacity:0}],{duration:200,easing:'ease-in'}).onfinish=()=>{e.textContent=t;e.animate([{transform:'translateY(60%)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'})}}
/* slova: stara odlaze dok nova dolaze, u istom talasu */
let busy=false;
/* položaj svakog slova se čita sa strane, a leti njegova kopija, pa se raspored ne pomera */
function snap(){const W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(n){const p=n.parentElement;if(!n.data.trim()||!p||p.closest('script,style,select,textarea,svg,dialog,header,#toast,.run,#cur,#slats,.dim,.lay'))return 2;if(api.open?!p.closest('#mn'):p.closest('#mn'))return 2;if(p.closest('.sx:not(.on),.cn>a:not(.on),.story.go .sh,.story:not(.home1) .fin'))return 2;return 1}}),G=[],R=document.createRange(),SB=$('#stick'),sb=SB&&SB.offsetHeight?SB.getBoundingClientRect().top:1e5;let total=0;
 while(W.nextNode()){const n=W.currentNode,p=n.parentElement;R.selectNodeContents(n);const b=R.getBoundingClientRect();if(b.bottom<0||b.top>innerHeight||b.right<0||b.left>innerWidth||!b.width)continue;const one=(total+=n.data.length)<1000,L=[],re=one?/\S/gu:/\S+/g;let k;while((k=re.exec(n.data))){R.setStart(n,k.index);R.setEnd(n,k.index+k[0].length);const r=R.getBoundingClientRect();if(r.bottom>-20&&r.top<innerHeight+20&&(r.bottom<=sb+2||p.closest('#stick')))L.push([k[0],r.left,r.top,r.height])}
  const c=getComputedStyle(p);let op=1;for(let e=p;e&&e!==document.body;e=e.parentElement)op*=+getComputedStyle(e).opacity;G.push({p,L,css:`font-family:${c.fontFamily.replace(/"/g,"'")};font-size:${c.fontSize};font-weight:${c.fontWeight};letter-spacing:${c.letterSpacing};color:${c.color};opacity:${op}`})}return G}
function layer(G,cl0){const o=document.createElement('div');o.className='lay '+cl0;o.setAttribute('aria-hidden','true');if(api.open)o.style.zIndex=9;G.forEach(g=>{const d=document.createElement('div');d.style.cssText=g.css;g.L.forEach(([t,x,y,h])=>{const s=document.createElement('span');s.textContent=t;s.style.cssText=`left:${x}px;top:${y}px;line-height:${h}px;--w:${Math.round(x/innerWidth*190+Math.max(0,y)/innerHeight*110)}ms`;d.append(s)});o.append(d)});return o}
const fonts=()=>document.fonts?Promise.all(['Ж','š','a'].map(t=>document.fonts.load('500 20px "Inter Tight"',t))).catch(()=>{}):Promise.resolve();setTimeout(fonts,600);
async function letters(change){if(busy)return;if(calm){change();return}busy=true;await Promise.race([fonts(),new Promise(y=>setTimeout(y,700))]);const old=layer(snap(),'old');change();document.querySelectorAll('.sp,.rv').forEach(e=>e.classList.add('in'));root.classList.add('still');void document.body.offsetWidth;const G=snap(),nw=layer(G,'new');G.forEach(g=>g.p.classList.add('lh'));document.body.append(old,nw);void nw.offsetWidth;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{old.classList.add('go');nw.classList.add('go');setTimeout(()=>{G.forEach(g=>g.p.classList.remove('lh'));old.remove();nw.remove();root.classList.remove('still');busy=false},980)}))}

/* meni: zavesa sa zakrivljenom ivicom i metal koji menja oblik */
const SHAPE=[{m:1,ox:0,oy:0},{m:3,ox:.27,oy:0},{m:5,ox:-.02,oy:0},{m:2,ox:.27,oy:-.4},{m:6,ox:0,oy:0}];let closing=false,mt=[],cr=0,act=0;
function menuHTML(items,foot){act=Math.max(0,items.findIndex(x=>x[3]));return `<div class="mw"><ul>${items.map((x,i)=>`<li style="--i:${i}"><a href="#${x[0]}" data-mi="${i}" class="${x[3]?'on':''}"><span class="mo1"><span class="mo2">${x[1]}</span></span></a></li>`).join('')}</ul><div class="mf">${foot}</div></div>`}
function curtain(open){const c=$('#mcur'),p=c.querySelector('path'),t0=performance.now()+(calm||open?0:240),D=calm?1:open?1000:1150;c.style.visibility='visible';cancelAnimationFrame(cr);const io5=t=>t<.5?4*t**3:1-(-2*t+2)**3/2,f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/D)),e=io5(k),y=open?e*100:100-e*100,b=Math.sin(Math.PI*e)*(open?26:30);p.setAttribute('d',`M0 -1H100V${y.toFixed(2)}Q50 ${(y+b).toFixed(2)} 0 ${y.toFixed(2)}Z`);if(k<1)cr=requestAnimationFrame(f);else if(!open)c.style.visibility='hidden'};cr=requestAnimationFrame(f)}
let ht=0;const hov=(i,d)=>{clearTimeout(ht);ht=setTimeout(()=>api.open&&pose(i),calm?0:d)};
const pose=i=>{if(!window.Metal)return;const s=SHAPE[i]||SHAPE[0],mob=innerWidth<820;Metal.set({m:s.m,dark:1,thick:1,heat:0,rough:.13,ry:s.m===3?-.3:0,rx:0,open:0,cz:1.06,ox:mob?0:s.ox,oy:mob?-1:s.oy})};
function menu(v){const m=$('#mn'),M=$('#metal');if(v===api.open)return;mt.forEach(clearTimeout);mt=[];const later=(f,t)=>mt.push(setTimeout(f,calm?0:t));api.open=v;root.classList.toggle('mo',v);root.classList.remove('up');$('#menu').setAttribute('aria-expanded',v);['#app','#foot','#demo','#stick'].forEach(s=>$(s).inert=v);curtain(v);
 if(v){closing=false;root.classList.remove('mc');m.hidden=false;void m.offsetWidth;m.className='in';lenis?.stop();M.style.opacity=0;later(()=>{if(!window.Metal||!Metal.ok)return;root.classList.add('mm');pose(act);Metal.set({...Metal.T},true);Metal.grow(2.8);Metal.soft=1;Metal.on(true);M.style.opacity=1},650);later(()=>m.querySelector('a')?.focus({preventScroll:true}),1100)}
 else{closing=true;root.classList.add('mc');m.className='out';M.style.opacity=0;lenis?.start();later(()=>{closing=false;root.classList.remove('mm');if(window.Metal)Metal.soft=0;first=6;if(home)step(true);else{window.Metal&&Metal.on(false)}},430);later(()=>root.classList.remove('mc'),1120);later(()=>{m.className='';m.hidden=true},1420);$('#menu').focus({preventScroll:true})}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&api.open)menu(false)});
document.addEventListener('pointerover',e=>{if(!api.open||!fine)return;const a=e.target.closest?.('[data-mi]');a?hov(+a.dataset.mi,170):hov(act,600)});
document.addEventListener('focusin',e=>{const a=e.target.closest?.('[data-mi]');if(api.open&&a&&e.target.matches(':focus-visible'))pose(+a.dataset.mi)});
document.addEventListener('click',e=>{const a=e.target.closest?.('#mn a[href^="#"]');if(a&&(location.hash||'#home')===a.getAttribute('href')){e.preventDefault();menu(false);api.top()}});
const api={hold(v){v?lenis?.stop():api.open||lenis?.start()},calm,enter,still,slats,letters,patch,swap,menu,menuHTML,open:false,go(y){lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo(0,y)},top(){lenis?lenis.scrollTo(0,{immediate:true,force:true}):scrollTo({top:0,behavior:'instant'})}};
return api
})();
