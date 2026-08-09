import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './app/App';
import { currentPath } from './router/context';
import './styles/globals.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root was not found.');

// The path comes from the URL the browser was served at, which is the same path
// the prerenderer rendered this file for. They must agree or hydration fails.
const tree = (
  <StrictMode>
    <App path={currentPath()} />
  </StrictMode>
);

// The production build prerenders every route to static HTML, so there is real
// markup to hydrate and every page is readable and submittable before this
// runs. The dev server does not prerender, so there is nothing to hydrate and
// the app mounts normally.
if (container.firstElementChild) {
  hydrateRoot(container, tree);
} else {
  createRoot(container).render(tree);
}
