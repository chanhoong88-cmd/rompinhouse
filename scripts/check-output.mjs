import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const errors = [];

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, acc);
    else acc.push(path);
  }
  return acc;
}

function decode(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function visible(html) {
  return decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' '),
  );
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);

const files = walk('dist');
const htmlFiles = files.filter((file) => file.endsWith('.html'));

const required = [
  'dist/index.html',
  'dist/the-house/index.html',
  'dist/garden-kitchen/index.html',
  'dist/experiences/index.html',
  'dist/retreats/index.html',
  'dist/plan-your-stay/index.html',
  'dist/gallery/index.html',
  'dist/faq/index.html',
  'dist/book/index.html',
  'dist/404.html',
  'dist/robots.txt',
  'dist/og.jpg',
  'dist/favicon.svg',
  'dist/apple-touch-icon.png',
];

for (const file of required) {
  if (!files.includes(file)) errors.push(`Missing ${file}`);
}

const banned = [
  'TO CONFIRM',
  '1,300',
  '1,524',
  '1300 m',
  '1524 m',
  'metres above',
  'meters above',
  'sleeps 10',
  'up to 15',
  'up to 10',
  'halal',
  'check-in',
  'check-out',
  'Check-in',
  'Check-out',
  'mainHouseBathroomCount',
  'lorem',
  'TODO',
  'googletagmanager',
  'google-analytics',
  'wood-fired',
  'placeholder',
  'RM 2,500',
  'RM2,500',
  'RM2500',
  '2,500',
  '2500',
  'priceRange',
  'currenciesAccepted',
  'MYR',
  'Per night',
  'per night',
  'a night',
  'From the hill',
  'To your table',
  'whole-house stay',
  'Whole-house stay',
  'whole house stay',
  'Whole house stay',
  'never let one by one',
  'not booked one by one',
  'only booked as a whole',
  'Accel Collections',
];

const ensuiteSentence =
  'Every room has an ensuite bathroom, including all 3 bedrooms in the main house. All 5 rooms are ensuite.';

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const text = visible(html);
  for (const phrase of banned) {
    if (html.includes(phrase) || text.includes(phrase)) {
      errors.push(`${file} contains banned phrase: ${phrase}`);
    }
  }

  const lower = (html + ' ' + text).toLowerCase();
  for (const phrase of ['from the hill', 'whole-house stay', 'whole house stay', 'exclusive', 'exclusively', 'exclusivity', 'premium', 'luxury', 'luxurious', 'curated', 'bespoke', 'elite', 'never let one by one', 'not booked one by one', 'only booked as a whole', 'entirely yours']) {
    if (lower.includes(phrase)) errors.push(`${file} contains banned phrase (any case): ${phrase}`);
  }
  const buzz = /\b(curate|curates|curated|curating|impeccable|exceptional|distinguished|vip|exclusive|exclusively|exclusivity|premium|luxury|luxurious|bespoke|elite)\b/i.exec(html + ' ' + text);
  if (buzz) errors.push(`${file} contains banned buzzword: ${buzz[0]}`);

  const title = decode(/<title>([^<]*)<\/title>/i.exec(html)?.[1] ?? '');
  const description = metaContent(html, 'description');
  if (!title) errors.push(`${file} is missing a title`);
  if (title.length > 160) errors.push(`${file} title is ${title.length} characters`);
  if (file !== 'dist/404.html') {
    if (!description) errors.push(`${file} is missing a meta description`);
    if (description.length > 160) {
      errors.push(`${file} description is ${description.length} characters: ${description}`);
    }
    const h1s = html.match(/<h1\b/gi) ?? [];
    if (h1s.length !== 1) errors.push(`${file} has ${h1s.length} h1 elements`);
    if (!html.includes('rel="canonical"')) errors.push(`${file} is missing a canonical link`);
    if (!html.includes('property="og:image"') && !html.includes('property="og:image"')) {
      errors.push(`${file} is missing og:image`);
    }
    if (!html.includes('https://rompinhouse.my/og.jpg')) errors.push(`${file} og:image is not absolute`);
  }
}

