import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { illustration } from './art.mjs';

export async function prepareImages(names) {
  mkdirSync('dist/images', { recursive: true });
  mkdirSync('dist/art', { recursive: true });
  const variants = new Map();
  for (const name of new Set(names)) {
    const path = 'public/images/' + name + '.jpg';
    if (existsSync(path)) {
      try {
        const photo = sharp(path).rotate();
        const sizes = [];
        for (const width of [400, 800, 1440]) {
          const output = `/images/${name}-${width}.webp`;
          const info = await photo
            .clone()
            .resize({ width, withoutEnlargement: true })
            .webp({ quality: 84 })
            .toFile('dist' + output);
          sizes.push({ url: output, width: info.width });
          if (info.width < width) break;
        }
        variants.set(name, sizes);
        continue;
      } catch {
        console.warn('Зураг унших боломжгүй байна', path);
      }
    }
    writeFileSync('dist/art/' + name + '.svg', illustration(name));
  }
  return function media(stem, label, priority = false) {
    const sizes = variants.get(stem);
    const source = sizes
      ? `src="${sizes[0].url}" srcset="${sizes.map((s) => s.url + ' ' + s.width + 'w').join(', ')}" sizes="${priority ? '(max-width: 650px) 95vw, 48vw' : '(max-width: 650px) 48vw, 32vw'}"`
      : `src="/art/${stem}.svg"`;
    return `<span class="visual ${sizes ? 'photo' : 'example'}"><img ${priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'} ${source} alt="${label}" width="600" height="450">${sizes ? '' : `<small>${label}</small>`}</span>`;
  };
}
