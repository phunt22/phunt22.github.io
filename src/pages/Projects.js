import './Projects.css';
import ThemedPageHeader from '../components/ThemedPageHeader';
import { featured } from '../data/featured';

const projects = [
    { title: 'BINGO', href: '/projects/bingo/' },
    { title: 'Alex Brandon Portfolio', href: 'https://alexbrandon.co/' },
    { title: 'Model Madness', href: 'https://modelmadness.dev/' },
    { title: 'Bananza', href: 'https://playbananza.com/' },
    ...featured.map(({ title, attachments }) => ({
        title,
        href: attachments[0].url,
        extras: attachments.slice(1),
    })),
];

export default function Projects() {
    return (
        <div className="projects">
            <ThemedPageHeader title="projects" backTo="/" theme={{ bg: '#000', text: '#fff' }} />
            <ul className="projects__list">
                {projects.map((p, i) => (
                    <li key={p.title} className="projects__item">
                        <p className='projects__number'>{i}</p>
                        <a href={p.href} className="projects__link">{p.title}</a>
                        {p.extras?.map(link => (
                            <a key={link.url} className="projects__extra" href={link.url}>{link.name} ↗</a>
                        ))}
                    </li>
                ))}
                <li className="projects__item">
                    <p className='projects__number'>+</p>
                    <a href="mailto:pw.hunt11@gmail.com" className="projects__link"> + Request project</a>
                </li>
            </ul>
        </div>
    );
}
