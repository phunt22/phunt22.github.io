import { Link, useLocation } from 'react-router-dom';
import BackLink from './BackLink';
import './ThemedPageHeader.css';

const NAV_PAGES = [
    { to: '/projects', label: 'projects', match: '/projects' },
    { to: '/favorites', label: 'favorites', match: '/favorites' },
    { to: '/writing', label: 'writing', match: '/writing' },
];

export default function ThemedPageHeader({ title, backTo = '/favorites', theme, children }) {
    const { pathname } = useLocation();
    const otherPages = NAV_PAGES.filter((page) => !pathname.startsWith(page.match));

    return (
        <div className="themed-header" style={{ backgroundColor: theme.bg, color: theme.text }}>
            <BackLink to={backTo} />
            <h1 className="themed-header__title" style={{ color: theme.text }}>
                {title}
            </h1>
            <div className="themed-header__right">
                {children && <div className="themed-header__extra">{children}</div>}
                {otherPages.length > 0 && (
                    <nav className="themed-header__nav" style={{ color: theme.text }}>
                        {otherPages.map((page) => (
                            <Link key={page.to} to={page.to} className="themed-header__nav-link">
                                {page.label}
                            </Link>
                        ))}
                    </nav>
                )}
            </div>
        </div>
    );
}
