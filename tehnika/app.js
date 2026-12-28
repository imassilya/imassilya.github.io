{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),NB='\u00a0',rub=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,NB)+NB+'₽',pl=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
/* машины: цены за час с машинистом и топливом, порядок цен рынка Краснодара */
const P=[
{id:'exc',g:'k',c:7,n:'Гусеничный экскаватор',v:'гусеничный экскаватор',s:'21 тонна, копает до 6,5 м, ковш 1 м³',h:2500,m:8,d:15000,k:170,t:1,f:'1649807533255-bbc9c9fb7d77',o:'50% 60%'},
{id:'back',g:'k',c:5,n:'Экскаватор-погрузчик',v:'экскаватор-погрузчик',s:'Копает до 4,4 м и сам грузит',h:2000,m:4,d:0,k:60,f:'1792329033000-628c913fe2ae',o:'50% 60%'},
{id:'mini',g:'k',c:4,n:'Мини-экскаватор',v:'мини-экскаватор',s:'3,5 тонны, пройдёт в ворота 1,7 м',h:1600,m:4,d:6000,k:90,t:1,f:'1630693916229-c1a3371d16f2',o:'50% 60%'},
{id:'crane',g:'p',c:4,n:'Автокран',v:'автокран',s:'25 тонн, стрела 31 м',h:2000,m:4,d:0,k:60,f:'1586458995526-09ce6839babe',o:'50% 55%'},
{id:'lift',g:'p',c:4,n:'Автовышка',v:'автовышка',s:'22 метра, люлька на 250 кг',h:1500,m:4,d:0,k:50,f:'1679000266506-4fe9d6e96300',o:'50% 50%'},
{id:'dump',g:'v',c:5,n:'Самосвал',v:'самосвал',s:'20 тонн, кузов 16 м³',h:1900,m:4,d:0,k:60,f:'1760045788252-d8d386ea1d12',o:'50% 50%'},
{id:'load',g:'v',c:7,n:'Фронтальный погрузчик',v:'фронтальный погрузчик',s:'Ковш 3 м³, грузит самосвал за пять минут',h:2300,m:8,d:0,k:80,f:'1629807473015-41699c4471b5',o:'50% 55%'},
{id:'roll',g:'r',c:6,n:'Грунтовый каток',v:'грунтовый каток',s:'14 тонн, валец 2,1 м, с вибрацией',h:2000,m:8,d:12000,k:150,t:1,f:'1779384316974-7424be132379',o:'50% 60%'},
{id:'bull',g:'r',c:6,n:'Бульдозер',v:'бульдозер',s:'18 тонн, отвал 3,9 м',h:3000,m:8,d:15000,k:170,t:1,f:'1625011165987-9874f85ed5cb',o:'50% 60%'}];
$('#grid').innerHTML=P.map(p=>`<article class="card" data-g="${p.g}" style="--c:${p.c};view-transition-name:c-${p.id}"><figure><img src="https://images.unsplash.com/photo-${p.f}?auto=format&fit=crop&w=1200&q=76" alt="${p.n}" loading="lazy" style="object-position:${p.o}"></figure><div class="cr"><h3>${p.n}</h3><div class="pr"><b>${rub(p.h)}</b><span>за час, от ${p.m} часов</span></div><p>${p.s}</p></div><button type="button" data-calc="${p.id}">Посчитать с доставкой</button></article>`).join('');
const cards=$$('.card'),grid=$('#grid');
$$('.fl button').forEach(b=>b.onclick=()=>{const run=()=>{$$('.fl button').forEach(x=>x.setAttribute('aria-pressed',x===b));const g=b.dataset.g;grid.classList.toggle('sel',!!g);cards.forEach(c=>{c.hidden=!!g&&c.dataset.g!==g;if(!c.hidden)c.classList.add('in')})};document.startViewTransition&&!calm?document.startViewTransition(run):run();ask()});
/* расчёт */
$('#chips').innerHTML=P.map((p,i)=>`<label><input type="radio" name="m" value="${p.id}" ${i?'':'checked'}>${p.n}</label>`).join('');
const sm=$('#sm'),km=$('#km'),car=$('#car'),ci=$('#carimg');let sum=0,pick='';
const odo=n=>{const s=String(n),o=$('#odo');o.setAttribute('aria-label',rub(n));const parts=[];s.split('').forEach((c,i)=>{parts.push(c);const r=s.length-1-i;if(r&&r%3===0)parts.push('_')});const sig=parts.map(x=>x==='_'?'_':'d').join('');if(o.dataset.s!==sig){o.dataset.s=sig;o.innerHTML=parts.map(x=>x==='_'?'<i class="sp"></i>':`<i><span style="--n:0">${[0,1,2,3,4,5,6,7,8,9].map(d=>`<em>${d}</em>`).join('')}</span></i>`).join('')+`<i>${NB}₽</i>`;o.offsetWidth}const q=parts.filter(x=>x!=='_');$$('span',o).forEach((e,i)=>e.style.setProperty('--n',q[i]))};
let kv=20,kt=20;
function calc(){const p=P.find(x=>x.id===$('#chips input:checked').value),n=+sm.value,k=+km.value,ds=n>=10?.1:n>=5?.05:0,w=p.h*8*n,dv=p.d+Math.max(0,k-20)*p.k;sum=w*(1-ds)+dv;odo(Math.round(sum));$('#so').textContent=n+NB+pl(n,'смена','смены','смен');$('#ko').textContent=k+NB+'км';sm.style.setProperty('--v',(n-1)/29*100+'%');km.style.setProperty('--v',k/150*100+'%');
 $('#bill').innerHTML=`<li><span>${n}${NB}${pl(n,'смена','смены','смен')} по 8 часов</span><b>${rub(w)}</b></li>`+(ds?`<li><span>Скидка ${ds*100}% за срок</span><b>−${rub(w*ds)}</b></li>`:'')+`<li><span>${p.t?'Доставка тралом туда и обратно':'Подача своим ходом'}</span><b>${dv?rub(dv):'0'+NB+'₽'}</b></li>`;
 const src=(p.t?'tral':p.id==='dump'?'samosval':p.id==='load'||p.id==='back'?'pogruz':'kran')+'.webp';if(!ci.src.endsWith(src))ci.src=src;pick=`${p.v}, ${n}${NB}${pl(n,'смена','смены','смен')}, ${k}${NB}км`;$('#pick').textContent=`В заявке ${pick}. Предварительно ${rub(sum)}.`;kt=k}
