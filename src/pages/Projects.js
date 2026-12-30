import { useEffect, useRef } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { mountProjects } from '../projects/engine';
import NotFound from './NotFound';
import './Projects.css';

export default function Projects() {
    const { id } = useParams();
    if (id && !projects.some(p => p.id === id)) return <NotFound />;
    return <Stage id={id ?? null} />;
}

function Stage({ id }) {
    const root = useRef(null);
    const stage = useRef(null);
    const latest = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();
    latest.current = { id, location, navigate };

    useEffect(() => {
        const now = () => latest.current;
        document.documentElement.classList.add('pj-open');
        stage.current = mountProjects(root.current, projects, now().id, {
            go(next, how) {
                now().navigate(next ? '/projects/' + next : '/projects', {
                    replace: how === 'replace',
                    // Remember which pages were opened from the phone's wheel, so "All projects" can go back to it.
                    state: how === 'open' ? { wheel: true } : how === 'replace' && next ? now().location.state : null,
                });
            },
            back: () => now().navigate(-1),
            cameFromWheel: () => Boolean(now().location.state?.wheel),
            leave: path => now().navigate(path),
        });
        return () => {
            document.documentElement.classList.remove('pj-open');
            stage.current.destroy();
        };
    }, []);

    // Runs after PageInfo has moved focus to the page, and hands it to the part that scrolls.
    useEffect(() => { stage.current.focus(); }, [location.key]);

    // Only back and forward need catching up with; every other change came from the stage itself.
    useEffect(() => {
        const onPop = () => requestAnimationFrame(() => stage.current.sync(
            window.location.pathname.match(/^\/projects\/([^/]+)/)?.[1] ?? null));
        window.addEventListener('popstate', onPop);
        return () => window.removeEventListener('popstate', onPop);
    }, []);

    return <div ref={root} className="pj" />;
}
