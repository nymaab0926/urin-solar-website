import { choices, methods } from './order.mjs';
const select = (key, label) =>
  `<label>${label}<select name="${key}" required><option value="">Сонгох</option>${choices[key].map((v) => `<option>${v}</option>`).join('')}</select></label>`;
const power = (name, label, required = '') =>
  `<label>${label}<input type="number" step="any" min="0.0001" inputmode="decimal" name="${name}" ${required}></label>`;
export function forms(office, loan, sales) {
  const cart = `<section class="wrap block narrow"><h1>Миний сагс</h1><div id="cartLines"></div><p id="cartAlert" role="alert"></p>
 <div id="continue"><h2>Захиалгын сонголт</h2><div class="methods">${Object.entries(methods)
   .map(([k, v]) => `<a href="/order.html?mode=${k}">${v} <span>→</span></a>`)
   .join('')}</div></div>
 <a class="link" href="/packages.html">← Багцууд үзэх</a></section>`;
  const order = `<section class="wrap block narrow" id="order"><a class="link back" href="/cart.html">← Сагс</a><h1 id="method"></h1>
 <div id="office" hidden>${office}</div><p id="loanText" hidden>${loan}</p>
 <p id="onlineText" class="warning" hidden>Энэ нь гэрээ байгуулах хүсэлт юм. Гэрээний эх бэлэн болоогүй тул оффис дээр гарын үсэг зурна.</p>
 <form id="request">
 <fieldset id="answers">
 <legend>Холбоо барих мэдээлэл</legend>
 <div class="fields">
 <label>Нэр *<input autocomplete="name" name="name" maxlength="100" required></label>
 <label>Утас *<input type="tel" autocomplete="tel" inputmode="tel" name="phone" placeholder="8 оронтой дугаар" required maxlength="20"></label>
 ${select('place', 'Байршил')}
 <div id="address"><label>Суурилуулах хаяг<input autocomplete="street-address" name="address" maxlength="400" required></label></div>
 <div id="bank">${select('bank', 'Зээл авах банк')}</div></div>
 <h3>Цахилгааны хэрэглээ</h3>
 <div class="fields">${select('grid', 'Төвийн цахилгаантай хослуулах уу?')}${select('night', 'Шөнө цахилгаанаа хаанаас авах вэ?')}
 ${select('heat', 'Цахилгаан халаалт бий юу?')}<div id="heatPower">${power('heating', 'Халаалтын чадал (кВт)', 'required')}</div>
 ${power('load', 'Нэг зэрэг ажиллах төхөөрөмжийн нийт чадал (кВт, мэдэхгүй бол хоосон үлдээнэ үү)')}</div>
 <label>Тайлбар<textarea rows="3" name="notes" maxlength="1000"></textarea></label>
 </fieldset>
 <div id="review" hidden><h2>Гэрээний хүсэлтийн хураангуй</h2><p id="reviewText"></p>
 <a href="/terms.html" class="link" target="_blank" rel="noopener">Гэрээ байгуулах тухай ↗</a>
 <label class="check"><input type="checkbox" name="consent">Гэрээ байгуулах хүсэлт илгээхийг зөвшөөрч байна</label>
 <button type="button" class="link" id="edit">Мэдээлэл засах</button></div>
 <div id="summary"></div>
 <div role="alert" id="error"></div>
 <button class="btn" id="submit">Хүсэлт илгээх</button>
 <div id="sales" hidden>${sales('9001-5535')}</div>
 </form></section>`;
  return {
    cart,
    order,
    terms:
      '<section class="wrap block narrow"><h1>Гэрээ байгуулах тухай</h1><p>Гэрээний нөхцөлтэй оффис дээр танилцаж, гарын үсэг зурна. Сайтаас илгээсэн хүсэлт нь гэрээ биш.</p></section>',
  };
}
