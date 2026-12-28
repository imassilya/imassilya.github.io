{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),H=document.documentElement;
const U=(i,w)=>`https://images.unsplash.com/photo-${i}?auto=format&fit=crop&w=${w}&q=78`;
/* Услуги и цены */
const SV=[['Виниры','1567516364473-233c4b6fcfbe','Тонкие накладки меняют форму и цвет зубов. Сначала примеряете будущую улыбку.','от 58 000 ₽','50% 60%'],['Элайнеры','1590062033099-a43ac5f82979','Прозрачные каппы выравнивают зубы. Снимаете их, когда едите.','от 240 000 ₽','50% 50%'],['Лечение','1662837625427-970713d74aa6','Кариес и каналы под микроскопом, чтобы сохранить свой зуб.','от 12 000 ₽','50% 30%'],['Гигиена','1489278353717-f64c6ee8a4d2','Снимаем налёт и камень, полируем и учим чистить именно ваши зубы.','9 500 ₽','70% 40%'],['Детский приём','1631051103633-24959376b92d','Первый раз просто катаемся на кресле. Лечим, когда ребёнок готов.','от 4 500 ₽','60% 50%']];
const PR=[['Осмотр и план лечения','Снимок, осмотр под микроскопом, план с ценами','3 500 ₽'],['Гигиена','Чистка, полировка, подбор щётки и пасты','9 500 ₽'],['Лечение кариеса','Анестезия, пломба, полировка','от 12 000 ₽'],['Лечение каналов','Под микроскопом, с контрольным снимком','от 28 000 ₽'],['Винир','Примерка улыбки, керамика, установка','от 58 000 ₽'],['Имплантация','Имплант, абатмент, коронка и временный зуб','от 145 000 ₽'],['Элайнеры','Весь курс, контрольные визиты и ретейнер','от 240 000 ₽'],['Детский приём','Знакомство, осмотр, лечение молочных зубов','от 4 500 ₽']];
$('#pans').innerHTML=SV.map((s,i)=>`<button class="pan" type="button" aria-expanded="${!i}"><img src="${U(s[1],1100)}" alt="" loading="lazy" style="object-position:${s[4]}"><span class="n">${s[0]}</span><span class="d"><span>${s[2]}</span><b>${s[3]}</b></span></button>`).join('');
const pans=$$('.pan'),open=p=>pans.forEach(x=>x.setAttribute('aria-expanded',x===p));pans.forEach(p=>{p.onclick=()=>open(p);p.onfocus=()=>p.matches(':focus-visible')&&open(p);if(matchMedia('(hover:hover) and (min-width:821px)').matches)p.onpointerenter=()=>open(p)});
$('#rows').innerHTML=PR.map(r=>`<button type="button" data-want="${r[0]}"><b>${r[0]}</b><em>${r[2]}</em><small>${r[1]}</small></button>`).join('');
/* Врачи: имена вымышлены */
const DR=[['Андрей Вересов','Андрею Вересову','1729162128021-f37dca3ff30d','Хирург-имплантолог, главный врач',24,'Ставит импланты и наращивает кость. Операцию сначала планирует на 3D-снимке.','Имплантация',4.6],
['Дарья Ланская','Дарье Ланской','1706565029539-d09af5896340','Ортопед, эстетика улыбки',11,'Делает виниры и коронки. Форму зубов вы примеряете до начала работы.','Винир',4.6],
['Роман Астахов','Роману Астахову','1756699280573-85c5628a4c6c','Ортодонт',13,'Выравнивает зубы элайнерами и брекетами взрослым и подросткам.','Элайнеры',3.9],
['Вера Климова','Вере Климовой','1770134223774-13b735e29201','Терапевт, лечение каналов',16,'Лечит под микроскопом и берётся за зубы, которые советовали удалить.','Лечение каналов',3.9],
['Павел Северин','Павлу Северину','1667133295308-9ef24f71952e','Детский стоматолог',9,'Сначала знакомится и показывает инструменты, лечит со второго визита.','Детский приём',4.2]];
const yr=n=>n%10===1&&n%100!==11?'год':n%10>1&&n%10<5&&(n%100<12||n%100>14)?'года':'лет';
$('#dl').innerHTML=DR.map((d,i)=>`<article class="dr" style="--i:${i}"><figure><img src="https://images.unsplash.com/photo-${d[2]}?auto=format&fit=facearea&facepad=${d[7]}&w=640&h=860&q=80" alt="${d[0]}, ${d[3].toLowerCase()}" loading="lazy"></figure><h3>${d[0]}</h3><p class="dj">${d[3]}</p><p class="dx">Стаж ${d[4]}\u00a0${yr(d[4])}</p><p class="db">${d[5]}</p><button class="link" type="button" data-want="${d[6]}" data-doc="${i}" aria-label="Записаться к ${d[1]}">Записаться</button></article>`).join('');
/* Запись */
const B={'Осмотр и план лечения':'осмотр','Гигиена':'гигиену','Лечение кариеса':'лечение кариеса','Лечение каналов':'лечение каналов','Винир':'консультацию по винирам','Имплантация':'консультацию по имплантации','Элайнеры':'консультацию по элайнерам','Детский приём':'детский приём'};
$('#b-s').innerHTML=Object.entries(B).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
{const W=['в воскресенье','в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу'],o=[],d=new Date();while(o.length<10){d.setDate(d.getDate()+1);if(d.getDay())o.push(`<option>${W[d.getDay()]}, ${d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'})}</option>`)}$('#b-d').innerHTML=o.join('')}
$('#b-v').innerHTML='<option value="">любому врачу</option>'+DR.map((d,i)=>`<option value="${i}">${d[1]}</option>`).join('');
$('#b-t').innerHTML=['9:00','10:30','12:00','14:00','15:30','17:00','18:30','20:00'].map((t,i)=>`<option ${i===1?'selected':''}>${t}</option>`).join('');
/* ширина списка по выбранному слову там, где браузер не умеет сам */
const fit=s=>{if(CSS.supports('field-sizing','content'))return;const c=fit.c||(fit.c=document.createElement('canvas').getContext('2d')),z=getComputedStyle(s);c.font=`${z.fontWeight} ${z.fontSize} ${z.fontFamily}`;s.style.width=c.measureText(s.options[s.selectedIndex].text).width*1.02+10+'px'},fitAll=()=>$$('.sent select').forEach(fit);$$('.sent select').forEach(s=>s.onchange=()=>fit(s));document.fonts.ready.then(fitAll);
$('#f').onsubmit=e=>{e.preventDefault();const n=$('#b-n').value.trim(),t=$('#b-p').value.replace(/\D/g,'');let m='',f;if(!n){m='Напишите, как к вам обращаться';f='#b-n'}else if(t.length<10){m='Проверьте телефон: в номере не хватает цифр';f='#b-p'}else if(!$('#b-a').checked){m='Отметьте согласие, без него записать нельзя';f='#b-a'}$('#er').textContent=m;if(m){$(f).focus();return}
 $('#dt').textContent=`${n}, ждём вас ${$('#b-d').value} к ${$('#b-t').value}`;{const d=DR[$('#b-v').value];$('#dv').textContent=d&&$('#b-v').value!==''?`Вас примет ${d[0]}. `:''}$('#f').hidden=true;$('#done').hidden=false;$('#done').focus({preventScroll:true})};
