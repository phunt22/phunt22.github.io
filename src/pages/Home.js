import './Home.css';
import resumePdf from '../assets/Resume.pdf';
import { Link } from 'react-router-dom';
import { socialLinks } from '../data/socialLinks';

function Home() {
    return (
        <main className="home">
            <div className="home__left">
                <div className="home__portrait">
                    <img
                        src="/generated/will-1040.webp"
                        srcSet="/generated/will-480.webp 480w, /generated/will-1040.webp 1040w"
                        sizes="(max-width: 768px) 300px, (max-width: 1180px) 44vw, 520px"
                        fetchPriority="high"
                        alt="Will Hunt"
                        className="home__headshot"
                        draggable={false}
                    />
                    <div className="home__socials">
                        {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`home__social home__social--${social.name}`}
                                aria-label={social.name}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="home__right">
                <h1 className="home__name">Will Hunt</h1>
                <div className="home__blurb__container">
                    <p className="home__blurb">
                        I’m a recent UW Computer Science grad with experience across enterprise software, consumer apps, agent infra, and fundraising. 
                        {/* diverse set of experiences across enterprise software, consumer apps, and AI infra, as well as areas like fundraising.  */}
                    </p>
                    <p className="home__blurb">
                        I'm currently at <a href="https://arker.ai" target="_blank" rel="noopener noreferrer">arker.ai</a> working on the future of virtual computers for agents, and assistant-coaching Cross Country at Bishop 
                        Blanchet High School.           
                    </p>
                    <p className="home__blurb">
                        I enjoy running, sports, coffee, and (almost) anything outdoors!
                    </p>
                    <p className="home__blurb">
                        This website is a constant work in progress, mostly for fun. Enjoy!
                    </p>
                </div>
                <nav className="home__links">
                    <Link to="/favorites">Favorites</Link>
                    <Link to="/writing">Writing</Link>
                    <Link to="/projects">Projects</Link>
                    <a href={resumePdf} target="_blank" rel="noreferrer">Resume ↗</a>
                </nav>
                <div className="home__socials home__socials--mobile">
                    {socialLinks.map((social) => (
                        <a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`home__social home__social--${social.name}`}
                            aria-label={social.name}
                        >
                            {social.icon}
                        </a>
                    ))}
                </div>
            </div>
        </main>
    );
}

export default Home;
