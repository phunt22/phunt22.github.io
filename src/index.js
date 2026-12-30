import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Preserve shared HashRouter links, including their filter/query strings.
if (window.location.hash.startsWith('#/')) {
  const target = new URL(window.location.origin + window.location.hash.slice(1));
  window.history.replaceState(null, '', target.href);
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
