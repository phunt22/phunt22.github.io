import { featured } from './featured';

export const projects = [
    { title: 'BINGO', added: '2026-12-20', href: '/projects/bingo/' },
    { title: 'Alex Brandon Portfolio', href: 'https://alexbrandon.co/' },
    { title: 'Model Madness', href: 'https://modelmadness.dev/' },
    { title: 'Bananza', href: 'https://playbananza.com/' },
    ...featured.map(({ title, attachments }) => ({
        title,
        href: attachments[0].url,
        extras: attachments.slice(1),
    })),
];
