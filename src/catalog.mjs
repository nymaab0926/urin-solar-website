export const missing = 'Үнийг лавлана уу';
export const money = (value) => (value == null ? missing : value.toLocaleString('en-US') + '₮');
export const categories = {
  kits: 'Иж бүрдэл багц',
  panels: 'Нарны хавтан',
  batteries: 'Батерей',
  control: 'Батерейн удирдлага',
  mounts: 'Тулгуур',
  heat: 'Халаалт',
};
export const installation = {
  6.2: '2–2.5 сая₮',
  12: '3–3.5 сая₮',
  15: '4–4.5 сая₮',
  20: '5–6 сая₮',
};
export const panelWarranty =
  'LONGi хавтангийн бүтээгдэхүүний баталгаа 15 жил, чадлын баталгаа 30 жил.';
// Урин Соларын өгдөг баталгаа (2026-12-23). DEYE инвертерийн хугацаа тодорхойгүй тул бичээгүй.
const inverterYears = { SUNGROW: 5, SOLIS: 5, URAYZERO: 3 };
const batteryYears = { SUNGROW: 5, Dyness: 5, URAYZERO: 3 };
export const batteryWarranty = (item) => {
  const maker = Object.keys(batteryYears).find((name) => item.name.startsWith(name));
  return maker ? `${maker} батерейн баталгаа ${batteryYears[maker]} жил.` : '';
};
export const kitWarranty = (kit) =>
  [
    inverterYears[kit.brand] &&
      `${kit.brand} инвертерийн баталгаа ${inverterYears[kit.brand]} жил.`,
    batteryWarranty(kit.battery),
  ]
    .filter(Boolean)
    .join(' ');
export const deviceWarranty =
  'SUNGROW инвертер, батерейн баталгаа 5 жил. SOLIS инвертер, Dyness батерейн баталгаа 5 жил. URAYZERO инвертер, батерейн баталгаа 3 жил.';
function product(id, category, name, price, image, description = '') {
  return { id, category, name, price, image, description };
}
const panel = product(
  'longi-650w',
  'panels',
  'LONGi Hi-MO X10 BC 650 Вт',
  400000,
  'longi-650w',
  'LR7-72HVH загвар. Хэмжээ 2382 × 1134 × 30 мм, жин 32.5 кг. BC технологийн элемент нь нүүрэн талдаа гүйдэл цуглуулах шугамгүй. Үүлэрхэг өдөр, гэрэл багатай үед болон өглөө, оройд өндөр гарцтай.',
);
const mount = product(
  'tianhou',
  'mounts',
  'TIANHOU тулгуур',
  251000,
  'mount-tianhou',
  'Нэг хавтанд нэг тулгуур хэрэглэнэ.',
);
const low16 = product(
  'dyness-lv-16',
  'batteries',
  'Dyness 16 кВт·ц · Бага хүчдэл',
  6291960,
  'battery-dyness-16kwh',
);
const low5 = product(
  'dyness-lv-5',
  'batteries',
  'Dyness 5 кВт·ц · Бага хүчдэл',
  2670040,
  'battery-dyness-5kwh',
);
const high5 = product(
  'dyness-hv-5',
  'batteries',
  'Dyness 5 кВт·ц · Өндөр хүчдэл',
  2931400,
  'battery-dyness-stack100',
  'Дангаар ажиллахгүй. Дор хаяж 3 модулийг SBDU100 удирдлагатай хамт холбоно.',
);
const high14 = product(
  'dyness-hv-14',
  'batteries',
  'Dyness 14.3 кВт·ц · Өндөр хүчдэл',
  6019620,
  'battery-dyness-14-3kwh',
  'Дангаар ажиллахгүй. Дор хаяж 3 модулийг SBDU200 удирдлагатай хамт холбоно.',
);
const control100 = product('sbdu100', 'control', 'Dyness SBDU100', 2757160, 'sbdu100');
const control200 = product('sbdu200', 'control', 'Dyness SBDU200', 3323440, 'sbdu200');
export const products = [
  panel,
  low16,
  product(
    'dyness-hv-16',
    'batteries',
    'Dyness 16 кВт·ц · Өндөр хүчдэл',
    6596880,
    'battery-dyness-stack314',
    'Дангаар ажиллахгүй. Дор хаяж 3 модулийг SBDU200 удирдлагатай хамт холбоно.',
  ),
  high14,
  high5,
  low5,
  control200,
  control100,
  mount,
  product(
    'brick',
    'heat',
    'Тоосгон халаагуур',
    null,
    'heater-brick',
    'Дулаан хуримтлуулдаг магнезит тоосгон халаагуур. Чадал 0.8–3.2 кВт.',
  ),
];
export const panelTiers = [
  [1, 400000],
  [35, 380000],
  [350, 350000],
];
export function unitPrice(item, count) {
  if (item.id !== panel.id) return item.price;
  return panelTiers.filter(([min]) => count >= min).at(-1)[1];
}
function line(item, qty = 1, price = item.price) {
  return { item, qty, price };
}
const uray = (price) =>
  product('urayzero-16', 'batteries', 'URAYZERO 16 кВт·ц', price, 'battery-urayzero-16kwh');
