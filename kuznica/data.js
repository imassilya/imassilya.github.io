// Демо: мастерская «Прут и пламя» вымышлена. Фото: Unsplash. Размеры, цены и заказы условные.
const TYPES={ // [sr, ru, en]
 dk:['Dvokrilna kapija','Распашные ворота','Double gate'],kk:['Klizna kapija','Откатные ворота','Sliding gate'],og:['Ograda','Забор','Fence'],
 ge:['Stepenišna ograda','Перила для лестницы','Stair railing'],ru:['Rukohvat','Поручень','Handrail'],ba:['Balkonska ograda','Балконные перила','Balcony railing'],
 ca:['Ograda za cveće','Цветочница на окно','Window flower guard'],re:['Zaštitna rešetka','Защитная решётка','Window grille'],
 ga:['Baštenska garnitura','Садовый комплект','Garden set'],kr:['Bračni krevet','Кровать','Bed'],fo:['Fotelja','Кресло','Armchair'],
 na:['Nadstrešnica','Козырёк над входом','Door canopy'],kd:['Korpa za drva','Корзина для дров','Log basket'],kl:['','Калитка','Garden gate'],sk:['','Скамья','Bench'],fn:['','Фонарь на кронштейне','Lantern on a bracket']};
const GROUPS=[['kapije',['Kapije i ograde','Ворота и заборы','Gates and fences'],'101'],['stepenice',['Stepenišne ograde','Перила для лестниц','Stair railings'],'201'],['balkoni',['Balkonske ograde','Балконные перила','Balcony railings'],'301'],['resetke',['Zaštitne rešetke','Защитные решётки','Window grilles'],'401'],['namestaj',['Metalni nameštaj','Мебель','Furniture'],'501'],['galanterija',['Galanterija','Аксессуары','Accessories'],'601']];
// šifra, grupa, tip, stil (k/m), mesto (s spolja / u unutra), dimenzije, cena od
const WORKS0=[['101', 'kapije', 'dk', 'k', 's', '320 × 260 cm', 285000, '1590869942905-a4ada45d5a8a'],
['102', 'kapije', 'dk', 'k', 's', '340 × 210 cm', 196000, '1681653205733-633caa85f2e7'],
['103', 'kapije', 'dk', 'k', 's', '360 × 220 cm', 214000, '1622624583664-675ae6031a8e'],
['104', 'kapije', 'dk', 'm', 's', '400 × 230 cm', 239000, '1769869526447-efb0ec1f7910'],
['105', 'kapije', 'kl', 'k', 's', '130 × 240 cm', 92000, '1732528585225-5227d5206863'],
['106', 'kapije', 'kl', 'k', 's', '120 × 230 cm', 86000, '1625730969972-3ae6b19761d6'],
['107', 'kapije', 'og', 'k', 's', '1 m × 120 cm', 14500, '1619322704995-5215d5f47a75'],
['108', 'kapije', 'og', 'k', 's', '1 m × 150 cm', 16500, '1665934834042-6011e7900982'],
['109', 'kapije', 'og', 'k', 's', '1 m × 170 cm', 18900, '1595010062424-d8d136f64176'],
['201', 'stepenice', 'ge', 'k', 'u', '1 m × 95 cm', 26000, '1660740219825-7d7b15bb0807'],
['202', 'stepenice', 'ge', 'k', 'u', '1 m × 95 cm', 31000, '1688121924063-3d373eaeaf5b'],
['203', 'stepenice', 'ge', 'k', 'u', '1 m × 95 cm', 28000, '1765897569730-7c40c0e3a889'],
['204', 'stepenice', 'ge', 'k', 'u', '1 m × 95 cm', 33000, '1614157508680-6bb1f74798e9'],
['205', 'stepenice', 'ge', 'm', 'u', '1 m × 90 cm', 17500, '1519737461811-29f817b5e61c'],
['206', 'stepenice', 'ge', 'm', 'u', '1 m × 95 cm', 22500, '1783216024142-37ec8d91551b'],
['301', 'balkoni', 'ba', 'k', 's', '1 m × 100 cm', 21000, '1776384956355-571f5c234ac8'],
['302', 'balkoni', 'ba', 'k', 's', '1 m × 100 cm', 24500, '1678617874049-bdc0360aab95'],
['303', 'balkoni', 'ba', 'k', 's', '1 m × 100 cm', 29000, '1713454348686-60b3cc2ee034'],
['304', 'balkoni', 'ba', 'k', 's', '1 m × 100 cm', 23000, '1597063006056-4a1594e1083c'],
['305', 'balkoni', 'ba', 'k', 's', '1 m × 95 cm', 19500, '1758486611032-530c3e636aef'],
['401', 'resetke', 're', 'k', 's', '110 × 160 cm', 36000, '1762677701462-dbc2d60af59f'],
['402', 'resetke', 're', 'k', 's', '140 × 170 cm', 32000, '1759375289073-e435ecf8d1f1'],
['403', 'resetke', 're', 'k', 's', '90 × 90 cm', 28000, '1758763267882-56f786885b3c'],
['404', 'resetke', 're', 'm', 's', '70 × 70 cm', 12500, '1787450000180-dc3926d11c97'],
['405', 'resetke', 're', 'k', 's', '90 × 190 cm', 34000, '1760097679460-36a94c990417'],
['501', 'namestaj', 'ga', 'k', 's', 'sto + 4 stolice', 98000, '1787058130090-ae3d3414c525'],
['502', 'namestaj', 'ga', 'k', 's', 'sto + 4 stolice', 84000, '1772889417571-4ec239aa5102'],
['503', 'namestaj', 'sk', 'k', 's', '160 × 95 cm', 62000, '1787484814290-c6f9bbb6a411'],
['504', 'namestaj', 'sk', 'm', 's', '150 × 85 cm', 48000, '1767284931894-2fa11212c4b9'],
['505', 'namestaj', 'fo', 'k', 's', '50 × 90 cm', 21000, '1790344264078-66ded2f830d5'],
['601', 'galanterija', 'fn', 'k', 's', '45 × 60 cm', 16500, '1760429622505-11b44454013a'],
['602', 'galanterija', 'fn', 'k', 's', '80 × 110 cm', 38000, '1778348095871-acfad63c4d39'],
['603', 'galanterija', 'fn', 'k', 's', '40 × 55 cm', 14800, '1787974333147-c5875b2827f5'],
['604', 'galanterija', 'fn', 'k', 's', '45 × 70 cm', 18500, '1768581205072-ad1dc4a654f7'],
['605', 'galanterija', 'fn', 'k', 's', '35 × 60 cm', 15500, '1780277515740-39dbb5a08265']].map(a=>({c:a[0],g:a[1],t:a[2],st:a[3],p:a[4],d:a[5],e:a[6],im:a[7]}));
// Cenovnik za proračun: cena, jedinica
const RATES0={dk:[19000,'m2'],kk:[21000,'m2'],og:[9500,'m2'],ge:[18500,'m'],ba:[17500,'m'],re:[14000,'m2'],cink:14,mont:15,auto:48000,interfon:19000,put:6000};
const ST=[['Novi upit','Новая заявка','New request'],['Merenje','Замер','Site measuring'],['Ponuda','Предложение','Quote'],['Avans','Аванс','Deposit'],['Izrada','Изготовление','Fabrication'],['Cinkovanje i boja','Цинкование и покраска','Galvanizing and paint'],['Montaža','Монтаж','Installation'],['Završeno','Готово','Completed']];
const ORD0=[{n:'PP-1042',name:'Елена П.',tel:'+7 (900) 000-00-01',ch:'Telegram',city:'Краснодар',t:'dk',w:360,h:190,m:'103',s:4,sum:187000,paid:93500,day:-19,rem:''},{n:'PP-1045',name:'Марк С.',tel:'+7 (900) 000-00-02',ch:'Телефон',city:'Динская',t:'ge',w:620,h:95,m:'205',s:2,sum:131000,paid:0,day:-6,rem:'call'},{n:'PP-1046',name:'Анна и Игорь',tel:'+7 (900) 000-00-03',ch:'WhatsApp',city:'Горячий Ключ',t:'og',w:1800,h:150,m:'108',s:1,sum:370000,paid:0,day:-3,rem:''},{n:'PP-1047',name:'Студия «Липа»',tel:'+7 (900) 000-00-04',ch:'E-mail',city:'Сочи',t:'ba',w:480,h:100,m:'303',s:0,sum:101000,paid:0,day:-1,rem:'new'}];
