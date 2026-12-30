import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function NotFound() {
    const [laps, setLaps] = useState(0);
    const [queuedLaps, setQueuedLaps] = useState(0);

    function runLap() {
        setLaps(n => n + 1);
        setQueuedLaps(n => n + 1);
    }

    return (
        <main className="not-found">
            <h1>404</h1>
            <p>Can't find that page</p>
            <Link to="/">Back home</Link>
            <button className="not-found__track" aria-label="Take a lap" onClick={runLap}>
                <span
                    aria-hidden="true"
                    className={queuedLaps ? 'not-found__dot running' : 'not-found__dot'}
                    style={{ animationIterationCount: queuedLaps }}
                    onAnimationEnd={() => setQueuedLaps(0)}
                />
                <span aria-live="polite">{laps ? laps * 400 + ' m' : 'Take a lap'}</span>
            </button>
        </main>
    );
}
