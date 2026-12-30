// Shared by the client router and the static HTML generator for GitHub Pages.
const { projects } = require('./projects');

const origin = 'https://wunt.dev';
const pages = {
    '/': ['Will Hunt', 'Software engineer and cross country coach in Seattle. Projects, writing, and a few favorite things.'],
    '/projects': ['Projects', 'Games, apps, and other things I’ve made.'],
    '/favorites': ['Favorites', 'A collection of music, books, movies, and videos I like.'],
    '/favorites/2026': ['Favorites of 2026', 'What I’ve been reading, watching, and listening to in 2026.'],
    '/writing': ['Writing', 'Essays and notes by Will Hunt.'],
    '/writing/threshold': ['Threshold', 'A draft by Will Hunt.'],
    '/writing/cedars': ['Cedars', 'A drive through the U District got me thinking about Seattle names that have outlived their origins.'],
    '/writing/i-will-help-you-move': ['I will help you move', 'On moving day, helping friends, and the transitions we forget to celebrate.'],
};
for (const p of projects) pages[p.href] = [p.title, p.line + '.'];
const redirects = { '/featured': '/projects', '/bananza': '/projects/bananza', '/thoughts': '/writing' };
for (const path of Object.keys(pages)) {
    if (path.startsWith('/writing/')) redirects[path.replace('/writing/', '/thoughts/')] = path;
}

function metadata(path) {
    const [name, description] = pages[path] || ['Page not found', 'This page could not be found.'];
    const article = path.startsWith('/writing/') && Boolean(pages[path]);
    const title = path === '/' ? name : name + ' · Will Hunt';
    const url = origin + (pages[path] && path !== '/' ? path + '/' : '/');
    const card = article || (path.startsWith('/projects/') && Boolean(pages[path]));
    const image = origin + '/generated/' + (card ? path.split('/').pop() : 'home') + '.png';
    return {
        title, url,
        tags: {
            description,
            robots: pages[path] ? 'index,follow,max-image-preview:large' : 'noindex',
            'og:type': article ? 'article' : 'website',
            'og:site_name': 'Will Hunt',
            'og:title': title, 'og:description': description, 'og:url': url,
            'og:image': image, 'og:image:width': '1200', 'og:image:height': '630',
            'og:image:alt': card ? title : 'Will Hunt, Seattle',
            'twitter:card': 'summary_large_image', 'twitter:title': title,
            'twitter:description': description, 'twitter:image': image,
        },
    };
}

module.exports = { pages, redirects, metadata, origin };
