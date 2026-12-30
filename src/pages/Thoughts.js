import { Link } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';
import SiteHeader from '../components/SiteHeader';
import { thoughts } from '../data/thoughts';
import './Thoughts.css';

export default function Thoughts() {
    return (
        <main>
            <SiteHeader current="writing" />
            <h1 className="thoughts__title">Writing</h1>
            <AnimatedPage>
                <ul className="thoughts">
                    {thoughts.map(({ slug, published, title, blurb, image, pair }) => {
                        const content = (
                            <>
                                <div className="thoughts__art">
                                    {image && <img src={image} alt="" />}
                                    {pair && image && <img src={image} alt="" />}
                                </div>
                                <div>
                                    <h2>{title}</h2>
                                    {blurb && <p>{blurb}</p>}
                                </div>
                            </>
                        );
                        return (
                            <li key={slug}>
                                {published ? (
                                    <Link to={'/writing/' + slug} className="thoughts__entry">{content}</Link>
                                ) : (
                                    <div className="thoughts__entry thoughts__draft">{content}</div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </AnimatedPage>
        </main>
    );
}