function metaContent(html, name) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    if (new RegExp(`name="${name}"`, 'i').test(tag)) {
      return decode(/content="([^"]*)"/i.exec(tag)?.[1] ?? '');
    }
  }
  return '';
}

const sentencePages = ['dist/index.html', 'dist/the-house/index.html', 'dist/faq/index.html'];
for (const file of sentencePages) {
  if (!files.includes(file)) continue;
  const text = visible(readFileSync(file, 'utf8'));
  if (!text.includes(ensuiteSentence)) {
    errors.push(`${file} is missing the ensuite sentence in visible text`);
  }
}

const home = files.includes('dist/index.html') ? readFileSync('dist/index.html', 'utf8') : '';
if (home) {
  const text = visible(home);
  if (!text.includes('colonial bungalow')) {
    errors.push('Home is missing the phrase colonial bungalow');
  }
  for (const phrase of ['Step inside a 1930s highland bungalow', 'Personal hosting for unhurried stays and gatherings', 'Our hosting standard', 'Private chauffeur', 'Private housekeeping', 'Accel Collection']) {
    if (!text.includes(phrase)) errors.push('Home is missing: ' + phrase);
  }
  if (!text.includes('booked as one house for one family or group')) {
    errors.push('Home is missing the one house for one family or group policy');
  }
  if (!text.includes('Mist in the highlands.')) {
    errors.push('Home is missing the new headline');
  }
  const heroHtml = /<section class="hero[\s\S]*?<\/section>/.exec(home)?.[0] ?? '';
  for (const phrase of ['Five rooms among the trees', 'Mist in the tall trees', 'Sleeps 8']) {
    if (heroHtml.includes(phrase)) errors.push('Home hero still contains: ' + phrase);
  }
  if (!text.includes("Fraser's Hill colonial bungalow") && !text.includes('Rompin House')) errors.push('Home is missing the house name');
  if (!text.includes('herb garden to your table')) {
    errors.push('Home is missing the herb garden to your table line');
  }
  if (!home.includes('fetchpriority="high"')) errors.push('Home hero is missing fetchpriority="high"');
  if (!home.includes('loading="lazy"')) errors.push('Home is missing lazy-loaded images');
  if (!home.includes('.webp')) errors.push('Home images are not WebP');
  if (home.includes('.avif')) errors.push('Home still ships AVIF');
  const ld = home.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i);
  if (!ld) errors.push('Home is missing JSON-LD');
  else {
    const data = JSON.parse(ld[1]);
    if (data['@type'] !== 'LodgingBusiness') errors.push('JSON-LD type is not LodgingBusiness');
    if (data.numberOfRooms !== 5) errors.push('JSON-LD numberOfRooms is not 5');
    const blob = JSON.stringify(data);
    if (!blob.includes(ensuiteSentence)) errors.push('JSON-LD is missing the ensuite sentence');
    if (!blob.includes('Ensuite bathroom')) errors.push('JSON-LD is missing the ensuite amenity');
    if (data.address?.streetAddress) errors.push('JSON-LD includes a street address');
    if (data.checkinTime || data.checkoutTime) errors.push('JSON-LD includes check-in or check-out');
    if (data.geo) errors.push('JSON-LD includes a map pin');
    if (/halal|1300|1524|1,300|1,524/i.test(blob)) errors.push('JSON-LD includes an unconfirmed fact');
  }
}

for (const file of ['dist/book/index.html', 'dist/index.html', 'dist/faq/index.html']) {
  if (!files.includes(file)) continue;
  const html = readFileSync(file, 'utf8');
  if (!html.includes('https://wa.me/60193202093')) errors.push(`${file} is missing the WhatsApp link`);
  if (!html.includes('019-320 2093')) errors.push(`${file} is missing the WhatsApp number`);
}

