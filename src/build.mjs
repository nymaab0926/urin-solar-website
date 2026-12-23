import { forms } from './forms.mjs';
import { existsSync, cpSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import {
  catalog,
  packages,
  products,
  categories,
  installation,
  panelWarranty,
  batteryWarranty,
  kitWarranty,
  deviceWarranty,
  panelTiers,
  money,
  missing,
} from './catalog.mjs';
import { prepareImages } from './images.mjs';
import { meta } from './meta.mjs';
import { specs } from './specs.mjs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/images', { recursive: true });
cpSync('public/fonts', 'dist/fonts', { recursive: true });
cpSync('public/style.css', 'dist/style.css');
const hasLogo = existsSync('public/images/logo.png');
if (hasLogo) cpSync('public/images/logo.png', 'dist/images/logo.png');
else
  writeFileSync(
    'dist/images/logo.svg',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 146 54"><rect width="146" height="54" rx="8" fill="#FFF4DF"/><text x="73" y="33" text-anchor="middle" fill="#13212B" font-size="16">Урин Солар</text></svg>',
  );
const projectPhotos = [
  ['projects-1', 'Уулын бэлд эгнүүлэн суурилуулсан нарны хавтангууд'],
  ['projects-2', 'Нарны хавтангийн дэргэд зогсож буй Урин Соларын ажилтан'],
  ['projects-3', 'Байшингийн хажууд тулгуур дээр угсарсан нарны хавтангуудыг дээрээс харсан нь'],
  ['projects-4', 'Монгол гэрийн дэргэд суурилуулсан нарны хавтангууд'],
  ['projects-5', 'Зүлгэн талбайд төмөр тулгуур дээр угсарсан нарны хавтангууд'],
  ['projects-6', 'Байшингийн налуу дээвэрт суурилуулсан нарны хавтангууд'],
];
const media = await prepareImages([
  'hero',
  'office',
  ...projectPhotos.map(([name]) => name),
  ...products.map((p) => p.image),
  ...packages.flatMap((p) => p.components.map((c) => c.item.image)),
]);
for (const f of ['catalog.mjs', 'store.mjs', 'order.mjs', 'basket.mjs'])
  cpSync('src/' + f, 'dist/' + f);
const write = (file, body) => writeFileSync('dist/' + file, body);
const paths = {
  phone: 'M5 3h3l2 5-2 2c1 3 3 5 6 6l2-2 5 2v3c0 2-2 3-4 2C10 19 5 14 3 7 2 5 3 3 5 3Z',
  leaf: 'M5 18C-2 5 15 7 20 2c2 15-6 20-15 16Zm-3 4 12-12',
  cart: 'M2 3h3l3 13h11l3-10H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0M20 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  menu: 'M2 6h20M2 12h20M2 18h20',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  bolt: 'M13 2 4 14h7l-1 8 10-13h-8z',
  shield: 'M12 2l9 4v6q0 6-9 10-9-4-9-10V6Zm-4 10 3 3 5-6',
  battery: 'M3 6h16v12H3zM22 10v4M7 10v4m4-4v4m4-4v4',
  panel: 'M5 4h14l3 13H2zM10 4 9 17m5-13 1 13M4 10h16M12 17v4M7 21h10',
  sort: 'M7 20V4m-4 4 4-4 4 4m6-4v16m-4-4 4 4 4-4',
};
const icon = (k) => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
const brand = 'Урин Солар Энержи ХХК';
const hours = 'ажлын цагаар (10:00–17:00)';
const phone = (n) => `<a href="tel:${n.replace('-', '')}">${n}</a>`;
const sales = (n) => `<span class="sales">${phone(n)} ${hours}</span>`;
const address =
  'Нарантуулаас Нохойтой хөшөө рүү явах зам дагуу, замын урд талд «LONGi ДЭМ ДЭМЭНДЭЭ ТӨМӨР ХИЙЦ» хаягтай хашаа.';
