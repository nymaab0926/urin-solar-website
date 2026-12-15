import { summary, methods, validate } from './order.mjs';
import { money } from './catalog.mjs';
const $ = (s) => document.querySelector(s);
const key = 'urin-orders-v1';
function read() {
  try {
    return summary(JSON.parse(localStorage.getItem(key) || '[]'));
  } catch {
    return summary([]);
  }
}
function count() {
  $('#count').textContent = String(read().items.reduce((s, i) => s + i.qty, 0));
}
function save(items) {
  const result = summary(items);
  localStorage.setItem(key, JSON.stringify(result.items));
  count();
}
export function add(item) {
  try {
    save([...read().items, item]);
    location.assign('/cart.html');
  } catch {
    const form = $('[data-buy]');
    if (!form.querySelector('[role=alert]'))
      form.insertAdjacentHTML(
        'beforeend',
        '<p role="alert">Тоо ширхэг болон хөтчийн хадгалах тохиргоог шалгана уу.</p>',
      );
  }
}
function lines(order, edit = false) {
  if (!order.lines.length) return '';
  return `<div class="summary">${order.lines
    .map(
      (l, i) => `<div class="entry"><div><b>${l.name}</b>
 <small>${money(l.price)} × ${l.qty}</small>${l.addon ? `<small>${l.addon}</small>` : ''}</div>
 <strong>${money(l.amount)}</strong>
 ${
   edit
     ? `<div class="counter"><button data-i="${i}" data-change="-1" aria-label="Хасах" ${l.qty <= 1 ? 'disabled' : ''}>−</button>${l.qty}<button data-i="${i}" data-change="1" aria-label="Нэмэх">+</button>
 <button data-i="${i}" data-change="0">Устгах</button></div>`
     : ''
 }</div>`,
    )
    .join('')}
 <div class="row"><b>Нийт</b><strong>${money(order.total)}</strong></div><small>Үнэд угсралт ороогүй</small></div>`;
}
function basket() {
  const order = read();
  $('#cartLines').innerHTML =
    lines(order, true) ||
    '<p>Сагс хоосон байна.</p><a class="btn" href="/order.html?mode=advice">Зөвлөгөө авах</a>';
  $('#continue').hidden = !order.items.length;
  $('#cartLines').onclick = (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    const i = Number(button.dataset.i),
      delta = Number(button.dataset.change);
    if (delta) order.items[i].qty += delta;
    else order.items.splice(i, 1);
    try {
      save(order.items);
      basket();
    } catch {
      $('#cartAlert').textContent = 'Тоо ширхэгийг шалгана уу.';
    }
  };
}
function request() {
  const mode = new URLSearchParams(location.search).get('mode');
  const order = read();
  const online = mode === 'online';
  if (!Object.hasOwn(methods, mode) || (!order.items.length && mode !== 'advice')) {
    location.replace('/cart.html');
    return;
  }
  $('#method').textContent = methods[mode];
  $('#office').hidden = mode !== 'office';
  $('#loanText').hidden = mode !== 'loan';
  $('#onlineText').hidden = !online;
  const form = $('#request');
  const setField = (selector, visible) => {
    $(selector).hidden = !visible;
    $(selector).querySelector('input,select').disabled = !visible;
  };
  setField('#bank', mode === 'loan');
  setField('#address', mode !== 'advice');
  const heat = () => setField('#heatPower', form.elements.heat.value === 'Тийм');
  form.elements.heat.onchange = heat;
  heat();
  $('#summary').innerHTML = lines(order);
  const submit = $('#submit');
  const error = $('#error');
  let reviewing = false;
  function review(active) {
    reviewing = active;
    $('#answers').hidden = active;
    $('#review').hidden = !active;
    form.elements.consent.checked = false;
    form.elements.consent.required = active;
    submit.textContent = online && !active ? 'Хураангуй харах' : 'Хүсэлт илгээх';
    error.textContent = '';
  }
  review(false);
  $('#edit').onclick = () => review(false);
  let sending = false;
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const values = Object.fromEntries(new FormData(form));
    const data = {
      ...values,
      method: mode,
      phone: String(values.phone)
        .replace(/[ -]/g, '')
        .replace(/^\+976/, ''),
      agree: form.elements.consent.checked,
    };
    try {
      validate({ ...data, agree: (online && !reviewing) || data.agree }, order.items);
    } catch (err) {
      error.textContent = err.message;
      return;
    }
    if (online && !reviewing) {
      $('#reviewText').textContent = [
        values.name,
        data.phone,
        values.place,
        values.address,
        'Төвийн цахилгаантай хослуулах: ' + values.grid,
        'Шөнийн эх үүсвэр: ' + values.night,
        'Цахилгаан халаалт: ' + (values.heating ? values.heating + ' кВт' : values.heat),
        values.load && 'Нийт чадал: ' + values.load + ' кВт',
        values.notes,
      ]
        .filter(Boolean)
        .join('\n');
      review(true);
      $('#method').scrollIntoView();
      return;
    }
    sending = true;
    submit.disabled = true;
    $('#edit').disabled = true;
    submit.textContent = 'Илгээж байна…';
    error.textContent = '';
    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data, items: order.items, total: order.total }),
        signal: AbortSignal.timeout(16000),
      });
      const result = await response.json();
      if (!response.ok || !result.number) throw new Error(result.error || 'Хүсэлт бүртгэгдсэнгүй.');
      $('#order').innerHTML =
        '<h1>Баярлалаа!</h1><p>Захиалгын дугаар <b id="number"></b></p><p>Бид ажлын цагаар (10:00–17:00) холбогдоно.</p><a class="btn" href="/">Нүүр хуудас</a>';
      $('#number').textContent = result.number;
      if (mode !== 'advice' && JSON.stringify(read().items) === JSON.stringify(order.items))
        save([]);
      window.scrollTo(0, 0);
    } catch (err) {
      error.textContent = err.message?.match(/[А-Яа-я]/)
        ? err.message
        : 'Хүсэлт бүртгэгдсэнийг баталгаажуулж чадсангүй. Утсаар лавлана уу.';
      $('#sales').hidden = false;
      submit.disabled = false;
      $('#edit').disabled = false;
      submit.textContent = 'Хүсэлт илгээх';
      sending = false;
    }
  };
}
export function initBasket() {
  count();
  window.addEventListener('pageshow', () => {
    count();
    if ($('#cartLines')) basket();
  });
  window.addEventListener('storage', () => {
    count();
    if ($('#cartLines')) basket();
  });
  if ($('#cartLines')) basket();
  if ($('#request')) request();
}
