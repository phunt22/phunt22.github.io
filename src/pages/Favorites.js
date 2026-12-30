import { useLayoutEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import ThemedPageHeader from '../components/ThemedPageHeader';
import {
    shuffleArray, thumbnail,
    FAVORITE_YEARS,
    FAVORITE_SECTIONS,
    getYearTheme,
    getFavoritesByYear,
} from '../data/favorites';
import './Favorites.css';

const NOISE_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

// Spread the covers along a continuous current. The invisible part of the
// circuit gives each image time to clear the edge before wrapping around.
function useCoverDrift(stream, count) {
    const reducedMotion = useReducedMotion();

    useLayoutEffect(() => {
        const container = stream.current;
        if (!count) return;
        const covers = Array.from(container.children);
        let width, height, size, frame;
        let time = 0;
        let previous;

        function draw() {
            const period = Math.max(22, Math.min(40, width / 36));
            const track = 2 * width + 2 * size;
            const wave = time * 0.44;
            const clearance = Math.min(0.22, (width * 0.1 + size * 0.6) / height);
            covers.forEach((cover, index) => {
                // Different phases let neighboring covers rise and bank independently.
                const phase = index * 2.4;
                const sway = Math.sin(wave + phase);
                const depth = Math.cos(phase * 0.7 + time * 0.21);
                const progress = (index + 0.5) / count + time / period;
                const x = ((progress + Math.min(0.023, 0.28 / count) * sway) % 1) * track - size;
                const side = index % 2 ? -1 : 1;
                const offset = 0.23 + 0.17 * Math.sin(phase * 0.81 + time * 0.27)
                    + 0.045 * Math.sin(phase + time * 0.66);

                // Bend the inner paths around the year, leaving space for the type.
                const distance = (x / width - 0.5) * 2.8;
                const bend = Math.exp(-(distance ** 4));
                const y = height * (0.5 + side * (offset + clearance * bend * (1 - offset / 0.45)));
                const tilt = 8 * sway + 9 * Math.sin(phase + time * 0.23);
                const scale = 0.85 + 0.2 * depth;
                cover.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${tilt}deg) scale(${scale})`;
            });
        }

        function resize() {
            width = container.clientWidth;
            height = container.clientHeight;
            size = covers[0].offsetWidth;
            if (width && height) draw();
        }

        function tick(now) {
            // Avoid jumping across the page when a background tab becomes visible.
            if (previous !== undefined) time += Math.min(now - previous, 64) / 1000;
            previous = now;
            if (width && height) draw();
            frame = requestAnimationFrame(tick);
        }

        const observer = new ResizeObserver(resize);
        observer.observe(container);
        resize();
        if (!reducedMotion) frame = requestAnimationFrame(tick);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
        };
    }, [stream, count, reducedMotion]);
}

function Banner({ label, to, theme, items = [] }) {
    const stream = useRef(null);
    const covers = useMemo(() => shuffleArray(items), [items]);
    useCoverDrift(stream, covers.length);

    return (
        <section className="favorites__banner" style={{ backgroundColor: theme.bg, color: theme.text }}>
            <div className="favorites__noise" style={{ backgroundImage: NOISE_BG }} />
            <div ref={stream} className="favorites__stream" aria-hidden="true">
                {covers.map(item => (
                    <img key={item.id} className="favorites__flight" src={thumbnail(item)} decoding="async" alt="" draggable={false} />
                ))}
            </div>
            <Link className="favorites__banner-link" to={to}>
                <span className="favorites__label">{label}</span>
            </Link>
        </section>
    );
}

export default function Favorites() {
    return (
        <div className="favorites">
            <ThemedPageHeader title="favorites" backTo="/" theme={{ bg: '#f0f0f0', text: '#1a1a1a' }} />
            {FAVORITE_YEARS.map(year => (
                <Banner key={year} label={year} to={'/favorites/' + year} theme={getYearTheme(year)}
                    items={getFavoritesByYear(year).filter(item => item.image)} />
            ))}
            {FAVORITE_SECTIONS.map(section => (
                <Banner key={section.slug} {...section} to={'/favorites/' + section.slug} />
            ))}
        </div>
    );
}
