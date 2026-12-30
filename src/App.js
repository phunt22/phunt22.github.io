import './App.css';
import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { metadata, redirects } from './data/site';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Favorites from './pages/Favorites';
import FavoritesYear from './pages/FavoritesYear';
import Thoughts from './pages/Thoughts';
import Cedars from './pages/Cedars';
import IWillHelpYouMove from './pages/IWillHelpYouMove';
import Threshold from './pages/Threshold';
import NotFound from './pages/NotFound';

function PageInfo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, url, tags } = metadata(pathname.replace(/\/+$/, '') || '/');
    document.title = title;
    const canonical = document.querySelector('link[rel="canonical"]') || document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = url;
    if (!canonical.isConnected) document.head.append(canonical);
    for (const [key, value] of Object.entries(tags)) {
      const attr = key.startsWith('og:') ? 'property' : 'name';
      const meta = document.querySelector(`meta[${attr}="${key}"]`) || document.createElement('meta');
      meta.setAttribute(attr, key);
      meta.content = value;
      if (!meta.isConnected) document.head.append(meta);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!document.querySelector('dialog[open]')) document.getElementById('content').focus({ preventScroll: true });
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <PageInfo />
        <div id="content" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:id?" element={<Projects />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/favorites/:year" element={<FavoritesYear />} />
            <Route path="/writing" element={<Thoughts />} />
            <Route path="/writing/threshold" element={<Threshold />} />
            <Route path="/writing/cedars" element={<Cedars />} />
            <Route path="/writing/i-will-help-you-move" element={<IWillHelpYouMove />} />
            {Object.entries(redirects).map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </MotionConfig>
    </BrowserRouter>
  );
}

export default App;
