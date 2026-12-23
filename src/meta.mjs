import { categories, findItem, money } from './catalog.mjs';
const description = {
  index:
    'Нарны цахилгаан станцын иж бүрдэл, LONGi нарны хавтан, Dyness батерей. Үнийн санал авах, ногоон зээлээр авах боломжоо судлаарай.',
  packages:
    '220 В нэг фаз, 380 В гурван фазын иж бүрдлүүд. Инвертер, батерей, хавтан, тулгуурын тоо болон үнийг харьцуулаарай.',
  products:
    'LONGi Hi-MO X10 нарны хавтан, Dyness батерей, удирдлага, TIANHOU тулгуур, халаалтын бүтээгдэхүүний мэдээлэл.',
  how: 'Хэрэглээгээ тодорхойлох, шийдэл сонгох, гэрээ байгуулах, суурилуулах дөрвөн алхам. Угсралтын баримжаа үнэ, ногоон зээл.',
  about: 'Урин Солар Энержи ХХК нь LONGi нарны хавтан, DYNESS батерейн албан ёсны дистрибьютер.',
  contact: 'Борлуулалтын утас, оффис болон агуулахын байршил, ажиллах цагийн хуваарь.',
  catalog: 'Нарны цахилгаан станцын иж бүрдэл, тоног төхөөрөмжийг нэр, чадал, загвараар хайх.',
  order:
    'Сонгосон шийдэлдээ тохируулан гэрээ, ногоон зээл, үнийн санал эсвэл зөвлөгөө авах хүсэлтээ илгээнэ үү.',
  cart: 'Сонгосон багц, нэмэлт батерей, бүтээгдэхүүний тоо ширхэг, нийт үнийг шалгана уу.',
  terms: 'Урин Солар Энержи ХХК-тай гэрээ байгуулах тухай мэдээлэл.',
};
export function meta(slug, title, hasLogo) {
  const product = findItem(slug);
  const text =
    description[slug] ||
    `${title}. ${product.price ? money(product.price) : 'Үнийг лавлана уу'}. ${product.category === 'kits' ? product.voltage + ' В, ' + product.phase + ' фаз. Үнэд угсралт ороогүй.' : product.description || categories[product.category]}`;
  return `<title>${title} — Урин Солар</title>
  <meta name="description" content="${text}">
  <meta name="keywords" content="нарны цахилгаан станц, нарны хавтан, LONGi, Dyness батерей, сэргээгдэх эрчим хүч, ногоон зээл">
  <meta property="og:locale" content="mn_MN">
  <meta property="og:title" content="${title} — Урин Солар">
  <meta property="og:description" content="${text}">
  <meta name="theme-color" content="#13212B">
  ${['cart', 'order', 'terms', 'catalog'].includes(slug) ? '<meta name="robots" content="noindex,follow">' : ''}
  <link rel="icon" href="/images/logo.${hasLogo ? 'png' : 'svg'}">
  <link rel="preload" href="/fonts/manrope.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>`;
}
