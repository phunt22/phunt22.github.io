import { Link } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';
import SiteHeader from '../components/SiteHeader';
import { thoughts } from '../data/thoughts';
import './Thoughts.css';

export default function Thoughts() {
    return (
        <>
            <SiteHeader current="writing" />
            <AnimatedPage>
                <main className="thoughts">
                    <h1>Writing</h1>
                    <ul>
                        {thoughts.map(({ slug, published, title, blurb }) => (
                            <li key={slug}>
                                <h2>{published ? <Link to={'/writing/' + slug}>{title}</Link> : title}</h2>
                                {blurb && <p>{blurb}</p>}
                            </li>
                        ))}
                    </ul>
                </main>
            </AnimatedPage>
        </>
    );
}
