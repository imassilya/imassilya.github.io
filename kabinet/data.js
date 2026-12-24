/* Вымышленные данные демо. Каждый день строятся заново относительно сегодняшней даты. */
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const day=s=>{const[a,b,c]=s.split('-');return new Date(+a,b-1,+c)};
const add=(s,n)=>{const d=day(s);d.setDate(d.getDate()+n);return iso(d)};
const today=()=>iso(new Date()),nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const OPEN=600,CLOSE=1200;
function makeData(){
 let s=20261;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,pick=a=>a[Math.floor(rnd()*a.length)];
 const T=today(),services=[
  {id:'cut',name:'Женская стрижка',price:1800,dur:60},{id:'color',name:'Окрашивание',price:4500,dur:150,mat:900},{id:'nails',name:'Маникюр',price:2000,dur:90,mat:200},
  {id:'brows',name:'Брови',price:1000,dur:30},{id:'men',name:'Мужская стрижка',price:1200,dur:60}];
 const staff=[{id:'olga',name:'Ольга',job:'Стилист',does:['cut','color'],pct:45,off:[0,1]},{id:'daria',name:'Дарья',job:'Мастер маникюра',does:['nails'],pct:50,off:[0,3]},
  {id:'irina',name:'Ирина',job:'Брови и маникюр',does:['brows','nails'],pct:45,off:[0,5]},{id:'kirill',name:'Кирилл',job:'Парикмахер',does:['men','cut'],pct:40,off:[0,2]}];
 const F=['Анна','Мария','Елена','Татьяна','Наталья','Светлана','Юлия','Ксения','Полина','Вера','Алина','София','Людмила','Оксана','Диана','Жанна'],Mn=['Алексей','Дмитрий','Сергей','Павел','Игорь','Роман','Антон','Максим'];
 const L=['Белов','Орлов','Зайцев','Крылов','Фомин','Громов','Лебедев','Гусев','Титов','Макаров','Ершов','Котов','Панов','Рогов','Жуков','Савин','Дроздов','Сорокин','Мухин','Блинов'];
 const clients=[],used=new Set;
 while(clients.length<320){const m=clients.length%4===3,n=(m?pick(Mn):pick(F))+' '+pick(L)+(m?'':'а');if(used.has(n))continue;used.add(n);const i=clients.length;
  clients.push({id:'c'+i,name:n,m,phone:'+7 900 000-'+pad(10+(i*7)%89)+'-'+pad(i%100),note:'',from:i>290?-24:-80,to:i<30?-48:99})}
 clients[1].note='Просит тишину, не предлагать кофе.';clients[5].note='Аллергия на аммиачные красители.';clients[16].note='Приходит с ребёнком, нужен второй стул.';
 const last={},visits=[];let id=1;
 for(let o=-76;o<=12;o++){const d=add(T,o),w=day(d).getDay();
  for(const m of staff){if(m.off.includes(w))continue;let t=OPEN+(rnd()<.4?30:0);
   while(t<CLOSE-30){const dens=o<=0?.8:o<3?.66:o<7?.4:.18;if(rnd()>dens){t+=30;continue}
    const sid=pick(m.does),sv=services.find(x=>x.id===sid);if(t+sv.dur>CLOSE){t+=30;continue}
    const cs=clients.filter(c=>c.m===(sv.id==='men')&&o>=c.from&&o<=c.to&&(last[c.id]===undefined||o-last[c.id]>=14));if(!cs.length){t+=60;continue}
    const c=pick(cs);last[c.id]=o;const past=o<0||(o===0&&t+sv.dur<=nowMin()),r=rnd();
    visits.push({id:id++,date:d,start:t,dur:sv.dur,sid:sv.id,mid:m.id,cid:c.id,price:sv.price,src:pick(['Telegram','Telegram','Telegram','Сайт','Телефон','Администратор']),status:past?(r<.06?'noshow':'done'):r<.62?'confirmed':'booked'});
    t+=sv.dur+(rnd()<.3?30:0)}}}
 const pm=add(T.slice(0,8)+'01',-1).slice(0,7);
 return{v:1,made:T,services,staff,clients:clients.map(({m,from,to,...c})=>c),visits,nid:id+9,rules:{olga:[{since:'0000-00',rule:{pct:45,base:0,shift:0,min:60000,mat:1,by:{color:{t:'pct',v:40}}}}],daria:[{since:'0000-00',rule:{pct:50,base:0,shift:0,min:0,mat:1,by:{}}}],irina:[{since:'0000-00',rule:{pct:25,base:25000,shift:0,min:0,mat:0,by:{brows:{t:'rub',v:400}}}}],kirill:[{since:'0000-00',rule:{pct:30,base:0,shift:1000,min:0,mat:0,by:{}}}]},
  entries:[{id:id+1,mid:'olga',month:pm,kind:'bonus',sum:3000,date:pm+'-28',note:'За отзывы клиентов'},{id:id+2,mid:'olga',month:pm,kind:'pay',sum:30000,date:pm+'-15',note:'Аванс'},{id:id+3,mid:'kirill',month:pm,kind:'fine',sum:1500,date:pm+'-20',note:'Замена машинки'},{id:id+4,mid:'daria',month:pm,kind:'pay',sum:25000,date:pm+'-15',note:'Аванс'}]}}
