import { findItem, money, unitPrice } from './catalog.mjs';
export const methods = {
  online: 'Онлайн гэрээ байгуулах',
  loan: 'Ногоон зээлээр авах',
  office: 'Оффис дээр ирж гэрээ байгуулах',
  advice: 'Зөвлөгөө / үнийн санал авах',
};
export const choices = {
  place: ['Гэр', 'Зуслан', 'Үйлдвэр', 'Ферм'],
  grid: ['Тийм', 'Үгүй, бүрэн бие даасан', 'Мэдэхгүй'],
  night: ['Батерейгаас', 'Төвийн сүлжээнээс'],
  heat: ['Тийм', 'Үгүй'],
  bank: ['Хаан банк', 'Төрийн банк'],
};
export function summary(items) {
  if (!Array.isArray(items) || items.length > 100) throw new Error('Сагсны мэдээлэл буруу байна.');
  const combined = new Map();
  for (const entry of items) {
    const { id, qty, extra, without } = entry || {};
    const p = findItem(id);
    if (
      !p?.price ||
      !Number.isSafeInteger(qty) ||
      qty < 1 ||
      !Number.isSafeInteger(extra) ||
      extra < 0 ||
      typeof without !== 'boolean' ||
      (without && (!p.without || extra)) ||
      (extra && !p.battery)
    )
      throw new Error('Бараа, тоо ширхэгээ шалгана уу.');
    const key = id + ':' + extra + ':' + without;
    combined.set(key, { id, extra, without, qty: qty + (combined.get(key)?.qty || 0) });
  }
  const normalized = [...combined.values()];
  const lines = normalized.map(({ id, qty, extra, without }) => {
    const p = findItem(id);
    const price = without ? p.without : unitPrice(p, qty);
    const additional = extra ? p.battery.price * extra * qty : 0;
    const amount = price * qty + additional;
    const name = p.name + (without ? ' · Батерейгүй' : '');
    const addon = extra ? `Нэмэлт ${p.battery.name} × ${extra * qty} · ${money(additional)}` : '';
    return { name, addon, amount, price, qty };
  });
  const total = lines.reduce((s, l) => s + l.amount, 0);
  if (!Number.isSafeInteger(total)) throw new Error('Тоо ширхэг хэт их байна.');
  return { items: normalized, lines, total };
}
export function validate(data, items) {
  const result = summary(items);
  const {
    method,
    name,
    phone,
    place,
    grid,
    night,
    heat,
    address,
    bank,
    heating,
    load,
    notes,
    agree,
  } = data;
  const advice = method === 'advice';
  if (!Object.hasOwn(methods, method) || (!advice && !result.lines.length))
    throw new Error('Захиалгын сонголтоо шалгана уу.');
  if (
    typeof name !== 'string' ||
    !name.trim() ||
    name.length > 100 ||
    typeof phone !== 'string' ||
    !/^\d{8}$/.test(phone)
  )
    throw new Error('Нэр, 8 оронтой утасны дугаараа шалгана уу.');
  if (
    (!advice && (typeof address !== 'string' || !address.trim() || address.length > 400)) ||
    (method === 'loan' && !choices.bank.includes(bank)) ||
    (method === 'online' && agree !== true)
  )
    throw new Error('Хаяг болон захиалгын нөхцөлөө шалгана уу.');
  if (
    !choices.place.includes(place) ||
    !choices.grid.includes(grid) ||
    !choices.night.includes(night) ||
    !choices.heat.includes(heat)
  )
    throw new Error('Холболтын асуултад бүрэн хариулна уу.');
  const power = (n) => typeof n === 'string' && /^\d{1,8}(\.\d{1,4})?$/.test(n) && Number(n) > 0;
  if ((heat === 'Тийм' && !power(heating)) || (load && !power(load)))
    throw new Error('Чадлыг эерэг тоогоор оруулна уу.');
  if (
    typeof notes !== 'string' ||
    notes.length > 1000 ||
    [notes, name, address].some((x) => x && /[<>]/.test(x))
  )
    throw new Error('Мэдээллээ шалгана уу.');
  return result;
}
