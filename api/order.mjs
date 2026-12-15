import { randomUUID } from 'node:crypto';
import { methods, validate } from '../src/order.mjs';
import { money } from '../src/catalog.mjs';

const mutation = `mutation urinSolarLeadCreate($name:String!, $phones:[String], $code:String!, $description:String!) {
 customersAdd(state:"lead",leadStatus:"new",firstName:$name,phones:$phones,code:$code,description:$description){_id code}
}`;
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  if (
    !req.headers['content-type']?.startsWith('application/json') ||
    (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin')
  )
    return res.status(403).end();
  const { data, items, total } = req.body || {};
  let order;
  try {
    order = validate(data, items);
    if (order.total !== total) throw new Error();
  } catch {
    return res.status(400).json({ error: 'Захиалгын мэдээлэл, үнийн дүнгээ шалгана уу.' });
  }
  const base = process.env.ERXES_API_URL;
  const token = process.env.ERXES_APP_TOKEN;
  if (!base?.startsWith('https://') || !token)
    return res
      .status(503)
      .json({
        error:
          'Онлайн хүсэлт хүлээн авах холболт бэлэн болоогүй байна. Хүсэлт хадгалагдсангүй. Борлуулалтын утсаар холбогдоно уу.',
      });
  const code = 'US-' + randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase();
  const description = [
    'Шинэ · ' + methods[data.method],
    code,
    'Утас: ' + data.phone,
    data.place,
    data.method !== 'advice' && data.address,
    data.method === 'loan' && data.bank,
    data.method === 'online' && 'Онлайн гэрээний хүсэлт · Нөхцөл зөвшөөрсөн · Гарын үсэг зураагүй',
    'Төвийн цахилгаантай хослуулах: ' + data.grid,
    'Шөнийн эх үүсвэр: ' + data.night,
    'Цахилгаан халаалт: ' + (data.heat === 'Тийм' ? data.heating + ' кВт' : 'Үгүй'),
    data.load && 'Нийт чадал: ' + data.load + ' кВт',
    ...order.lines.flatMap((l) => [
      l.name + ' × ' + l.qty + ' · ' + money(l.qty * l.price),
      l.addon,
    ]),
    'Нийт: ' + money(order.total),
    'Үнэд угсралт ороогүй',
    data.notes,
  ]
    .filter(Boolean)
    .join('\n');
  try {
    const url = base.replace(/\/$/, '');
    const r = await fetch(url.endsWith('/graphql') ? url : url + '/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'erxes-app-token': token },
      body: JSON.stringify({
        query: mutation,
        variables: { name: data.name.trim(), phones: [data.phone], code, description },
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(12000),
    });
    const result = await r.json();
    if (
      !r.ok ||
      result.errors?.length ||
      !result.data?.customersAdd?._id ||
      result.data.customersAdd.code !== code
    )
      throw new Error();
    return res.status(201).json({ number: code });
  } catch {
    return res
      .status(502)
      .json({
        error: 'Хүсэлт бүртгэгдсэнийг баталгаажуулж чадсангүй. Борлуулалтын утсаар лавлана уу.',
      });
  }
}