const schedule = 'Даваа–Баасан 09:00–18:00, Бямба–Ням 10:00–17:00.';
const map = 'https://maps.app.goo.gl/jwbhw7fWxkKEzqot9';
const officeInfo = `<p>${address}</p><p>${schedule}</p>`;
const mapIcon = `<svg viewBox="0 0 24 24" aria-hidden="true" stroke="none">
  <path fill="#4285f4" d="M12 1a8 8 0 0 0-8 8c0 3 1.5 5.2 3.5 7.6L18.6 4.5A8 8 0 0 0 12 1Z"/>
  <path fill="#ea4335" d="M5.7 4.1A8 8 0 0 1 12 1c1.7 0 3.1.5 4.3 1.3L10 9.7Z"/>
  <path fill="#fbbc04" d="m4.4 11.6 5.8-6.8 3.2 5.3-5.9 6.5a15 15 0 0 1-3.1-5Z"/>
  <path fill="#34a853" d="M18.5 4.3A8 8 0 0 1 20 9c0 5.5-5.8 8.6-7.1 13.2-.3 1-1.5 1-1.8 0-.6-2-2-3.8-3.6-5.6Z"/>
  <circle cx="12" cy="9" r="3.1" fill="white"/>
</svg>`;
const contactLink = (url, symbol, label) =>
  `<a class="contact-link" href="${url}" target="_blank" rel="noopener">${symbol}${label}</a>`;
const mapLink = contactLink(map, mapIcon, 'Газрын зураг нээх');
const office = officeInfo + mapLink;
const loan =
  'Хаан банк болон Төрийн банкны ногоон зээлээр авах боломжтой. Банк зээлийн хүсэлтийг хянасны дараа Урин Солар нэхэмжлэх гаргана.';
const install =
  'Үнэд угсралт ороогүй. Эрчим хүчний яамны тусгай зөвшөөрөлтэй түнш компани суурилуулна.';
const guide = `<div class="guide"><h3>Улаанбаатар дахь угсралтын баримжаа үнэ</h3>${['6.2', '12', '15', '20'].map((k) => `<p><b>${k} кВт</b><span>${installation[k]}</span></p>`).join('')}<small>Орон нутагт угсралтын үнийг суурилуулагчтай шууд тохирно.</small></div>`;
const consult = '<a class="btn" href="/order.html?mode=advice">Зөвлөгөө авах</a>';
const distributor = 'LONGi нарны хавтан, DYNESS батерейн албан ёсны дистрибьютер.';
const nav = [
  ['packages', 'Багцууд'],
  ['products', 'Бүтээгдэхүүн'],
  ['how', 'Хэрхэн авах'],
  ['about', 'Бидний тухай'],
  ['contact', 'Холбоо барих'],
];
const facebook = 'https://www.facebook.com/profile.php?id=61585890045952';
const instagram = 'https://www.instagram.com/urinsolarenergyllc/';
const messenger = 'https://m.me/61585890045952';
const fbIcon =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M22 12a10 10 0 1 0-11.7 9.86v-7H7.8V12h2.5V9.8c0-2.5 1.5-4 3.8-4 1 0 2.2.2 2.2.2v2.5H15c-1.3 0-1.6.7-1.6 1.6V12h2.8l-.5 2.86h-2.3v7A10 10 0 0 0 22 12Z"/></svg>';
const instagramIcon = `<svg viewBox="0 0 24 24" aria-hidden="true">
  <defs><radialGradient id="instagram" cx="15%" cy="100%" r="115%">
    <stop stop-color="#ffcf55"/><stop offset=".45" stop-color="#fc344f"/>
    <stop offset=".75" stop-color="#cf1d99"/><stop offset="1" stop-color="#5a4ce3"/>
  </radialGradient></defs>
  <rect x="1" y="1" width="22" height="22" rx="6" fill="url(#instagram)" stroke="none"/>
  <g stroke="white"><rect x="5" y="5" width="14" height="14" rx="4"/><circle cx="12" cy="12" r="3.4"/></g>
  <circle cx="16.4" cy="7.7" r="1" fill="white" stroke="none"/>
</svg>`;
const chat = `<a class="chat" href="${messenger}" target="_blank" rel="noopener" aria-label="Мессенжерээр бичих" title="Мессенжерээр бичих"><svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="none" fill="white" fill-rule="evenodd" d="M12 2C6 2 2 6 2 11.6c0 3 1.1 5.2 3.2 7V22l3.6-1.8c1 .4 2 .6 3.2.6 6 0 10-4 10-9.2C22 6 18 2 12 2ZM5.8 15l4.8-5.8 3.3 2.5 4.5-2.5-4.8 5.6-3.3-2.5z"/></svg></a>`;
const header = `<div class="top"><div class="wrap"><div>${icon('phone')}${sales('9001-5535')}</div><a href="/how.html#loan">${icon('leaf')}Ногоон зээлээр авах боломжтой</a><a class="social" aria-label="Фэйсбүүк" href="${facebook}" target="_blank" rel="noopener">${fbIcon}<span>Фэйсбүүк</span></a></div></div>
<header><div class="wrap"><button id="menu" aria-label="Цэс" aria-controls="nav" aria-expanded="false">${icon('menu')}</button>
<a class="brand" href="/"><img src="/images/logo.${hasLogo ? 'png' : 'svg'}" width="146" height="54" alt="Урин Солар Энержи"></a>
<nav id="nav">${nav.map(([key, text]) => `<a href="/${key}.html">${text}</a>`).join('')}</nav>
<div class="tools"><button id="search" aria-label="Хайх" aria-expanded="false">${icon('search')}</button>
<a href="/cart.html" id="cart" aria-label="Сагс">${icon('cart')}<b id="count">0</b></a></div></div>
<form id="searchbar" hidden action="/catalog.html"><div class="wrap"><input name="q" type="search" placeholder="Багц, бүтээгдэхүүн хайх" aria-label="Хайх үг" maxlength="100"><button class="btn">Хайх</button></div></form></header>`;
const footer = `<footer><div class="wrap"><b>${brand}</b>${sales('9001-5535')}<a href="/contact.html">Холбоо барих ↗</a></div></footer>`;
const homeHero = `<section class="hero"><div class="wrap"><div class="intro"><span class="eyebrow">${icon('sun')}Урин Солар Энержи</span>
<h1>Нар үнэгүй.<br>Харин таны амьдрал<br><em>үнэ цэнтэй.</em></h1>
<p>${distributor}</p><a class="btn" href="/packages.html">Багцууд үзэх ${icon('arrow')}</a></div>
${media('hero', 'Нарны цахилгаан станц', true)}</div></section>`;
const warranties = `<div class="warranties wrap">${[
  ['sun', '30 жил', 'LONGi хавтангийн чадал'],
  ['shield', '15 жил', 'LONGi хавтангийн баталгаа'],
  ['battery', '5 жил', 'SUNGROW, Dyness батерей'],
  ['bolt', '6.2–125 кВт', 'Иж бүрдэл багц'],
]
  .map(([i, n, s]) => `<div>${icon(i)}<span><b>${n}</b><small>${s}</small></span></div>`)
  .join('')}</div>`;
