import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function NotFound() {
    const [laps, setLaps] = useState(0);
    return (
        <main className="not-found">
            <h1>404</h1>
            <p>I can’t find that page.</p>
            <Link to="/">Back home</Link>
            <button className="not-found__track" aria-label="Run a lap" onClick={() => setLaps(n => n + 1)}>
                <span key={laps} className={laps ? 'running' : ''}>●</span>
                <span aria-live="polite">{laps ? laps * 400 + ' m' : 'Run a lap'}</span>
            </button>
        </main>
    );
}