$('#again').onclick=()=>{$('#done').hidden=true;$('#f').hidden=false;$('#b-s').focus({preventScroll:true})};
/* Часы */
$('#ticks').innerHTML=Array.from({length:60},(_,i)=>`<line x1="200" y1="${i%5?20:12}" x2="200" y2="30" transform="rotate(${i*6} 200 200)"/>`).join('');
const tk=$$('#ticks line'),vs=$$('#vst li'),VT=[0,10,25,40,60];
/* Фраза по словам */
{const w=$('.words'),t=w.textContent;w.setAttribute('aria-label',t);w.setAttribute('role','text');w.innerHTML=t.split(' ').map(x=>`<i aria-hidden="true">${x}</i>`).join(' ')}const ws=$$('.words i');
/* Прокрутка */
let L;if(!calm&&window.Lenis){L=new Lenis({lerp:.105,anchors:false});const f=t=>{L.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}
const go=(el,d=0)=>{const y=el.id==='top'?0:el.getBoundingClientRect().top+scrollY+d-(el.id==='uslugi'?innerHeight*.06:0);L?L.scrollTo(y,{duration:1.500}):scrollTo(0,y)};
const mm=$('#mm'),bg=$('.burger'),menu=o=>{bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Закрыть меню':'Меню');if(o){mm.hidden=false;mm.offsetWidth;mm.classList.add('on');L?.stop()}else{mm.classList.remove('on');setTimeout(()=>mm.hidden=true,calm?0:800);L?.start()}};bg.onclick=()=>menu(bg.getAttribute('aria-expanded')!=='true');addEventListener('keydown',e=>e.key==='Escape'&&mm.classList.contains('on')&&menu(false));
document.addEventListener('click',e=>{const w=e.target.closest('[data-want]');if(w){$('#b-s').value=w.dataset.want;$('#b-v').value=w.dataset.doc??'';fitAll();if($('#f').hidden)$('#again').click();if(w.tagName==='BUTTON'){go($('#zapis'));return}}const a=e.target.closest('a[href^="#"]');if(!a||a.classList.contains('skip'))return;const t=$(a.hash);if(!t)return;e.preventDefault();if(mm.classList.contains('on'))menu(false);go(t);history.replaceState(null,'',a.hash)});
const S={};$$('[data-p]').forEach(s=>S[s.dataset.p]=s);const top=$('.top'),par=$('.par'),dl=$('#dl'),ist=$$('.ist'),lights=$$('.say,.serv,.room,.duo,.price');let ly=0,mn=-1,st=-1;window.IMPL=0;
const pr=(s,a,b)=>{const r=s.getBoundingClientRect();return cl((a-r.top)/(b||1))};
function frame(){const v=innerHeight,y=scrollY;
 S.hero.style.setProperty('--p',calm?0:cl(y/(v*.9)).toFixed(4));
 {const r=S.say.getBoundingClientRect(),q=cl((v*.78-r.top)/(r.height*.82));if(!calm)ws.forEach((w,i)=>w.style.setProperty('--o',cl(q*ws.length*1.080-i,0,1).toFixed(2)))}
 {const r=S.impl.getBoundingClientRect(),q=cl(-r.top/(r.height-v));window.IMPL=q;window.IMPL_ON=r.top<v&&r.bottom>0;S.impl.style.setProperty('--p',q.toFixed(4));const n=q<.14?0:q<.36?1:q<.56?2:q<.78?3:4;if(n!==st){st=n;ist.forEach((e,i)=>{e.classList.toggle('on',i===n);e.classList.toggle('was',i<n)})}}
 {const r=S.visit.getBoundingClientRect(),q=cl(-r.top/(r.height-v)*1.080),m=q*60;S.visit.style.setProperty('--m',m.toFixed(2));S.visit.style.setProperty('--w',cl((q-.42)/.36).toFixed(3));S.visit.classList.toggle('day',q>.57);const k=Math.round(m);if(k!==mn){mn=k;$('#min').textContent=k;tk.forEach((t,i)=>t.classList.toggle('on',i<k||(!i&&k>0)));let a=0;VT.forEach((t,i)=>{if(k>=t)a=i});vs.forEach((l,i)=>l.classList.toggle('on',i===a))}}
 {const r=S.room.getBoundingClientRect(),q=calm?1:cl((v*.35-r.top)/(v*1.150));S.room.style.setProperty('--q',(1-(1-q)**2).toFixed(4))}
 {const r=par.getBoundingClientRect();if(!calm&&r.top<v&&r.bottom>0)par.style.setProperty('--y',((r.top+r.height/2)/v-.5).toFixed(3))}
 {const r=dl.getBoundingClientRect();if(!calm&&r.top<v&&r.bottom>0)dl.style.setProperty('--y',((r.top+r.height/2)/v-.5).toFixed(3))}
 const hd=40,on=e=>{const r=e.getBoundingClientRect();return r.top<=hd&&r.bottom>hd};let lt=lights.some(on)||(on(S.visit)&&S.visit.classList.contains('day'));if(on(S.room)&&+S.room.style.getPropertyValue('--q')>.9)lt=false;if(mm.classList.contains('on'))lt=false;top.classList.toggle('lt',lt);top.classList.toggle('sc',y>v*.9&&!on(S.impl)&&!on(S.visit)&&!on(S.room)&&!mm.classList.contains('on'));
 if(Math.abs(y-ly)>6){top.classList.toggle('up',y>ly&&y>v&&!mm.classList.contains('on'));ly=y}}
let q=0;const ask=()=>{if(!q){q=1;requestAnimationFrame(()=>{q=0;frame()})}};addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{fitAll();ask()});frame();
addEventListener('pointermove',e=>{S.hero.style.setProperty('--mx',(e.clientX/innerWidth*2-1).toFixed(2));window.MX=e.clientX/innerWidth*2-1;window.MY=e.clientY/innerHeight*2-1},{passive:true});
const io=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&($$('.rise',x.target).forEach(r=>r.classList.add('in')),io.unobserve(x.target))),{rootMargin:'0px 0px -14%'});$$('.rise').forEach(e=>{io.observe(e.parentElement)});
new IntersectionObserver((a,o)=>a.forEach(x=>{if(x.isIntersecting){dl.classList.add('in');o.disconnect()}}),{threshold:.15}).observe(dl);
}
