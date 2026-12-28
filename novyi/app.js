{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),S=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},H=document.documentElement;
let L;if(!calm&&window.Lenis){L=new Lenis({lerp:.1,anchors:false});const f=t=>{L.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}
/* разделы */
const haos=$('.haos'),pin=$('.pin'),t1=$('.t1'),t2=$('.t2'),t3=$('.t3'),tb=$$('.t2 b'),dot=$('#tochka'),zal=$('#zal'),nav=$('#nav'),wk=$$('.wk'),tones=$$('[data-tone]'),fe=$$('.fe li'),flow=$('#flow'),path=$('#path'),steps=$$('#path li');
/* обязательно до первого кадра */
const sticky=()=>{const v=innerHeight;wk.forEach(w=>w.style.setProperty('--st',Math.min(0,v-w.offsetHeight)+'px'))};
const go=el=>{let y=0;if(el.id!=='top'){let e=el;const w=el.closest('.wk');if(w){y=$('.works').getBoundingClientRect().top+scrollY;for(const x of wk){if(x===w)break;y+=x.offsetHeight+parseFloat(getComputedStyle(x).marginBottom)}}else y=e.getBoundingClientRect().top+scrollY}L?L.scrollTo(y,{duration:Math.min(2.6,1+Math.abs(y-scrollY)/9000)}):scrollTo(0,y)};
const mm=$('#mm'),bg=$('.burger'),menu=o=>{bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Закрыть меню':'Меню');if(o){mm.hidden=false;mm.offsetWidth;mm.classList.add('on');L?.stop()}else{mm.classList.remove('on');setTimeout(()=>mm.hidden=true,calm?0:650);L?.start()}ask()};bg.onclick=()=>menu(bg.getAttribute('aria-expanded')!=='true');addEventListener('keydown',e=>e.key==='Escape'&&mm.classList.contains('on')&&menu(false));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=$(a.hash);if(!t)return;e.preventDefault();if(mm.classList.contains('on'))menu(false);go(t);history.replaceState(null,'',a.hash)});
/* кнопка заливается от курсора */
document.addEventListener('pointerover',e=>{const b=e.target.closest?.('.btn');if(!b||b.contains(e.relatedTarget))return;const r=b.getBoundingClientRect();b.style.setProperty('--bx',e.clientX-r.left+'px');b.style.setProperty('--by',e.clientY-r.top+'px')});
addEventListener('pointermove',e=>{window.MX=e.clientX/innerWidth*2-1;window.MY=e.clientY/innerHeight*2-1;window.PT=e.pointerType==='mouse'},{passive:true});
/* переписка появляется сама */
const play=c=>{const m=$$(':scope>:not(.who)',c);let t=250;m.forEach((x,i)=>{setTimeout(()=>{x.classList.add('on');if(x.classList.contains('kb')&&m[i+1]?.classList.contains('out')){const w=m[i+1].textContent.trim(),k=$$('span',x).find(s=>s.textContent.trim()===w);k&&setTimeout(()=>k.classList.add('tap'),450)}},calm?0:t);t+=x.classList.contains('out')?750:x.classList.contains('kb')?850:620});return t};
const nw=$('.site-card .new'),sc=$('.site-card');if(nw&&!calm){nw.dataset.v=nw.textContent;nw.textContent='от 1\u00a0800 ₽'}
const seen=new IntersectionObserver(a=>a.forEach(x=>{if(!x.isIntersecting)return;const w=x.target;seen.unobserve(w);w.classList.add('in');$$('.chat',w).forEach(c=>{const t=play(c);if(w.id==='case'&&nw&&!calm)setTimeout(()=>{nw.textContent=nw.dataset.v;sc.classList.add('ch')},t)})}),{threshold:.38});
/* высокий телефонный экран может быть меньше порога */
wk.forEach(w=>seen.observe(w));
const vo=new IntersectionObserver(a=>a.forEach(({target:v,isIntersecting:i})=>{if(i){if(!v.src)v.src=v.dataset.src;if(!calm)v.play().catch(()=>{})}else v.pause()}),{rootMargin:'20%'});$$('video').forEach(v=>vo.observe(v));
/* на телефоне список возможностей по нажатию */
$$('.wt ul').forEach(u=>{const b=document.createElement('button');b.type='button';b.className='more';b.textContent='Что умеет';b.setAttribute('aria-expanded','false');b.onclick=()=>{const o=u.classList.toggle('open');b.textContent=o?'Свернуть':'Что умеет';b.setAttribute('aria-expanded',o);sticky();ask()};u.after(b)});
/* цены */
const rows=$$('.price-table tbody tr'),ro=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&(x.target.classList.add('in'),ro.unobserve(x.target))),{rootMargin:'0px 0px -7%'});rows.forEach(r=>ro.observe(r));
$$('.fil button').forEach(b=>b.onclick=()=>{$$('.fil button').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;let n=0;rows.forEach(r=>{r.classList.remove('in');r.hidden=!!f&&r.dataset.g!==f;if(!r.hidden){const d=Math.min(n++,14)*35;setTimeout(()=>r.classList.add('in'),calm?0:30+d)}});ask()});
const bo=new IntersectionObserver(([x])=>{if(x.isIntersecting){$('#big').classList.add('on');bo.disconnect()}},{threshold:.55});bo.observe($('#big'));
/* поток: беспорядок -> порядок */
let fi=-1,ft;const setF=i=>{if(i===fi)return;fi=i;fe.forEach((l,k)=>l.classList.toggle('on',k===i));const l=fe[i],put=()=>{$('#fin').textContent=l.dataset.in;$('#fout').textContent=l.dataset.out;flow.classList.remove('go','run');flow.offsetWidth;flow.classList.add('run')};clearTimeout(ft);if(calm||!$('#fin').textContent){put();return}flow.classList.add('go');ft=setTimeout(put,220)};setF(0);
/* 3D сообщает, сколько листков уже в точке */
let zr=null;window.onHaos=(p,land)=>{const ds=land<=0?0:.35+.65*land+(land<1&&!calm?Math.sin(performance.now()*.03)*.05:0);dot.style.setProperty('--ds',ds.toFixed(3));
 pin.style.setProperty('--hb',mixc(S(.2,.34,p)));t1.style.setProperty('--o1',(1-S(.035,.1,p)).toFixed(3));t1.style.visibility=p>.1?'hidden':'';t2.style.setProperty('--o2',(S(.31,.37,p)*(1-S(.59,.63,p))).toFixed(3));t3.style.setProperty('--o3',S(.665,.73,p).toFixed(3));
 const c=p<.38||p>.6?-1:Math.min(3,Math.floor((p-.38)/.055));window.CAT=c;tb.forEach((b,i)=>b.classList.toggle('on',p>.36&&i<=(c<0?(p>.5?3:-1):c)));
 const z=S(.86,.99,p);zal.style.visibility=z>0?'visible':'hidden';if(z>0){const r=dot.getBoundingClientRect(),q=pin.getBoundingClientRect();const x=r.left+r.width/2-q.left,y=r.top+r.height/2-q.top,mxr=Math.hypot(Math.max(x,q.width-x),Math.max(y,q.height-y))*2.05;zal.style.setProperty('--zx',x+'px');zal.style.setProperty('--zy',y+'px');zal.style.setProperty('--zs',((r.width+(mxr-r.width)*z*z)/2).toFixed(1)+'px')}};