const steps = `<ol class="steps">${[
  [
    'Хэрэглээгээ тодорхойлох',
    'Нэг зэрэг ажиллах төхөөрөмжүүдийн нийт чадлыг тооцно. Цахилгаан болон шалны халаалттай бол халаалтын чадлыг эхлээд тодорхойлно.',
  ],
  [
    'Шийдэл сонгох',
    'Инвертерийн чадал нэг зэрэг ажиллах тоног төхөөрөмжийн нийт ачааллаас бага байж болохгүй.',
  ],
  ['Гэрээ байгуулах', 'Оффис дээр гэрээ байгуулж, бараагаа агуулахаас авна.'],
  ['Суурилуулалт', install],
]
  .map(([h, p], i) => `<li><b>0${i + 1}</b><h3>${h}</h3><p>${p}</p></li>`)
  .join('')}</ol>`;
const about = `<div><h2>Яагаад Урин Солар гэж?</h2><p>${brand} нь ${distributor}</p><p>Бид төвийн сүлжээнээс бүрэн бие даасан системийг илүүд үздэг. Төсөвтөө тохируулан төвийн цахилгаантай хослуулж болно.</p><p>${panelWarranty} ${deviceWarranty}</p>${consult}</div>`;
const contact = `<div class="contact"><h2>Холбоо барих</h2><h3>Борлуулалт</h3>${sales('9001-5535')}${sales('9001-5515')}<h3>Оффис, агуулах</h3>${phone('9511-6587')} · ${phone('9522-0966')}${officeInfo}
 <div class="networks">${mapLink}${contactLink(facebook, fbIcon, 'Фэйсбүүк')}${contactLink(instagram, instagramIcon, 'Инстаграм')}</div></div>`;
const projects = `<section class="wrap block"><h2>Хийсэн ажлууд</h2><div class="projects">${projectPhotos.map(([name, label]) => media(name, label)).join('')}</div></section>`;
const faq = `<section class="tint"><div class="wrap block split"><h2>Түгээмэл асуулт</h2><div>${[
  ['Үнэд угсралт орсон уу?', install + ' ' + guide],
  ['Зээлээр авч болох уу?', loan],
  [
    'Ямар багц надад тохирох вэ?',
    'Нэг зэрэг ажиллах тоног төхөөрөмж болон халаалтын чадлаа тодорхойлоод зөвлөгөө аваарай. Инвертерийн чадал нийт ачааллаас бага байж болохгүй. ' +
      consult,
  ],
  ['Баталгаа хэд вэ?', panelWarranty + ' ' + deviceWarranty],
  ['Бараагаа хаанаас авах вэ?', 'Оффис, агуулахаас авна. ' + office],
]
  .map(([q, a]) => `<details><summary>${q}</summary><div>${a}</div></details>`)
  .join('')}</div></div></section>`;
