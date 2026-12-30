const fs = require('node:fs');
const path = require('node:path');
const { pages, redirects, metadata, origin } = require('../src/data/site');
const shell = fs.readFileSync('build/index.html', 'utf8');
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function writePage(route, destination = route) {
    const { title, url, tags } = metadata(destination);
    const head = [
        '<title>' + escape(title) + '</title>',
        '<link rel="canonical" href="' + url + '">',
        ...Object.entries(tags).map(([key, value]) =>
            '<meta ' + (key.startsWith('og:') ? 'property' : 'name') + '="' + key + '" content="' + escape(value) + '">'),
    ];
    const file = route === '/404' ? 'build/404.html' : path.join('build', route, 'index.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, shell.replace('<title>Will Hunt</title>', head.join('\n')));
}

Object.keys(pages).forEach(route => writePage(route));
Object.entries(redirects).forEach(([route, destination]) => writePage(route, destination));
writePage('/404');
const urls = [...Object.keys(pages).map(route => metadata(route).url), origin + '/projects/bingo/'];
fs.writeFileSync('build/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n') + '\n</urlset>\n');
