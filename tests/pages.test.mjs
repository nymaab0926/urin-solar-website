import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { catalog } from '../src/catalog.mjs';
import '../src/build.mjs';

test('all pages have Mongolian metadata, usable links, correct sales hours and valid local media', () => {
  const pages = readdirSync('dist').filter((name) => name.endsWith('.html'));
  assert.equal(pages.length, catalog.length + 10);
  const titles = new Set(),
    descriptions = new Set();
  for (const path of pages) {
    const page = readFileSync('dist/' + path, 'utf8');
    const title = page.match(/<title>(.+?)<\/title>/)[1];
    const description = page.match(/name="description" content="([^"]+)"/)[1];
    assert.match(title, /[А-Яа-я]/);
    assert.match(description, /[А-Яа-я]/);
    titles.add(title);
    descriptions.add(description);
    assert.doesNotMatch(page, /\[ОРУУЛНА\]/);
    assert.doesNotMatch(page, /хүргэлт|тээвэр|qpay|ebarimt/i);
    assert.match(
      page,
      /name="keywords" content="нарны цахилгаан станц, нарны хавтан, LONGi, Dyness батерей, сэргээгдэх эрчим хүч, ногоон зээл"/,
    );
    for (const [, url] of page.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      assert(existsSync('dist' + url.split(/[?#]/)[0]), path + ' ' + url);
    }
    for (const m of page.matchAll(/9001-55(?:35|15)/g)) {
      assert.match(page.slice(m.index, m.index + 60), /ажлын цагаар \(10:00–17:00\)/);
    }
  }
  assert.equal(titles.size, pages.length);
  assert.equal(descriptions.size, pages.length);
});

test('packages and single products stay on separate pages, without a heater', () => {
  const cats = (file) =>
    [...readFileSync('dist/' + file, 'utf8').matchAll(/data-cat="(\w+)"/g)].map((m) => m[1]);
  assert.equal(cats('packages.html').length, 15);
  assert(cats('packages.html').every((c) => c === 'kits'));
  assert.equal(cats('products.html').length, catalog.length - 15);
  assert(cats('products.html').every((c) => c !== 'kits'));
  assert(!existsSync('dist/brick.html'));
});

test('home and contact pages link each labeled icon to the right destination', () => {
  const links = [
    ['https://maps.app.goo.gl/jwbhw7fWxkKEzqot9', 'Газрын зураг нээх'],
    ['https://www.facebook.com/profile.php?id=61585890045952', 'Фэйсбүүк'],
    ['https://www.instagram.com/urinsolarenergyllc/', 'Инстаграм'],
  ];
  for (const file of ['index.html', 'contact.html']) {
    const page = readFileSync('dist/' + file, 'utf8');
    const group = page.match(/<div class="networks">([\s\S]*?)<\/div>/)[1];
    const anchors = group.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g);
    const actual = Array.from(anchors, ([, url, content]) => {
      assert.match(content, /^<svg [^>]*aria-hidden="true"/);
      return [url, content.split('</svg>')[1]];
    });
    assert.deepEqual(actual, links);
  }
});
