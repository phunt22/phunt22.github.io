import { Link, useLocation } from 'react-router-dom';
import AnimatedPage from './AnimatedPage';
import SiteHeader from './SiteHeader';
import { thoughts } from '../data/thoughts';
import './ThoughtPage.css';

function NextEssay() {
    const slug = useLocation().pathname.split('/').filter(Boolean).pop();
    const essays = thoughts.filter(t => t.published);
    const next = essays[(essays.findIndex(t => t.slug === slug) + 1) % essays.length];
    if (!next || next.slug === slug) return null;
    return (
        <Link to={'/writing/' + next.slug} className="next-essay" aria-label={'Next: ' + next.title}>
            <span className={'next-essay__art' + (next.pair ? ' next-essay__art--pair' : '')}>
                {next.image && <img src={next.image} alt="" />}
                {next.image && next.pair && <img src={next.image} alt="" />}
            </span>
            <span className="next-essay__title">{next.title}</span>
        </Link>
    );
}

export default function ThoughtPage({ title, date, readTime, image, children }) {
    const leadImages = image ? [].concat(image) : [];
    const metaParts = [date, readTime].filter(Boolean).join(' · ');

    return (
        <>
            <SiteHeader current="writing" />
            <AnimatedPage>
                <main>
                    <article className="thought-page">
                        <header className="thought-page__header">
                            {leadImages.length > 0 && (
                                <div
                                    className="thought-page__lead-images"
                                    style={leadImages[0].gap != null ? { gap: leadImages[0].gap } : undefined}
                                >
                                    {leadImages.map((img, i) => (
                                        <img
                                            key={i}
                                            className={`thought-page__lead-image${img.pixelated ? ' thought-page__lead-image--pixelated' : ''}`}
                                            style={img.size ? { width: img.size } : undefined}
                                            src={img.src}
                                            alt={i === 0 ? img.alt ?? '' : ''}
                                            width={img.width}
                                            height={img.height}
                                        />
                                    ))}
                                </div>
                            )}
                            <h1 className="thought-page__title">{title}</h1>
                            {metaParts && <p className="thought-page__meta">{metaParts}</p>}
                        </header>

                        <div className="thought-page__body">{children}</div>
                        <NextEssay />
                    </article>
                </main>
            </AnimatedPage>
        </>
    );
}
