import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './app/App';
import './styles/globals.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root was not found.');

// The page is prerendered to static HTML at build time, so this hydrates
// existing markup rather than creating it. Everything the visitor needs to
// read, navigate and sign up is already on screen before this runs.
hydrateRoot(
  container,
  <StrictMode>
    <App />
  </StrictMode>,
);