const sungrow = product(
  'sungrow-16',
  'batteries',
  'SUNGROW 16 кВт·ц',
  6780200,
  'battery-sungrow-16kwh',
);
const intelli = { ...low16, name: 'Dyness IntelliHome 16 кВт·ц · Бага хүчдэл' };
const dyness140 = product(
  'dyness-140',
  'batteries',
  'Dyness 140 кВт·ц',
  65919000,
  'battery-dyness-140kwh',
);
const pack5 = { ...high5, name: 'Dyness 5 кВт·ц' };
const deye5 = { ...low5, name: 'Dyness 5 кВт·ц' };
const control = { ...control100, name: 'Dyness SBDU' };
// SOLIS-ийн цуврал бүр өөр биетэй тул чадлаар нь зураг сонгоно. 16 кВт-ын загвар тодорхойгүй.
const solisImages = {
  15: 'lv',
  18: 'lv',
  20: '20k',
  30: '30-60k',
  40: '30-60k',
  50: '30-60k',
  60: '30-60k',
  125: '125k',
};
const inverterImage = (stem, kw) =>
  stem === 'solis' && solisImages[kw] ? 'inverter-solis-' + solisImages[kw] : 'inverter-' + stem;
function kit(brand, kw, price, inverterPrice, count, parts, variant = '', description = '') {
  const phase = kw <= 12 ? 1 : 3;
  const voltage = phase === 1 ? 220 : 380;
  const stem = brand.toLowerCase();
  const id = [stem, String(kw).replace('.', '-'), variant.toLowerCase()].filter(Boolean).join('-');
  const label = [brand, kw + ' кВт', variant].filter(Boolean).join(' ');
  const hybrid = phase === 1 && !variant;
  const inverter = product(
    'inv-' + id,
    'inverter',
    label + (hybrid ? ' · 1 фазын хосолсон инвертер' : ' инвертер'),
    inverterPrice,
    inverterImage(stem, kw),
  );
  const components = [
    line(inverter),
    ...parts,
    line(panel, count, unitPrice(panel, count)),
    line(mount, count),
  ];
  return {
    ...product(id, 'kits', label + ' иж бүрдэл', price, inverter.image, description),
    label,
    brand,
    kw,
    voltage,
    phase,
    components,
    battery: parts.find((part) => part.item.category === 'batteries').item,
    without: id === 'urayzero-6-2' ? 6568600 : null,
    featured: ['urayzero-6-2', 'sungrow-12', 'solis-15', 'solis-20'].includes(id),
  };
}
export const packages = [
  kit('URAYZERO', 6.2, 9238640, 1360600, 8, [line(low5)]),
  kit(
    'URAYZERO',
    12,
    19518000,
    3638700,
    16,
    [line(uray(5463300))],
    'IP21',
    'Дотор суурилуулах зориулалттай.',
  ),
  kit(
    'URAYZERO',
    12,
    21222200,
    4878800,
    16,
    [line(uray(5927400))],
    'IP65',
    'IP65 зэргийн тоос, усны хамгаалалттай. Нар, бороо, цас шууд тусахгүй газар суурилуулна.',
  ),
  kit('SUNGROW', 12, 23518250, 6322050, 16, [line(sungrow)]),
  kit('SOLIS', 15, 28085300, 8773340, 20, [line({ ...low16, name: 'Dyness 16 кВт·ц' })]),
  kit('SOLIS', 16, 29739210, 7823250, 24, [line({ ...low16, name: 'Dyness 16 кВт·ц' })]),
  kit('SOLIS', 18, 32186650, 8968690, 26, [line(intelli)]),
  kit('SOLIS', 20, 41392760, 7380000, 30, [line(control100), line(pack5, 4)]),
  kit('SOLIS', 30, 64636480, 15264920, 46, [line(control), line(pack5, 6)]),
  kit('SOLIS', 40, 80400520, 16332160, 60, [line(pack5, 8), line(control)]),
  kit('SOLIS', 50, 98137480, 18110320, 76, [line(pack5, 10), line(control)]),
  kit('SOLIS', 60, 108823580, 18612040, 90, [
    line({ ...high14, name: 'Dyness 14.3 кВт·ц' }, 5),
    line(control200),
  ]),
  kit('SOLIS', 125, 227608160, 38013160, 196, [line(dyness140)]),
  kit('DEYE', 15, 28219120, 7189000, 20, [line(deye5, 3)]),
  kit('DEYE', 20, 39439760, 9229600, 30, [line(deye5, 4)]),
];
export const catalog = [...packages, ...products];
export const findItem = (id) => catalog.find((p) => p.id === id);
