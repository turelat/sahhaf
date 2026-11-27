// Каталог: один файл на оба прототипа. Новая книга = новый объект в BOOKS + функция обложки в COVERS
// (когда будут фото обложек, функцию можно заменить на <img>).
const SANS = "'Golos Text', 'Onest', system-ui, sans-serif";

function star(x,y,r){let p='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.42:r;p+=(x+rr*Math.cos(a)).toFixed(1)+','+(y+rr*Math.sin(a)).toFixed(1)+' '}return `<polygon points="${p}"/>`}
function stars(x0,y0){let s='';for(let r=0;r<2;r++)for(let c=0;c<3;c++)s+=star(x0+c*26,y0+r*24,8);return s}

const COVERS = {
  smert: () => `<svg viewBox="0 0 300 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Обложка «Смерть города»">
    <rect width="300" height="440" fill="#6FA3E0"/>
    <g fill="#E8F23A">${stars(24,30)}${stars(224,30)}</g>
    <path fill="#1F5A22" d="M0 440V318c26-12 50-22 62-40-10-14-18-34-16-58 2-26 14-44 24-54-2-10 6-20 18-22 4-14 22-24 44-24 30 0 52 16 56 36 12 4 18 14 14 24 12 12 22 32 22 58 0 22-8 40-20 52 20 20 52 34 96 44V440z"/>
    <g stroke="#E8F23A" stroke-width="1.6" fill="none"><path d="M150 352V22"/><path d="M150 214 14 104"/><path d="M150 214 286 104"/><path d="M150 214 0 340"/><path d="M150 214 300 340"/></g>
    <g fill="#E8F23A"><path d="M150 14l-6 12h12z"/><path d="M8 99l14 1-6 10z"/><path d="M292 99l-14 1 6 10z"/><path d="M150 346l6 6-6 6-6-6z"/></g>
    <text x="160" y="226" fill="#E8F23A" font-size="15" font-family="'El Messiri', serif">القنيطرة</text>
    <text x="70" y="300" fill="#fff" font-size="10.5" font-family="${SANS}" transform="rotate(-40 70 300)">Валид Тхакахо</text>
    <text x="18" y="384" fill="#fff" font-size="38" font-family="${SANS}" font-weight="500">СМЕРТЬ</text>
    <text x="18" y="422" fill="#fff" font-size="38" font-family="${SANS}" font-weight="500">ГОРОДА</text>
    <g fill="#fff" font-size="9.5" font-family="${SANS}"><text x="206" y="362">Экспери–</text><text x="206" y="374">ментальная</text><text x="206" y="386">черкесская</text><text x="206" y="398">проза</text></g>
  </svg>`,

  gos: () => `<svg viewBox="0 0 300 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Обложка «Невозможное государство»">
    <defs><linearGradient id="hlm" x1="0" x2="1"><stop offset="0" stop-color="#1A1A1A"/><stop offset=".45" stop-color="#6B6B6B"/><stop offset=".6" stop-color="#2A2A2A"/><stop offset="1" stop-color="#0E0E0E"/></linearGradient></defs>
    <rect width="300" height="440" fill="#F1F1EE"/>
    <text x="20" y="50" fill="#111" font-size="31" font-weight="600" font-family="${SANS}" letter-spacing="-.5">НЕВОЗМОЖНОЕ</text>
    <text x="20" y="84" fill="#111" font-size="31" font-weight="600" font-family="${SANS}" letter-spacing="-.5">ГОСУДАРСТВО</text>
    <text x="20" y="102" fill="#222" font-size="8.6" font-family="${SANS}">Ислам, политика и моральная проблема современности</text>
    <path d="M165 138v22" stroke="#222" stroke-width="3"/><circle cx="165" cy="140" r="4" fill="#222"/>
    <path d="M110 268C108 210 140 170 165 158c25 12 57 52 55 110z" fill="url(#hlm)"/>
    <g stroke="#9A9A9A" stroke-width=".7" opacity=".6"><path d="M165 160v108"/><path d="M140 176c-10 30-12 62-10 92"/><path d="M190 176c10 30 12 62 10 92"/></g>
    <rect x="104" y="266" width="124" height="20" rx="3" fill="#1C1C1C"/>
    <path d="M200 286c6 26 18 44 34 54-16 2-34-8-44-24z" fill="#161616"/>
    <path d="M150 286v54" stroke="#1C1C1C" stroke-width="4"/>
    <path d="M118 286l-14 36" stroke="#2A2A2A" stroke-width="2"/>
    <text x="20" y="418" fill="#111" font-size="14" font-family="${SANS}">Ваиль Халляк</text>
  </svg>`,

  fut: () => `<svg viewBox="0 0 300 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Обложка «Футувва»">
    <defs><filter id="blFut" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5.5"/></filter></defs>
    <rect width="300" height="440" fill="#1E5A22"/>
    <text x="165" y="370" text-anchor="middle" fill="#E21FC9" font-size="300" font-family="'El Messiri', serif" filter="url(#blFut)">فتو</text>
    <text x="18" y="58" fill="#F4F4EE" font-size="44" font-family="${SANS}" font-weight="500" letter-spacing="-1">ФУТУВВА</text>
    <text x="18" y="200" fill="#F4F4EE" font-size="11" font-family="${SANS}">Воспитание мужчин</text>
    <text x="96" y="215" fill="#F4F4EE" font-size="11" font-family="${SANS}">в пророческой традиции</text>
    <text x="18" y="418" fill="#F4F4EE" font-size="12" font-family="${SANS}">Дауд Валид</text>
  </svg>`,

  jur: () => {
    let rings='';
    for(let k=0;k<26;k++){const t=k/26*Math.PI*2, s=1+Math.sin(t)**2, a=118;
      const x=150+a*Math.cos(t)/s, y=300+a*Math.sin(t)*Math.cos(t)/s;
      rings+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/>`}
    return `<svg viewBox="0 0 300 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Обложка альманаха «Ориентир», выпуск №0">
    <rect width="300" height="440" fill="#1B1B1B"/>
    <g fill="none" stroke="#8C8C86" stroke-width=".7" opacity=".7"><circle cx="190" cy="330" r="200"/><path d="M150 110v320"/><path d="M20 300h270"/></g>
    <g fill="none" stroke="#5E5E58" stroke-width=".6" opacity=".7"><path d="M30 150c20-10 30 6 50-4s26 12 46 2"/><path d="M200 230c14-12 30-2 40-10s20 4 30-2"/><path d="M40 380c18 6 24-10 40-4s20 14 34 6"/><path d="M180 160c10 10 26 4 30 16"/></g>
    <g fill="none" stroke="#C9E58A" stroke-width="1.2">${rings}</g>
    <text x="14" y="56" fill="#C9E58A" font-size="56" font-family="${SANS}" font-weight="500" letter-spacing="-1">ориентир</text>
    <g fill="#E8E8E2" font-size="8.5" font-family="${SANS}"><text x="16" y="84">альманах</text><text x="150" y="84">выпуск</text><text x="262" y="84">№0</text></g>
    <path d="M186 81h70" stroke="#E8E8E2" stroke-width=".7"/>
  </svg>`}
};

const AV = 'https://www.avito.ru/moskva/knigi_i_zhurnaly/';
// img — фото обложки (если нет, рисуется SVG из COVERS); gallery — фото для «Заглянуть внутрь»;
// badges — метки на полке; facts — короткие факты для страницы «О книге».
const BOOKS = [
  { id:'smert', title:'Смерть города', author:'Валид Тхакахо', tag:'Экспериментальная черкесская проза', age:'18+',
    price:'1 250 ₽', num:1250, oldPrice:'', stock:'В наличии', avito:AV+'smert_goroda_8364406379',
    blurb:'Голанские высоты, город Кунейтра и черкесы, потомки переселенцев с Северного Кавказа. Автор, очевидец Шестидневной войны и ветеран войны 1973 года, вспоминает трагедию черкесской диаспоры Сирии: её быт, веру, традиции и соседей. Первая книга серии «Экспериментальная черкесская проза».',
    facts:['Серия «Экспериментальная черкесская проза», книга первая','Автор — очевидец Шестидневной войны и ветеран войны 1973 года','Место действия — Кунейтра, Голанские высоты'],
    badges:[{t:'18+',k:'age'},{t:'Серия, кн. 1'}],
    img:'', gallery:[],
    spine:'#6FA3E0', spineInk:'#0F2F55', h:1, d:1,
    tone:'#163F19', toneInk:'#F1F6EA', toneAccent:'#E8F23A' },
  { id:'gos', title:'Невозможное государство', author:'Ваиль Халляк', tag:'Ислам, политика и моральная проблема современности',
    price:'1 674 ₽', num:1674, oldPrice:'1 800 ₽', stock:'В наличии несколько', avito:AV+'nevozmozhnoe_gosudarstvo_7881600629',
    blurb:'Первое русское издание труда профессора Колумбийского университета. Халляк объясняет, почему идея «исламского государства» сталкивается с проблемой реализации в современном мире. Перевод сделан в тесном сотрудничестве с автором. Твёрдый переплёт.',
    facts:['Первое издание на русском языке','Автор — профессор Колумбийского университета, один из ведущих исследователей истории исламского права','Перевод сделан в сотрудничестве с автором','Оригинал: «The Impossible State», Columbia University Press, 2012'],
    specs:[['Издательство','Republica de Sale'],['Год','2024'],['Страниц','256'],['Переплёт','Твёрдый'],['ISBN','978-5-605-15320-7']],
    toc:['Предпосылки','Современное государство','Разделение властей: верховенство права или государства?','Правовое, политическое и моральное','Политический субъект и моральные практики себя','Глобализация и моральная экономика','Центральная область морального'],
    badges:[{t:'−7%',k:'sale'},{t:'Твёрдый переплёт'}],
    img:'img/gos.jpg', gallery:[{src:'img/gos-1.jpg'},{src:'img/gos-back.jpg'},{src:'img/gos-2.jpg'}],
    spine:'#F1F1EE', spineInk:'#111111', h:1.0, d:1.25,
    tone:'#0E0E0E', toneInk:'#F2F2EE', toneAccent:'#F2F2EE' },
  { id:'fut', title:'Футувва', author:'Дауд Валид', tag:'Воспитание мужчин в пророческой традиции',
    price:'1 395 ₽', num:1395, oldPrice:'1 500 ₽', stock:'Осталось 2 штуки', avito:AV+'futuvva_4777991242',
    blurb:'Веками хранителями исламского этоса мужественности были ордена футувва. Их последователи строили обители, защищали слабых, кормили голодных и принимали путников. На основе классических трудов автор написал современную книгу о возрождении этой традиции.',
    facts:['О традиции футувва — «духовном рыцарстве» в исламе','Основана на классических трактатах о футувве','Автор — имам из Детройта, автор книг «Towards Sacred Activism» и «Blackness and Islam»','Оригинал: «Futuwwah and Raising Males into Sacred Manhood»'],
    specs:[['Издательство','Republica de Sale'],['Год','2024'],['Страниц','142'],['Переплёт','Мягкий'],['ISBN','978-5-6051532-1-4']],
    badges:[{t:'Осталось 2',k:'hot'},{t:'−7%',k:'sale'}],
    img:'img/fut.jpg', gallery:[{src:'img/fut-1.jpg'},{src:'img/fut-back.jpg'},{src:'img/fut-3.jpg'}],
    spine:'#1E5A22', spineInk:'#F4F4EE', h:.96, d:.9,
    tone:'#7A0F6E', toneInk:'#FFFFFF', toneAccent:'#FFFFFF' },
  { id:'jur', title:'Ориентир', author:'Альманах, выпуск №0', tag:'Научный альманах об исламской мысли',
    price:'1 000 ₽', num:1000, oldPrice:'', stock:'В наличии несколько', avito:AV+'zhurnal_8200912283',
    blurb:'Площадка для серьёзного разговора об исламской мысли, её историческом наследии и месте в современном мире. Нулевой выпуск объединяет исследования в четырёх направлениях: идентичность, история, литература и экономика.',
    facts:['Нулевой, первый выпуск альманаха','Четыре раздела: идентичность, история, литература, экономика','Научный рецензируемый альманах Сообщества исследователей мусульман'],
    specs:[['Издательство','«Бурхан»'],['Формат','Альманах, выпуск №0']],
    badges:[{t:'Выпуск №0'}],
    img:'img/jur.jpg', gallery:[{src:'img/jur-back.jpg'},{src:'img/jur-2.jpg'}],
    spine:'#1B1B1B', spineInk:'#C9E58A', h:.97, d:.45,
    tone:'#161616', toneInk:'#EDEDE6', toneAccent:'#C9E58A' }
];

// Отзывы с Авито (только о книгах). Рейтинг и число — с профиля продавца.
const RATING = { score:'5,0', count:55, profile:'' };
const REVIEWS = [
  { name:'Иван', date:'30 октября', book:'Футувва', text:'Очень воспитанный и культурный продавец. Быстро ответил и после того как заказ был мной оплачен, оперативно отнес в пункт доставки. Рекомендую!' },
  { name:'Вюсал Б.', date:'11 июля', book:'Ориентир', text:'Книга приехала в отличном состоянии, аккуратно упакованная в пленку, а также в коробку. Оперативно и удобно, спасибо.' },
  { name:'Ренат', date:'5 ноября', book:'Невозможное государство', text:'Очень благородный молодой человек, рекомендую любой его товар к покупке.' },
  { name:'Дарья Ш.', date:'20 августа', book:'Футувва', text:'Спасибо за книги! Продавец оперативно отправил, все пришло в отличном состоянии 💚' },
  { name:'Хадижа', date:'12 сентября', book:'Ориентир', text:'Книга в отличном состоянии, быстрая доставка)' },
  { name:'Абукар', date:'12 сентября', book:'Невозможное государство', text:'Оперативно отправили 👍' },
  { name:'Гульшан', date:'17 августа', book:'Ориентир', text:'Все пришло в целости и сохранности.' },
  { name:'Пользователь', date:'22 июля', book:'Ориентир', text:'Все прошло отлично! Рекомендую продавца.' },
  { name:'Надыр', date:'9 апреля 2024', book:'Пророк Мухаммад', text:'Хороший порядочный продавец.' }
];