$('#chips').onchange=calc;sm.oninput=calc;km.oninput=calc;calc();
/* машина едет за ползунком */
const drive=()=>{const d=kt-kv;kv+=d*(calm?1:.09);if(Math.abs(d)<.05)kv=kt;const W=innerWidth,w=ci.clientWidth||400,span=W-w;const x=span>60?kv/150*span:(-w*.12)+kv/150*(span+w*.12-10);ci.style.setProperty('--x',x.toFixed(1)+'px');car.classList.toggle('bump',Math.abs(d)>.4);requestAnimationFrame(drive)};requestAnimationFrame(drive);
/* цена без ям */
const fh=$('#flat'),TX='Цена без ям';fh.innerHTML=[...TX].map((c,i)=>c===' '?' ':`<i aria-hidden="true" style="--dy:${[-.17,.12,-.09,.16,0,.13,-.16,.1,0,-.14,.15][i]}em;--dr:${[-9,7,-12,10,0,8,-11,12,0,-8,13][i]}deg;--k:1">${c}</i>`).join('');const lt=$$('i',fh),rol=$('#rol'),tm=$$('.terms>div');
/* заявка */
{const d=new Date;d.setDate(d.getDate()+1);const z=n=>String(n).padStart(2,'0'),v=`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`;$('#f-d').value=v;$('#f-d').min=v}
$('#f').onsubmit=e=>{e.preventDefault();const n=$('#f-n').value.trim(),t=$('#f-p').value.replace(/\D/g,'');let m='',f;if(!$('#f-d').value){m='Выберите дату';f='#f-d'}else if(!n){m='Напишите, как к вам обращаться';f='#f-n'}else if(t.length<10){m='Проверьте телефон: в номере не хватает цифр';f='#f-p'}else if(!$('#f-a').checked){m='Отметьте согласие, без него заявку не отправить';f='#f-a'}$('#er').textContent=m;if(m){$(f).focus();return}
 const d=new Date($('#f-d').value+'T12:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long'});$('#dt').textContent=`${n}, выезжаем ${d}`;$('#dp').textContent=`В заявке ${pick}. Предварительно ${rub(sum)}. Диспетчер позвонит за 15 минут. Это демо-сайт, поэтому заявка никуда не ушла.`;$('#f').hidden=true;$('#done').hidden=false;$('#done').focus({preventScroll:true})};
