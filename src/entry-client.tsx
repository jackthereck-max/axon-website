import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './app/App';
import './styles/globals.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root was not found.');

const tree = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The production build prerenders the page to static HTML, so there is real
// markup to hydrate and everything is readable and submittable before this
// runs. The dev server does not prerender, so there is nothing to hydrate and
// the app mounts normally.
if (container.firstElementChild) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}