function card(p) {
  const kit = p.category === 'kits';
  return `<a class="card" href="/${p.id}.html" data-id="${p.id}" data-cat="${p.category}" data-price="${p.price ?? ''}" data-voltage="${p.voltage || ''}">
 <div class="tile">${media(p.image, kit ? p.brand + ' инвертер' : p.name)}
 ${p.featured ? '<span class="badge">Эрэлттэй</span>' : kit ? '<span class="badge plain">Батерейтай</span>' : ''}</div>
 <small>${kit ? `${p.voltage} В · ${p.phase} фаз · Батерейтай` : categories[p.category]}</small>
 <h3>${kit ? p.label : p.name}</h3><div class="price">${money(p.price)} ${icon('arrow')}</div></a>`;
}
function listing(items, mode) {
  const kit = mode === 'packages';
  const pills = kit
    ? [
        ['all', 'Бүгд'],
        ['220', '220 В · 1 фаз'],
        ['380', '380 В · 3 фаз'],
      ]
    : [
        ['all', 'Бүгд'],
        ...Object.entries(categories).filter(([id]) => mode !== 'products' || id !== 'kits'),
      ];
  return `<section class="wrap block listing"><div class="row"><${mode === 'home' ? 'h2' : 'h1'}>${{ home: 'Онцлох багцууд', packages: 'Иж бүрдэл багц', products: 'Бүтээгдэхүүн', catalog: 'Хайлт' }[mode]}</${mode === 'home' ? 'h2' : 'h1'}>
 <label class="sort">${icon('sort')}<select id="sort" aria-label="Эрэмбэлэх"><option value="">Эрэмбэлэх</option><option value="up">Үнэ өсөхөөр</option><option value="down">Үнэ буурахаар</option></select></label></div>
 ${mode === 'catalog' ? '<input id="query" type="search" aria-label="Хайх" placeholder="Багц, бүтээгдэхүүн хайх" maxlength="100">' : ''}
 ${mode === 'home' ? '<div class="pills"><a class="active" href="/packages.html">Бүх багц</a><a href="/packages.html?phase=220">220 В · 1 фаз</a><a href="/packages.html?phase=380">380 В · 3 фаз</a><a href="/products.html">Бүтээгдэхүүн</a></div>' : `<div class="pills">${pills.map(([k, n]) => `<button data-filter="${k}" aria-pressed="${k === 'all'}">${n}</button>`).join('')}</div>`}
 <div class="grid">${items.map(card).join('')}</div><p id="empty" hidden>Тохирох бараа олдсонгүй. <button class="link" id="reset">Бүгдийг харах</button></p></section>`;
}
function specTables(items) {
  const known = items.filter((item) => specs[item.id]?.confirmed);
  if (!known.length) return '';
  return `<section class="block specs"><h2>Техникийн үзүүлэлт</h2>${known
    .map((item, n) => {
      const { model, rows } = specs[item.id];
      return `<details ${n ? '' : 'open'}><summary>${item.name}</summary><div class="table"><table><tbody>${[['Загвар', model], ...rows].map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div></details>`;
    })
    .join('')}<small>Үзүүлэлтийг үйлдвэрлэгчийн каталогоос авав. Үйлдвэрлэгч өөрчлөх боломжтой.</small></section>`;
}
function detail(p) {
  const kit = p.category === 'kits';
  const images = kit ? p.components.map((l) => l.item) : [p];
  const info = kit
    ? `<p>${p.voltage} В · ${p.phase} фазын холболтод тохирно. ${p.description}</p>`
    : `<p>${p.description}</p>`;
  const extra =
    p.id === 'longi-650w'
      ? `<div class="tiers">${panelTiers.map(([q, v]) => `<p>${q}${q > 1 ? ' ба түүнээс дээш' : ''} ширхэг${q === 350 ? ' (10 тавиур)' : ''} <b>${money(v)} / ш</b></p>`).join('')}</div>`
      : '';
  const purchase = p.price
    ? `<form data-buy="${p.id}">${
        kit
          ? `
 <label>Нэмэлт батерей · ${money(p.battery.price)} / ш<input id="extra" type="number" value="0" min="0" step="1" required></label>
 ${p.without ? `<label class="check"><input id="without" type="checkbox">Батерейгүй авах · ${money(p.without)}</label>` : ''}`
          : ''
      }
 <label>Тоо ширхэг<input id="quantity" type="number" value="1" min="1" step="1" required></label>
 <div class="row"><strong id="linePrice">${money(p.price)}</strong><button class="btn">Захиалах ${icon('arrow')}</button></div></form>`
    : `<p>${missing}</p>${consult}`;
  const breakdown = kit
    ? `<section class="block"><h2>Багцын бүрэлдэхүүн</h2><div class="table"><table><thead><tr><th>Бүтээгдэхүүн</th><th>Тоо</th><th>Нэгж үнэ</th><th>Дүн</th></tr></thead><tbody>${p.components.map((l) => `<tr data-kind="${l.item.category}"><th>${l.item.name}</th><td>${l.qty}</td><td>${money(l.price)}</td><td>${money(l.qty * l.price)}</td></tr>`).join('')}</tbody><tfoot><tr><th colspan="3">Нэг багцын үнэ</th><td id="basePrice">${money(p.price)}</td></tr></tfoot></table></div>
 <p>${panelWarranty} ${kitWarranty(p)}</p>
 <p>${install} ${installation[p.kw] ? `Улаанбаатар дахь угсралтын баримжаа үнэ <b>${installation[p.kw]}</b>.` : 'Улаанбаатар дахь угсралтын үнийг лавлана уу.'} Орон нутагт үнийг суурилуулагчтай шууд тохирно.</p></section>`
    : '';
  return `<div class="wrap block"><a class="link back" href="/${kit ? 'packages' : 'products'}.html">← ${kit ? 'Багцууд' : 'Бүтээгдэхүүн'}</a>
 <div class="split detail"><div><div class="gallery">${images.map((i, n) => `<div ${n ? 'hidden' : ''}>${media(i.image, i.name, !n)}</div>`).join('')}</div>
 ${kit ? `<div class="thumbs">${images.map((i, n) => `<button aria-label="${i.name}" data-thumb="${n}" aria-pressed="${!n}">${media(i.image, i.name)}</button>`).join('')}</div>` : ''}</div>
 <div><h1>${p.name}</h1>${p.price ? `<strong class="headline-price">${money(p.price)}</strong>` : ''}${info}${extra}
 ${kit ? `<div class="warning"><b>Үнэд угсралт ороогүй</b><br>${installation[p.kw] ? 'Улаанбаатар · ' + installation[p.kw] : 'Угсралтын үнийг лавлана уу'}</div>` : p.category === 'panels' ? `<p>${panelWarranty}</p>` : p.category === 'batteries' ? `<p>${batteryWarranty(p)}</p>` : ''}
 ${purchase}</div></div>${breakdown}${specTables(images)}</div>`;
}
function page(slug, title, body) {
  write(
    slug + '.html',
    `<!doctype html><html lang="mn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${meta(slug, title, hasLogo)}
 <link rel="stylesheet" href="/style.css"><script type="module" src="/store.mjs"></script></head><body>${header}<main>${body}</main>${footer}${chat}</body></html>`,
  );
}
page(
  'index',
  'Нарны цахилгаан станц',
  homeHero +
    warranties +
    listing(
      packages.filter((p) => p.featured),
      'home',
    ) +
    projects +
    faq +
    `<section class="wrap block split">${about}${contact}</section>`,
);
page('packages', 'Иж бүрдэл багц', listing(packages, 'packages'));
page('products', 'Бүтээгдэхүүн', listing(products, 'products'));
page('catalog', 'Хайлт', listing(catalog, 'catalog'));
page(
  'how',
  'Хэрхэн авах вэ?',
  `<section class="block wrap"><h1>Хэрхэн авах вэ?</h1>${steps}<div class="split" id="loan"><div><h2>Ногоон зээл</h2><p>${loan}</p>${consult}</div>${guide}</div></section>` +
    faq,
);
page(
  'about',
  'Бидний тухай',
  `<section class="wrap block"><h1>Бидний тухай</h1><div class="split">${about}${media('hero', 'Нарны цахилгаан станц')}</div></section>` +
    warranties +
    projects,
);
page(
  'contact',
  'Холбоо барих',
  `<section class="wrap block split">${contact.replace('<h2>', '<h1>').replace('</h2>', '</h1>')}${media('office', 'Оффис, агуулах')}</section>`,
);
for (const item of catalog) page(item.id, item.name, detail(item));

const purchasePages = forms(office, loan, sales);
page('cart', 'Миний сагс', purchasePages.cart);
page('order', 'Захиалгын хүсэлт', purchasePages.order);
page('terms', 'Гэрээ байгуулах тухай', purchasePages.terms);
