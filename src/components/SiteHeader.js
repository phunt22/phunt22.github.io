import { Link } from 'react-router-dom';
import './SiteHeader.css';

const PAGES = ['projects', 'writing', 'favorites'];

export default function SiteHeader({ current }) {
    return (
        <header className="site-header">
            <Link to="/">Will Hunt</Link>
            <nav aria-label="Main">
                {PAGES.map(page => (
                    <Link key={page} to={'/' + page} aria-current={page === current ? 'page' : undefined}>{page}</Link>
                ))}
            </nav>
        </header>
    );
}

// The same header for the projects page, which builds its own DOM.
export const headerHTML = current => '<a href="/">Will Hunt</a><nav aria-label="Main">' + PAGES.map(page =>
    `<a href="/${page}"${page === current ? ' aria-current="page"' : ''}>${page}</a>`).join('') + '</nav>';
