import { add, initBasket } from './basket.mjs';
import { findItem, money, unitPrice } from './catalog.mjs';
const $ = (selector) => document.querySelector(selector);
const elements = (selector) =>
  [...document.querySelectorAll(selector)].filter((el) => el instanceof HTMLElement);
const params = new URLSearchParams(location.search);
function toggle(button, section) {
  $(button).onclick = () => {
    $(section).hidden = !$(section).hidden;
    $(button).setAttribute('aria-expanded', String(!$(section).hidden));
    if (button === '#search' && !$(section).hidden) $('#searchbar input').focus();
  };
}
toggle('#search', '#searchbar');
$('#menu').onclick = () => {
  $('#menu').setAttribute('aria-expanded', String($('#nav').classList.toggle('open')));
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    $('#nav').classList.remove('open');
    $('#menu').setAttribute('aria-expanded', 'false');
    $('#searchbar').hidden = true;
    $('#search').setAttribute('aria-expanded', 'false');
  }
});
if ($('.grid')) {
  const cards = elements('.card');
  const filters = elements('[data-filter]');
  const search = $('#query');
  if (search) search.value = params.get('q') || '';
  let category = filters.some((b) => b.dataset.filter === params.get('phase'))
    ? params.get('phase')
    : 'all';
  function render() {
    const text = (search?.value || '').trim().toLowerCase();
    const order = $('#sort').value;
    const list = cards.filter((card) => {
      const { cat, voltage, id } = card.dataset;
      const item = findItem(id);
      return (
        (category === 'all' || category === cat || category === voltage) &&
        (card.textContent + ' ' + item.description).toLowerCase().includes(text)
      );
    });
    if (order)
      list.sort((a, b) => {
        const x = Number(a.dataset.price),
          y = Number(b.dataset.price);
        if (!x || !y) return Number(!x) - Number(!y);
        return (x - y) * (order === 'up' ? 1 : -1);
      });
    $('.grid').replaceChildren(...list);
    $('#empty').hidden = Boolean(list.length);
    for (const button of filters)
      button.setAttribute('aria-pressed', String(category === button.dataset.filter));
  }
  for (const button of filters)
    button.onclick = () => {
      category = button.dataset.filter;
      render();
    };
  $('#sort').onchange = render;
  if (search) search.oninput = render;
  $('#reset').onclick = () => {
    category = 'all';
    if (search) search.value = '';
    render();
  };
  render();
}
for (const btn of elements('[data-thumb]'))
  btn.onclick = () => {
    for (const thumb of elements('[data-thumb]'))
      thumb.setAttribute('aria-pressed', String(btn === thumb));
    [...$('.gallery').children].forEach((el, i) => (el.hidden = i !== Number(btn.dataset.thumb)));
  };
const buy = $('[data-buy]');
if (buy) {
  const product = findItem(buy.dataset.buy);
  function update() {
    const qty = Number($('#quantity').value);
    const without = Boolean($('#without')?.checked);
    const extra = $('#extra');
    if (extra) {
      extra.disabled = without;
      if (without) extra.value = '0';
      $('[data-kind="batteries"]').hidden = without;
      $('#basePrice').textContent = money(without ? product.without : product.price);
    }
    const unit = without ? product.without : unitPrice(product, qty);
    $('#linePrice').textContent = money(
      qty * (unit + Number(extra?.value || 0) * (product.battery?.price || 0)),
    );
  }
  buy.oninput = update;
  buy.onsubmit = (e) => {
    e.preventDefault();
    add({
      id: product.id,
      qty: Number($('#quantity').value),
      extra: Number($('#extra')?.value || 0),
      without: Boolean($('#without')?.checked),
    });
  };
}
initBasket();
