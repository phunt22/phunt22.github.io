// Each file in this folder is one project's page, named after its id in src/data/projects.js.
// A project with no file just shows its picture, line and button. Inside the backticks:
//   blank line = new paragraph    ## Heading    **bold**    *italic*    [link](https://…)
//   ![what it shows](/assets/projects/art/file.webp)    images on neighbouring lines sit side by side
const files = require.context('.', false, /^\.\/(?!index).*\.js$/);

const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const inline = s => escape(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
const IMAGE = /^!\[(.*?)\]\((.+?)\)$/;

function block(text) {
    const lines = text.split('\n').map(l => l.trim());
    const images = lines.map(l => l.match(IMAGE));
    if (images.every(Boolean)) {
        const imgs = images.map(([, alt, src]) => `<img src="${escape(src)}" alt="${escape(alt)}">`).join('');
        return `<div class="${images.length > 1 ? 'tiles' : 'figure'}">${imgs}</div>`;
    }
    if (text.startsWith('## ')) return `<h2>${inline(text.slice(3))}</h2>`;
    return `<p>${inline(lines.join(' '))}</p>`;
}

export function writingFor(id) {
    const file = './' + id + '.js';
    if (!files.keys().includes(file)) return '';
    return files(file).default.trim().split(/\n\s*\n/).filter(Boolean).map(block).join('');
}
