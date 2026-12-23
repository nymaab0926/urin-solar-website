import test from 'node:test';
import assert from 'node:assert/strict';
import {
  catalog,
  packages,
  products,
  unitPrice,
  money,
  kitWarranty,
  batteryWarranty,
} from '../src/catalog.mjs';

test('15 packages match their published totals and panel counts', () => {
  assert.equal(packages.length, 15);
  assert.equal(packages.filter((p) => p.voltage === 220).length, 4);
  assert.equal(new Set(catalog.map((p) => p.id)).size, catalog.length);
  assert.deepEqual(
    packages.map((p) => p.price),
    [
      9238640, 19518000, 21222200, 23518250, 28085300, 29739210, 32186650, 41392760, 64636480,
      80400520, 98137480, 108823580, 227608160, 28219120, 39439760,
    ],
  );
  for (const p of packages) {
    assert.equal(
      p.price,
      p.components.reduce((s, l) => s + l.qty * l.price, 0),
      p.id,
    );
    assert.equal(p.components.at(-1).qty, p.components.at(-2).qty);
  }
  assert.equal(packages[0].price - packages[0].battery.price, packages[0].without);
  assert.equal(money(packages[0].price), '9,238,640₮');
});
test('panel price tiers and missing prices', () => {
  assert.deepEqual(
    [1, 34, 35, 349, 350].map((q) => unitPrice(products[0], q)),
    [400000, 400000, 380000, 380000, 350000],
  );
  assert.equal(money(products.at(-1).price), 'Үнийг лавлана уу');
});
test('warranty follows the inverter and battery makers', () => {
  const text = (id) => kitWarranty(packages.find((p) => p.id === id));
  assert.equal(
    text('sungrow-12'),
    'SUNGROW инвертерийн баталгаа 5 жил. SUNGROW батерейн баталгаа 5 жил.',
  );
  assert.equal(
    text('urayzero-6-2'),
    'URAYZERO инвертерийн баталгаа 3 жил. Dyness батерейн баталгаа 5 жил.',
  );
  assert.equal(
    text('urayzero-12-ip65'),
    'URAYZERO инвертерийн баталгаа 3 жил. URAYZERO батерейн баталгаа 3 жил.',
  );
  assert.equal(
    text('solis-60'),
    'SOLIS инвертерийн баталгаа 5 жил. Dyness батерейн баталгаа 5 жил.',
  );
  assert.equal(text('deye-15'), 'Dyness батерейн баталгаа 5 жил.');
  for (const p of products.filter((p) => p.category === 'batteries'))
    assert(batteryWarranty(p), p.id);
});
