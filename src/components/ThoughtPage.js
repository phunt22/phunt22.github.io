import AnimatedPage from './AnimatedPage';
import ThemedPageHeader from './ThemedPageHeader';
import './ThoughtPage.css';

const THEME = { bg: '#f0f0f0', text: '#1a1a1a' };

export default function ThoughtPage({ title, date, readTime, image, children }) {
    const leadImages = image ? [].concat(image) : [];
    const metaParts = [date, readTime].filter(Boolean).join(' · ');

    return (
        <>
            <ThemedPageHeader title="writing" backTo="/writing" theme={THEME} />
            <AnimatedPage>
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
                </article>
            </AnimatedPage>
        </>
    );
}
