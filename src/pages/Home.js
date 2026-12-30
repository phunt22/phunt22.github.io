import { Link } from 'react-router-dom';
import resumePdf from '../assets/Resume.pdf';
import { recent } from '../data/recent';
import { socialLinks } from '../data/socialLinks';
import './Home.css';

function Recent() {
    if (!recent.length) return null;
    return (
        <section className="home__recent" aria-labelledby="recent-title">
            <h2 id="recent-title">Recent</h2>
            <div className="home__items">
                {recent.map(({ href, title, image, pixelated, reloadDocument }) => (
                    <Link key={href} to={href} reloadDocument={reloadDocument} className="home__item">
                        <span className="home__art" aria-hidden="true">
                            {image
                                ? <img className={pixelated ? 'home__pixel-art' : ''} src={image} alt="" />
                                : title.slice(0, 1)}
                        </span>
                        {title}
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default function Home() {
    return (
        <main className="home">
            <h1>Will Hunt</h1>
            <div className="home__bio">
                <p>
                    I’m a software engineer in Seattle. I work at <a href="https://arker.ai" target="_blank" rel="noreferrer">Arker</a>,
                    where we’re building virtual computers for AI agents.
                </p>
                <p>
                    I also coach cross country at Bishop Blanchet High School. I like running,
                    baseball, coffee, and pretty much anything outdoors.
                </p>
                <nav className="home__links" aria-label="Main">
                    <Link to="/projects">Projects</Link>
                    <Link to="/writing">Writing</Link>
                    <Link to="/favorites">Favorites</Link>
                    <a href={resumePdf} target="_blank" rel="noreferrer">Resume ↗</a>
                </nav>
            </div>
            <Recent />
            <div className="home__portrait">
                <img
                    src="/generated/will-1040.webp"
                    srcSet="/generated/will-480.webp 480w, /generated/will-1040.webp 1040w"
                    sizes="(max-width: 760px) 340px, (max-width: 1375px) 39vw, 536px"
                    fetchPriority="high"
                    alt="Will Hunt on the water in Seattle"
                    className="home__headshot"
                    draggable={false}
                />
                <div className="home__socials">
                    {socialLinks.map(({ name, url, icon }) => (
                        <a key={name} href={url} target="_blank" rel="noreferrer"
                            className={'home__social home__social--' + name} aria-label={name}>
                            {icon}
                        </a>
                    ))}
                </div>
            </div>
        </main>
    );
}
