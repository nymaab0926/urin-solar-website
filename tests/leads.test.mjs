import test from 'node:test';
import assert from 'node:assert/strict';
import { summary, validate, methods } from '../src/order.mjs';
import handler from '../api/order.mjs';
const item = { id: 'urayzero-6-2', qty: 1, extra: 0, without: false };
const data = {
  name: 'Туршилт',
  phone: '00000000',
  method: 'office',
  place: 'Гэр',
  address: 'Хаяг',
  grid: 'Тийм',
  night: 'Батерейгаас',
  heat: 'Үгүй',
  notes: '',
};
test('battery variants, merged panel tiers and invalid options', () => {
  assert.equal(summary([{ ...item, extra: 2 }]).total, 14578720);
  assert.equal(summary([{ ...item, without: true }]).total, 6568600);
  assert.throws(() => summary([{ ...item, without: true, extra: 1 }]));
  assert.throws(() => summary([{ ...item, id: 'sungrow-12', without: true }]));
  assert.throws(() => summary([{ ...item, id: 'unknown' }]));
  const panel = { ...item, id: 'longi-650w' };
  assert.equal(summary([panel, { ...panel, qty: 34 }]).total, 35 * 380000);
  assert.equal(summary([{ ...panel, qty: 350 }]).total, 350 * 350000);
});
test('all paths check consent, phone, demand and bank choice', () => {
  for (const method of Object.keys(methods))
    validate({ ...data, method, bank: 'Хаан банк', agree: true }, [item]);
  for (const patch of [
    { method: 'online' },
    { method: 'loan' },
    { phone: '1234' },
    { heat: 'Тийм' },
    { load: '-1' },
    { grid: '' },
  ])
    assert.throws(() => validate({ ...data, ...patch }, [item]));
  assert.equal(validate({ ...data, method: 'advice' }, []).total, 0);
});
test('protect totals and never confirm before erxes acknowledges the lead', async (t) => {
  const req = {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: { items: [item], data, total: 1 },
  };
  const res = {
    setHeader() {},
    status(code) {
      this.code = code;
      return this;
    },
    json(body) {
      this.body = body;
    },
  };
  delete process.env.ERXES_API_URL;
  await handler(req, res);
  assert.equal(res.code, 400);
  req.body.total = 9238640;
  await handler(req, res);
  assert.equal(res.code, 503);
  process.env.ERXES_API_URL = 'https://example.invalid';
  process.env.ERXES_APP_TOKEN = 'test-only';
  let accepted = false;
  t.mock.method(globalThis, 'fetch', async (url, params) => {
    const { variables, query } = JSON.parse(params.body);
    assert.match(query, /leadStatus:"new"/);
    assert.match(variables.description, /Шинэ/);
    assert.match(variables.description, /9,238,640₮/);
    return Response.json(
      accepted ? { data: { customersAdd: { _id: '1', code: variables.code } } } : { errors: [{}] },
    );
  });
  await handler(req, res);
  assert.equal(res.code, 502);
  accepted = true;
  await handler(req, res);
  assert.equal(res.code, 201);
  assert.match(res.body.number, /^US-/);
});