const mixc=k=>{const a=[11,11,13],b=[243,241,236];return`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*k))})`};
let ly=0;
function frame(){const v=innerHeight,y=scrollY;{const r=haos.getBoundingClientRect(),q=cl(-r.top/(r.height-v));window.HP=q;window.H_ON=r.bottom>0}
 wk.forEach((w,i)=>{const r=w.getBoundingClientRect();if(r.top>v*1.2||r.bottom<-v*.2)return;const n=wk[i+1]?.getBoundingClientRect(),en=cl(r.top/v),cv=n?cl(1-n.top/v):cl(1-(($('#integrations').getBoundingClientRect().top)/v));w.style.setProperty('--v',calm?0:(en*en).toFixed(3));w.style.setProperty('--cv',calm?0:cv.toFixed(3));
  const t=$('.tall',w);if(t){const m=t.firstElementChild,o=Math.max(0,m.offsetHeight-t.offsetHeight),dw=parseFloat(getComputedStyle(w).marginBottom)||0,gone=n?cl((v+dw-n.top)/(dw+v*.6)):cv,k=calm||en>0?0:gone;t.style.setProperty('--pan',(o*k).toFixed(1))}
  if(w.id==='kabinet'){const k=S(0,.75,1-en);const mvx=360-205*k*0,mk=S(.55,1,1-en);w.style.setProperty('--mx',(395-190*mk).toFixed(1));w.style.setProperty('--my',(250+265*mk).toFixed(1));w.style.setProperty('--mr',(8*(1-mk)).toFixed(1)+'deg')}});
 if(fe.length){const c=v*(innerWidth<821?.52:.5);let b=0,d=1e9;fe.forEach((l,i)=>{const r=l.getBoundingClientRect(),q=Math.abs(r.top+r.height*.35-c);if(q<d){d=q;b=i}});if(d<v*1.2)setF(b)}
 {const r=path.getBoundingClientRect(),k=calm?1:innerWidth<821?cl((v*.62-r.top)/r.height):cl((v*.86-r.top)/(v*.62));path.style.setProperty('--k',k.toFixed(4));steps.forEach((s,i)=>s.classList.toggle('on',k>=i*.25+.02))}
 const t=tones.findLast(s=>s.getBoundingClientRect().top<=38),hp=window.HP;let m=t?t.dataset.tone:(hp>.3?(hp>.93?'b':'l'):'d');if(mm.classList.contains('on'))m='b';nav.classList.toggle('l',m!=='d');nav.classList.toggle('sc',!t&&m==='d'||t?.classList.contains('int'));nav.classList.toggle('b',m==='b');
 if(Math.abs(y-ly)>5){nav.classList.toggle('hid',y>ly&&y>v*.4&&!mm.classList.contains('on'));ly=y}}
let q=0;function ask(){if(!q){q=1;requestAnimationFrame(()=>{q=0;frame()})}}addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{sticky();ask()});sticky();frame();document.fonts.ready.then(()=>{sticky();ask()});addEventListener('load',()=>{sticky();ask()});
}
