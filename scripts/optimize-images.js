const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const { pages } = require('../src/data/site');

const dir = 'public/generated';
const portrait = 'public/assets/landing_headshot.JPG';

async function card(slug, title) {
    const home = slug === 'home';
    const lines = title === 'I will help you move' ? ['I will help', 'you move'] : [title];
    const label = home ? 'Software engineer · Seattle' : 'Writing by Will Hunt';
    const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#f6f6f5"/>
      <g font-family="Helvetica,Arial,sans-serif" fill="#191919">
        <text x="78" y="100" font-size="32">wunt.dev</text>
        ${lines.map((line, i) => `<text x="74" y="${365 - (lines.length - i - 1) * 110}" font-size="112" letter-spacing="-5" font-weight="bold">${line.replaceAll('&','&amp;').replaceAll('<','&lt;')}</text>`).join('')}
        <text x="80" y="542" font-size="36">${label}</text>
      </g></svg>`;
    const layers = [];
    if (home) {
        layers.push({ input: await sharp(portrait).rotate().resize(504, 630).png().toBuffer(), left: 696, top: 0 });
    } else if (slug === 'cedars') {
        const can = await sharp('public/assets/thoughts/cedars-rainier.png')
            .resize({ height: 280, kernel: 'nearest' }).png().toBuffer();
        for (const left of [755, 913]) layers.push({ input: can, left, top: 175 });
    } else {
        layers.push({ input: await sharp('public/favicon.svg', { density: 300 }).resize(216).png().toBuffer(), left: 828, top: 207 });
    }
    await sharp(Buffer.from(svg)).composite(layers).png({ palette: true }).toFile(dir + '/' + slug + '.png');
}

async function run() {
    await fs.mkdir(dir, { recursive: true });
    for (const size of [192, 512]) {
        await sharp('public/favicon.svg', { density: 576 }).resize(size).png().toFile(dir + '/icon-' + size + '.png');
    }
    for (const width of [480, 1040]) {
        await sharp(portrait).rotate().resize(width, width * 1.25).webp({ quality: 86 }).toFile(dir + '/will-' + width + '.webp');
    }
    for (const file of await fs.readdir('public/assets/favorites')) {
        if (!/\.(png|jpe?g)$/i.test(file)) continue;
        await sharp(path.join('public/assets/favorites', file)).resize(360, 360, { fit: 'inside', withoutEnlargement: true })
            .webp({ quality: 80 }).toFile(dir + '/' + file + '.webp');
    }
    await card('home', pages['/'][0]);
    for (const [route, [title]] of Object.entries(pages)) {
        if (route.startsWith('/writing/')) await card(route.split('/').pop(), title);
    }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