$('#again').onclick=()=>{$('#done').hidden=true;$('#f').hidden=false;$('#f-t').focus({preventScroll:true})};
/* прокрутка */
let L;if(!calm&&window.Lenis){L=new Lenis({lerp:.1,anchors:false});const f=t=>{L.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}
const go=el=>{const y=el.id==='top'?0:el.getBoundingClientRect().top+scrollY;L?L.scrollTo(y,{duration:1.5}):scrollTo(0,y)};
const mm=$('#mm'),bg=$('.burger'),menu=o=>{bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Закрыть меню':'Меню');if(o){mm.hidden=false;mm.offsetWidth;mm.classList.add('on');L?.stop()}else{mm.classList.remove('on');setTimeout(()=>mm.hidden=true,calm?0:700);L?.start()}ask()};bg.onclick=()=>menu(bg.getAttribute('aria-expanded')!=='true');addEventListener('keydown',e=>e.key==='Escape'&&mm.classList.contains('on')&&menu(false));
document.addEventListener('click',e=>{const c=e.target.closest('[data-calc]');if(c){$(`#chips input[value=${c.dataset.calc}]`).checked=true;calc();go($('#raschet'));return}const a=e.target.closest('a[href^="#"]');if(!a||a.classList.contains('skip'))return;const t=$(a.hash);if(!t)return;e.preventDefault();if(mm.classList.contains('on'))menu(false);go(t);history.replaceState(null,'',a.hash)});
const top=$('.top'),hero=$('#hero'),up=$('#vysota'),flat=$('#usloviya'),dp=$('#depth'),ds=$$('.ds>div'),us=$$('.us>div'),tones=$$('[data-tone]'),TC={sky:'#a7cfe4',soil:'#24150f',sand:'#e1c796',asph:'#2b3135',yel:'#ffb400'};let ly=0,di=-1,ui=-1;
window.onDepth=(d,p)=>{$('#dn').textContent=d.toFixed(1).replace('.',',')+NB+'м';const on=p>.075&&p<(innerWidth<821?.985:.93);dp.classList.toggle('on',on);const i=d<1.15?0:d<2.25?1:2;if(i!==di){di=i;ds.forEach((e,k)=>e.classList.toggle('on',k===i))}};
window.onFloor=n=>{$('#fn').textContent=Math.max(1,n);const i=n<3?0:n<7?1:2;if(i!==ui){ui=i;us.forEach((e,k)=>e.classList.toggle('on',k===i))}};window.onDepth(0,0);window.onFloor(1);
function frame(){const v=innerHeight,y=scrollY;const pr=s=>{const r=s.getBoundingClientRect();return[cl(-r.top/(r.height-v)),r]};
 {let[q,r]=pr(hero);if(window.NO3D)q=0;window.DIG=q;window.DIG_ON=r.bottom>0;hero.style.setProperty('--h',cl(q/.12).toFixed(3))}
 {const[q,r]=pr(up);window.UP=q;window.UP_ON=r.top<v&&r.bottom>0;up.style.setProperty('--cut',(9*(1-cl((v-r.top)/v))).toFixed(2)+'vw')}
 cards.forEach(c=>{const r=c.getBoundingClientRect();if(!c.hidden&&r.top<v*.9)c.classList.add('in');if(!calm&&r.top<v&&r.bottom>0)c.style.setProperty('--y',cl((v-r.top)/(v+r.height)).toFixed(3))});
 {const[q]=pr(flat),W=innerWidth,w=rol.clientWidth||300,k=calm?1:cl(q/.72),x=-w+k*(W+w*1.05);rol.style.setProperty('--x',x.toFixed(1)+'px');const f=x+w*.8;lt.forEach(e=>{const r=e.offsetLeft+e.offsetWidth/2;e.style.setProperty('--k',cl((r-f)/(W*.05)).toFixed(2))});tm.forEach((e,i)=>e.style.setProperty('--o',calm?1:cl((k-.18-i*.24)/.2).toFixed(2)))}
 const t=tones.findLast(s=>s.getBoundingClientRect().top<=34)||tones[0],tn=t.dataset.tone,hd=tn==='sky';top.classList.toggle('dark',!mm.classList.contains('on')&&(tn==='soil'||tn==='asph'));top.classList.toggle('solid',!hd&&!mm.classList.contains('on'));top.style.setProperty('--tb',TC[tn]);
 if(Math.abs(y-ly)>6){top.classList.toggle('hid',y>ly&&y>v*.5&&!mm.classList.contains('on'));ly=y}}
let qd=0;function ask(){if(!qd){qd=1;requestAnimationFrame(()=>{qd=0;frame()})}}addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);frame();document.fonts.ready.then(ask);
addEventListener('pointermove',e=>{window.MX=e.clientX/innerWidth*2-1;window.MY=e.clientY/innerHeight*2-1},{passive:true});
}