if (files.includes('dist/the-house/index.html')) {
  const text = visible(readFileSync('dist/the-house/index.html', 'utf8'));
  for (const phrase of ['Room 1', 'Room 2', 'Room 3', '1 king', '2 singles', "A 1930s colonial bungalow among the tall trees of Fraser's Hill.", "What's included", 'The surroundings', 'Kuala Kubu Bharu', 'must be arranged in advance']) {
    if (!text.includes(phrase)) errors.push(`The House page is missing "${phrase}"`);
  }
}

if (files.includes('dist/book/index.html')) {
  const bookHtml = readFileSync('dist/book/index.html', 'utf8');
  if (!visible(bookHtml).includes('Need to know')) errors.push('Book is missing the Need to know strip');
  if (!bookHtml.includes('https://booknow.accelgroup.asia/book')) errors.push('Book is missing the booknow link');
}
if (home && !home.includes('href="#accel-collection"')) errors.push('Home is missing the Part of Accel Collection jump link');

const imageFiles = files.filter((file) => /\.(avif|webp|jpe?g|png)$/i.test(file));
if (imageFiles.some((file) => file.endsWith('.avif'))) errors.push('AVIF files are in the build');
if (!imageFiles.some((file) => file.endsWith('.webp'))) errors.push('No WebP images were generated');
const webpById = new Map();
for (const file of imageFiles) {
  const size = statSync(file).size;
  if (file.endsWith('.webp') && size > 450_000) errors.push(`${file} is ${size} bytes`);
  if (file.endsWith('.jpg') && !file.endsWith('og.jpg') && size > 250_000) errors.push(`${file} is an unexpected JPEG`);
  const name = file.split('/').pop() ?? '';
  const id = name.replace(/-\d+\.webp$/, '');
  if (name.endsWith('.webp')) webpById.set(id, (webpById.get(id) ?? 0) + 1);
}
for (const [id, count] of webpById) {
  if (count > 2) errors.push(`${id} has ${count} WebP files`);
}
// pv24: the Home hero video and its poster sit outside the 4.2 MB budget for the rest of the site
const total = files.filter((file) => !file.startsWith('dist/video/')).reduce((sum, file) => sum + statSync(file).size, 0);
if (total > 4_200_000) errors.push(`dist is ${total} bytes`);
if (files.filter((file) => !file.startsWith('dist/video/')).length > 60) errors.push(`dist has ${files.length} files`);

const sitemap = files.find((file) => /sitemap.*\.xml$/.test(file));
if (!sitemap) errors.push('Missing sitemap');
else if (files.includes('dist/robots.txt')) {
  const robots = readFileSync('dist/robots.txt', 'utf8');
  if (!robots.includes('Sitemap:')) errors.push('robots.txt is missing a sitemap line');
}

if (files.includes('dist/404.html') && !readFileSync('dist/404.html', 'utf8').includes('noindex')) {
  errors.push('404 page is missing noindex');
}

const sourceFiles = walk('src').filter((file) => file.endsWith('.astro') || file.endsWith('.ts') || file.endsWith('.mjs'));
for (const file of sourceFiles) {
  if (file.endsWith('site.ts')) continue;
  const text = readFileSync(file, 'utf8');
  if (text.includes('unconfirmed') || text.includes('mainHouseBathroomCount')) {
    errors.push(`${file} references hidden or removed fields`);
  }
}

// pv21: no "timber" anywhere in the built output (text, meta, alt, JSON-LD, CSS, SVG, manifest)
for (const file of walk('dist')) {
  if (/\.(webp|png|jpe?g|avif|woff2?|ico)$/i.test(file)) continue;
  const text = readFileSync(file, 'utf8');
  if (/timber/i.test(text) || /timber/i.test(decode(text))) errors.push(`${file} contains "timber"`);
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join('\n'));
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} pages, ${imageFiles.length} images.`);
