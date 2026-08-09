/* eslint-disable react-refresh/only-export-components --
   This is a build entry, not a component module. The prerenderer imports the
   render function and the two data tables it needs to walk from here, so one
   dynamic import gives it everything. Fast refresh never touches it. */
import { renderToString } from 'react-dom/server';
import App from './app/App';
import './styles/globals.css';

export { ROUTES } from './router/routes';
export { NOTES } from './content/notes';

/**
 * Build-time render.
 *
 * Called once per route by scripts/prerender.mjs to turn each page into static
 * HTML. There is no server at runtime: the output is a set of plain files on
 * Netlify's CDN.
 */
export function render(path: string): string {
  return renderToString(<App path={path} />);
}
