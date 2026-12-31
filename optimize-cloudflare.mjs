import fs from 'node:fs';
import { createHash } from 'node:crypto';

// Cloudflare only: keep offline and server builds self-contained.
const root = 'dist/cloudflare/public';
const dir = root + '/media/optimized';
fs.mkdirSync(dir, { recursive: true });
function asset(buffer, ext) {
  const hash = createHash('sha256').update(buffer).digest('hex').slice(0, 20);
  const name = hash + '.' + ext;
  fs.writeFileSync(dir + '/' + name, buffer);
  return '/media/optimized/' + name;
}

const thumbs = JSON.parse(fs.readFileSync('web/thumbs.json', 'utf8'));
const urls = Object.fromEntries(Object.entries(thumbs).map(([slug, uri]) => {
  const match = /^data:image\/(webp|png|jpeg);base64,(.+)$/.exec(uri);
  if (!match) throw new Error('Unsupported thumbnail: ' + slug);
  return [slug, asset(Buffer.from(match[2], 'base64'), match[1] === 'jpeg' ? 'jpg' : match[1])];
}));
const safe = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const original = 'thumbs=' + safe(thumbs);
const replacement = 'thumbs=' + safe(urls);
let pages = 0, fonts = 0;
for (const file of fs.readdirSync(root).filter(name => name.endsWith('.html'))) {
  const path = root + '/' + file;
  let html = fs.readFileSync(path, 'utf8');
  if (html.includes(original)) {
    html = html.replace(original, replacement);
    pages++;
  }
  html = html.replace(/data:font\/ttf;base64,([A-Za-z0-9+/=]+)/g, (_match, encoded) => {
    fonts++;
    return asset(Buffer.from(encoded, 'base64'), 'ttf');
  });
  fs.writeFileSync(path, html);
}
if (pages !== 1 || fonts === 0) throw new Error(`Unexpected asset replacements: ${pages} pages, ${fonts} fonts`);
console.log(`Externalized ${Object.keys(urls).length} thumbnails and ${fonts} font references`);

